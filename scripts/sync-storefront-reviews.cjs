const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = process.cwd();
const PRODUCTS_PATH = path.join(ROOT, "content/data/products.json");
const REVIEWS_PATH = path.join(ROOT, "content/data/reviews.json");
const STORE_ORIGIN = "https://www.zilkee.com";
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
    const reply = text(".jdgm-rev__reply-content") || text(".jdgm-rev__reply");
    const date = attr("time", "datetime").slice(0, 10);
    return {
      id: card.getAttribute("data-review-id") || "",
      author: text(".jdgm-rev__author"),
      rating: Number(card.querySelector(".jdgm-rev__rating")?.getAttribute("data-score") || 0),
      date,
      title: text(".jdgm-rev__title"),
      body: text(".jdgm-rev__body"),
      verifiedPurchase: card.getAttribute("data-verified-buyer") === "true",
      response: reply,
    };
  }));
}

async function scrapeProduct(browser, product) {
  if (!product.url) return { product, reviews: [], skipped: true };
  const page = await browser.newPage();
  try {
    const response = await page.goto(product.url, { waitUntil: "networkidle", timeout: 90000 });
    if (!response || response.status() >= 400) {
      throw new Error(`Storefront returned ${response?.status() ?? "no response"} for ${product.url}`);
    }
    await page.waitForSelector(".jdgm-rev-widg", { timeout: 45000 });
    await page.waitForSelector(".jdgm-rev", { timeout: 45000 });

    const expected = await page.locator(".jdgm-rev-widg").getAttribute("data-number-of-reviews");
    const expectedCount = Number(expected);
    if (!Number.isInteger(expectedCount) || expectedCount < 0) {
      throw new Error(`Missing published review total for ${product.url}`);
    }
    if (expectedCount === 0) return { product, reviews: [], expectedCount };

    const collected = new Map();
    const firstId = async () => page.locator(".jdgm-rev").first().getAttribute("data-review-id");
    const pageLimit = Math.ceil(expectedCount / 20) + 3;

    // The storefront initially renders five cards and caps its page links
    // at 200. Increase the visible widget page size to 20, then navigate
    // through its own controls so every published review remains reachable.
    if (expectedCount > 5) {
      await page.locator(".jdgm-paginate").evaluate((element) => { element.dataset.perPage = "20"; });
      const pageTwo = page.locator('.jdgm-paginate__page:not(.jdgm-paginate__next-page):not(.jdgm-paginate__last-page)[data-page="2"]');
      await pageTwo.evaluate((button) => button.click());
      await page.waitForFunction((count) => document.querySelectorAll(".jdgm-rev").length === Math.min(20, count), expectedCount, { timeout: 30000 });
      const pageTwoFirstId = await firstId();
      const pageOne = page.locator('.jdgm-paginate__page:not(.jdgm-paginate__first-page):not(.jdgm-paginate__prev-page):not(.jdgm-paginate__next-page):not(.jdgm-paginate__last-page)[data-page="1"]');
      await pageOne.evaluate((button) => button.click());
      await page.waitForFunction((oldId) => document.querySelector(".jdgm-rev")?.getAttribute("data-review-id") !== oldId, pageTwoFirstId, { timeout: 30000 });
    }

    for (let pageNumber = 1; pageNumber <= pageLimit; pageNumber += 1) {
      const visible = await readVisibleReviews(page);
      for (const review of visible) {
        if (!review.id || !review.author || !review.rating || !review.date || (!review.body && !review.title)) {
          throw new Error(`Incomplete visible review on ${product.url} page ${pageNumber}`);
        }
        collected.set(review.id, review);
      }
      if (collected.size >= expectedCount) break;

      const next = page.locator(".jdgm-paginate__next-page");
      if (!(await next.count())) break;
      const oldFirstId = await firstId();
      const targetPage = Number(await next.getAttribute("data-page"));
      console.log(`${product.shortName}: loading page ${targetPage}`);
      await next.evaluate((button) => button.click());
      await page.waitForFunction(
        (oldId) => document.querySelector(".jdgm-rev")?.getAttribute("data-review-id") !== oldId,
        oldFirstId,
        { timeout: 20000 },
      ).catch(async () => {
        await page.waitForTimeout(2500);
        const currentId = await firstId();
        if (currentId === oldFirstId) throw new Error(`Pagination did not advance on ${product.url} after page ${pageNumber}`);
      });
    }

    if (collected.size !== expectedCount) {
      throw new Error(`Incomplete scrape for ${product.shortName}: storefront reports ${expectedCount}, collected ${collected.size}`);
    }

    const reviews = [...collected.values()].map((source) => {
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

    return { product, reviews, expectedCount };
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const results = [];
    for (const product of products) {
      const result = await scrapeProduct(browser, product);
      results.push(result);
      console.log(`${product.shortName}: ${result.skipped ? "no live product URL" : result.reviews.length + " reviews"}`);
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
