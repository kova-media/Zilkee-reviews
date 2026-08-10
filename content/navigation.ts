import { company } from "./company";
import type { NavigationContent } from "./types";

export const navigation: NavigationContent = {
  primaryLabel: "Main",
  mobileLabel: "Mobile",
  openMenuLabel: "Open menu",
  closeMenuLabel: "Close menu",
  homeLinkLabel: `${company.siteName} — home`,
  skipToContent: "Skip to content",

  links: [
    { label: "Home", href: "/" },
    { label: "Reviews", href: "/reviews" },
    { label: "Videos", href: "/videos" },
    { label: "Contact", href: "/contact" },
  ],

  action: {
    label: company.storeLabel,
    href: company.storeUrl,
    external: true,
  },
  mobileAction: {
    label: `Visit ${company.storeLabel}`,
    href: company.storeUrl,
    external: true,
  },
};

/** Wordmark. Split so the two halves can be weighted differently. */
export const wordmark = {
  strong: "Zilkee",
  light: "Reviews",
} as const;
