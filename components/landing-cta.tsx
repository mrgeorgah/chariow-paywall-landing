import { FadeInOnScroll } from "@/components/fade-in-on-scroll";
import { landingCta } from "@/lib/landing-content";
import { wpPluginUrl } from "@/lib/site-nav";

export function LandingCtaSection() {
  return (
    <section className="border-t border-zinc-200/70 bg-brand px-4 text-center sm:px-6 ds-section-y-xl">
      <FadeInOnScroll className="mx-auto w-full min-w-0 max-w-3xl px-0">
        <h2 className="font-heading text-[clamp(1.5rem,4vw+0.5rem,2.25rem)] font-bold leading-[1.15] tracking-tight text-brand-foreground sm:text-4xl">
          {landingCta.title}
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-brand-foreground/75 sm:mt-6 sm:text-lg">
          {landingCta.description}
        </p>
        <div className="mt-8 flex w-full max-w-md flex-col items-stretch gap-3 sm:mx-auto sm:mt-10 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
          <a
            href={wpPluginUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="cta"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3.5 text-ds-prose font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-zinc-800 touch-manipulation sm:w-auto sm:px-8 sm:py-4"
          >
            {landingCta.ctaPrimary}
          </a>
          <a
            href="https://chariow.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 text-ds-prose font-medium text-brand-foreground/80 transition hover:text-brand-foreground touch-manipulation sm:w-auto sm:min-h-0"
          >
            {landingCta.ctaSecondary}
          </a>
        </div>
      </FadeInOnScroll>
    </section>
  );
}
