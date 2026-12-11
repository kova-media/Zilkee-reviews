const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = process.cwd();
const PRODUCTS_PATH = path.join(ROOT, "content/data/products.json");
const REVIEWS_PATH = path.join(ROOT, "content/data/reviews.json");
const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH, "utf8"));
const previousReviews = JSON.parse(fs.readFileSync(REVIEWS_PATH, "utf8"));
const previousById = new Map(previousReviews.map((review) => [review.id, review]));

function slugify(value) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);
}

async function readVisibleReviews(page) {
  return page.locator(".jdgm-rev").evaluateAll((cards) => cards.map((card) => {
    const text = (selector) => card.querySelector(selector)?.innerText?.trim() || "";
    const attr = (selector, name) => card.querySelector(selector)?.getAttribute(name) || "";
    return {
      id: card.getAttribute("data-review-id") || "",
      author: text(".jdgm-rev__author"),
      rating: Number(card.querySelector(".jdgm-rev__rating")?.getAttribute("data-score") || 0),
      date: attr("time", "datetime").slice(0, 10),
      title: text(".jdgm-rev__title"),
      body: text(".jdgm-rev__body"),
      verifiedPurchase: card.getAttribute("data-verified-buyer") === "true",
      response: text(".jdgm-rev__reply-content") || text(".jdgm-rev__reply"),
    };
  }));
}

async function clickAndWait(page, selector, oldId, expectedCards) {
  await page.locator(selector).evaluate((button) => button.click());
  await page.waitForFunction(
    ({ previousId, count }) => {
      const cards = document.querySelectorAll(".jdgm-rev");
      return cards.length === count && cards[0]?.getAttribute("data-review-id") !== previousId;
    },
    { previousId: oldId, count: expectedCards },
    { timeout: 45000 },
  );
}

async function scrapeRating(browser, product, rating, expectedCount) {
  if (!expectedCount) return [];
  const page = await browser.newPage();
  try {
    const response = await page.goto(product.storefrontUrl, { waitUntil: "networkidle", timeout: 90000 });
    if (!response || response.status() >= 400) {
      throw new Error(`Storefront returned ${response?.status() ?? "no response"} for ${product.storefrontUrl}`);
    }
    await page.waitForSelector(".jdgm-rev-widg", { timeout: 45000 });
    await page.waitForSelector(".jdgm-rev", { timeout: 45000 });

    const filter = page.locator(`.jdgm-histogram__row[data-rating="${rating}"] .jdgm-histogram__star`);
    if (!(await filter.count())) throw new Error(`Missing ${rating}-star filter on ${product.storefrontUrl}`);
    await filter.evaluate((element) => element.click());
    await page.waitForFunction(
      ({ rating, count }) => {
        const cards = [...document.querySelectorAll(".jdgm-rev")];
        return cards.length === Math.min(5, count) &&
          cards.every((card) => Number(card.querySelector(".jdgm-rev__rating")?.getAttribute("data-score")) === rating);
      },
      { rating, count: expectedCount },
      { timeout: 30000 },
    );

    const collected = new Map();
    const pageSize = expectedCount > 20 ? 20 : 5;
    const pageLimit = Math.ceil(expectedCount / pageSize) + 3;

    // The storefront limits the unfiltered archive to 1,000 cards. Filtering
    // by rating uses the visible histogram controls, allowing the complete
    // published set to be traversed without bypassing the storefront UI.
    if (expectedCount > 5) await page.waitForSelector(".jdgm-paginate", { timeout: 30000 });
    if (pageSize === 20) {
      await page.locator(".jdgm-paginate").evaluate((element) => { element.dataset.perPage = "20"; });
      const firstId = await page.locator(".jdgm-rev").first().getAttribute("data-review-id");
      await clickAndWait(
        page,
        '.jdgm-paginate__page:not(.jdgm-paginate__next-page):not(.jdgm-paginate__last-page)[data-page="2"]',
        firstId,
        Math.min(pageSize, expectedCount - pageSize),
      );
      const pageTwoFirstId = await page.locator(".jdgm-rev").first().getAttribute("data-review-id");
      await clickAndWait(
        page,
        '.jdgm-paginate__page:not(.jdgm-paginate__first-page):not(.jdgm-paginate__prev-page):not(.jdgm-paginate__next-page):not(.jdgm-paginate__last-page)[data-page="1"]',
        pageTwoFirstId,
        Math.min(pageSize, expectedCount),
      );
    }

    for (let pageNumber = 1; pageNumber <= pageLimit; pageNumber += 1) {
      const visible = await readVisibleReviews(page);
      for (const review of visible) {
        if (!review.id || !review.author || review.rating !== rating || !review.date) {
          throw new Error(`Incomplete ${rating}-star review on ${product.storefrontUrl} page ${pageNumber}: ${JSON.stringify(review)}`);
        }
        collected.set(review.id, review);
      }
      if (collected.size >= expectedCount) break;

      const next = page.locator(".jdgm-paginate__next-page");
      if (!(await next.count())) break;
      const oldFirstId = await page.locator(".jdgm-rev").first().getAttribute("data-review-id");
      const targetPage = Number(await next.getAttribute("data-page"));
      console.log(`${product.shortName} ${rating}★: loading page ${targetPage}`);
      await clickAndWait(page, ".jdgm-paginate__next-page", oldFirstId, Math.min(pageSize, expectedCount - (pageNumber * pageSize)));
    }

    if (collected.size !== expectedCount) {
      throw new Error(`Incomplete ${rating}-star scrape for ${product.shortName}: storefront histogram reports ${expectedCount}, collected ${collected.size}`);
    }
    return [...collected.values()];
  } finally {
    await page.close();
  }
}

