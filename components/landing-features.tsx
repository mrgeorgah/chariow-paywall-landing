import Link from "next/link";
import { Fragment } from "react";
import { FadeInOnScroll } from "@/components/fade-in-on-scroll";
import type { FonctionnaliteIcon } from "@/lib/fonctionnalites-content";
import {
  fonctionnalitesBlocks,
  fonctionnalitesItems,
} from "@/lib/fonctionnalites-content";
import { landingFeatureSummaries, landingFeatures } from "@/lib/landing-content";

/** Ordre en colonne unique : kicker G, F0 à F4, kicker D, F5 à F9. En md+ : order-none, ordre DOM (paires sur la même ligne). */
const FEATURE_MOBILE_ORDER = [
  "order-2 md:order-none",
  "order-3 md:order-none",
  "order-4 md:order-none",
  "order-5 md:order-none",
  "order-6 md:order-none",
  "order-8 md:order-none",
  "order-9 md:order-none",
  "order-10 md:order-none",
  "order-11 md:order-none",
  "order-12 md:order-none",
] as const;

function FeatureRow({
  Icon,
  title,
  description,
  className = "",
}: {
  Icon: FonctionnaliteIcon;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-start gap-3.5 sm:gap-4 ${className}`.trim()}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-zinc-900 shadow-sm ring-1 ring-brand/25 sm:h-12 sm:w-12">
        <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
      </div>
      <div className="min-w-0 flex-1 pt-0.5">
        <h3 className="ds-card-title">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
          {description}
        </p>
      </div>
    </div>
  );
}

export function LandingFeaturesSection() {
  return (
    <section id="features" className="bg-zinc-50/90 ds-section-y-xl">
      <FadeInOnScroll className="mx-auto w-full min-w-0 max-w-content px-4 sm:px-6">
        <div className="overflow-hidden rounded-card bg-white shadow-card ring-1 ring-zinc-200/90">
          <div className="flex min-w-0 flex-col lg:min-h-[min(100%,560px)] lg:flex-row">
            <aside className="relative flex flex-col justify-between gap-12 bg-zinc-900 px-8 py-12 sm:px-10 sm:py-14 lg:w-[min(100%,22rem)] xl:w-[min(100%,26rem)] lg:shrink-0">
              <div>
                <h2 className="text-2xl font-bold leading-[1.2] tracking-tight text-white sm:text-3xl">
                  {landingFeatures.titleLine1}
                  <span className="mt-2 block text-2xl font-semibold leading-[1.2] text-brand sm:text-3xl">
                    {landingFeatures.titleLine2Accent}
                  </span>
                </h2>
                <p className="mt-6 max-w-sm text-sm leading-relaxed text-zinc-400/95">
                  {landingFeatures.intro}
                </p>
              </div>
              <Link
                href="/fonctionnalites"
                className="inline-flex w-full items-center justify-center rounded-xl bg-brand px-5 py-3.5 text-center text-sm font-semibold text-brand-foreground shadow-brand-soft transition hover:bg-brand-muted sm:w-auto"
              >
                {landingFeatures.ctaFeatures}
              </Link>
            </aside>

            {/* Grille : en md+ chaque ligne aligne F_i et F_{i+5} ; en mobile, order-* réordonne en deux blocs. */}
            <div className="flex min-w-0 flex-1 flex-col justify-center bg-white px-4 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
              <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 md:gap-x-12 lg:gap-x-14 md:gap-y-6">
                <p className="ds-kicker order-1 md:order-none">
                  {landingFeatures.columnLeft}
                </p>
                <p className="ds-kicker order-7 md:order-none">
                  {landingFeatures.columnRight}
                </p>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Fragment key={fonctionnalitesBlocks[i]!.title}>
                    <FeatureRow
                      Icon={fonctionnalitesItems[i]!.Icon}
                      title={fonctionnalitesBlocks[i]!.title}
                      description={landingFeatureSummaries[i]!}
                      className={FEATURE_MOBILE_ORDER[i]!}
                    />
                    <FeatureRow
                      Icon={fonctionnalitesItems[i + 5]!.Icon}
                      title={fonctionnalitesBlocks[i + 5]!.title}
                      description={landingFeatureSummaries[i + 5]!}
                      className={FEATURE_MOBILE_ORDER[i + 5]!}
                    />
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FadeInOnScroll>
    </section>
  );
}
