import { company } from "../company";
import type { LegalPageContent } from "../types";

const mailto = `mailto:${company.supportEmail}`;

export const privacy: LegalPageContent = {
  intro: {
    eyebrow: "Legal",
    title: "Privacy",
    lede: "What this site collects, what it does not, and what happens to the files you recover.",
    breadcrumbLabel: "Privacy",
  },


  blocks: [
    { type: "heading", level: 2, text: "What this site collects" },
    {
      type: "paragraph",
      content: [
        "ZilkeeReviews is a static, read-only site. It sets no cookies, runs no analytics, embeds no tracking pixels, and has no login. Fonts are self-hosted, so loading a page here does not make a request to a third-party font service.",
      ],
    },
    {
      type: "paragraph",
      content: [
        "Video testimonials are served from Zilkee’s content delivery network. The video file is only requested once you press play, so simply visiting a page does not contact it.",
      ],
    },

    { type: "heading", level: 2, text: "The contact form" },
    {
      type: "paragraph",
      content: [
        "The contact form has no server behind it. When you submit it, your details are assembled into a draft email addressed to ",
        { text: company.supportEmail, href: mailto },
        " and opened in your own email client. Nothing is transmitted to or stored by this site. Once you send that email it is handled by Zilkee support under Zilkee’s own privacy policy.",
      ],
    },

    { type: "heading", level: 2, text: "Your recovered files" },
    {
      type: "paragraph",
      content: [
        {
          text: "The Zilkee Recovery Wizard runs entirely on your own computer.",
          marks: ["strong"],
        },
        " Files it reads or recovers are not uploaded, not copied to Zilkee, and not processed on any server. No account is required to use it.",
      ],
    },
    { type: "heading", level: 2, text: "Reviews" },
    {
      type: "paragraph",
      content: [
        "Reviews shown on this site are collected by Judge.me, a third-party review platform, and are published under the name the reviewer supplied there. Judge.me operates its own privacy policy, which governs what it collects when a review is submitted.",
      ],
    },
    {
      type: "paragraph",
      content: [
        "If you have left a review and want it removed or amended, contact ",
        { text: company.supportEmail, href: mailto },
        ".",
      ],
    },

    { type: "heading", level: 2, text: "Server logs" },
    {
      type: "paragraph",
      content: [
        "The hosting provider serving this site keeps standard access logs, which typically include IP address, timestamp, requested path and user agent. These are retained by the host, not by this site.",
      ],
    },


    { type: "heading", level: 2, text: "Contact" },
    {
      type: "paragraph",
      content: [
        "Privacy questions can be sent to ",
        { text: company.supportEmail, href: mailto },
        `. Zilkee operates from ${company.location}.`,
      ],
    },
  ],
};
