import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { terms } from "@content/legal/terms";
import { seo } from "@content/seo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.pages.terms);

export default function TermsPage() {
  return <LegalPage content={terms} seo={seo.pages.terms} />;
}
