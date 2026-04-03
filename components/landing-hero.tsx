import Link from "next/link";
import { landingHero } from "@/lib/landing-content";
import { wpPluginUrl } from "@/lib/site-nav";

export function LandingHero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-200/70 bg-zinc-50/40">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,204,0,0.045),transparent_52%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-soft opacity-[0.2]"
        aria-hidden
      />
      <div className="relative mx-auto w-full min-w-0 max-w-3xl px-4 text-center sm:px-6 ds-section-y-xl">
        <p className="ds-badge mb-6 sm:mb-8">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
          {landingHero.kicker}
        </p>
        <h1 className="ds-heading-hero">
          {landingHero.title}
        </h1>
        <p className="ds-lead mx-auto mt-6 max-w-2xl text-base sm:mt-8 sm:text-lg">
          {landingHero.description}
        </p>
        <div className="mt-8 flex w-full max-w-md flex-col items-stretch gap-4 sm:mx-auto sm:mt-10 sm:max-w-none sm:items-center">
          <a
            href={wpPluginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full min-w-0 items-center justify-center rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground shadow-brand-soft transition hover:bg-brand-muted touch-manipulation sm:w-auto sm:min-w-[16rem] sm:px-8"
          >
            {landingHero.ctaPrimary}
          </a>
          <Link
            href="/documentation"
            className="ds-link-muted py-1 text-center text-sm touch-manipulation sm:py-0"
          >
            {landingHero.ctaSecondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
