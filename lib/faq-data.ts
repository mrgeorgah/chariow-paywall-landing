/** Sources uniques pour les FAQ (produit vs technique WordPress). */

import { paymentMethodsMarketingList } from "./site";

export type FaqItem = { q: string; a: string };

/** FAQ marketing (page d’accueil, #faq). */
export const productFaqItems: FaqItem[] = [
  {
    q: "Mes lecteurs doivent-ils créer un compte pour accéder au contenu ?",
    a: "Non. Un compte est créé automatiquement pour chaque abonné après son paiement. Votre lecteur reçoit ses identifiants par email et accède immédiatement au contenu, sans étape supplémentaire.",
  },
  {
    q: "Que se passe-t-il exactement après le paiement ?",
    a: "Chariow notifie votre site en temps réel. L’accès s’ouvre, l’abonné est enregistré, l’email de bienvenue part. Vous ne faites rien.",
  },
  {
    q: "Puis-je proposer plusieurs offres d’abonnement ?",
    a: "Oui. Créez plusieurs produits Licence dans Chariow (mensuel, annuel…) et importez-les en un clic. Tout abonné actif accède à l'ensemble de vos contenus premium, quelle que soit l'offre souscrite.",
  },
  {
    q: "Quels moyens de paiement sont disponibles pour mes lecteurs ?",
    a: `Tous les moyens de paiement disponibles via Chariow selon votre pays — Mobile Money ${paymentMethodsMarketingList}, cartes bancaires et plus encore. Ils sont automatiquement proposés à vos lecteurs, sans aucune configuration de votre côté.`,
  },
  {
    q: "Comment est gérée l’expiration d’un abonnement ?",
    a: "Automatiquement. Deux rappels sont envoyés à J-7 et J-1. À l’expiration, le paywall réapparaît sur vos articles. Aucune action manuelle requise.",
  },
  {
    q: "Puis-je révoquer l’accès d’un abonné depuis WordPress ?",
    a: "Oui. Depuis la page Abonnés dans votre administration, révoquez ou supprimez un accès en un clic. L’abonné perd immédiatement l’accès à vos contenus premium.",
  },
  {
    q: "Les données de paiement de mes lecteurs transitent-elles par mon serveur ?",
    a: "Jamais. Le paiement est entièrement géré par Chariow. Votre WordPress ne reçoit qu’une confirmation une fois la transaction finalisée.",
  },
  {
    q: "Le plugin fonctionne-t-il avec n’importe quel thème WordPress ?",
    a: "Oui. Chariow Paywall s’intègre avec n’importe quel thème WordPress sans modification. Le bloc paywall s’adapte automatiquement à votre design.",
  },
];

/** FAQ technique et dépannage (documentation, #faq). */
export const documentationFaqItems: FaqItem[] = [
  {
    q: "Le plugin fonctionne-t-il avec tous les thèmes ?",
    a: "Oui. Le bloc paywall utilise des styles sobres ; la couleur du bouton est réglable dans la configuration. En cas de conflit CSS rare, un thème enfant ou une règle CSS ciblée suffit en général.",
  },
  {
    q: "Faut-il un plugin e-commerce ou un panier ?",
    a: "Non pour l’abonnement au contenu : le plugin utilise l’API Chariow. Vous n’avez pas besoin d’empiler un catalogue e-commerce classique si vous vendez surtout l’accès.",
  },
  {
    q: "Les lecteurs doivent-ils créer un compte WordPress ?",
    a: "Non. L’accès peut reposer sur l’email et un cookie sécurisé ; les comptes WordPress avec le même email sont reconnus automatiquement.",
  },
  {
    q: "Produit masqué sur la boutique Chariow ?",
    a: "Le produit peut rester invisible sur le storefront tout en étant publié côté API. Vous pouvez aussi l’ajouter manuellement par ID dans Licences.",
  },
  {
    q: "Que se passe-t-il si le Pulse échoue ?",
    a: "Chariow retente les envois. Consultez les logs Webhooks dans WordPress et testez depuis le dashboard Chariow. Vérifiez que l’URL n’est pas bloquée par un pare-feu ou un plugin de sécurité.",
  },
  {
    q: "Plusieurs offres (mensuel / annuel) ?",
    a: "Créez plusieurs produits Licence sur Chariow (mensuel, annuel…) et synchronisez-les. Vous pouvez assigner un produit par article pour afficher le bon bloc d’abonnement — tout abonné actif accède à l’ensemble des contenus premium.",
  },
  {
    q: "Les emails ne partent pas ?",
    a: "Lancez le diagnostic dans Configuration, section Emails ; configurez SMTP si la fonction mail() PHP est bloquée par l’hébergeur.",
  },
  {
    q: "Lien « mot de passe » invalide dans l’email ?",
    a: "Le lien WordPress est à usage unique et limité dans le temps. Un second email peut invalider le premier ; utilisez « Mot de passe oublié » sur wp-login si besoin.",
  },
  {
    q: "Erreur « Bad hCaptcha nonce » sur wp-login ?",
    a: "Souvent dû à un plugin hCaptcha ou au cache sur la page de connexion. Excluez wp-login.php du cache ou ajustez hCaptcha.",
  },
  {
    q: "L’API REST répond 404 ou est bloquée ?",
    a: "Vérifiez les permaliens (réenregistrer), les règles .htaccess et les plugins de sécurité qui restreignent /wp-json/. Le webhook et la synchro des licences nécessitent une REST joignable.",
  },
  {
    q: "Comment tester sans encaisser d’argent réel ?",
    a: "Utilisez un environnement de staging avec la même configuration Pulse, ou un montant minimal selon les options Chariow. Vérifiez toujours la réception du Pulse dans les logs WordPress.",
  },
  {
    q: "Plusieurs auteurs éditent les articles premium ?",
    a: "Oui. Tout utilisateur avec le droit de publier peut cocher la metabox premium et choisir le produit Licence, selon les rôles que vous définissez.",
  },
];
