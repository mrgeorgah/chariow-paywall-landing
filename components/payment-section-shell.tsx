import type { ReactNode } from "react";

/**
 * Bandeau pleine largeur pour le défilement (échappe au max-w-content du texte).
 */
export function PaymentSectionShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-full">
      <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen max-w-[100vw] overflow-hidden px-0">
        {children}
      </div>
    </div>
  );
}