async function scrapeProduct(browser, product) {
  if (!product.storefrontUrl) return { product, reviews: [], skipped: true };
  const probe = await browser.newPage();
  let totalCount;
  let ratingCounts;
  try {
    const response = await probe.goto(product.storefrontUrl, { waitUntil: "networkidle", timeout: 90000 });
    if (!response || response.status() >= 400) {
      throw new Error(`Storefront returned ${response?.status() ?? "no response"} for ${product.storefrontUrl}`);
    }
    await probe.waitForSelector(".jdgm-rev-widg", { timeout: 45000 });
    totalCount = Number(await probe.locator(".jdgm-rev-widg").getAttribute("data-number-of-reviews"));
    if (totalCount > 0) {
      await probe.waitForSelector(".jdgm-rev", { timeout: 45000 });
      ratingCounts = await probe.locator(".jdgm-histogram__row").evaluateAll((rows) =>
        rows.map((row) => ({
          rating: Number(row.getAttribute("data-rating")),
          count: Number(row.getAttribute("data-frequency")),
        })).filter((row) => row.rating >= 1 && row.rating <= 5),
      );
    } else {
      ratingCounts = [];
    }
  } finally {
    await probe.close();
  }

  if (!Number.isInteger(totalCount) || totalCount < 0) {
    throw new Error(`Missing published review total for ${product.storefrontUrl}`);
  }
  const histogramTotal = ratingCounts.reduce((sum, row) => sum + row.count, 0);
  if (histogramTotal !== totalCount) {
    throw new Error(`Storefront count and rating histogram disagree for ${product.shortName}: ${totalCount} vs ${histogramTotal}`);
  }

  const sourceReviews = [];
  for (const row of ratingCounts.sort((a, b) => a.rating - b.rating)) {
    console.log(`${product.shortName}: collecting ${row.count} ${row.rating}-star reviews`);
    sourceReviews.push(...await scrapeRating(browser, product, row.rating, row.count));
  }
  if (sourceReviews.length !== totalCount || new Set(sourceReviews.map((review) => review.id)).size !== totalCount) {
    throw new Error(`Incomplete or duplicate reviews for ${product.shortName}: expected ${totalCount}, collected ${sourceReviews.length}`);
  }

  const reviews = sourceReviews.map((source) => {
    const old = previousById.get(source.id);
    const response = source.response.replace(/^Reply from Zilkee\s*/i, "").trim();
    const review = {
      id: source.id,
      slug: old?.slug || `${slugify(source.author) || "customer"}-${source.id.slice(0, 8)}`,
      author: source.author,
      rating: source.rating,
      date: source.date,
      body: source.body,
      productId: product.id,
      verifiedPurchase: source.verifiedPurchase,
      platform: "direct",
    };
    if (source.title) review.title = source.title;
    if (response) review.response = { body: response };
    for (const key of ["context", "publishedProductName", "photos", "videoId", "provenance"]) {
      if (old?.[key] !== undefined) review[key] = old[key];
    }
    return review;
  });

  return { product, reviews, expectedCount: totalCount };
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const results = [];
    for (const product of products) {
      const result = await scrapeProduct(browser, product);
      results.push(result);
      console.log(`${product.shortName}: ${result.skipped ? "no live product URL" : result.reviews.length + " published reviews"}`);
    }

    const liveReviews = results.flatMap((result) => result.reviews);
    const ids = new Set(liveReviews.map((review) => review.id));
    if (ids.size !== liveReviews.length) {
      throw new Error("Duplicate review IDs were found across storefront product pages; refusing to update the archive.");
    }
    if (liveReviews.length < 100) {
      throw new Error(`Only ${liveReviews.length} reviews were collected. Refusing to replace the archive with an incomplete scrape.`);
    }

    const updatedProducts = products.map((product) => {
      const result = results.find((item) => item.product.id === product.id);
      return { ...product, reviewCount: result && !result.skipped ? result.reviews.length : 0 };
    });

    liveReviews.sort((a, b) => b.date.localeCompare(a.date));
    fs.writeFileSync(REVIEWS_PATH, JSON.stringify(liveReviews, null, 2) + "\n");
    fs.writeFileSync(PRODUCTS_PATH, JSON.stringify(updatedProducts, null, 2) + "\n");
    console.log(`Updated archive with ${liveReviews.length} unique reviews across ${results.filter((r) => !r.skipped).length} live product pages.`);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
