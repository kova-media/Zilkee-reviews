import { company } from "./company";
import type { FooterContent } from "./types";

export const footer: FooterContent = {
  tagline: "Customer reviews and support information for Zilkee products.",

  columns: [
    {
      heading: "This site",
      ariaLabel: "Site",
      links: [
        { label: "Home", href: "/" },
        { label: "Reviews", href: "/reviews" },
        { label: "Video testimonials", href: "/videos" },
        { label: "Contact support", href: "/contact" },
      ],
    },
    {
      heading: "Legal",
      ariaLabel: "Legal",
      links: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "Accessibility", href: "/accessibility" },
        { label: company.storeLabel, href: company.storeUrl, external: true },
      ],
    },
  ],

  copyright: `© {year} ${company.legalName}. All rights reserved.`,

  platformCredit: {
    prefix: "Reviews collected by",
    linkLabel: company.reviewPlatform.name,
  },
};
