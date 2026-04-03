import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "475px",
      },
      colors: {
        /** Surfaces chaudes (section Pourquoi), maquette crème/pêche. */
        surface: {
          page: "#FFFBF5",
          peach: "#FDEBD0",
          "peach-ring": "#F5D5B8",
          cream: "#FFF9E5",
          "cream-border": "#F0E4C4",
          "cream-border-hover": "#E8D9B8",
          divider: "#EDE6D8",
        },
        brand: {
          DEFAULT: "#FFCC00",
          foreground: "#171000",
          muted: "#EAB800",
        },
      },
      boxShadow: {
        /** Accent jaune léger (évite l’effet néon). */
        "brand-soft":
          "0 1px 2px rgba(0, 0, 0, 0.04), 0 4px 20px -4px rgba(255, 204, 0, 0.22)",
        /** Cartes type SaaS premium */
        card: "0 1px 2px rgba(0, 0, 0, 0.04), 0 12px 40px -12px rgba(0, 0, 0, 0.08)",
        "card-hover":
          "0 2px 4px rgba(0, 0, 0, 0.04), 0 20px 48px -16px rgba(0, 0, 0, 0.1)",
      },
      fontFamily: {
        /** Corps & descriptions : Sora (`layout.tsx`). */
        sans: ["var(--font-sora)", "system-ui", "sans-serif"],
        /** Titres : Epilogue */
        heading: ["var(--font-epilogue)", "var(--font-sora)", "system-ui", "sans-serif"],
        /** Code, clés API (pile système ; deux polices max sur le site : Sora + Epilogue) */
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        /** Corps long type doc / listes (≈15px) */
        "ds-prose": ["0.9375rem", { lineHeight: "1.625" }],
        /** Légendes, pied de page secondaire */
        "ds-caption": ["0.8125rem", { lineHeight: "1.5" }],
      },
      borderRadius: {
        /** Cartes type pilule (landing « Pourquoi », gros blocs) */
        card: "1.75rem",
      },
      maxWidth: {
        /** Largeur coquille site (= `max-w-6xl` Tailwind) : header, grilles, landing. */
        content: "72rem",
        /** Colonnes de lecture longue (listes, doc, FAQ) (= `max-w-5xl`). */
        reading: "64rem",
      },
    },
  },
  plugins: [],
};

export default config;
