"use client";

import * as React from "react";
import Image from "next/image";
import { Play } from "lucide-react";

import { videoCardCopy } from "@content/videos";
import { interpolate } from "@/lib/interpolate";
import type { VideoTestimonial } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Detail-page player. Same click-to-load behaviour as the card, and the
 * same vertical frame the testimonials were filmed in — constrained to a
 * readable column width rather than stretched across the page.
 */
export function VideoPlayer({
  video,
  className,
}: {
  video: VideoTestimonial;
  className?: string;
}) {
  const [playing, setPlaying] = React.useState(false);

  return (
    <div
      className={cn(
        "relative mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-[var(--radius-panel)] bg-ink-canvas",
        className,
      )}
    >
      {playing ? (
        <video
          className="size-full object-contain"
          controls
          autoPlay
          playsInline
          preload="metadata"
          /* Holds the frame the visitor clicked while the stream opens. */
          poster={video.poster?.src}
          aria-label={interpolate(videoCardCopy.playerLabel, {
            author: video.author,
          })}
        >
          <source src={video.src} type="video/mp4" />
          {videoCardCopy.unsupported}
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex size-full items-center justify-center bg-gradient-to-br from-ink-canvas via-[#12181f] to-[#0d1218]"
        >
          {video.poster ? (
            /* A real frame from this recording. Decorative here: the
               button's accessible name already names the customer. */
            <Image
              src={video.poster.src}
              alt=""
              fill
              priority
              sizes="(min-width: 640px) 24rem, 100vw"
              className="object-cover"
            />
          ) : null}
          <span className="sr-only">
            {interpolate(videoCardCopy.playLabel, { author: video.author })}
          </span>
          <span
            aria-hidden="true"
            className="relative flex size-20 items-center justify-center rounded-full bg-white/95 shadow-[var(--shadow-lift)] transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:scale-105"
          >
            <Play className="ml-1 size-8 fill-ink text-ink" />
          </span>
        </button>
      )}
    </div>
  );
}
