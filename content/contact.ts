import { company } from "./company";
import type { PageIntro } from "./types";

/**
 * Contact page: intro, the details panel, and every string the form
 * renders — labels, hints, validation messages and the hand-off notice.
 */
export const contact = {
  intro: {
    eyebrow: "Support",
    title: "Get in touch",
    lede: "If you are trying to work out whether a Zilkee product will help with your drive, ask before you order. Support will tell you if the answer is no.",
    breadcrumbLabel: "Contact",
  } satisfies PageIntro,

  form: {
    heading: "Send a message",
    lede: "Include the make and model of your drive if you know it, and a photograph of the connector if you are unsure which product fits.",

    fields: {
      name: { label: "Your name" },
      email: {
        label: "Email address",
        hint: "So support can reply.",
      },
      product: {
        label: "Product",
        optionalSuffix: "(optional)",
        emptyOption: "Not sure / general question",
      },
      message: {
        label: "How can support help?",
        hint: "If you are asking about a drive, describing what it is and what happened to it will get you a faster answer.",
      },
    },

    errors: {
      nameRequired: "Enter your name so support knows who is writing.",
      emailRequired: "Enter an email address so support can reply.",
      emailInvalid: "That does not look like an email address.",
      messageTooShort: "Add a little more detail — at least a sentence.",
    },

    submit: "Compose message",
    submitting: "Opening your email client",
    submitNote: "Opens a prefilled draft in your email client.",

    /** Subject and body assembled for the mailto hand-off. */
    mail: {
      subjectPrefix: "Zilkee support — ",
      subjectFallback: "General question",
      labels: {
        name: "Name",
        email: "Email",
        product: "Product",
        productFallback: "Not specified",
      },
    },

    /** Shown after the mailto hand-off. */
    success: {
      heading: "Your email client should have opened",
      bodyBefore: "Your details were placed into a draft addressed to ",
      bodyAfter: ". If nothing opened, write to that address directly.",
      back: "Back to the form",
    },
  },

  details: {
    heading: "Details",
    email: { label: "Email" },
    responseTime: {
      label: "Response time",
      value: company.supportHours,
    },
    phone: {
      label: "Phone",
      value: company.supportPhone ?? "",
    },
    location: {
      label: "Location",
      value: company.location,
    },
    aside: {
      heading: "If your drive clicks or grinds",
      body: "That means physical damage, and no converter or software will help. Turn it off — running it further makes recovery harder — and ask support to point you to a specialist recovery lab.",
    },
  },
} as const;
