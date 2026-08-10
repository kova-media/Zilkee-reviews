import * as React from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Reveal } from "@/components/motion/reveal";

type Tone = "canvas" | "panel" | "tint" | "ink";

const tones: Record<Tone, string> = {
  canvas: "bg-canvas",
  panel: "bg-panel",
  tint: "bg-tint",
  ink: "bg-ink-canvas text-white/70",
};

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  tone?: Tone;
  width?: React.ComponentProps<typeof Container>["width"];
  /** Renders a hairline above the section instead of a tone change. */
  divided?: boolean;
  containerClassName?: string;
}

/**
 * Vertical rhythm for the whole site. Spacing is set once here so
 * sections cannot drift apart from each other.
 */
export function Section({
  tone = "canvas",
  width,
  divided = false,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "py-16 sm:py-20 lg:py-28",
        tones[tone],
        divided && "border-t border-line",
        className,
      )}
      {...props}
    >
      <Container width={width} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}

interface SectionHeaderProps {
  /** Small uppercase label above the heading. */
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: "left" | "center";
  /** Heading level, so pages keep a correct outline. */
  as?: "h2" | "h3";
  className?: string;
  children?: React.ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = "center",
  as: Heading = "h2",
  className,
  children,
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <Reveal
      className={cn(
        "flex flex-col",
        centered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
          {eyebrow}
        </p>
      ) : null}
      <Heading className="text-h2">{title}</Heading>
      {lede ? (
        <div
          className={cn(
            "mt-4 text-lede text-body",
            centered ? "measure mx-auto" : "measure",
          )}
        >
          {lede}
        </div>
      ) : null}
      {children}
    </Reveal>
  );
}
