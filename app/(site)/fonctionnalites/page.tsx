import type { Metadata } from "next";
import { PageHeroShell } from "@/components/page-hero-shell";
import {
  SiteCtaPrimaryLink,
  SiteCtaRow,
  SiteCtaSecondaryAnchor,
} from "@/components/site-cta-row";
import { fonctionnalitesItems } from "@/lib/fonctionnalites-content";
import { paymentMethodsMarketingList, siteName, siteUrl } from "@/lib/site";
import { wpPluginUrl } from "@/lib/site-nav";

const fonctionnalitesDescription = `Synchronisation Chariow, restriction premium, shortcodes, personnalisation du paywall, paiements mobile ${paymentMethodsMarketingList} et cartes, sécurisation, automatisation, portail abonné, gestion CSV et statistiques. Chariow Paywall pour WordPress.`;

export const metadata: Metadata = {
  title: "Fonctionnalités",
  description: fonctionnalitesDescription,
  openGraph: {
    title: `Fonctionnalités | ${siteName}`,
    description: fonctionnalitesDescription,
    url: `${siteUrl}/fonctionnalites`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Fonctionnalités | ${siteName}`,
    description: fonctionnalitesDescription,
  },
  alternates: { canonical: "/fonctionnalites" },
};

export default function FonctionnalitesPage() {
  return (
    <main>
      <PageHeroShell>
        <span className="ds-badge">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
          Produit
        </span>
        <h1 className="ds-heading-page mt-5">Fonctionnalités</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-600">
          Tout ce dont vous avez besoin pour vendre l’accès à vos contenus, gérer
          vos abonnés et piloter votre activité, directement depuis WordPress.
        </p>
      </PageHeroShell>

      <div className="border-b border-zinc-200/60 bg-zinc-50/50">
        <div className="mx-auto max-w-reading px-4 sm:px-6 ds-section-y">
          <ol className="flex flex-col gap-0">
            {fonctionnalitesItems.map(({ Icon, title, body }, i) => {
              const num = String(i + 1).padStart(2, "0");
              return (
                <li
                  key={title}
                  className="border-t border-zinc-200/80 py-10 first:border-t-0 first:pt-0 last:pb-0 sm:py-12"
                >
                  <div className="flex flex-col gap-6 sm:flex-row sm:gap-10">
                    <div className="flex shrink-0 items-start gap-4 sm:w-[min(100%,14rem)] sm:flex-col sm:gap-3">
                      <span className="ds-index-num text-zinc-200">{num}</span>
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-zinc-900 shadow-sm sm:h-14 sm:w-14">
                        <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="ds-heading-block">{title}</h2>
                      <p className="mt-4 max-w-3xl text-ds-prose leading-relaxed text-zinc-600 sm:text-base">
                        {body}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <SiteCtaRow>
        <SiteCtaPrimaryLink href="/documentation">Lire la documentation</SiteCtaPrimaryLink>
        <SiteCtaSecondaryAnchor
          href={wpPluginUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Télécharger Chariow Paywall sur WordPress.org (nouvel onglet)"
        >
          Télécharger le plugin
        </SiteCtaSecondaryAnchor>
      </SiteCtaRow>
    </main>
  );
}
