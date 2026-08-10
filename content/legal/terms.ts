import { company } from "../company";
import type { LegalPageContent } from "../types";

const mailto = `mailto:${company.supportEmail}`;

export const terms: LegalPageContent = {
  intro: {
    eyebrow: "Legal",
    title: "Terms",
    lede: "What this site is, how reviews get published here, and which document actually governs a purchase.",
    breadcrumbLabel: "Terms",
  },

  notice: {
    provenance: "unverified",
    text: "A working draft, not reviewed legal copy. It must be reconciled with the terms, refund policy and FAQ published on zilkee.com — which currently disagree with each other on returns — before launch.",
  },

  blocks: [
    { type: "heading", level: 2, text: "What this site is" },
    { type: "paragraph", content: [company.ownership.long] },

    { type: "heading", level: 2, text: "This site does not sell anything" },
    {
      type: "paragraph",
      content: [
        "No purchase can be made here. Nothing on this site is an offer, and nothing here forms part of a contract of sale. Purchases are made on ",
        { text: company.storeLabel, href: company.storeUrl, external: true },
        " and are governed exclusively by the terms, refund policy and shipping policy published there at the time of the order.",
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          text: "Where anything on this site appears to conflict with those documents, those documents govern.",
          marks: ["strong"],
        },
      ],
    },

    { type: "heading", level: 2, text: "On returns and guarantees" },
    {
      type: "paragraph",
      content: [
        "Zilkee’s published documents currently state more than one return window, and the refund policy carries exclusions the guarantee wording does not mention. This site deliberately does not restate any of them, because adding a fourth version of a contested term helps nobody.",
      ],
    },
    {
      type: "paragraph",
      content: [
        "Ask support in writing for the terms that apply to your order, and keep the reply. See the ",
        { text: "frequently asked questions", href: "/#faq" },
        " for more.",
      ],
    },

    { type: "heading", level: 2, text: "How reviews are published" },
    {
      type: "list",
      items: [
        [
          "Reviews are collected by Judge.me after purchase. Zilkee cannot edit or delete an individual review on that platform.",
        ],
        [
          "The rating distribution shown here is published in full, including every one- and two-star rating.",
        ],
        [
          "Reviews are shown with their dates, including where a review describes an earlier version of a product.",
        ],
        [
          "Content that is not a real review — layout placeholders awaiting import — is visibly labelled as such and is excluded from this site’s structured data.",
        ],
        [
          "Reviews are not currently order-matched, so no review here carries a “verified purchase” badge.",
        ],
      ],
    },

    { type: "heading", level: 2, text: "Accuracy" },
    {
      type: "paragraph",
      content: [
        "Figures on this site are dated and attributed to a source. They are accurate as at the date shown and are not continuously updated. Product capabilities described here are general: whether a particular drive can be recovered depends on that drive’s condition, and no recovery outcome is promised.",
      ],
    },

    { type: "heading", level: 2, text: "Intellectual property" },
    {
      type: "paragraph",
      content: [
        "Zilkee marks, product names and imagery belong to Zilkee. Customer reviews remain the words of the people who wrote them and are reproduced here as published on Judge.me.",
      ],
    },

    { type: "heading", level: 2, text: "Still to confirm" },
    {
      type: "paragraph",
      content: [
        "Outstanding before this page is final: the registered legal entity and its address; the governing law and jurisdiction; and how these terms sit alongside those published on zilkee.com.",
      ],
    },

    { type: "heading", level: 2, text: "Contact" },
    {
      type: "paragraph",
      content: [
        "Questions about these terms: ",
        { text: company.supportEmail, href: mailto },
        ".",
      ],
    },
  ],
};
