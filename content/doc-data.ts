/**
 * Contenu éditorial dérivé de la documentation du plugin Chariow Paywall (WP).
 * Texte adapté pour le site vitrine (sans modifier le dépôt plugin).
 */

import { paymentMethodsMarketingList } from "@/lib/site";

export type DocSection = {
  id: string;
  title: string;
  lead?: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { n: string; title: string; text: string }[];
  table?: { headers: string[]; rows: string[][] };
  note?: string;
  links?: { href: string; label: string }[];
  /** Exemples de shortcodes / commandes (syntaxe indicative, confirmer dans le plugin) */
  codeExamples?: { title?: string; code: string }[];
};

/** Navigation latérale : regroupe les ancres sans dupliquer les titres */
export const DOC_NAV_GROUPS: { label: string; ids: string[] }[] = [
  {
    label: "Vue d’ensemble",
    ids: ["introduction", "demarrage-rapide"],
  },
  {
    label: "Configuration Chariow",
    ids: ["compte-chariow", "produit-licence", "cle-api"],
  },
  {
    label: "WordPress",
    ids: ["installer", "licences-wp", "pulse", "articles-premium"],
  },
  {
    label: "Référence et exploitation",
    ids: ["shortcodes", "flux", "acces", "emails", "bonnes-pratiques"],
  },
];

