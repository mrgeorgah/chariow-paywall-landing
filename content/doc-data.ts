/**
 * Contenu éditorial dérivé de DOCUMENTATION.md du plugin Chariow Paywall (v1.0.2).
 * Texte adapté pour le site vitrine (sans modifier le dépôt plugin).
 */

import { paymentMethodsMarketingList } from "@/lib/site";

export type DocTable = {
  caption?: string;
  headers: string[];
  rows: string[][];
};

export type DocSection = {
  id: string;
  title: string;
  lead?: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { n: string; title: string; text: string }[];
  /** @deprecated Préférer `tables` pour plusieurs tableaux */
  table?: DocTable;
  tables?: DocTable[];
  note?: string;
  /** Emplacement de l’encadré : avant le contenu (`top`, défaut) ou après tableaux / exemples (`bottom`). */
  notePosition?: "top" | "bottom";
  links?: { href: string; label: string }[];
  codeExamples?: { title?: string; code: string }[];
};

/** Navigation latérale : regroupe les ancres sans dupliquer les titres */
export const DOC_NAV_GROUPS: { label: string; ids: string[] }[] = [
  {
    label: "Vue d’ensemble",
    ids: ["comment-ca-marche", "prerequis"],
  },
  {
    label: "Mise en route",
    ids: [
      "produit-licence",
      "cle-api",
      "installer",
      "importer-produits",
      "pulse",
      "proteger-article",
    ],
  },
  {
    label: "Référence",
    ids: ["shortcodes", "emails", "abonnes", "apparence"],
  },
  {
    label: "Avancé",
    ids: ["developpeurs", "confidentialite"],
  },
];

export const docMeta = {
  version: "1.0.2",
  compatibility: "WordPress 5.8 à 7.0 · PHP 7.4+",
} as const;

