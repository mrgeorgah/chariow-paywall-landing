import type { ReactNode } from "react";

/**
 * En-tête de page intérieure : même fond dégradé, grille et largeur que la documentation
 * (cohérence visuelle entre Doc, Fonctionnalités, Support).
 */
export function PageHeroShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden border-b border-zinc-200/80 bg-gradient-to-b from-surface-page via-white to-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(24,24,27,0.04),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-soft opacity-[0.18]"
        aria-hidden
      />
      <div className="relative mx-auto w-full min-w-0 max-w-content px-4 sm:px-6 ds-section-y-tight">
        {children}
      </div>
    </div>
  );
}
