"use client";

import Link from "next/link";
import { FadeInOnScroll } from "@/components/fade-in-on-scroll";
import { FaqList } from "@/components/faq-list";
import { landingFaq } from "@/lib/landing-content";

function MoreQuestionsLink({ className }: { className?: string }) {
  return (
    <Link
      href={landingFaq.moreQuestionsHref}
      className={`ds-link-accent-bare group ${className ?? ""}`}
    >
      <span>{landingFaq.moreQuestionsLabel}</span>
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
        ›
      </span>
    </Link>
  );
}

export function LandingFaqSection() {
  return (
    <section id="faq" className="border-b border-zinc-200/60 bg-white">
      <FadeInOnScroll className="mx-auto max-w-content px-4 sm:px-6 ds-section-y-xl">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16 xl:gap-20">
          {/* Colonne intro (~40 %) */}
          <div className="flex shrink-0 flex-col justify-between gap-10 lg:w-[38%] lg:max-w-md lg:gap-12">
            <div>
              <span className="ds-badge">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                  aria-hidden
                />
                {landingFaq.kicker}
              </span>
              <h2 className="ds-section-title-xl mt-6 max-w-xl">
                {landingFaq.title}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-zinc-600 sm:text-lg">
                {landingFaq.intro}
              </p>
            </div>
            <MoreQuestionsLink className="hidden lg:inline-flex" />
          </div>

          {/* Colonne accordéon (~60 %) — lien mobile inclus ici pour éviter une 3e rangée flex */}
          <div className="min-w-0 flex-1 lg:pt-1">
            <FaqList items={landingFaq.items} />
            <MoreQuestionsLink className="mt-8 inline-flex lg:hidden" />
          </div>
        </div>

        <p className="mt-12 border-t border-zinc-200/80 pt-10 text-center text-sm text-zinc-500 sm:mt-16 sm:pt-12">
          {landingFaq.footerPrompt}{" "}
          <Link href={landingFaq.footerHref} className="ds-link-accent">
            {landingFaq.footerCta}
          </Link>
        </p>
      </FadeInOnScroll>
    </section>
  );
}