export const docSections: DocSection[] = [
  {
    id: "comment-ca-marche",
    title: "Comment ça marche",
    lead: `Votre lecteur ouvre un article protégé et voit un extrait suivi du bloc d’abonnement. Il paie sur le checkout Chariow, par Mobile Money ${paymentMethodsMarketingList} ou par carte. Chariow prévient votre site, l’accès s’ouvre, et l’e-mail de bienvenue part.`,
    paragraphs: ["Trois choses à retenir :"],
    bullets: [
      "**Aucun compte WordPress à créer par le lecteur.** Le plugin en crée un automatiquement et lui envoie un lien pour définir son mot de passe.",
      "**Aucune donnée bancaire ne transite par votre site.** Le paiement est intégralement traité par Chariow.",
      "**L’accès se referme tout seul** à la fin de la période, avec des rappels avant échéance.",
    ],
    codeExamples: [
      {
        title: "Schéma",
        code: "Article protégé  →  Bloc paywall  →  Checkout Chariow  →  Pulse reçu  →  Accès ouvert + e-mail",
      },
    ],
    links: [
      {
        href: "https://help.chariow.com/fr/collections/193-licences",
        label: "Aide Chariow : Licences",
      },
      {
        href: "https://chariow.dev/fr/introduction/overview",
        label: "Documentation API Chariow",
      },
    ],
  },
  {
    id: "prerequis",
    title: "Prérequis",
    table: {
      headers: ["Élément", "Détail"],
      rows: [
        ["Compte Chariow", "Avec un produit de type Licence publié"],
        ["Clé API secrète", "Format sk_live_…"],
        ["WordPress", "5.8 minimum, testé jusqu’à 7.0"],
        ["PHP", "7.4 minimum"],
        ["API REST", "Active (c’est le cas par défaut)"],
        ["HTTPS", "Requis pour recevoir les Pulses"],
      ],
    },
    note: "Un plugin SMTP (WP Mail SMTP, FluentSMTP, Brevo…) est vivement conseillé. L’envoi PHP natif de la plupart des hébergements finit en indésirables.",
    notePosition: "bottom",
  },
  {
    id: "produit-licence",
    title: "Étape 1 : Créer le produit Licence dans Chariow",
    note: "Le produit **doit** être de type Licence : c’est ce type qui génère une clé par vente et expose les données nécessaires à la vérification d’accès.",
    steps: [
      {
        n: "1",
        title: "Ajouter un produit",
        text: "Tableau de bord Chariow → **Produits** → **Ajouter**.",
      },
      {
        n: "2",
        title: "Choisir Licences",
        text: "Choisissez la carte **Licences**, puis Continuer.",
      },
      {
        n: "3",
        title: "Nom, prix, durée",
        text: "Renseignez le nom commercial, le prix et la **durée de validité**.",
      },
      {
        n: "4",
        title: "Clés automatiques",
        text: "Activez la génération automatique des clés.",
      },
      {
        n: "5",
        title: "Visibilité (optionnel)",
        text: "Vous pouvez masquer le produit sur la vitrine : il reste utilisable par le plugin.",
      },
    ],
    paragraphs: [
      "**Réglage à ne pas oublier.** Dans **Produits → votre produit → Paramètres**, tout en bas, désactivez **Envoyer automatiquement la clé de licence par email**. Le plugin envoie déjà son propre e-mail de bienvenue, qui contient le lien de définition du mot de passe. Si vous laissez ce réglage actif, votre abonné reçoit **deux messages pour un seul achat**.",
      "**La durée de validité fait foi.** Le champ **Durée de validité** du produit Chariow détermine la date d’expiration de l’abonnement côté WordPress. Laissé vide, le plugin applique 30 jours par défaut.",
    ],
    links: [
      {
        href: "https://help.chariow.com/fr/articles/233-creer-un-produit-de-type-licences-sur-chariow",
        label: "Guide : créer une licence sur Chariow",
      },
      {
        href: "https://help.chariow.com/fr/articles/252-suivi-et-gestion-des-licences-vendues",
        label: "Suivi des licences vendues",
      },
    ],
  },
  {
    id: "cle-api",
    title: "Étape 2 : Récupérer la clé API",
    paragraphs: [
      "Chariow → **Paramètres** → **API** → créez une clé secrète (`sk_live_…`).",
      "Cette clé donne accès à votre boutique. Traitez-la comme un mot de passe : ne la partagez pas, ne la commitez pas dans un dépôt.",
    ],
    note: "Elle authentifie les échanges entre WordPress et l’API Chariow (synchronisation des produits, sessions de paiement). Elle ne se substitue pas à la configuration du Pulse.",
    notePosition: "bottom",
    links: [
      {
        href: "https://chariow.dev/fr/introduction/authentication",
        label: "Authentification API Chariow",
      },
    ],
  },
  {
    id: "installer",
    title: "Étape 3 : Installer le plugin",
    steps: [
      {
        n: "1",
        title: "Téléverser",
        text: "WordPress → **Extensions** → **Ajouter** → **Téléverser une extension**.",
      },
      {
        n: "2",
        title: "Activer",
        text: "Sélectionnez le fichier `chariow-paywall.zip`, installez, activez.",
      },
      {
        n: "3",
        title: "Connecter",
        text: "Ouvrez **Chariow Paywall → Configuration**, collez votre clé API, cliquez sur **Valider**.",
      },
    ],
    paragraphs: [
      "Le nom de votre boutique s’affiche : la connexion est établie.",
      "À l’activation, le plugin crée deux pages : **Mon compte** et **Abonnement**.",
    ],
  },
  {
    id: "importer-produits",
    title: "Étape 4 : Importer vos produits",
    paragraphs: [
      "**Chariow Paywall → Licences** → **Récupérer depuis Chariow**.",
      "Vos produits Licence apparaissent, y compris ceux masqués sur la vitrine. Activez celui qui vous intéresse, puis définissez-le par défaut via le menu ⋮ de sa ligne.",
      "Si un produit n’apparaît pas, utilisez **Ajouter manuellement** avec son identifiant (`prd_…`).",
      "Le **produit par défaut** est celui utilisé sur tous les articles pour lesquels vous ne choisissez pas explicitement une offre.",
    ],
  },
  {
    id: "pulse",
    title: "Étape 5 : Configurer le Pulse",
    lead: "Le Pulse est la notification que Chariow envoie à votre site après une vente. **Sans Pulse, l’accès ne s’ouvre pas.**",
    steps: [
      {
        n: "1",
        title: "Copier l’URL",
        text: "Copiez l’URL affichée dans **Chariow Paywall → Webhooks** : `https://votre-site.com/wp-json/cwp/v1/webhook`.",
      },
      {
        n: "2",
        title: "Créer un Pulse",
        text: "Chariow → **Automatisations** → **Pulses** → **Créer**.",
      },
      {
        n: "3",
        title: "Coller l’URL",
        text: "Collez l’URL (**HTTPS obligatoire**).",
      },
      {
        n: "4",
        title: "Événements",
        text: "Activez **exclusivement** les trois événements ci-dessous.",
      },
      {
        n: "5",
        title: "Tester",
        text: "Enregistrez, envoyez un Pulse de test, puis vérifiez l’entrée dans **Chariow Paywall → Webhooks**.",
      },
    ],
    table: {
      headers: ["Événement", "Effet"],
      rows: [
        ["successful.sale", "Ouvre l’accès et déclenche l’e-mail de bienvenue"],
        ["license.revoked", "Retire l’accès"],
        ["license.expired", "Marque l’abonnement expiré"],
      ],
    },
    note: "Ne sélectionnez pas « Tous les événements ». Ce réglage envoie à votre site des notifications dont il n’a pas l’usage. Si votre boutique n’émet pas `successful.sale` pour ce produit, activez `license.issued` à sa place, **sans cumuler les deux**.",
    notePosition: "bottom",
  },
  {
    id: "proteger-article",
    title: "Étape 6 : Protéger un article",
    paragraphs: [
      "Ouvrez un article, puis dans la colonne latérale, encadré **Chariow Paywall** : cochez **Activer le paywall**, et choisissez éventuellement une offre différente de celle par défaut. Publiez. Le lecteur non abonné voit un extrait suivi du bloc d’abonnement.",
      "Vous pouvez aussi protéger un article en lui attribuant l’étiquette ou la catégorie `premium`.",
      "Dans la liste des articles, une colonne **Paywall** indique d’un coup d’œil les contenus protégés.",
    ],
  },
  {
    id: "shortcodes",
    title: "Les shortcodes",
    table: {
      headers: ["Shortcode", "Rôle"],
      rows: [
        ["[cwp_subscribe]", "Bloc d’abonnement complet"],
        ["[cwp_button]", "Bouton d’abonnement seul, à insérer dans un contenu"],
        ["[cwp_status]", "Affiche l’état de l’abonnement du visiteur"],
      ],
    },
    paragraphs: ["Attributs disponibles :"],
    codeExamples: [
      {
        code: `[cwp_subscribe product_id="prd_xxxxx" title="Votre titre" desc="Votre description"]
[cwp_button product_id="prd_xxxxx" label="Je m'abonne"]`,
      },
    ],
    note: "Sans `product_id`, le produit par défaut est utilisé. Les blocs `[cwp_button]` et `[cwp_status]` disparaissent automatiquement pour un abonné actif.",
    notePosition: "bottom",
  },
  {
    id: "emails",
    title: "Les quatre e-mails automatiques",
    tables: [
      {
        headers: ["E-mail", "Moment", "Contenu"],
        rows: [
          [
            "Bienvenue",
            "Paiement confirmé",
            "Récapitulatif et lien de définition du mot de passe",
          ],
          ["Rappel J-7", "7 jours avant la fin", "Invitation à renouveler"],
          ["Rappel J-1", "La veille de la fin", "Dernier rappel"],
          [
            "Fin d’accès",
            "À l’expiration, à la réception de license.revoked ou license.expired, et sur demande lors d’une révocation manuelle",
            "Lien de réabonnement",
          ],
        ],
      },
      {
        caption: "Variables disponibles",
        headers: ["Variable", "Contenu"],
        rows: [
          ["{first_name} {last_name}", "Prénom, nom"],
          ["{email}", "Adresse e-mail"],
          ["{created_at}", "Date d’inscription"],
          ["{expires_at}", "Date de fin, ou « À vie »"],
          ["{reset_url}", "Lien de définition du mot de passe (usage unique)"],
          ["{account_url}", "URL de la page Mon compte"],
          ["{cookie_days}", "Durée du cookie de reconnaissance"],
          ["{site_name} {site_url}", "Nom et adresse du site"],
        ],
      },
    ],
    paragraphs: [
      "L’e-mail de bienvenue est entièrement personnalisable dans **Configuration → Emails** : sujet, corps HTML, logo, couleur d’en-tête, expéditeur.",
      "Les rappels et la fin d’accès reposent sur la tâche planifiée quotidienne de WordPress. Sur un site à faible trafic, WP-Cron se déclenche avec du retard : le plugin rattrape alors les rappels non envoyés, chacun ne partant qu’une seule fois.",
    ],
  },
  {
    id: "abonnes",
    title: "Gérer vos abonnés",
    lead: "**Chariow Paywall → Abonnés** : recherche, filtres par statut, par offre et par période, export CSV.",
    table: {
      headers: ["Action", "Effet"],
      rows: [
        [
          "Voir",
          "Fiche complète : coordonnées, pays, appareil, navigateur, code promo, identifiants Chariow",
        ],
        [
          "Révoquer",
          "Retire l’accès immédiatement, l’enregistrement reste. Le plugin demande si l’abonné doit être prévenu par e-mail",
        ],
        [
          "Supprimer",
          "Retire l’abonné et son compte WordPress, une trace reste dans la corbeille",
        ],
        ["Restaurer", "Recrée l’abonné et son compte WordPress"],
      ],
    },
    paragraphs: [
      "Après une restauration, l’abonné doit passer par « Mot de passe oublié » : le mot de passe d’origine n’est pas récupérable.",
      "**Statuts**",
    ],
    bullets: [
      "**Actif** : accès ouvert",
      "**Expiré** : la période est terminée",
      "**Révoqué** : accès retiré manuellement ou après remboursement",
    ],
  },
  {
    id: "apparence",
    title: "Personnaliser l’apparence",
    paragraphs: [
      "**Configuration → Bloc paywall** : titre, texte, libellés des boutons, prix affiché, couleurs (accent, fond, texte), longueur de l’extrait visible.",
      "**Badge Premium** : un badge texte optionnel après le titre des contenus protégés, dans les listes comme sur la page de l’article. Libellé et couleurs réglables.",
      "**Espace abonné** : la page Mon compte reprend le logo de votre site et votre couleur d’accent.",
    ],
  },
  {
    id: "developpeurs",
    title: "Pour les développeurs",
    tables: [
      {
        caption: "Filtres disponibles",
        headers: ["Filtre", "Rôle", "Défaut"],
        rows: [
          ["cwp_paywall_post_types", "Types de contenu protégeables", "['post']"],
          [
            "cwp_default_subscription_days",
            "Durée par défaut si Chariow n’en fournit pas",
            "30",
          ],
          [
            "cwp_purchase_merge_window_seconds",
            "Fenêtre de fusion des signaux d’un même achat",
            "1800",
          ],
          [
            "cwp_show_title_premium_badges",
            "Afficher le badge après un titre",
            "true",
          ],
          [
            "cwp_clear_access_cookie_on_logout",
            "Effacer le cookie à la déconnexion",
            "true",
          ],
          [
            "cwp_rate_limit_max_attempts",
            "Tentatives de connexion tolérées par IP",
            "10",
          ],
          ["cwp_rate_limit_window_seconds", "Fenêtre de comptage", "900"],
          [
            "cwp_client_ip",
            "Adresse IP retenue derrière un reverse proxy",
            "REMOTE_ADDR",
          ],
          [
            "cwp_count_paywall_view",
            "Comptabiliser l’affichage du paywall",
            "true",
          ],
          [
            "cwp_send_access_ended_email",
            "Envoyer l’e-mail de fin d’accès",
            "true",
          ],
          ["cwp_mail_headers", "En-têtes des e-mails", "aucun"],
        ],
      },
      {
        caption: "Endpoints REST",
        headers: ["Endpoint", "Méthode", "Rôle"],
        rows: [
          ["/wp-json/cwp/v1/webhook", "POST", "Réception des Pulses Chariow"],
          ["/wp-json/cwp/v1/return", "GET", "Retour du lecteur après paiement"],
        ],
      },
    ],
    codeExamples: [
      {
        title: "Protéger aussi les pages",
        code: `add_filter( 'cwp_paywall_post_types', function( $types ) {
    $types[] = 'page';
    return $types;
} );`,
      },
      {
        title: "Vérifier l’accès dans un thème",
        code: `if ( class_exists( 'CWP_License' ) && CWP_License::has_active_subscription() ) {
    // Contenu réservé aux abonnés
}`,
      },
    ],
  },
  {
    id: "confidentialite",
    title: "Confidentialité et données",
    paragraphs: [
      "**Données enregistrées sur votre site** : nom, prénom, e-mail, téléphone, pays, appareil, navigateur, code promo, identifiants Chariow (vente, licence, produit), dates d’inscription et d’expiration.",
      "**Aucune donnée bancaire n’est reçue ni stockée.** Le paiement est traité intégralement par Chariow.",
      "Le plugin communique avec l’**API Chariow** pour la liste des produits et la création des sessions de paiement. Sur l’écran d’accueil de l’administration, un widget de don facultatif charge des ressources depuis `js.chariowcdn.com`.",
      "Par défaut, la désinstallation conserve vos données. Pour tout effacer, cochez **Supprimer toutes les données à la désinstallation** dans **Configuration → Avancé** avant de désinstaller.",
      "Les drapeaux du sélecteur de pays proviennent de circle-flags (licence MIT). Les 193 fichiers sont servis depuis votre site : aucune requête externe pour les afficher.",
    ],
    links: [
      {
        href: "https://chariow.com/fr/terms-of-service",
        label: "Conditions d’utilisation Chariow",
      },
      {
        href: "https://chariow.com/fr/privacy-policy",
        label: "Politique de confidentialité Chariow",
      },
    ],
  },
];

export { documentationFaqItems as faqItems, type FaqItem } from "@/lib/faq-data";
