import { company } from "../company";
import type { LegalPageContent } from "../types";

const mailto = `mailto:${company.supportEmail}`;

export const accessibility: LegalPageContent = {
  intro: {
    eyebrow: "Commitment",
    title: "Accessibility",
    lede: "What has been done, what has been tested, and — more usefully — what is known to fall short.",
    breadcrumbLabel: "Accessibility",
  },

  blocks: [
    { type: "heading", level: 2, text: "Target" },
    {
      type: "paragraph",
      content: [
        "This site targets ",
        {
          text: "WCAG 2.2 Level AA",
          href: "https://www.w3.org/WAI/WCAG22/quickref/?currentsidebar=%23col_customize&levels=aaa",
          external: true,
        },
        ". An accessibility statement that only lists aspirations is not much use, so the known gaps are listed below alongside the commitments.",
      ],
    },

    { type: "heading", level: 2, text: "What has been built in" },
    {
      type: "list",
      items: [
        [
          { text: "Colour contrast.", marks: ["strong"] },
          " Body text, headings and controls meet or exceed 4.5:1. Zilkee’s brand green measures 2.98:1 on white, so it is used for fills and marks only — text and links use a darker green at 5.19:1, and primary buttons are charcoal.",
        ],
        [
          { text: "Non-text contrast.", marks: ["strong"] },
          " Star ratings are drawn with a darker edge so the shape clears 3:1 against the page, and every star rating is paired with a visible numeric value rather than relying on the graphic alone.",
        ],
        [
          { text: "Keyboard.", marks: ["strong"] },
          " Every control is reachable and operable by keyboard, in a logical order. A “skip to content” link is the first focusable element on every page. The mobile menu closes on ",
          { text: "Escape", marks: ["kbd"] },
          ".",
        ],
        [
          { text: "Focus.", marks: ["strong"] },
          " A single visible focus ring is used site-wide, never suppressed.",
        ],
        [
          { text: "Semantics.", marks: ["strong"] },
          " Landmarks, one ",
          { text: "h1", marks: ["code"] },
          " per page, and a heading order that does not skip levels. Filters are grouped and labelled, and toggle state is exposed with ",
          { text: "aria-pressed", marks: ["code"] },
          ".",
        ],
        [
          { text: "Forms.", marks: ["strong"] },
          " Every field has a visible label. Errors are announced, tied to their field, and focus moves to the first problem on submit.",
        ],
        [
          { text: "Motion.", marks: ["strong"] },
          " Animation is limited to short fades and small rises. ",
          { text: "prefers-reduced-motion", marks: ["code"] },
          " is honoured throughout, including smooth scrolling — reduced-motion visitors get static content, not a faster animation.",
        ],
        [
          { text: "Zoom and reflow.", marks: ["strong"] },
          " Layouts use relative units and reflow to 320px without horizontal scrolling. Text scales to 200% without loss of content.",
        ],
        [
          { text: "Media.", marks: ["strong"] },
          " Videos load only when played, and no video autoplays with sound.",
        ],
      ],
    },

    { type: "heading", level: 2, text: "Known gaps" },
    {
      type: "paragraph",
      content: [
        "These are real and outstanding. They are listed here rather than omitted, because a visitor who relies on assistive technology is better served knowing in advance.",
      ],
    },
    {
      type: "list",
      items: [
        [
          {
            text: "Video transcripts are not yet written.",
            marks: ["strong"],
          },
          " Four real customer testimonials are published without captions or a transcript, which fails WCAG 1.2.2 and 1.2.3. Transcripts are planned for all of them, and the structure to hold them is already in place. Until then, those videos are not accessible without audio.",
        ],
        [
          { text: "Placeholder imagery.", marks: ["strong"] },
          " Photograph and product-image slots are described in text rather than shown. Their descriptions are read by screen readers, but sighted and non-sighted visitors are currently getting the same absence of content.",
        ],
        [
          { text: "No independent audit.", marks: ["strong"] },
          " Accessibility here has been built in deliberately and checked during development, but the site has not been audited by a third party or tested with a full range of assistive technologies. No conformance claim is being made on the strength of self-assessment alone.",
        ],
      ],
    },

    { type: "heading", level: 2, text: "Reporting a problem" },
    {
      type: "paragraph",
      content: [
        "If something on this site is difficult or impossible to use, please say so — it is treated as a defect, not a feature request. Email ",
        { text: company.supportEmail, href: mailto },
        " with the page address and a description of what went wrong, along with the browser and any assistive technology you were using.",
      ],
    },
    {
      type: "paragraph",
      content: [
        `${company.supportHours} If you need the content of any page in a different format, ask and it will be provided.`,
      ],
    },
  ],
};
