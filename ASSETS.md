# Emplacements des médias réels

Le site utilise actuellement des placeholders visuels premium (dégradés bleu marine/or,
motifs géométriques, icônes) générés en CSS via `src/components/ui/MediaPlaceholder.tsx`.
Aucune photo/vidéo réelle n'est nécessaire pour que le site fonctionne, mais voici où
déposer les fichiers définitifs quand ils seront disponibles.

## Vidéo Hero (page d'accueil)

- `public/videos/hero-drone.mp4` — vidéo drone plein écran (16:9, ~15-30s en boucle, sans son, < 15 Mo idéalement)
- `public/images/hero/hero-poster.jpg` — image affichée pendant le chargement de la vidéo

Ces deux chemins sont déjà référencés dans `src/components/home/Hero.tsx` (balises
`<video>` / `poster`) : il suffit de déposer les fichiers, aucune modification de code
n'est nécessaire.

## Photo du fondateur

- Remplacer le composant `<MediaPlaceholder tone="gold" icon={UserRound} ... />` dans
  `src/components/sections/FounderSection.tsx` par un `next/image` pointant vers
  `public/images/founder/moudze-william-fodouop.jpg`.

## Réalisations (galerie)

- Un fichier par projet, nommé d'après le `slug` défini dans `src/data/projects.ts`,
  ex. `public/images/realisations/villa-prestige-bonapriso.jpg`.
- Dans `src/components/sections/Gallery.tsx`, remplacer `<MediaPlaceholder>` par
  `next/image` avec `src={`/images/realisations/${project.slug}.jpg`}`.

## Actualités

- Même logique : `public/images/actualites/{slug}.jpg`, à brancher dans
  `src/components/sections/NewsGrid.tsx`.

## Diaspora

- `public/images/diaspora/suivi-video-chantier.jpg` — illustration suivi vidéo à distance,
  à brancher dans `src/components/sections/DiasporaSection.tsx`.

## Logo

- `public/images/logo/willbric-logo.svg` — logo vectoriel réel. Le favicon et l'image
  Open Graph sont pour l'instant générés dynamiquement (`src/app/icon.tsx` et
  `src/app/opengraph-image.tsx`, via `next/og`) — aucun fichier requis, mais peuvent être
  remplacés par de vrais fichiers si un logo définitif existe.

## Note sur les polices (Poppins / Montserrat)

Le site utilise `next/font/google` (voir `src/app/layout.tsx`), qui télécharge les
polices depuis Google Fonts **au moment du build**. Cela fonctionne automatiquement sur
Vercel ou toute machine avec accès Internet — aucune action requise. (Dans le
bac à sable de développement utilisé pour générer ce projet, l'accès à
`fonts.googleapis.com` était bloqué ; la build a donc été vérifiée avec des polices
système temporaires, puis les vraies polices ont été restaurées avant livraison.)
