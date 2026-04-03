import Link from "next/link";
import { SocialFooterLinks } from "@/components/social-icons";
import { mainNavItems, wpPluginUrl } from "@/lib/site-nav";
import {
  linkedInUrl,
  siteName,
  supportEmail,
  twitterHandle,
  xUrl,
} from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-zinc-950 px-4 pb-10 pt-14 text-zinc-400 sm:px-6 sm:pt-16">
      <div className="mx-auto grid max-w-content grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] lg:gap-16">
        <div className="min-w-0">
          <p className="mb-4 font-semibold text-white">Chariow Paywall for WP</p>
          <p className="max-w-prose text-ds-caption leading-relaxed sm:max-w-sm">
            Le plugin paywall WordPress qui transforme vos articles en revenus. Acceptez les
            paiements mobiles (MTN MoMo, Orange Money, Wave…) et les cartes bancaires, gérez vos
            abonnés et automatisez l’accès à vos contenus premium depuis WordPress.
          </p>
          <SocialFooterLinks
            xUrl={xUrl}
            linkedInUrl={linkedInUrl}
            siteName={siteName}
            twitterHandle={twitterHandle}
          />
        </div>
        <div>
          <p className="ds-kicker mb-4">Plugin</p>
          {mainNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="mb-2.5 block text-sm text-zinc-400 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={wpPluginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2.5 block text-sm text-zinc-400 transition hover:text-white"
          >
            Télécharger
          </a>
        </div>
        <div>
          <p className="ds-kicker mb-4">Ressources</p>
          <a
            href="https://chariow.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2.5 block text-sm text-zinc-400 transition hover:text-white"
          >
            Chariow
          </a>
          <a
            href={`mailto:${supportEmail}`}
            className="mb-2.5 block text-sm text-zinc-400 transition hover:text-white"
          >
            Contact (e-mail)
          </a>
        </div>
        <div>
          <p className="ds-kicker mb-4">Légal</p>
          <a
            href={wpPluginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2.5 block text-sm text-zinc-400 transition hover:text-white"
          >
            CGU & licence (plugin)
          </a>
          <a
            href="https://chariow.com/fr/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2.5 block text-sm text-zinc-400 transition hover:text-white"
          >
            Confidentialité
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-content flex-col items-stretch justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:mt-12 sm:flex-row sm:items-center">
        <span className="min-w-0 text-balance sm:text-left">
          © {new Date().getFullYear()} {siteName}. Plugin WordPress.
        </span>
        <span className="inline-flex w-full min-w-0 items-center justify-center gap-1.5 self-center rounded-md border border-white/10 bg-white/5 px-3 py-2 text-zinc-300 sm:w-auto sm:justify-start sm:py-1.5">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Disponible sur WordPress.org
        </span>
      </div>
    </footer>
  );
}
