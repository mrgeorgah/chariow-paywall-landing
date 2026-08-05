/** Sources uniques pour les FAQ (produit vs technique WordPress). */

import { paymentMethodsMarketingList } from "./site";

export type FaqItem = { q: string; a: string };

/** FAQ marketing (page d’accueil, #faq). */
export const productFaqItems: FaqItem[] = [
  {
    q: "Mes lecteurs doivent-ils créer un compte pour accéder au contenu ?",
    a: "Non. Le plugin crée un compte WordPress automatiquement après le paiement et envoie un lien pour définir le mot de passe. Aucune étape supplémentaire à imposer au lecteur.",
  },
  {
    q: "Que se passe-t-il exactement après le paiement ?",
    a: "Chariow envoie un Pulse à votre site. L’accès s’ouvre, l’abonné est enregistré, l’e-mail de bienvenue part. Vous ne faites rien.",
  },
  {
    q: "Puis-je proposer plusieurs offres d’abonnement ?",
    a: "Oui. Créez plusieurs produits Licence dans Chariow (mensuel, annuel…) et importez-les via Licences → Récupérer depuis Chariow. Tout abonné actif accède à l’ensemble de vos contenus premium, quelle que soit l’offre souscrite.",
  },
  {
    q: "Quels moyens de paiement sont disponibles pour mes lecteurs ?",
    a: `Tous les moyens de paiement disponibles via Chariow selon votre pays : Mobile Money ${paymentMethodsMarketingList}, cartes bancaires et bien d’autres. Ils sont automatiquement proposés à vos lecteurs, sans aucune configuration de votre côté.`,
  },
  {
    q: "Comment est gérée l’expiration d’un abonnement ?",
    a: "Automatiquement. Deux rappels partent à J-7 et J-1. À l’expiration (ou sur Pulse license.expired / license.revoked), l’accès se ferme et un e-mail de fin d’accès peut être envoyé. Aucune action manuelle requise.",
  },
  {
    q: "Puis-je révoquer l’accès d’un abonné depuis WordPress ?",
    a: "Oui. Depuis Abonnés, révoquez un accès en un clic. Le plugin demande si l’abonné doit être prévenu par e-mail. Vous pouvez aussi supprimer l’enregistrement (avec corbeille) puis le restaurer si besoin.",
  },
  {
    q: "Les données de paiement de mes lecteurs transitent-elles par mon serveur ?",
    a: "Jamais. Le paiement est entièrement traité par Chariow. Votre WordPress ne reçoit qu’une confirmation une fois la transaction finalisée.",
  },
  {
    q: "Le plugin fonctionne-t-il avec n’importe quel thème WordPress ?",
    a: "Oui. Chariow Paywall s’intègre avec n’importe quel thème WordPress sans modification. Le bloc paywall s’adapte automatiquement à votre design.",
  },
];

/** FAQ technique et dépannage (documentation, #faq), alignée sur DOCUMENTATION.md. */
export const documentationFaqItems: FaqItem[] = [
  {
    q: "L’accès ne s’ouvre pas après un paiement",
    a: "Ouvrez Chariow Paywall → Webhooks et regardez le journal. Aucune entrée : le Pulse n’arrive pas, vérifiez que l’URL est en HTTPS et que votre hébergeur ne bloque pas les requêtes entrantes. Entrée en error_no_email : le Pulse ne contient pas d’adresse e-mail exploitable. Entrée en unsupported : l’événement reçu n’est pas géré, vérifiez la sélection de votre Pulse (successful.sale, license.revoked, license.expired).",
  },
  {
    q: "L’abonné reçoit deux e-mails",
    a: "Désactivez « Envoyer automatiquement la clé de licence par email » dans les paramètres du produit Chariow. Le plugin envoie déjà l’e-mail de bienvenue avec le lien de définition du mot de passe.",
  },
  {
    q: "Les e-mails arrivent en indésirables",
    a: "Ce n’est pas un défaut du plugin. Installez un plugin SMTP et utilisez une adresse d’expédition à votre domaine (SPF/DKIM/DMARC). Le diagnostic intégré (Configuration → Emails) contrôle votre configuration d’envoi.",
  },
  {
    q: "Le lien « définir mon mot de passe » est invalide",
    a: "Ce lien est à usage unique et limité dans le temps. Un second e-mail invalide le premier. Excluez wp-login.php de votre cache. En dernier recours, utilisez « Mot de passe oublié ».",
  },
  {
    q: "Le paywall s’affiche alors que je suis connecté",
    a: "Les administrateurs voient toujours le contenu. Pour tester le rendu réel, utilisez une fenêtre de navigation privée ou un compte lecteur.",
  },
  {
    q: "Les rappels ne partent pas",
    a: "Ils dépendent de WP-Cron, qui se déclenche au passage des visiteurs. Sur un site sans trafic, déclenchez la tâche par un vrai cron système. Le plugin rattrape les rappels non envoyés, chacun ne partant qu’une seule fois.",
  },
  {
    q: "Quels événements Pulse faut-il activer ?",
    a: "Exclusivement successful.sale, license.revoked et license.expired. Ne sélectionnez pas « Tous les événements ». Si votre boutique n’émet pas successful.sale pour ce produit, activez license.issued à sa place, sans cumuler les deux.",
  },
  {
    q: "Produit masqué sur la boutique Chariow ?",
    a: "Le produit peut rester invisible sur la vitrine tout en étant utilisable par le plugin. Importez-le via Licences → Récupérer depuis Chariow, ou ajoutez-le manuellement avec son identifiant prd_….",
  },
  {
    q: "Plusieurs offres (mensuel / annuel) ?",
    a: "Créez plusieurs produits Licence sur Chariow et synchronisez-les. Définissez un produit par défaut, ou choisissez une offre différente par article dans la barre latérale. Tout abonné actif accède à l’ensemble des contenus premium.",
  },
  {
    q: "L’API REST répond 404 ou est bloquée ?",
    a: "Vérifiez les permaliens (réenregistrer), les règles .htaccess et les plugins de sécurité qui restreignent /wp-json/. Le webhook (/wp-json/cwp/v1/webhook) et la synchro des licences nécessitent une REST joignable.",
  },
  {
    q: "Après une restauration, l’abonné ne peut plus se connecter ?",
    a: "Normal : le mot de passe d’origine n’est pas récupérable. L’abonné doit passer par « Mot de passe oublié » pour en définir un nouveau.",
  },
  {
    q: "Faut-il un plugin e-commerce ou un panier ?",
    a: "Non. Le plugin utilise l’API Chariow pour les sessions de paiement. Vous n’avez pas besoin d’empiler un catalogue e-commerce classique si vous vendez surtout l’accès.",
  },
];
