import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { ProvenanceNote } from "@/components/provenance";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { VideoGallery } from "@/components/videos/video-gallery";

import { videosPage } from "@content/pages";
import { seo } from "@content/seo";
import { breadcrumbs } from "@content/ui";
import { featuredVideos, videos } from "@/lib/videos";
import { interpolate } from "@/lib/interpolate";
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
        lede={interpolate(videosPage.intro.lede ?? "", {
          count: featuredVideos.length,
        })}
      />

      <Section>
        <Reveal className="mx-auto mb-10 max-w-2xl">
          <ProvenanceNote>
            {interpolate(videosPage.notice, { count: videos.length })}
          </ProvenanceNote>
        </Reveal>

        <Reveal>
          <h2 className="sr-only">{videosPage.galleryHeading}</h2>
          <VideoGallery videos={videos} />
        </Reveal>
      </Section>

      <JsonLd graph={graph} />
    </>
  );
}
