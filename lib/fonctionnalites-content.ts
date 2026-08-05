/** Fonctionnalités produit (source unique : page dédiée et aperçu accueil). */

import type { ComponentType } from "react";
import {
  IconAutomatisation,
  IconGestionAbonnes,
  IconIntegration,
  IconPaiement,
  IconPersonnalisation,
  IconPortail,
  IconRestriction,
  IconSecurisation,
  IconStatistiques,
  IconSynchronisation,
} from "@/components/fonctionnalites-icons";
import { paymentMethodsMarketingList } from "./site";

export type FonctionnaliteIcon = ComponentType<{ className?: string }>;

/** Titres, textes et icônes (une seule liste pour éviter tout décalage d’indice). */
export const fonctionnalitesItems: readonly {
  title: string;
  body: string;
  Icon: FonctionnaliteIcon;
}[] = [
  {
    title: "Synchronisation",
    body: "Connectez votre compte Chariow avec votre clé API. Récupérez vos produits Licence en un clic, y compris ceux masqués sur la vitrine, puis définissez l’offre par défaut.",
    Icon: IconSynchronisation,
  },
  {
    title: "Restriction",
    body: "Activez le paywall depuis l’éditeur, choisissez une offre, ou utilisez l’étiquette / catégorie premium. Une colonne Paywall repère les contenus protégés d’un coup d’œil.",
    Icon: IconRestriction,
  },
  {
    title: "Intégration",
    body: "Insérez le bloc d’abonnement complet, un bouton seul ou le statut d’abonnement via les shortcodes [cwp_subscribe], [cwp_button] et [cwp_status].",
    Icon: IconIntegration,
  },
  {
    title: "Personnalisation",
    body: "Personnalisez le bloc paywall (textes, couleurs, extrait), le badge Premium et l’e-mail de bienvenue : sujet, HTML, logo et couleur d’en-tête.",
    Icon: IconPersonnalisation,
  },
  {
    title: "Paiement",
    body: `Offrez à vos lecteurs la possibilité de payer par paiement mobile ${paymentMethodsMarketingList} ou par carte bancaire. Chariow gère tout l’encaissement : aucune donnée bancaire ne transite par votre site.`,
    Icon: IconPaiement,
  },
  {
    title: "Sécurisation",
    body: "Protégez chaque session abonné avec un cookie signé cryptographiquement. Chaque notification Chariow est authentifiée avant d’être traitée par votre site.",
    Icon: IconSecurisation,
  },
  {
    title: "Automatisation",
    body: "Pulse reçu : accès ouvert. Puis e-mail de bienvenue, rappels à J-7 et J-1, et e-mail de fin d’accès à l’expiration ou à la révocation, sans intervention de votre part.",
    Icon: IconAutomatisation,
  },
  {
    title: "Portail",
    body: "À l’activation, le plugin crée les pages Mon compte et Abonnement. L’espace abonné reprend le logo de votre site et votre couleur d’accent.",
    Icon: IconPortail,
  },
  {
    title: "Gestion d’abonnés",
    body: "Recherchez, filtrez par statut, offre ou période. Révoquez (avec e-mail optionnel), supprimez vers la corbeille, restaurez, et exportez en CSV.",
    Icon: IconGestionAbonnes,
  },
  {
    title: "Statistiques",
    body: "Visualisez en temps réel vos abonnés actifs, vos indicateurs clés et l’ensemble des événements reçus depuis Chariow. Exportez tout en CSV par période.",
    Icon: IconStatistiques,
  },
];

/** Textes seuls (aperçu accueil, référence par titre). */
export const fonctionnalitesBlocks = fonctionnalitesItems.map(
  ({ Icon: _icon, ...block }) => block,
);
