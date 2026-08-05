# Chariow Paywall, site vitrine

Landing Next.js (App Router) pour le plugin WordPress **Chariow Paywall**.

Typographie : **Epilogue** (titres) et **Sora** (corps), via `next/font/google`.

## Prérequis

- **Node.js** 22 ou supérieur (voir `.nvmrc` et le champ `engines` dans `package.json`).

## Démarrage

```bash
cd chariow-paywall-landing
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

Copier `.env.example` vers `.env.local` (ou `.env`) et définir `NEXT_PUBLIC_SITE_URL` avec l’URL **réelle** du site en production (SEO, Open Graph, sitemap).

## Scripts utiles

| Commande | Rôle |
|----------|------|
| `npm run dev` | Serveur de développement |
| `npm run dev:clean` | Supprime `.next` puis lance le dev |
| `npm run build` | Build production |
| `npm start` | Sert le build (après `build`) |
| `npm run lint` | ESLint |
| `npm run typecheck` | Vérification TypeScript sans émettre de fichiers |

## Ressources (`public/`)

| Fichier | Usage |
|--------|--------|
| `logo.svg` | Bandeau, header (import plugin) |
| `icon.svg` | Favicon / PWA / pied de page |
| `logo-cinepium.svg` | Preuve sociale (section « Ils nous font confiance », `lib/landing-content.ts`) |
| `*.svg` (Momo, Visa, Wave, etc.) | Logos du bandeau moyens de paiement — liste dans `lib/payment-methods.ts` |

Tu peux remplacer ces fichiers en gardant les mêmes noms, ou adapter les chemins dans `lib/payment-methods.ts` et `lib/landing-content.ts`.

## SEO & réseaux sociaux

- **`lib/site.ts`** : URL canonique, titre, description, handle Twitter (à ajuster).
- **`app/layout.tsx`** : métadonnées (`title`, `description`, `openGraph`, `twitter`, `robots`, `canonical`, mots-clés).
- **`app/opengraph-image.tsx` / `app/twitter-image.tsx`** : image 1200×630 générée pour les partages.
- **`app/robots.ts`** : `robots.txt` + lien vers le sitemap.
- **`app/sitemap.ts`** : `sitemap.xml` (accueil, documentation, fonctionnalités, support).
- **`app/manifest.ts`** : PWA / thème (`manifest.webmanifest`).
- **`components/json-ld.tsx`** : données structurées JSON-LD (`Organization`, `SoftwareApplication`, `WebSite`).

## Déploiement

- Sur **Vercel** (ou équivalent) : définir `NEXT_PUBLIC_SITE_URL` dans les variables d’environnement du projet pour l’URL de production.
- **`next.config.ts`** : en-têtes HTTP de sécurité de base (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, etc.).

## Pages

| URL | Contenu |
|-----|--------|
| `/` | Accueil : valeur produit, paiements, grille de points forts |
| `/fonctionnalités` | Liste détaillée des capacités du plugin |
| `/documentation` | Guide aligné sur DOCUMENTATION.md du plugin (v1.0.2) : 6 étapes, shortcodes, e-mails, abonnés, développeurs, confidentialité, FAQ |
| `/support` | Contacts et liens utiles |

## Structure

- `app/(site)/layout.tsx` : en-tête + pied de page communs
- `app/(site)/page.tsx` : accueil
- `content/doc-data.ts` : données de la doc (éditable)
- `components/site-header.tsx`, `site-footer.tsx`, `doc-section.tsx`
- `app/globals.css` : Tailwind + classes `ds-*`

## Build production

```bash
npm run build
npm start
```
