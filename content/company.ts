import type { CompanyContent } from "./types";

/** Identity, contact details and the ownership disclosure. */
export const company: CompanyContent = {
  siteName: "ZilkeeReviews",
  legalName: "Zilkee",
  url: "https://www.zilkeereviews.com",
  locale: "en_US",
  language: "en",

  /** Standardized support address. `info@` is a legacy alias. */
  supportEmail: "support@zilkee.com",
  supportHours: "Replies within 24 hours on business days.",
  supportPhone: "651-386-9163",

  location: "Kansas, United States",
  address: {
    // No city is published; the state is enough for a contact record.
    locality: null,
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
    long: "ZilkeeReviews is published by Zilkee. Reviews shown here are collected by Judge.me, a third-party review platform.",
  },
};
