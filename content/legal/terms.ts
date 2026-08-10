import { company } from "../company";
import type { LegalPageContent } from "../types";

const mailto = `mailto:${company.supportEmail}`;

export const terms: LegalPageContent = {
  intro: {
    eyebrow: "Legal",
    title: "Terms",
    lede: "What this site is, and which document governs a purchase.",
    breadcrumbLabel: "Terms",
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


    { type: "heading", level: 2, text: "How reviews are published" },
    {
      type: "list",
      items: [
        [
          "Reviews are collected by Judge.me after purchase. Zilkee cannot edit or delete an individual review on that platform.",
        ],
        [
          "Reviews are shown with the date the customer submitted them.",
        ],
        [
          "Review text is reproduced as the customer wrote it.",
        ],
      ],
    },

    { type: "heading", level: 2, text: "Accuracy" },
    {
      type: "paragraph",
      content: [
        "Product capabilities described here are general: whether a particular drive can be recovered depends on that drive’s condition, and no recovery outcome is promised.",
      ],
    },

    { type: "heading", level: 2, text: "Intellectual property" },
    {
      type: "paragraph",
      content: [
        "Zilkee marks, product names and imagery belong to Zilkee. Customer reviews remain the words of the people who wrote them and are reproduced here as published on Judge.me.",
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
