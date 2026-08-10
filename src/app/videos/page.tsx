import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { VideoGallery } from "@/components/videos/video-gallery";

import { videosPage } from "@content/pages";
import { seo } from "@content/seo";
import { breadcrumbs } from "@content/ui";
import { videos } from "@/lib/videos";
import { pageMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  buildGraph,
  videoSchema,
  webPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = pageMetadata(seo.pages.videos);

export default function VideosPage() {
  const graph = buildGraph([
    webPageSchema({
      path: seo.pages.videos.path,
      name: seo.pages.videos.title,
      description: seo.pages.videos.description,
    }),
    breadcrumbSchema([
      { name: breadcrumbs.home, path: "/" },
      { name: breadcrumbs.videos, path: "/videos" },
    ]),
    ...videos.map(videoSchema),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={videosPage.intro.eyebrow}
        title={videosPage.intro.title}
        crumbs={[
          { label: breadcrumbs.home, href: "/" },
          { label: videosPage.intro.breadcrumbLabel },
        ]}
        lede={videosPage.intro.lede}
      />

      <Section>

        <Reveal>
          <h2 className="sr-only">{videosPage.galleryHeading}</h2>
          <VideoGallery videos={videos} />
        </Reveal>
      </Section>

      <JsonLd graph={graph} />
    </>
  );
}
