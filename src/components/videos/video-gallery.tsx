"use client";

import { VideoCard } from "./video-card";
import { videoGalleryCopy } from "@content/videos";
import { interpolate } from "@/lib/interpolate";
import type { VideoTestimonial } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Testimonial grid.
 *
 * The product filter that used to sit here has been removed: Zilkee does
 * not publish which product each testimonial is about, and a filter
 * built on a guess would be worse than no filter.
 */
export function VideoGallery({
  videos,
  className,
}: {
  videos: VideoTestimonial[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-8", className)}>
      <p aria-live="polite" className="sr-only">
        {interpolate(videoGalleryCopy.resultCount, {
          shown: videos.length,
          total: videos.length,
        })}
      </p>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {videos.map((video) => (
          <li key={video.id} className="h-full">
            <VideoCard video={video} />
          </li>
        ))}
      </ul>
    </div>
  );
}
