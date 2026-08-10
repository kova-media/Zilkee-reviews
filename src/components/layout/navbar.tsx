"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "./container";
import { Logo } from "./logo";
import { navigation } from "@content/navigation";
import { cn } from "@/lib/utils";

/**
 * Transparent over the hero, then a blurred, hairlined bar once the page
 * scrolls. The scroll listener is passive and only flips a boolean, so it
 * never becomes a scroll-jank source.
 *
 * All labels and destinations come from `content/navigation.ts`.
 */
export function Navbar() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the panel on navigation.
  React.useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock the background while the mobile panel is open.
  React.useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  // Escape closes the panel.
  React.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ease-[var(--ease-out-soft)]",
        scrolled || menuOpen
          ? "border-b border-line bg-canvas/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-6 lg:h-20">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg"
            aria-label={navigation.homeLinkLabel}
          >
            <Logo />
          </Link>

          <nav aria-label={navigation.primaryLabel} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors",
                      isActive(item.href)
                        ? "text-ink"
                        : "text-body hover:text-ink",
                    )}
                  >
                    {item.label}
                    {isActive(item.href) ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-ink"
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                      />
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden lg:block">
            <Button asChild size="sm" variant="secondary">
              <a href={navigation.action.href} rel="noopener">
                {navigation.action.label}
              </a>
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="-mr-2 flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-soft lg:hidden"
          >
            <span className="sr-only">
              {menuOpen ? navigation.closeMenuLabel : navigation.openMenuLabel}
            </span>
            {menuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-line bg-canvas lg:hidden"
          >
            <Container>
              <nav aria-label={navigation.mobileLabel} className="py-4">
                <ul className="flex flex-col">
                  {navigation.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between border-b border-line py-4 text-lg font-medium transition-colors",
                          isActive(item.href)
                            ? "text-ink"
                            : "text-body hover:text-ink",
                        )}
                      >
                        {item.label}
                        {isActive(item.href) ? (
                          <span className="size-1.5 rounded-full bg-brand" />
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="secondary" className="mt-5 w-full">
                  <a href={navigation.mobileAction.href} rel="noopener">
                    {navigation.mobileAction.label}
                  </a>
                </Button>
              </nav>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
