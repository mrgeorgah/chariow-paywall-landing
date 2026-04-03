"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const focusRingPrimary =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-2";

const focusRingSecondary =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/60 focus-visible:ring-offset-2";

function mergeClasses(...parts: (string | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

/** Bouton primaire (jaune), rangée bas de page : doc, fonctionnalités, etc. */
export const siteCtaRowPrimaryClass = mergeClasses(
  "inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-brand-soft transition hover:bg-brand-muted",
  focusRingPrimary,
);

/** Bouton secondaire (contour), même contexte. */
export const siteCtaRowSecondaryClass = mergeClasses(
  "inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-800 shadow-sm transition hover:bg-zinc-50",
  focusRingSecondary,
);

/** CTA primaire pleine largeur (sidebar documentation). */
const siteCtaSidebarPrimaryClass = mergeClasses(
  "mt-5 flex w-full items-center justify-center rounded-full bg-brand px-3 py-2.5 text-center text-sm font-semibold text-brand-foreground shadow-brand-soft transition hover:bg-brand-muted",
  focusRingPrimary,
);

type SiteCtaRowProps = {
  children: ReactNode;
  /** Bandeau blanc avec bordure haute (ex. fin de page documentation). */
  withTopBorder?: boolean;
};

/** Conteneur centré : grille de CTA en bas de page intérieure. */
export function SiteCtaRow({ children, withTopBorder }: SiteCtaRowProps) {
  const inner = (
    <div className="mx-auto max-w-content px-4 sm:px-6 ds-section-y-tight">
      <div className="flex flex-wrap items-center justify-center gap-4">{children}</div>
    </div>
  );
  if (withTopBorder) {
    return <div className="border-t border-zinc-200/80 bg-white">{inner}</div>;
  }
  return inner;
}

type PrimaryLinkProps = ComponentProps<typeof Link> & {
  variant?: "row" | "sidebar";
};

export function SiteCtaPrimaryLink({
  className,
  variant = "row",
  ...props
}: PrimaryLinkProps) {
  const base =
    variant === "sidebar" ? siteCtaSidebarPrimaryClass : siteCtaRowPrimaryClass;
  return <Link className={mergeClasses(base, className)} {...props} />;
}

export function SiteCtaSecondaryLink({
  className,
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link className={mergeClasses(siteCtaRowSecondaryClass, className)} {...props} />
  );
}

export function SiteCtaSecondaryAnchor({
  className,
  ...props
}: ComponentProps<"a">) {
  return (
    <a className={mergeClasses(siteCtaRowSecondaryClass, className)} {...props} />
  );
}
