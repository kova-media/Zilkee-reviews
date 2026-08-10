import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { VideoPlayer } from "@/components/videos/video-player";

import { seo } from "@content/seo";
import { breadcrumbs } from "@content/ui";
import { videoCardCopy, videoDetailCopy } from "@content/videos";
import { getVideoBySlug, videos } from "@/lib/videos";
import { interpolate } from "@/lib/interpolate";
import { dynamicPageMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  buildGraph,
  videoSchema,
  webPageSchema,
} from "@/lib/schema";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return videos.map((video) => ({ slug: video.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const video = getVideoBySlug(slug);
  if (!video) return { title: seo.dynamic.videoNotFoundTitle };

  const description = interpolate(seo.dynamic.videoDescription, {
    author: video.author,
  });

  return dynamicPageMetadata({
    path: `/videos/${video.slug}`,
    title: video.title,
    description,
    indexable: true,
    ogType: "video.other",
  });
}

export default async function VideoDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const video = getVideoBySlug(slug);
  if (!video) notFound();

  const description = interpolate(seo.dynamic.videoDescription, {
    author: video.author,
  });

  const graph = buildGraph([
    webPageSchema({
      path: `/videos/${video.slug}`,
      name: video.title,
      description,
    }),
    breadcrumbSchema([
      { name: breadcrumbs.home, path: "/" },
      { name: breadcrumbs.videos, path: "/videos" },
      { name: video.title, path: `/videos/${video.slug}` },
    ]),
    videoSchema(video),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={videoDetailCopy.eyebrow}
        title={video.title}
        crumbs={[
          { label: breadcrumbs.home, href: "/" },
          { label: breadcrumbs.videos, href: "/videos" },
          { label: video.author },
        ]}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="text-sm text-muted">{video.role}</span>
          <span className="text-sm text-muted">
            {interpolate(videoCardCopy.publishedOnLabel, {
              places: video.publishedOn.join(" and "),
            })}
          </span>
        </div>
      </PageHeader>

      <Section width="narrow">
        <Reveal>
          <VideoPlayer video={video} />
        </Reveal>

        {/* Stated plainly rather than left as an empty section: no
            transcript exists for any of these recordings yet. */}
        <Reveal className="mt-12">
          <h2 className="text-h3">{videoDetailCopy.transcriptHeading}</h2>
          <p className="measure mt-4 flex items-start gap-2.5 text-body">
            <FileText
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-muted"
            />
            <span>{videoCardCopy.noTranscript}</span>
          </p>
        </Reveal>

        <div className="mt-14 border-t border-line pt-8">
          <Button asChild variant="secondary">
            <Link href="/videos">
              <ArrowLeft aria-hidden="true" />
              {videoDetailCopy.backToGallery}
            </Link>
          </Button>
        </div>
      </Section>

      <JsonLd graph={graph} />
    </>
  );
}