export const docSections: DocSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    lead: `Chariow Paywall établit la liaison entre WordPress et Chariow afin de monétiser l’accès à vos contenus. Le lecteur règle sur Chariow : paiement mobile ${paymentMethodsMarketingList} ou carte bancaire ; les moyens sont déjà proposés sur la plateforme, sans paramétrage d’intégration dans WordPress. Chariow notifie votre site par webhook (Pulse) ; le plugin ouvre l’accès et adresse le courriel de bienvenue.`,
    paragraphs: [
      "En synthèse : **Chariow assure l’encaissement**, **WordPress applique le paywall et l’affichage**, **Pulse transmet** les ventes vers votre base d’abonnés.",
      "Prérequis Chariow : compte créateur, boutique, au moins un produit **Licence** publié. Prérequis WordPress : extension installée, clé API valide, API REST activée (comportement standard).",
      "Ce guide respecte l’ordre recommandé : compte Chariow, produit Licence, clé API, installation WordPress, synchronisation des licences, Pulse, contenus premium.",
    ],
    links: [
      {
        href: "https://help.chariow.com/fr/collections/193-licences",
        label: "Aide Chariow : Licences",
      },
      { href: "https://chariow.dev/fr/introduction/overview", label: "Documentation API Chariow" },
    ],
  },
  {
    id: "demarrage-rapide",
    title: "Démarrage rapide",
    lead: "Parcours minimal pour traiter un premier paiement et débloquer un article :",
    bullets: [
      "**Chariow** : compte, boutique, produit **Licence** publié (conserver l’identifiant `prd_…`).",
      "**Clé API** : créée dans Paramètres, section Développeur, puis saisie dans WordPress.",
      "**WordPress** : extension activée, onglet **Licences** synchronisé, produit activé ou défini par défaut.",
      "**Pulse** : URL du webhook renseignée dans Chariow, événements de vente et de licence sélectionnés, envoi d’un test.",
      "**Contenu** : au moins un article défini comme premium et associé au produit Licence approprié.",
    ],
    note: "Tant que le Pulse n’est pas correctement configuré, un paiement peut être conclu sur Chariow sans création d’abonné dans WordPress : il convient de valider le webhook avant toute ouverture au public.",
  },
  {
    id: "compte-chariow",
    title: "1. Compte et boutique Chariow",
    paragraphs: [
      "Créez un compte sur chariow.com, puis configurez une boutique. Les moyens de paiement (mobile et cartes) sont administrés sur Chariow : aucun agrégateur de paiement n’est à paramétrer dans WordPress. La connexion de l’extension s’effectue au moyen de la clé API, seule exigence technique côté site.",
      "Complétez préalablement les informations légales et de facturation requises par Chariow avant la publication de produits.",
      "Pour plusieurs sites, une même boutique peut suffire : les produits Licence sont identifiés par leur identifiant et synchronisés dans chaque instance WordPress où l’extension est installée.",
    ],
  },
  {
    id: "produit-licence",
    title: "2. Produit de type Licence",
    note: "Le produit doit être de type Licence : ce mode produit délivre des clés à chaque vente et permet la vérification des droits d’accès par l’API.",
    steps: [
      {
        n: "1",
        title: "Créer le produit",
        text: "Dashboard Chariow : Produits, puis Ajouter un produit.",
      },
      {
        n: "2",
        title: "Choisir Licences",
        text: "Sélectionner la carte Licences, puis Continuer.",
      },
      {
        n: "3",
        title: "Nom, catégorie, prix",
        text: "Intitulé explicite, paiement unique, montant.",
      },
      {
        n: "4",
        title: "Clés",
        text: "Génération automatique recommandée : format des clés, durée de validité (par exemple 30 ou 365 jours), nombre maximal d’activations.",
      },
      {
        n: "5",
        title: "Visibilité boutique (optionnel)",
        text: "Le produit peut être masqué sur la boutique publique tout en demeurant disponible pour l’API et l’extension.",
      },
      {
        n: "6",
        title: "Publier",
        text: "Conserver l’identifiant produit (format prd_…).",
      },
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
    title: "3. Clé API",
    steps: [
      {
        n: "1",
        title: "Paramètres",
        text: "Dashboard Chariow : Paramètres (icône engrenage).",
      },
      {
        n: "2",
        title: "Développeur",
        text: "Onglet Développeur en bas de page.",
      },
      {
        n: "3",
        title: "Création",
        text: "Rubrique Clés API, puis Créer une clé (par exemple intitulée « WordPress, nom du site »).",
      },
      {
        n: "4",
        title: "Copie",
        text: "La clé secrète n’est affichée qu’une fois (préfixe sk_…). Saisissez-la dans Chariow Paywall, Configuration, Connexion API.",
      },
    ],
    note: "La clé API est confidentielle : ne la divulguez pas. En cas de compromission, révoquez-la et créez-en une nouvelle depuis le tableau de bord.",
    paragraphs: [
      "Elle authentifie les échanges entre WordPress et l’API Chariow (synchronisation des produits, contrôles). Elle ne se substitue pas à la configuration du Pulse : les webhooks utilisent l’URL dédiée fournie par l’extension.",
    ],
    links: [
      {
        href: "https://chariow.dev/fr/introduction/authentication",
        label: "Authentification API Chariow",
      },
    ],
  },
  {
    id: "installer",
    title: "4. Installer le plugin WordPress",
    steps: [
      {
        n: "1",
        title: "Installation",
        text: "Extensions : Ajouter, rechercher « Chariow Paywall », Installer, Activer. À défaut : Extensions, Téléverser une extension (archive ZIP), lorsque fournie.",
      },
      {
        n: "2",
        title: "Connexion",
        text: "Chariow Paywall, Configuration : saisir la clé API, Valider.",
      },
    ],
    paragraphs: [
      "Après activation, ouvrez le menu Chariow Paywall : si la clé est acceptée, procédez à la synchronisation des produits Licence.",
      "Vérifiez que l’**API REST** n’est pas désactivée (filtres, extensions de sécurité ou fichiers mu-plugins). À défaut, le webhook et certaines fonctions ne fonctionneront pas correctement.",
    ],
  },
  {
    id: "licences-wp",
    title: "5. Licences dans WordPress",
    steps: [
      {
        n: "1",
        title: "Onglet Licences",
        text: "Menu Chariow Paywall, entrée Licences.",
      },
      {
        n: "2",
        title: "Synchroniser",
        text: "Importer depuis Chariow l’ensemble des produits Licence, y compris ceux non visibles sur la boutique.",
      },
      {
        n: "3",
        title: "Activer",
        text: "Activer le produit concerné et, le cas échéant, le définir comme valeur par défaut.",
      },
      {
        n: "4",
        title: "ID manuel",
        text: "Si nécessaire : Ajouter manuellement, identifiant prd_…, Vérifier, Ajouter.",
      },
    ],
    paragraphs: [
      "Chaque article premium peut être associé à l’un des produits synchronisés. Un produit par défaut simplifie la configuration lorsqu’une seule offre prédomine.",
      "Après modification du prix ou de la durée sur Chariow, exécutez une nouvelle synchronisation afin que WordPress reflète les informations affichées sur le paywall.",
    ],
  },
  {
    id: "pulse",
    title: "6. Pulse (webhook)",
    lead: "Le Pulse est le mécanisme de notification de Chariow : lorsqu’un paiement est confirmé, Chariow appelle l’URL de votre site afin que WordPress enregistre l’abonné et envoie le courriel de bienvenue.",
    paragraphs: [
      "L’URL à indiquer dans Chariow est fournie dans WordPress, sous la forme `votre-site/wp-json/cwp/v1/webhook` (voir Chariow Paywall, Webhooks ou Aide).",
      "Les événements habituellement retenus sont la vente conclue (successful.sale) et l’activation de licence (license.activated). Les libellés peuvent varier selon votre interface Chariow.",
      "Sans Pulse, les paiements en ligne ne génèrent pas d’abonné dans WordPress : ni courriel de bienvenue ni entrée dans la liste des abonnés. Les statistiques de l’extension s’appuient sur ces enregistrements.",
      "Après configuration, lancez un test de Pulse depuis Chariow et consultez les journaux WordPress en l’absence de résultat.",
      "En production, l’URL du webhook doit être servie en **HTTPS** ; évitez les redirections superflues susceptibles d’échouer.",
    ],
    steps: [
      {
        n: "1",
        title: "Créer un Pulse",
        text: "Chariow : Automatisations, Pulses.",
      },
      {
        n: "2",
        title: "URL",
        text: "Saisir l’URL du webhook indiquée par l’extension.",
      },
      {
        n: "3",
        title: "Événements",
        text: "Sélectionner les événements de vente et de licence conformément à la documentation Chariow.",
      },
      {
        n: "4",
        title: "Produit",
        text: "Rattacher au produit licence ou laisser vide pour l’ensemble des produits.",
      },
      {
        n: "5",
        title: "Test",
        text: "Enregistrer, envoyer un pulse de test, contrôler les journaux dans Webhooks.",
      },
    ],
  },
  {
    id: "articles-premium",
    title: "7. Marquer un article comme premium",
    paragraphs: [
      "La méthode privilégiée est la boîte à options dans l’éditeur : vous sélectionnez le produit Licence, puis publiez. Les étiquettes et catégories « premium » demeurent possibles à d’autres fins (thème, filtrage) ; la boîte à options assure le rattachement produit pour le paywall.",
      "Dans l’**extrait**, fournissez un contenu suffisant pour inciter à l’abonnement ; le corps complet s’affiche après paiement ou pour les abonnés actifs.",
    ],
    table: {
      headers: ["Méthode", "Comment", "Recommandé"],
      rows: [
        [
          "Boîte à options (éditeur)",
          "Barre latérale : Chariow Paywall, activer, choisir le produit, Publier.",
          "Oui",
        ],
        [
          "Étiquette",
          "Ajouter l’étiquette premium.",
          "Non",
        ],
        [
          "Catégorie",
          "Attribuer une catégorie premium.",
          "Non",
        ],
      ],
    },
  },
  {
    id: "shortcodes",
    title: "Shortcodes",
    lead: "Trois shortcodes couvrent les usages courants : page d’abonnement complète, indication de statut pour le visiteur, bouton isolé vers une offre. Insérez-les depuis l’éditeur WordPress (bloc shortcode ou écran d’aide de l’extension). Le rendu s’affiche à l’emplacement choisi, par exemple sur une page dédiée à l’abonnement.",
    bullets: [
      "**Abonnement** : formulaire complet sur une page dédiée ; rattachement possible à un produit Chariow (identifiant produit).",
      "**Statut** : indique si le visiteur dispose d’un abonnement actif, avec un affichage adapté.",
      "**Bouton** : simple appel à l’action vers le paiement, libellé et produit configurables.",
    ],
    codeExamples: [
      {
        title: "Exemples indicatifs (attributs selon l’écran Chariow Paywall, Aide)",
        code: `[chariow_subscription product_id="prd_xxx"]

[chariow_status]

[chariow_button product_id="prd_xxx" label="S’abonner"]`,
      },
    ],
    paragraphs: [
      "Les noms des shortcodes et la liste des attributs (classes CSS, textes, produit par défaut) figurent dans **Chariow Paywall, Aide**, selon la version installée.",
      "Il est recommandé de réserver une **page dédiée** au formulaire d’abonnement afin de limiter les interférences avec les contenus éditoriaux et d’en faciliter l’analyse.",
    ],
  },
  {
    id: "flux",
    title: "Flux de paiement (vue d’ensemble)",
    bullets: [
      "Le lecteur consulte un article premium.",
      "Le paywall apparaît après l’extrait.",
      "Saisie du nom, du courriel et du téléphone.",
      "Redirection vers le paiement sur Chariow.",
      "Paiement (mobile money ou carte selon l’offre).",
      "Notification Pulse : enregistrement de l’abonné dans WordPress, envoi du courriel de bienvenue.",
      "Accès au contenu débloqué.",
    ],
    paragraphs: [
      "Lorsque le paiement est retardé (réseau mobile), le lecteur peut demeurer sur la page de retour : le Pulse crée l’accès dès confirmation par Chariow, sans intervention manuelle de votre part.",
    ],
  },
  {
    id: "acces",
    title: "Gestion des accès",
    table: {
      headers: ["Cas", "Comportement"],
      rows: [
        ["Administrateur WordPress", "Accès intégral au contenu (paywall non appliqué)."],
        ["Abonné disposant d’un compte WordPress (même courriel)", "Accès automatique."],
        [
          "Abonné sans session ouverte",
          "Formulaire « J’ai déjà un abonnement » : courriel et mot de passe WordPress.",
        ],
        ["Licence expirée", "Accès refusé, paywall affiché."],
        ["Licence révoquée (remboursement)", "Accès retiré via Pulse."],
      ],
    },
    paragraphs: [
      "Le cookie de session est associé au courriel validé par Chariow ; en cas d’incertitude, le lecteur peut emprunter le flux « déjà abonné » sur le paywall.",
      "Les **administrateurs** consultent le contenu sans restriction : pour tester le parcours payant, utilisez un compte lecteur ou la navigation privée.",
    ],
  },
  {
    id: "emails",
    title: "Emails",
    paragraphs: [
      "Lorsqu’un nouvel abonné est confirmé par Pulse, l’extension envoie un courriel de bienvenue via wp_mail(). L’objet, le corps HTML, le logo et la couleur d’en-tête se personnalisent dans Configuration, Emails.",
      "Une extension SMTP (WP Mail SMTP, Post SMTP, etc.) améliore généralement la délivrabilité par rapport à la fonction mail() de PHP.",
      "Variables usuelles : first_name, email, reset_url, expires_at, site_name, etc. La liste exhaustive est indiquée dans l’aide de l’extension.",
      "Après toute modification substantielle du modèle, effectuez un envoi de test depuis l’écran de configuration.",
      "Lors des premiers essais, contrôlez les dossiers indésirables ; pour un volume important, configurez SPF et DKIM au niveau du nom de domaine.",
    ],
  },
  {
    id: "bonnes-pratiques",
    title: "Bonnes pratiques et sécurité",
    bullets: [
      "**HTTPS** : certificat valide pour le domaine du site et du webhook.",
      "**Mises à jour** : WordPress, thème et extensions à jour ; validez sur un environnement de préproduction avant une montée de version majeure.",
      "**Sauvegardes** : sauvegardez la base de données et les fichiers avant toute modification des réglages du paywall.",
      "**Clé API** : ne l’incluez pas dans un dépôt Git ; recourez aux constantes wp-config.php ou à un gestionnaire de secrets le cas échéant.",
      "**Extensions de sécurité** : autorisez les requêtes entrantes vers `/wp-json/cwp/v1/webhook` si un pare-feu applicatif les bloque.",
      "**Cache** : excluez les pages comportant le paywall ou des shortcodes dynamiques lorsque la mise en cache agressive sert d’anciennes versions aux visiteurs authentifiés.",
    ],
    paragraphs: [
      "Pour un contrôle de bout en bout : créez un compte de test sur Chariow avec un montant réduit ou un mode d’essai lorsqu’il est disponible, puis vérifiez la réception du Pulse et du courriel de bienvenue.",
    ],
  },
];

export { documentationFaqItems as faqItems, type FaqItem } from "@/lib/faq-data";
