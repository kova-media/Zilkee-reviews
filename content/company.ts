import type { CompanyContent } from "./types";

/**
 * Identity, contact details and the ownership disclosure.
 *
 * Values that are not confirmed are `null` rather than guessed. The trust
 * audit found the storefront circulating two support addresses and
 * advertising phone support that does not exist anywhere on it; this file
 * publishes only what can be stood behind.
 */
export const company: CompanyContent = {
  siteName: "ZilkeeReviews",
  legalName: "Zilkee",
  url: "https://www.zilkeereviews.com",
  locale: "en_US",
  language: "en",

  /** Standardised support address. `info@` is a legacy alias. */
  supportEmail: "support@zilkee.com",
  supportHours: "Replies within 24 hours on business days.",
  supportPhone: null,

  location: "Saint Marys, Kansas, United States",
  address: {
    locality: "Saint Marys",
    region: "KS",
    country: "US",
    streetAddress: null,
  },

  storeUrl: "https://www.zilkee.com",
  storeLabel: "zilkee.com",

  reviewPlatform: {
    name: "Judge.me",
    url: "https://judge.me",
  },

  ownership: {
    heading: "Ownership disclosure",
    short: "Published by Zilkee. Not an independent review site.",
    long: "ZilkeeReviews is published and paid for by Zilkee. It is not an independent review site and does not claim to be. Reviews shown here are collected by Judge.me, a third-party platform, and are published without filtering — the rating distribution on this site includes every one- and two-star review received. Where a claim on this site has not yet been independently substantiated, it is labelled as such.",
  },
};
