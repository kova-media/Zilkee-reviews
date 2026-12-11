import type { CompanyContent } from "./types";

/** Identity, contact details and the ownership disclosure. */
export const company: CompanyContent = {
  siteName: "ZilkeeReviews",
  legalName: "Zilkee",
  url: "https://www.zilkeereviews.com",
  locale: "en_US",
  language: "en",

  supportEmail: "support@zilkee.com",
  supportHours: "Replies within 24 hours on business days.",
  supportPhone: "651-386-9163",

  location: "Kansas, United States",
  address: {
    locality: null,
    region: "KS",
    country: "US",
    streetAddress: null,
  },

  storeUrl: "https://www.zilkee.com/products/zilkee-recover-deleted-files",
  storeLabel: "zilkee.com",

  reviewPlatform: {
    name: "Zilkee storefront",
    url: "https://www.zilkee.com/products/zilkee-recover-deleted-files",
  },

  ownership: {
    heading: "Ownership disclosure",
    short: "Published by Zilkee. Not an independent review site.",
    long: "ZilkeeReviews is published by Zilkee. Reviews shown here are published on the Zilkee storefront.",
  },
};
