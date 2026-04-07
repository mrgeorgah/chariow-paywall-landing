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
    body: "Connectez votre compte Chariow en quelques secondes. Importez vos produits en un clic et commencez à monétiser vos contenus immédiatement.",
    Icon: IconSynchronisation,
  },
  {
    title: "Restriction",
    body: "Transformez n’importe quel article en contenu premium. Activez la protection depuis l’éditeur ou la modification rapide, sans aucune compétence technique.",
    Icon: IconRestriction,
  },
  {
    title: "Intégration",
    body: "Intégrez le bloc de souscription directement dans vos articles ou sur toute page de votre site grâce aux shortcodes inclus. Sans code, sans friction.",
    Icon: IconIntegration,
  },
  {
    title: "Personnalisation",
    body: "Personnalisez entièrement votre bloc paywall et vos emails. Couleurs, logo, textes : chaque détail reflète votre marque, pas celle d’un plugin générique.",
    Icon: IconPersonnalisation,
  },
  {
    title: "Paiement",
    body: `Offrez à vos lecteurs la possibilité de payer par paiement mobile ${paymentMethodsMarketingList} ou par carte bancaire. Chariow gère tout l’encaissement.`,
    Icon: IconPaiement,
  },
  {
    title: "Sécurisation",
    body: "Protégez chaque session abonné avec un cookie signé cryptographiquement. Chaque notification Chariow est authentifiée avant d’être traitée par votre site.",
    Icon: IconSecurisation,
  },
  {
    title: "Automatisation",
    body: "Laissez le plugin travailler à votre place. Accès, email de bienvenue, rappels à J-7 et J-1 : tout se déclenche automatiquement après chaque paiement confirmé.",
    Icon: IconAutomatisation,
  },
  {
    title: "Portail",
    body: "Offrez à vos abonnés un espace dédié pour gérer leur session et consulter leur statut. La page est créée et configurée automatiquement dès l’activation du plugin.",
    Icon: IconPortail,
  },
  {
    title: "Gestion d’abonnés",
    body: "Prenez le contrôle de votre base abonnés. Filtrez, recherchez, révoquez ou restaurez un enregistrement et exportez vos données en CSV en un clic.",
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
