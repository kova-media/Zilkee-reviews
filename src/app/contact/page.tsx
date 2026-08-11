import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";

import { company } from "@content/company";
import { contact } from "@content/contact";
import { seo } from "@content/seo";
import { breadcrumbs } from "@content/ui";
import { pageMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  buildGraph,
  organizationSchema,
  webPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = pageMetadata(seo.pages.contact);

const { details } = contact;

export default function ContactPage() {
  const graph = buildGraph([
    webPageSchema({
      path: seo.pages.contact.path,
      name: seo.pages.contact.title,
      description: seo.pages.contact.description,
    }),
    breadcrumbSchema([
      { name: breadcrumbs.home, path: "/" },
      { name: contact.intro.breadcrumbLabel, path: "/contact" },
    ]),
    organizationSchema(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={contact.intro.eyebrow}
        title={contact.intro.title}
        crumbs={[
          { label: breadcrumbs.home, href: "/" },
          { label: contact.intro.breadcrumbLabel },
        ]}
        lede={contact.intro.lede}
      />

      <Section>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-20">
          <Reveal>
            <h2 className="text-h3">{contact.form.heading}</h2>
            <p className="measure mt-3 text-body">{contact.form.lede}</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="rounded-[var(--radius-panel)] border border-line bg-panel p-7">
              <h2 className="text-h3">{details.heading}</h2>

              <dl className="mt-6 flex flex-col gap-6">
                <div className="flex gap-3">
                  <Mail
                    aria-hidden="true"
                    className="mt-0.5 size-[1.125rem] shrink-0 text-muted"
                  />
                  <div>
                    <dt className="text-sm font-semibold text-ink">
                      {details.email.label}
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${company.supportEmail}`}
                        className="text-body underline underline-offset-4 hover:text-ink"
                      >
                        {company.supportEmail}
                      </a>
                    </dd>
                  </div>
                </div>

                {/* The two ways to reach support sit together, ahead of
                    the reply time that applies to both. */}
                <div className="flex gap-3">
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 size-[1.125rem] shrink-0 text-muted"
                  />
                  <div>
                    <dt className="text-sm font-semibold text-ink">
                      {details.phone.label}
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:${details.phone.value.replace(/[^0-9+]/g, "")}`}
                        className="text-body underline underline-offset-4 hover:text-ink"
                      >
                        {details.phone.value}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock
                    aria-hidden="true"
                    className="mt-0.5 size-[1.125rem] shrink-0 text-muted"
                  />
                  <div>
                    <dt className="text-sm font-semibold text-ink">
                      {details.responseTime.label}
                    </dt>
                    <dd className="mt-1 text-body">
                      {details.responseTime.value}
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 size-[1.125rem] shrink-0 text-muted"
                  />
                  <div>
                    <dt className="text-sm font-semibold text-ink">
                      {details.location.label}
                    </dt>
                    <dd className="mt-1 text-body">{details.location.value}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 border-t border-line pt-6">
                <h3 className="text-sm font-semibold text-ink">
                  {details.aside.heading}
                </h3>
                <p className="mt-2 text-sm text-muted">{details.aside.body}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <JsonLd graph={graph} />
    </>
  );
}
