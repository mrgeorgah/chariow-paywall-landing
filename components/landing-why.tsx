import { FadeInOnScroll } from "@/components/fade-in-on-scroll";
import { landingWhy } from "@/lib/landing-content";

/** Même taille / style que la section « Tout ce qu’il faut » (landing-features). */
const iconSvgClass = "h-5 w-5 sm:h-[22px] sm:w-[22px]";

const benefitIcons = [
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={iconSvgClass} aria-hidden>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={iconSvgClass} aria-hidden>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={iconSvgClass} aria-hidden>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>,
  <svg key="4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={iconSvgClass} aria-hidden>
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>,
];

/** Aligné sur FeatureRow : fond brand léger, pas de seconde carte pour le texte. */
const iconShellClass =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-zinc-900 shadow-sm ring-1 ring-brand/25 transition duration-300 ease-out group-hover:scale-[1.03] sm:h-12 sm:w-12";

export function LandingWhySection() {
  return (
    <section
      id="why"
      className="relative overflow-hidden border-b border-surface-divider/80 bg-surface-page ds-section-y-2xl"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_-15%,rgba(253,235,208,0.45),transparent_58%)]"
        aria-hidden
      />
      <FadeInOnScroll className="relative mx-auto max-w-content px-4 sm:px-6">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-start lg:gap-20">
          <div className="lg:col-span-5">
            <h2 className="ds-section-title-xl max-w-xl text-zinc-950 lg:text-[2.35rem] lg:leading-[1.12]">
              {landingWhy.titleLine1}
              <br />
              {landingWhy.titleLine2Before}
              <span className="font-semibold text-brand">{landingWhy.titleEm}</span>
              {landingWhy.titleLine2After}
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-zinc-600 sm:text-[17px]">
              {landingWhy.description}
            </p>
          </div>

          <ul className="flex list-none flex-col gap-6 lg:col-span-7">
            {landingWhy.blocks.map((b, i) => (
              <li
                key={b.num}
                className="group flex items-start gap-3.5 sm:gap-4"
              >
                <div className={iconShellClass}>{benefitIcons[i]}</div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="ds-card-title">{b.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-ds-prose">
                    {b.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </FadeInOnScroll>
    </section>
  );
}
