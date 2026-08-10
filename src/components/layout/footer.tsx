import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { Container } from "./container";
import { Logo } from "./logo";
import { company } from "@content/company";
import { footer } from "@content/footer";
import { interpolate } from "@/lib/interpolate";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-panel">
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:py-20">
          <div>
            <Logo />
            <p className="measure-tight mt-5 text-sm text-body">
              {footer.tagline}
            </p>

            <ul className="mt-6 flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-muted"
                />
                <a
                  href={`mailto:${company.supportEmail}`}
                  className="text-body underline-offset-4 hover:text-ink hover:underline"
                >
                  {company.supportEmail}
                </a>
              </li>
              {company.supportPhone ? (
                <li className="flex items-start gap-2.5">
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-muted"
                  />
                  <a
                    href={`tel:${company.supportPhone.replace(/[^0-9+]/g, "")}`}
                    className="text-body underline-offset-4 hover:text-ink hover:underline"
                  >
                    {company.supportPhone}
                  </a>
                </li>
              ) : null}
              <li className="flex items-start gap-2.5">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-muted"
                />
                <span className="text-body">{company.location}</span>
              </li>
            </ul>
          </div>

          {footer.columns.map((column) => (
            <nav key={column.heading} aria-label={column.ariaLabel}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                {column.heading}
              </h2>
              <ul className="mt-5 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        rel="noopener"
                        className="text-sm text-body underline-offset-4 transition-colors hover:text-ink hover:underline"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-body underline-offset-4 transition-colors hover:text-ink hover:underline"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Ownership disclosure. Given its own band rather than buried in
            the small print, because a trust site that hides who pays for
            it has already lost the argument. */}
        <div className="border-t border-line py-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
            {company.ownership.heading}
          </h2>
          <p className="measure mt-3 text-sm text-body">
            {company.ownership.long}
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            {interpolate(footer.copyright, { year })}
          </p>
          <p className="text-sm text-muted">
            {footer.platformCredit.prefix}{" "}
            <a
              href={company.reviewPlatform.url}
              rel="noopener nofollow"
              className="underline underline-offset-4 hover:text-ink"
            >
              {footer.platformCredit.linkLabel}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
