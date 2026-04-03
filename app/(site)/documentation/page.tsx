import type { Metadata } from "next";
import Link from "next/link";
import { DocBlock } from "@/components/doc-section";
import { DocumentationSidebar } from "@/components/documentation-sidebar";
import { FaqList } from "@/components/faq-list";
import { PageHeroShell } from "@/components/page-hero-shell";
import {
  SiteCtaPrimaryLink,
  SiteCtaRow,
  SiteCtaSecondaryLink,
} from "@/components/site-cta-row";
import { docSections, faqItems } from "@/content/doc-data";
import { siteName, siteUrl } from "@/lib/site";
import { wpPluginUrl } from "@/lib/site-nav";

const docPageDescription =
  "Guide d’installation, configuration Chariow, Pulse (webhook), shortcodes, bonnes pratiques et FAQ. Chariow Paywall pour WordPress.";

export const metadata: Metadata = {
  title: "Documentation",
  description: docPageDescription,
  openGraph: {
    title: `Documentation | ${siteName}`,
    description: docPageDescription,
    url: `${siteUrl}/documentation`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Documentation | ${siteName}`,
    description: docPageDescription,
  },
  alternates: { canonical: "/documentation" },
};

export default function DocumentationPage() {
  return (
    <main>
      <PageHeroShell>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="ds-badge">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                aria-hidden
              />
              Guide
            </span>
            <h1 className="ds-heading-page mt-5">Documentation</h1>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600">
              Installation, produit Licence, clé API, Pulse, shortcodes et gestion
              des accès. Pour une présentation détaillée des possibilités,
              consultez la page{" "}
              <Link href="/fonctionnalites" className="ds-link-muted">
                Fonctionnalités
              </Link>
              .
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              La syntaxe précise des shortcodes et les réglages propres à votre
              version figurent dans{" "}
              <strong className="font-medium text-zinc-700">
                Chariow Paywall, Aide
              </strong>
              , sur votre administration WordPress.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3 lg:justify-end">
            <a
              href={wpPluginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 shadow-sm transition hover:bg-zinc-50"
              aria-label="Plugin Chariow Paywall sur WordPress.org (nouvel onglet)"
            >
              Plugin sur WordPress.org
            </a>
            <Link
              href="/support"
              className="inline-flex items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-brand-soft transition hover:bg-brand-muted"
            >
              Support
            </Link>
          </div>
        </div>
      </PageHeroShell>

      <div className="border-b border-zinc-200/60 bg-zinc-50/50">
        <div className="mx-auto flex min-w-0 max-w-content flex-col gap-10 px-4 sm:gap-12 sm:px-6 ds-section-y lg:flex-row lg:items-start lg:gap-14">
          <aside className="w-full min-w-0 shrink-0 lg:sticky lg:top-24 lg:w-72">
            <DocumentationSidebar />
          </aside>

          <div className="min-w-0 flex-1 lg:max-w-reading">
            <article className="space-y-2 pb-8">
              {docSections.map((section) => (
                <DocBlock key={section.id} section={section} />
              ))}
            </article>

            <section
              id="faq"
              className="scroll-mt-24 rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-card ring-1 ring-zinc-100/80 sm:scroll-mt-28 sm:p-8"
            >
              <span className="ds-badge">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                  aria-hidden
                />
                Dépannage
              </span>
              <h2 className="ds-section-title mt-5">
                FAQ technique & dépannage
              </h2>
              <p className="mt-4 max-w-2xl text-ds-prose leading-relaxed text-zinc-600">
                Questions générales produit :{" "}
                <Link href="/#faq" className="ds-link-muted">
                  FAQ sur la page d’accueil
                </Link>
                .
              </p>
              <div className="mt-8 sm:mt-10">
                <FaqList items={faqItems} />
              </div>
            </section>
          </div>
        </div>
      </div>

      <SiteCtaRow withTopBorder>
        <SiteCtaSecondaryLink href="/fonctionnalites">
          Voir les fonctionnalités
        </SiteCtaSecondaryLink>
        <SiteCtaPrimaryLink href="/support">Contacter le support</SiteCtaPrimaryLink>
      </SiteCtaRow>
    </main>
  );
}
