import { company } from "./company";
import type { FooterContent } from "./types";

export const footer: FooterContent = {
  tagline:
    "A published record of what Zilkee customers say, what Zilkee guarantees, and where those two things do not yet line up.",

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
