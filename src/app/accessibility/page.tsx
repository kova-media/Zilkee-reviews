import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { accessibility } from "@content/legal/accessibility";
import { seo } from "@content/seo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.pages.accessibility);

export default function AccessibilityPage() {
  return <LegalPage content={accessibility} seo={seo.pages.accessibility} />;
}
