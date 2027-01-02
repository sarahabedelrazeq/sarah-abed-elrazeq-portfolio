"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import type { NavItem } from "@/types/content";
import { ThemeToggle } from "./ThemeToggle";

interface SiteHeaderProps {
  name: string;
  navItems: readonly NavItem[];
  cvPath: string;
  cvFileName: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const menuVariants: Variants = {
  closed: { clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.45, ease: [0.65, 0, 0.35, 1] } },
  open: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0.55, ease: [0.65, 0, 0.35, 1], when: "beforeChildren", staggerChildren: 0.05 },
  },
};

const menuItemVariants: Variants = {
  closed: { opacity: 0, y: 16, transition: { duration: 0.2 } },
  open: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

/** Thin accent bar showing reading progress through the page. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
  return (
    <motion.span
      aria-hidden="true"
      className="absolute inset-x-0 -bottom-px block h-px origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}

/** Share of the viewport height a section's top must pass to become active. */
const ACTIVE_LINE = 0.4;

/**
 * Tracks which section is being read to highlight its nav link: the last one
 * whose top has passed the active line, or the final one at the page end.
 */
function useActiveSection(navItems: readonly NavItem[]): string {
  const [active, setActive] = useState(navItems[0]?.id ?? "");

  useEffect(() => {
    const update = () => {
      const { scrollHeight } = document.documentElement;
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2;
      const line = window.innerHeight * ACTIVE_LINE;

      const current = navItems.findLast(({ id }) => {
        const section = document.getElementById(id);
        return section !== null && (atEnd || section.getBoundingClientRect().top <= line);
      });
      if (current) setActive(current.id);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [navItems]);

  return active;
}

export function SiteHeader({ name, navItems, cvPath, cvFileName }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const active = useActiveSection(navItems);

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scrolling and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // Close the menu if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const [first, ...rest] = name.split(" ");

  return (
    <header
      className={`header-enter sticky top-0 z-40 transition-[background-color,border-color] duration-300 ${
        open
          ? // No backdrop-filter while open: it would become the containing block for the fixed menu.
            "border-b border-rule bg-paper"
          : scrolled
            ? "border-b border-rule bg-paper/90 backdrop-blur-md supports-[backdrop-filter]:bg-paper/75"
            : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-8">
        <a
          href="#home"
          className="group/brand inline-flex items-center gap-2.5 text-xl tracking-[-0.01em]"
          aria-label={`${name}, back to top`}
          onClick={() => setOpen(false)}
        >
          <Logo size={34} className="shrink-0 text-accent dark:text-white" />
          <span>
            <span className="font-bold">{first}</span>{" "}
            <span className="font-normal transition-colors duration-300 group-hover/brand:text-accent-text">
              {rest.join(" ")}
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`group/nav relative isolate rounded-full px-3 py-2 text-sm transition-colors duration-300 ${
                      isActive ? "text-ink" : "text-ink-subtle hover:text-ink"
                    }`}
                  >
                    {/* Hover pill */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 scale-90 rounded-full bg-ink/5 opacity-0 transition-[opacity,scale] duration-300 group-hover/nav:scale-100 group-hover/nav:opacity-100"
                    />
                    {item.label}
                    {/* Active indicator glides between links via a shared layout id */}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-indicator"
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-px h-px bg-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={cvPath}
            download={cvFileName}
            className="group/cv hidden min-h-10 items-center gap-2 rounded-full border border-rule-strong px-4 text-sm font-medium transition-[background-color,border-color,scale] duration-300 hover:border-ink hover:bg-paper-raised active:scale-[0.96] sm:inline-flex"
          >
            <ArrowDownToLine
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover/cv:translate-y-0.5"
            />
            Download CV
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="relative inline-flex size-11 items-center justify-center overflow-hidden rounded-full border border-rule-strong transition-[border-color,scale] duration-300 hover:border-ink active:scale-90 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={open ? "close" : "open"}
                className="inline-flex"
                initial={{ rotate: open ? -90 : 90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: open ? 90 : -90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2, ease: EASE }}
              >
                {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {open ? null : <ScrollProgress />}

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-paper lg:hidden"
            variants={reduceMotion ? undefined : menuVariants}
            initial={reduceMotion ? false : "closed"}
            animate="open"
            exit={reduceMotion ? undefined : "closed"}
          >
            <div className="flex min-h-full flex-col px-4 pt-6 pb-10 sm:px-8">
              <ol className="border-t border-rule">
                {navItems.map((item, index) => (
                  <motion.li key={item.id} className="border-b border-rule" variants={menuItemVariants}>
                    <a
                      href={`#${item.id}`}
                      aria-current={active === item.id ? "true" : undefined}
                      className={`flex items-baseline gap-4 py-4 text-3xl font-bold tracking-[-0.01em] transition-[color,translate] duration-300 active:translate-x-1 ${
                        active === item.id ? "text-accent-text" : ""
                      }`}
                      onClick={() => close(false)}
                    >
                      <span className="text-xs text-accent-text">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ol>

              <motion.a
                variants={menuItemVariants}
                href={cvPath}
                download={cvFileName}
                className="mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-on-accent"
              >
                <ArrowDownToLine size={16} aria-hidden="true" />
                Download CV
              </motion.a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
