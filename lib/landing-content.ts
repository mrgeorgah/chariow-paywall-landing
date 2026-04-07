/** Textes page d’accueil (focus produit : Chariow, paywall, accès). */

import { productFaqItems } from "./faq-data";
import { paymentMethodsMarketingList } from "./site";

export const landingHero = {
  kicker: "Plugin WordPress · Mobile Money & Carte bancaire",
  title: "Monétisez vos contenus. Fidélisez vos lecteurs.",
  description: `Chariow Paywall vous permet de restreindre l’accès à vos articles et d’encaisser par paiement mobile ${paymentMethodsMarketingList} ou carte bancaire. Gérez vos abonnés, suivez vos statistiques et automatisez tout depuis WordPress.`,
  ctaPrimary: "Télécharger gratuitement",
  ctaSecondary: "Voir la documentation",
};

export const landingWhy = {
  titleLine1: "Vos contenus méritent d’être lus.",
  titleLine2Before: "Et ",
  titleEm: "payés",
  titleLine2After: ".",
  description:
    "Chariow Paywall est l’outil le plus simple pour monétiser vos contenus éditoriaux directement depuis WordPress.",
  blocks: [
    {
      num: "01",
      title: "Toutes les méthodes de paiement, déjà incluses.",
      body: "Paiement mobile, carte bancaire — vos lecteurs paient avec leur moyen de paiement habituel. Vous encaissez sans vous soucier de rien.",
    },
    {
      num: "02",
      title: "Protégez vos contenus, contrôlez qui y accède.",
      body: "Désignez vos articles premium en un clic depuis WordPress. Seuls vos abonnés actifs y ont accès.",
    },
    {
      num: "03",
      title: "Publiez. Le reste est automatique.",
      body: "Gestion, emails, rappels d’expiration, chaque abonnement est géré de bout en bout sans aucune intervention de votre part.",
    },
    {
      num: "04",
      title: "Pilotez votre activité depuis un seul endroit.",
      body: "Abonnés, statistiques, historique des événements, tout est centralisé dans votre administration WordPress.",
    },
  ],
};

export const landingFeatures = {
  titleLine1: "Tout ce qu’il faut,",
  /** Ligne accentuée sur le panneau sombre. */
  titleLine2Accent: "rien de superflu",
  intro:
    "De la protection de vos articles à la gestion de vos abonnés, Chariow Paywall couvre l’ensemble du cycle sans aucune dépendance externe.",
  columnLeft: "Contenu & encaissement",
  columnRight: "Automatisation & pilotage",
  ctaFeatures: "Voir toutes les fonctionnalités",
};

/** Aperçu accueil : textes des 10 lignes, alignés sur `fonctionnalitesBlocks` (ordre des icônes). */
export const landingFeatureSummaries: readonly string[] = [
  "Connectez votre compte Chariow et synchronisez vos produits en un clic.",
  "Protégez vos articles aux seuls abonnés actifs depuis l'éditeur ou la modification rapide.",
  "Intégrez le bloc de souscription dans vos articles ou sur toute page via shortcodes.",
  "Personnalisez le bloc paywall et vos emails transactionnels depuis l'administration.",
  `Acceptez les paiements mobiles ${paymentMethodsMarketingList} et les cartes bancaires via Chariow.`,
  "Protégez chaque session abonné avec un cookie signé cryptographiquement.",
  "Accordez l'accès, envoyez l'email de bienvenue et déclenchez les rappels automatiquement.",
  "Offrez à vos abonnés une page de compte dédiée, créée automatiquement à l'activation.",
  "Gérez votre base abonnés avec filtres, révocation, restauration et export CSV.",
  "Visualisez vos statistiques et consultez l'historique complet des événements Chariow.",
];

export const landingHow = {
  kicker: "Comment ça marche",
  titleLine1: "De l’installation",
  titleLine2: "au premier paiement",
  intro: "Quatre étapes simples. En quelques clics.",
  steps: [
    {
      title: "Installez le plugin",
      body: "Téléchargez le fichier ZIP et installez-le via Extensions → Téléverser une extension. Activez en un clic.",
    },
    {
      title: "Connectez Chariow",
      body: "Renseignez votre clé API dans Configuration → Connexion API. Importez vos produits Licence en un clic.",
    },
    {
      title: "Protégez vos articles",
      body: "Dans l’éditeur, cochez Chariow Paywall dans la barre latérale. Choisissez le produit. Publiez.",
    },
    {
      title: "Vos lecteurs payent",
      body: "Ils découvrent le bloc de souscription, paient via Chariow et accèdent immédiatement au contenu.",
    },
  ],
};

export const landingPayments = {
  kicker: "Moyens de paiement",
  titleLine1: "Vos lecteurs paient",
  titleLine2Before: "comme ils ",
  titleEm: "veulent",
  intro:
    "Tous les moyens de paiement disponibles sur Chariow sont automatiquement proposés à vos lecteurs. Vous connectez votre compte, vous encaissez. Rien à configurer, rien à maintenir sur WordPress.",
};

export const landingSocialProof = {
  kicker: "Déjà en production",
  title: "Des éditeurs qui ont choisi de monétiser leur contenu.",
  description:
    "Médias, blogs et sites d’actualité utilisent Chariow Paywall pour proposer leurs meilleurs articles en accès payant, avec un parcours d’abonnement fluide pour leurs lecteurs.",
  featuredLogo: {
    src: "/logo-cinepium.svg",
    name: "Cinepium",
  },
  /** Profils types (sans logos dupliqués). */
  segments: [
    { title: "Médias & presse", subtitle: "Rédactions et magazines" },
    { title: "Blogs", subtitle: "Créateurs indépendants" },
    { title: "Actualité", subtitle: "Sites d’information" },
  ],
};

export const landingFaq = {
  kicker: "FAQ",
  title: "Une question ? On vous répond.",
  intro:
    "Les réponses aux questions que vous vous posez avant de lancer votre paywall ou votre abonnement.",
  /** Lien style « More FAQs » (colonne gauche). */
  moreQuestionsLabel: "Plus de questions",
  moreQuestionsHref: "/documentation#faq",
  footerPrompt: "Encore une question ?",
  footerCta: "Contacter le support",
  footerHref: "/support",
  docFaqLabel: "FAQ technique & WordPress",
  docFaqHref: "/documentation#faq",
  items: productFaqItems,
};

export const landingCta = {
  title: "Prêt à monétiser vos contenus ?",
  description:
    "Commencez à monétiser vos contenus dès aujourd'hui, sans dépendance technique.",
  ctaPrimary: "Commencer à monétiser",
  ctaSecondary: "Créer un compte Chariow",
};
