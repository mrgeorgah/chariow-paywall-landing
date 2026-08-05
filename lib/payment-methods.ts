/** Logos et libellés du bandeau moyens de paiement (accueil). */

const pm = [
  { file: "Momo.svg", label: "MTN Mobile Money" },
  { file: "orange_money_1.svg", label: "Orange Money" },
  { file: "mixx_by_yas.svg", label: "Mixx by Yas" },
  { file: "waa.svg", label: "WAA" },
  { file: "djamo.svg", label: "Djamo" },
  { file: "wave.svg", label: "Wave" },
  { file: "visa.svg", label: "Visa" },
  { file: "mastercard.svg", label: "Mastercard" },
] as const;

export type PaymentMethod = (typeof pm)[number];

export const paymentMethods: PaymentMethod[] = [...pm];

/**
 * Les pistes sont dupliquées à l’affichage pour boucler : chaque rangée liste donc
 * les huit moyens une seule fois, et son premier élément diffère du dernier pour
 * qu’aucun logo ne se retrouve deux fois de suite à la jointure de la boucle.
 * Les deux rangées gardent des ordres distincts, sans logo commun à un même rang.
 */
export const paymentMarqueeRowA: PaymentMethod[] = [
  pm[0],
  pm[6],
  pm[2],
  pm[5],
  pm[7],
  pm[1],
  pm[4],
  pm[3],
];

export const paymentMarqueeRowB: PaymentMethod[] = [
  pm[1],
  pm[3],
  pm[6],
  pm[4],
  pm[0],
  pm[7],
  pm[2],
  pm[5],
];
