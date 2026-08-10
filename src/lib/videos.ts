import { videos } from "@content/videos";
import type { VideoTestimonial } from "@/lib/types";

/** Lookups over the testimonial set. Data lives in the content layer. */

/** Real recordings only — used where a page presents a customer voice. */
export const featuredVideos: VideoTestimonial[] = videos.filter(
  (video) => video.provenance === "supplied",
);

export function getVideoBySlug(slug: string): VideoTestimonial | undefined {
  return videos.find((video) => video.slug === slug);
}

export function getVideoById(id: string): VideoTestimonial | undefined {
  return videos.find((video) => video.id === id);
}

export { videos };
