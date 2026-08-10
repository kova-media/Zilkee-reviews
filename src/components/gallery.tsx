import Image from "next/image";
import Link from "next/link";

import { galleryCopy } from "@content/gallery";
import type { GalleryPhoto } from "@/lib/gallery";
import { cn } from "@/lib/utils";

/**
 * CSS-columns masonry over the real customer photographs.
 *
 * Each tile keeps its source aspect ratio — these are phone photographs
 * of hardware on desks and carpets, in every shape from 208×340 to
 * 1600×2133, and cropping them to a uniform grid would make a genuine
 * body of evidence look art-directed. Every tile links to the review it
 * was attached to.
 */
export function Gallery({
  items,
  className,
}: {
  items: GalleryPhoto[];
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "columns-2 gap-4 md:columns-3 lg:columns-4 [&>li]:mb-4 [&>li]:break-inside-avoid",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.id}>
          <Link
            href={`/reviews/${item.reviewSlug}`}
            className="group block overflow-hidden rounded-[var(--radius-card)]"
          >
            <figure>
              <span className="block overflow-hidden rounded-[var(--radius-card)] border border-line bg-soft">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 45vw"
                  className="h-auto w-full transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.02]"
                />
              </span>
              <figcaption className="mt-2 flex items-center justify-between gap-2 px-1 text-xs leading-snug text-muted transition-colors duration-300 group-hover:text-body">
                <span className="truncate">{item.caption}</span>
                <span className="shrink-0 text-faint group-hover:text-brand-ink">
                  {galleryCopy.viewReview}
                </span>
              </figcaption>
            </figure>
          </Link>
        </li>
      ))}
    </ul>
  );
}
