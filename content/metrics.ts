import type { TrustMetric } from "./types";

/**
 * Trust metrics.
 *
 * `value` supports `{average}`, `{total}` and `{positiveShare}` tokens,
 * substituted at render time from the review summary so the three real
 * figures can never drift from the data they are drawn from.
 *
 * Only three of these six have a number behind them, and those three
 * all derive from the same Judge.me export. The rest are published with
 * their figure withheld and the reason stated, because the alternative —
 * a confident number nobody can source — is precisely what a sceptical
 * reader is checking for.
 *
 * The guarantee and warranty entries are `unverified` rather than
 * `placeholder`: the claims exist on the storefront today, but the trust
 * audit found them contradicted by the published refund policy (a
 * "lifetime" guarantee against a stated 90-day window, and an exclusion
 * for discounted items that reads as excluding every unit ever sold).
 * They must not be restated here until that is resolved.
 */

export const trustMetrics: TrustMetric[] = [
  {
    id: "average-rating",
    label: "Average rating",
    value: "{average}",
    detail: "Across {total} reviews collected by Judge.me.",
    icon: "star",
    provenance: "supplied",
  },
  {
    id: "positive-share",
    label: "Rated 4 stars or higher",
    value: "{positiveShare}%",
    detail:
      "The remaining share is published in full in the distribution above, including every one-star rating.",
    icon: "star",
    provenance: "supplied",
  },
  {
    id: "reviews-collected",
    label: "Reviews collected",
    value: "{total}",
    detail:
      "Collected by Judge.me, a third-party platform, and published unfiltered.",
    icon: "shield",
    provenance: "supplied",
  },
  {
    id: "money-back",
    label: "Money-back guarantee",
    value: null,
    detail:
      "The storefront advertises a money-back guarantee, but the published refund policy states different terms.",
    icon: "lock",
    provenance: "unverified",
    note: "No figure is shown here until the guarantee and the refund policy state the same thing. Ask support for the terms that apply to your order before you buy.",
  },
  {
    id: "warranty",
    label: "Warranty",
    value: null,
    detail:
      "Replacement is arranged for hardware that arrives damaged or stops working. The covered period is not yet published.",
    icon: "wrench",
    provenance: "unverified",
    note: "Awaiting a confirmed warranty period. Until one is published, treat any stated length as unconfirmed.",
  },
  {
    id: "support-response",
    label: "Support response time",
    value: null,
    detail:
      "Support is by email. The stated target is a reply within 24 hours on business days.",
    icon: "mail",
    provenance: "unverified",
    note: "That is a target, not a measured average. No response-time data has been published, so no figure is claimed here.",
  },
  {
    id: "years-in-business",
    label: "Years in business",
    value: null,
    detail:
      "Zilkee operates from Saint Marys, Kansas. The founding date has not been published.",
    icon: "building",
    provenance: "placeholder",
    note: "Awaiting a confirmed founding date and legal entity name.",
  },
];

/**
 * Shown beneath the metric grid. States the rule the grid follows so a
 * reader does not have to infer it from the badges.
 */
export const metricsDisclosure =
  "Figures are shown only where there is a source behind them. Where a number has not been published or cannot yet be stood behind, the card says so instead of estimating.";
