"use client";

import * as React from "react";
import Image from "next/image";
import { Play, Video as VideoIcon } from "lucide-react";

import { videoCardCopy } from "@content/videos";
import { interpolate } from "@/lib/interpolate";
import type { VideoTestimonial } from "@/lib/types";
import { cn } from "@/lib/utils";

interface VideoCardProps {
  video: VideoTestimonial;
  headingLevel?: "h3" | "h4";
  className?: string;
}

/**
 * Click-to-load player.
 *
 * The video element mounts only once the visitor presses play, so a grid
 * of testimonials costs nothing until one is watched — which matters
 * here, because these files run 8–168 MB. It also keeps the privacy
 * position true: no request reaches Zilkee's CDN on page load.
 *
 * The resting state is a real frame from the recording — Zilkee ships no
 * poster of its own, so each still is lifted from the video it plays.
 * The image is a static asset, so showing it costs nothing against the
 * CDN and the click-to-load position holds.
 */
export function VideoCard({
  video,
  headingLevel: Heading = "h3",
  className,
}: VideoCardProps) {
  const [playing, setPlaying] = React.useState(false);

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[var(--radius-panel)] border border-line bg-canvas transition-[border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[var(--shadow-lift)]",
        className,
      )}
    >
      {/* Every Zilkee testimonial is filmed vertically. */}
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-ink-canvas">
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
            className="absolute inset-0 flex size-full items-center justify-center bg-gradient-to-br from-ink-canvas via-[#12181f] to-[#0d1218]"
          >
            {video.poster ? (
              /* Decorative: the button's accessible name already carries
                 the customer's name, and the heading below repeats it. */
              <Image
                src={video.poster.src}
                alt=""
                fill
                sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                className="object-cover transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
              />
            ) : null}
            <span className="sr-only">
              {interpolate(videoCardCopy.playLabel, { author: video.author })}
            </span>
            <span
              aria-hidden="true"
              className="relative flex size-16 items-center justify-center rounded-full bg-white/95 shadow-[var(--shadow-lift)] transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:scale-105"
            >
              <Play className="ml-0.5 size-6 fill-ink text-ink" />
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 text-sm font-medium text-white"
            >
              <VideoIcon className="size-4" />
              {video.author}
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-[1.0625rem] font-semibold leading-snug text-ink">
          {video.title}
        </Heading>
        <p className="mt-1 text-sm text-muted">{video.role}</p>
      </div>
    </article>
  );
}
