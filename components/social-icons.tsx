import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { title?: string };

/** Logo X (ex-Twitter), couleur via `currentColor`. */
export function IconX({ title, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/** Logo LinkedIn. */
export function IconLinkedIn({ title, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const socialBtnClass =
  "inline-flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-400 transition hover:border-white/25 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 active:scale-[0.98] sm:h-10 sm:w-10";

type SocialFooterLinksProps = {
  xUrl?: string;
  linkedInUrl?: string;
  siteName: string;
  twitterHandle: string;
};

/** Liens réseaux en pastilles icône uniquement (footer). */
export function SocialFooterLinks({
  xUrl,
  linkedInUrl,
  siteName,
  twitterHandle,
}: SocialFooterLinksProps) {
  if (!xUrl && !linkedInUrl) return null;

  return (
    <ul className="mt-5 flex flex-wrap items-center gap-3" aria-label="Réseaux sociaux">
      {xUrl ? (
        <li>
          <a
            href={xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={socialBtnClass}
            aria-label={`${siteName} sur X (${twitterHandle})`}
          >
            <IconX className="h-[1.125rem] w-[1.125rem]" />
          </a>
        </li>
      ) : null}
      {linkedInUrl ? (
        <li>
          <a
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={socialBtnClass}
            aria-label={`${siteName} sur LinkedIn`}
          >
            <IconLinkedIn className="h-5 w-5" />
          </a>
        </li>
      ) : null}
    </ul>
  );
}
