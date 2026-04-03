/**
 * Une icône par fonctionnalité (ordre = fonctionnalitesBlocks).
 */

import type { ReactNode } from "react";

type IconProps = { className?: string };

function strokeIcon(paths: ReactNode, props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
      aria-hidden
    >
      {paths}
    </svg>
  );
}

/** Synchronisation : import / sync API */
export function IconSynchronisation(props: IconProps) {
  return strokeIcon(
    <>
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <polyline points="3 3 3 8 8 8" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <polyline points="21 21 21 16 16 16" />
    </>,
    props,
  );
}

/** Restriction : contenu verrouillé */
export function IconRestriction(props: IconProps) {
  return strokeIcon(
    <>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>,
    props,
  );
}

/** Intégration : shortcodes */
export function IconIntegration(props: IconProps) {
  return strokeIcon(
    <>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </>,
    props,
  );
}

/** Personnalisation : marque / réglages */
export function IconPersonnalisation(props: IconProps) {
  return strokeIcon(
    <>
      <line x1="4" y1="21" x2="4" y2="14" />
      <line x1="4" y1="10" x2="4" y2="3" />
      <line x1="12" y1="21" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12" y2="3" />
      <line x1="20" y1="21" x2="20" y2="16" />
      <line x1="20" y1="12" x2="20" y2="3" />
      <line x1="1" y1="14" x2="7" y2="14" />
      <line x1="9" y1="8" x2="15" y2="8" />
      <line x1="17" y1="16" x2="23" y2="16" />
    </>,
    props,
  );
}

/** Paiement : carte / encaissement */
export function IconPaiement(props: IconProps) {
  return strokeIcon(
    <>
      <rect x="1" y="4" width="22" height="16" rx="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </>,
    props,
  );
}

/** Sécurisation */
export function IconSecurisation(props: IconProps) {
  return strokeIcon(
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    props,
  );
}

/** Automatisation : déclenchements */
export function IconAutomatisation(props: IconProps) {
  return strokeIcon(
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
    props,
  );
}

/** Portail : espace abonné */
export function IconPortail(props: IconProps) {
  return strokeIcon(
    <>
      <rect x="3" y="3" width="7" height="9" />
      <rect x="14" y="3" width="7" height="5" />
      <rect x="14" y="12" width="7" height="9" />
      <rect x="3" y="16" width="7" height="5" />
    </>,
    props,
  );
}

/** Gestion d'abonnés */
export function IconGestionAbonnes(props: IconProps) {
  return strokeIcon(
    <>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>,
    props,
  );
}

/** Statistiques */
export function IconStatistiques(props: IconProps) {
  return strokeIcon(
    <>
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </>,
    props,
  );
}
