import { ImageResponse } from "next/og";


import { seo } from "@content/seo";
import { wordmark } from "@content/navigation";
import { positiveShare, reviewSummary } from "@/lib/reviews";
import { interpolate } from "@/lib/interpolate";

// No edge runtime: this card is identical on every request, so it is
// generated once at build time rather than rendered on demand.
export const alt = seo.openGraph.imageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Generated at build time. The figures come from the same source as the
 * page, so the share card cannot drift away from what the site says.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "#030712",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#40ac12",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            Z
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 700,
              color: "#030712",
            }}
          >
            {wordmark.strong}
            <span style={{ color: "#6a7282", fontWeight: 500 }}>
              {wordmark.light}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              color: "#030712",
              letterSpacing: -2,
              lineHeight: 1.05,
              maxWidth: 900,
            }}
          >
            {seo.openGraph.card.headline}
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 28,
              color: "#4a5565",
              maxWidth: 820,
              lineHeight: 1.4,
            }}
          >
            {interpolate(seo.openGraph.card.description, {
              oneStar: reviewSummary.distribution[1],
            })}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 48,
            borderTop: "1px solid #e5e7eb",
            paddingTop: 32,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 44, fontWeight: 700, color: "#030712" }}>
              {reviewSummary.average.toFixed(2)}
            </div>
            <div style={{ fontSize: 22, color: "#6a7282" }}>
              {interpolate(seo.openGraph.card.averageLabel, {
                total: reviewSummary.total,
              })}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 44, fontWeight: 700, color: "#030712" }}>
              {`${positiveShare}%`}
            </div>
            <div style={{ fontSize: 22, color: "#6a7282" }}>
              {seo.openGraph.card.positiveLabel}
            </div>
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontSize: 22,
              color: "#6a7282",
            }}
          >
            {seo.openGraph.card.platformCredit}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
