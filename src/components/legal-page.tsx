import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { Prose } from "@/components/prose";
import { ProvenanceNote } from "@/components/provenance";
import { RichText } from "@/components/rich-text";
import { Section } from "@/components/layout/section";

import { breadcrumbs } from "@content/ui";
import type { LegalPageContent, PageSeo } from "@content/types";
import { breadcrumbSchema, buildGraph, webPageSchema } from "@/lib/schema";

/**
 * One renderer for privacy, terms and accessibility.
 *
 * The three pages differ only in their content, so they share this shell
 * rather than each repeating the same header, prose wrapper and schema
 * wiring. Their prose is authored as `RichBlock[]` in `content/legal/`.
 */
export function LegalPage({
  content,
  seo,
}: {
  content: LegalPageContent;
  seo: PageSeo;
}) {
  const graph = buildGraph([
    webPageSchema({
      path: seo.path,
      name: seo.title,
      description: seo.description,
    }),
    breadcrumbSchema([
      { name: breadcrumbs.home, path: "/" },
      { name: content.intro.breadcrumbLabel, path: seo.path },
    ]),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={content.intro.eyebrow}
        title={content.intro.title}
        crumbs={[
          { label: breadcrumbs.home, href: "/" },
          { label: content.intro.breadcrumbLabel },
        ]}
        lede={content.intro.lede}
      />

      <Section width="narrow">
        {content.notice ? (
          <ProvenanceNote
            provenance={content.notice.provenance}
            className="mb-10"
          >
            {content.notice.text}
          </ProvenanceNote>
        ) : null}

        <Prose>
          <RichText blocks={content.blocks} />
        </Prose>
      </Section>

      <JsonLd graph={graph} />
    </>
  );
}
