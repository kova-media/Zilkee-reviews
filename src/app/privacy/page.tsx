import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { privacy } from "@content/legal/privacy";
import { seo } from "@content/seo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.pages.privacy);

export default function PrivacyPage() {
  return <LegalPage content={privacy} seo={seo.pages.privacy} />;
}
