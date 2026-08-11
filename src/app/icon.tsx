import { ImageResponse } from "next/og";

import {
  MONOGRAM_INK,
  MONOGRAM_MUTED,
  MONOGRAM_R,
  MONOGRAM_R_X,
  MONOGRAM_RATIO,
  MONOGRAM_VIEWBOX,
  MONOGRAM_Z,
} from "@/lib/monogram";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: the "ZR" monogram on a white square. */
const MARK_WIDTH = 50;

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          borderRadius: 12,
        }}
      >
        <svg
          width={MARK_WIDTH}
          height={MARK_WIDTH * MONOGRAM_RATIO}
          viewBox={MONOGRAM_VIEWBOX}
          fill="none"
        >
          <path d={MONOGRAM_Z} fill={MONOGRAM_INK} />
          <g transform={`translate(${MONOGRAM_R_X} 0)`}>
            <path d={MONOGRAM_R} fill={MONOGRAM_MUTED} fillRule="evenodd" />
          </g>
        </svg>
      </div>
    ),
    size,
  );
}
