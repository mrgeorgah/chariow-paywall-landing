const DEFAULT_SITE_URL = "https://chariowpaywall.com";

/**
 * URL canonique du site vitrine (sans slash final).
 * Surcharge en prod : NEXT_PUBLIC_SITE_URL=https://votredomaine.com
 * Si la variable est mal formée, repli (sinon `new URL(siteUrl)` dans le layout lève une erreur → 500).
 */
function normalizeSiteUrl(raw: string | undefined): string {
  const fallback = DEFAULT_SITE_URL.replace(/\/$/, "");
  const trimmed = (raw ?? "").trim();
  if (!trimmed) return fallback;
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const u = new URL(withProtocol);
    if (!u.hostname) return fallback;
    return u.origin.replace(/\/$/, "");
  } catch {
    return fallback;
  }
}

export const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const siteName = "Chariow Paywall";

/**
 * Formulation unique pour les listes marketing de moyens de paiement mobile
 * (copy site, pas les libellés techniques du bandeau logos).
 */
export const paymentMethodsMarketingList =
  "(MTN MoMo, Orange Money, Wave…)" as const;

/** SEO / JSON-LD / manifest : aligné sur le message produit (footer, réseaux sociaux). */
export const siteDescription =
  "Le plugin paywall WordPress qui transforme vos articles en revenus. Paiements mobiles (MTN MoMo, Orange Money, Wave…), cartes bancaires, gestion des abonnés et accès premium automatisé depuis WordPress.";

export const supportEmail = "support@chariowpaywall.com";

/**
 * Identifiant public des comptes (sans @). URLs par défaut : profil X et page entreprise LinkedIn.
 * Surcharge : `NEXT_PUBLIC_X_URL`, `NEXT_PUBLIC_LINKEDIN_URL` (vide = exclure du JSON-LD).
 */
export const socialHandle = "chariowpaywall" as const;

export const twitterHandle = `@${socialHandle}`;

export const xUrl = (
  process.env.NEXT_PUBLIC_X_URL ?? `https://x.com/${socialHandle}`
).trim();

export const linkedInUrl = (
  process.env.NEXT_PUBLIC_LINKEDIN_URL ??
    `https://www.linkedin.com/company/${socialHandle}`
).trim();
