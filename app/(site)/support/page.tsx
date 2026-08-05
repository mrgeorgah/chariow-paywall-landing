import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { PageHeroShell } from "@/components/page-hero-shell";
import { siteName, siteUrl, supportEmail } from "@/lib/site";
import { wpPluginUrl } from "@/lib/site-nav";

const supportPageDescription =
  "Contact, documentation et téléchargement du plugin Chariow Paywall pour WordPress.";

export const metadata: Metadata = {
  title: "Support",
  description: supportPageDescription,
  openGraph: {
    title: `Support | ${siteName}`,
    description: supportPageDescription,
    url: `${siteUrl}/support`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Support | ${siteName}`,
    description: supportPageDescription,
  },
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <main>
      <PageHeroShell>
        <span className="ds-badge">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
          Aide
        </span>
        <h1 className="ds-heading-page mt-5">Support</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-600">
          Une question sur le plugin ? Écrivez-nous ou consultez la documentation
          avant tout : la plupart des réponses (installation, Pulse, shortcodes) s’y
          trouvent.
        </p>
      </PageHeroShell>

      <div className="mx-auto min-w-0 max-w-content px-4 sm:px-6 ds-section-y">
        <div className="grid min-w-0 gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 lg:items-start">
          <div className="space-y-6">
            <div className="ds-card p-6">
              <p className="ds-kicker">Email</p>
              <a
                href={`mailto:${supportEmail}`}
                className="ds-link-accent mt-2 inline-block text-base"
              >
                {supportEmail}
              </a>
              <p className="mt-2 text-sm text-zinc-600">
                Réponse selon disponibilité. Précisez votre version de WordPress
                et du plugin si possible.
              </p>
            </div>

            <div className="ds-card p-6">
              <p className="ds-kicker">Documentation</p>
              <p className="mt-2 text-sm text-zinc-600">
                Installation, Pulse, shortcodes, e-mails, abonnés et référence développeurs.
              </p>
              <Link
                href="/documentation"
                className="ds-link-accent-bare group mt-4 inline-flex"
              >
                Ouvrir la documentation
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">›</span>
              </Link>
            </div>

            <div className="ds-card p-6">
              <p className="ds-kicker">WordPress.org</p>
              <p className="mt-2 text-sm text-zinc-600">
                Téléchargement, avis et fil d’annonce des versions.
              </p>
              <a
                href={wpPluginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-link-accent-bare group mt-4 inline-flex"
                aria-label="Fiche du plugin Chariow Paywall sur WordPress.org (nouvel onglet)"
              >
                Fiche du plugin
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">›</span>
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </main>
  );
}
