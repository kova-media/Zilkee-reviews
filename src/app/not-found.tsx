import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { notFound } from "@content/ui";

export default function NotFound() {
  return (
    <Container width="narrow">
      <div className="flex min-h-[70vh] flex-col items-start justify-center py-32">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
          {notFound.code}
        </p>
        <h1 className="mt-4 text-h1">{notFound.title}</h1>
        <p className="measure mt-5 text-lede text-body">{notFound.lede}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={notFound.primaryCta.href}>
              {notFound.primaryCta.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href={notFound.secondaryCta.href}>
              {notFound.secondaryCta.label}
            </Link>
          </Button>
        </div>
      </div>
    </Container>
  );
}
