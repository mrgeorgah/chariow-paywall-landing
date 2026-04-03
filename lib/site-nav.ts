/** Navigation principale : même ordre partout (header, footer). */

export const wpPluginUrl =
  "https://wordpress.org/plugins/chariow-paywall/" as const;

export const mainNavItems = [
  { href: "/#how", label: "Comment ça marche" },
  { href: "/fonctionnalites", label: "Fonctionnalités" },
  { href: "/#faq", label: "FAQ" },
  { href: "/documentation", label: "Documentation" },
  { href: "/support", label: "Support" },
] as const;
