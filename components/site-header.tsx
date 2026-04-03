"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useState } from "react";
import { mainNavItems, wpPluginUrl } from "@/lib/site-nav";

/** Même libellé et même style de base que le CTA desktop (pas de « WP.org »). */
const downloadButtonClassName =
  "inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground shadow-brand-soft transition hover:bg-brand-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-foreground/25 focus-visible:ring-offset-2 touch-manipulation";

const navLinkClassName =
  "rounded-lg px-2.5 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-2 lg:px-3";

const mobilePanelLinkClassName =
  "flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium text-zinc-900 transition hover:bg-zinc-50 active:bg-zinc-100";

function IconMenu({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  );
}

function IconClose({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuPanelId = useId();

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeMenu();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      {menuOpen ? (
        <div
          className="fixed inset-0 z-[45] bg-zinc-950/40 lg:hidden"
          aria-hidden
          onClick={closeMenu}
        />
      ) : null}

      <div className="relative z-50 mx-auto flex max-w-content items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6 sm:py-3.5">
        <Link
          href="/"
          className="flex min-w-0 shrink items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-2"
          onClick={closeMenu}
        >
          <Image
            src="/logo.svg"
            alt="Chariow Paywall"
            width={200}
            height={51}
            className="h-7 w-auto max-w-[min(100%,11rem)] sm:h-8 sm:max-w-none"
            priority
          />
        </Link>

        {/* Desktop (lg+) : navigation complète + CTA */}
        <nav
          className="hidden items-center gap-1 lg:flex lg:gap-1.5"
          aria-label="Navigation principale"
        >
          {mainNavItems.map((item) => (
            <Link key={item.href} href={item.href} className={navLinkClassName}>
              {item.label}
            </Link>
          ))}
          <a
            href={wpPluginUrl}
            className={`${downloadButtonClassName} ml-1`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Télécharger
          </a>
        </nav>

        {/* Mobile & tablette (< lg) : CTA identique + menu hamburger */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <a
            href={wpPluginUrl}
            className={downloadButtonClassName}
            target="_blank"
            rel="noopener noreferrer"
          >
            Télécharger
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-zinc-800 transition hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-2 touch-manipulation"
            aria-expanded={menuOpen}
            aria-controls={menuPanelId}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu de navigation"}
            onClick={toggleMenu}
          >
            {menuOpen ? (
              <IconClose className="h-6 w-6" />
            ) : (
              <IconMenu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Panneau mobile / tablette */}
      {menuOpen ? (
        <div
          id={menuPanelId}
          className="relative z-50 border-t border-zinc-100 bg-white shadow-lg lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation du site"
        >
          <nav className="mx-auto max-w-content px-4 py-3 sm:px-6" aria-label="Navigation principale">
            <ul className="flex flex-col gap-0.5 pb-4">
              {mainNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={mobilePanelLinkClassName}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
