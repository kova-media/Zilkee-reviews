import type { MetadataRoute } from "next";

import { company } from "@content/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: new URL("/sitemap.xml", company.url).toString(),
    host: company.url,
  };
}
