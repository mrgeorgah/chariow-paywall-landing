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

export const paymentMarqueeRowA: PaymentMethod[] = [
  pm[0],
  pm[6],
  pm[2],
  pm[5],
  pm[7],
  pm[1],
  pm[4],
  pm[3],
  pm[0],
];

export const paymentMarqueeRowB: PaymentMethod[] = [
  pm[6],
  pm[3],
  pm[0],
  pm[2],
  pm[4],
  pm[7],
  pm[1],
  pm[5],
  pm[6],
];
