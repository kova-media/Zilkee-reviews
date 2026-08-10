import { company } from "../company";
import type { LegalPageContent } from "../types";

const mailto = `mailto:${company.supportEmail}`;

export const accessibility: LegalPageContent = {
  intro: {
    eyebrow: "Commitment",
    title: "Accessibility",
    lede: "How this site is built for accessibility, and how to report a problem.",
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
        ".",
      ],
    },

    { type: "heading", level: 2, text: "What has been built in" },
    {
      type: "list",
      items: [
        [
          { text: "Color contrast.", marks: ["strong"] },
          " Body text, headings and controls meet or exceed 4.5:1.",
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
          " per page, and a heading order that does not skip levels. Filters are grouped and labeled, and toggle state is exposed with ",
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
          " is honored throughout, including smooth scrolling.",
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
