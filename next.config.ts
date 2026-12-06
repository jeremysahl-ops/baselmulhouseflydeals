import type { NextConfig } from 'next';

/**
 * Aiguillage des langues (06/12/2026). Les pages vivent sous app/[lang]/ :
 *   - /…           → français : on sert /fr/… sans changer l'adresse affichée ;
 *   - /de/…, /en/… → servies telles quelles ;
 *   - /fr/…        → redirigé vers /… pour ne pas avoir deux adresses pour la même page.
 * À la première visite d'une page française, on choisit la langue selon le pays (pays francophone → français,
 * Allemagne/Autriche/Liechtenstein → allemand, Suisse → langue du navigateur, reste du monde → anglais).
 * Le choix est retenu dans le cookie `lang`, écrit par le navigateur (components/RetenirLangue.tsx et les drapeaux).
 *
 * Tout passe par les règles ci-dessous, appliquées directement par Vercel : aucun programme ne tourne à chaque visite
 * et les pages restent servies depuis la réserve (avant, un « proxy » tournait à chaque page vue et déposait un
 * cookie, ce qui empêchait la mise en réserve et a fait dépasser le quota gratuit en novembre 2026).
 */
const FRANCOPHONES = 'FR|BE|LU|MC|RE|GP|MQ|GF|YT|NC|PF|PM|BL|MF|WF|SN|CI|ML|BF|NE|TG|BJ|GN|CM|GA|CG|CD|MG|TD|CF|DJ|KM|BI|RW|HT|MA|TN|DZ|MU|SC|VU';
const GERMANOPHONES = 'DE|AT|LI';
// Les moteurs de recherche ne sont jamais redirigés (pas de drapeau « insensible à la casse » ici : variantes écrites).
const ROBOT = '.*([Bb]ot|BOT|[Cc]rawl|[Ss]pider|[Ss]lurp|facebookexternalhit|[Pp]review).*';

// Pages françaises : tout sauf /de, /en, /fr, les routes techniques et les fichiers (adresse avec un point).
const PAGE_FR = '(?!(?:de|en|fr)(?:/|$)|api/|go/|hotel/|_next/|opengraph-image)[^.]*';

type Condition = { type: 'header' | 'cookie'; key: string; value?: string };

// Une vraie visite (pas un robot, pas une navigation interne du site) : sinon, pas de changement de langue.
const VISITE: Condition[] = [
  { type: 'header', key: 'user-agent', value: ROBOT },
  { type: 'header', key: 'rsc' },
  { type: 'header', key: 'next-router-prefetch' },
];

const SANS_CHOIX: Condition = { type: 'cookie', key: 'lang' };

// Cas où une page française doit partir vers /de ou /en.
const VERS: { langue: 'de' | 'en'; has: Condition[]; missing?: Condition[] }[] = [
  { langue: 'de', has: [{ type: 'cookie', key: 'lang', value: 'de' }] },
  { langue: 'en', has: [{ type: 'cookie', key: 'lang', value: 'en' }] },
  { langue: 'de', has: [{ type: 'header', key: 'x-vercel-ip-country', value: GERMANOPHONES }], missing: [SANS_CHOIX] },
  { langue: 'en', has: [{ type: 'header', key: 'x-vercel-ip-country', value: 'CH' }, { type: 'header', key: 'accept-language', value: '[Ee][Nn].*' }], missing: [SANS_CHOIX] },
  { langue: 'de', has: [{ type: 'header', key: 'x-vercel-ip-country', value: 'CH' }], missing: [SANS_CHOIX, { type: 'header', key: 'accept-language', value: '([Ff][Rr]|[Ee][Nn]).*' }] },
  { langue: 'en', has: [{ type: 'header', key: 'x-vercel-ip-country', value: '[A-Za-z]{2}' }], missing: [SANS_CHOIX, { type: 'header', key: 'x-vercel-ip-country', value: `${FRANCOPHONES}|${GERMANOPHONES}|CH` }] },
];

const choixDeLangue = VERS.flatMap(({ langue, has, missing = [] }) => [
  { source: '/', destination: `/${langue}`, permanent: false, has, missing: [...missing, ...VISITE] },
  { source: `/:path(${PAGE_FR})`, destination: `/${langue}/:path`, permanent: false, has, missing: [...missing, ...VISITE] },
]);

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },
  trailingSlash: false,
  // Ancienne rubrique « Hôtels », qui n'a jamais contenu de deal : on renvoie vers l'accueil.
  // Le site a déménagé sur www.flybsl.com (17/11/2026) : l'ancien domaine et flybsl.com sans « www »
  // renvoient définitivement vers la même page sur www.flybsl.com.
  async redirects() {
    return [
      { source: '/vol-hotel', destination: '/', permanent: false },
      { source: '/:path*', has: [{ type: 'host', value: '(www\\.)?baselmulhouseflydeals\\.com' }], destination: 'https://www.flybsl.com/:path*', permanent: true },
      { source: '/:path*', has: [{ type: 'host', value: 'flybsl\\.com' }], destination: 'https://www.flybsl.com/:path*', permanent: true },
      { source: '/fr', destination: '/', permanent: true },
      { source: '/fr/:path*', destination: '/:path*', permanent: true },
      ...choixDeLangue,
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/fr' },
        { source: `/:path(${PAGE_FR})`, destination: '/fr/:path' },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  // Un package-lock.json parasite dans le dossier utilisateur : sans ça, Turbopack le prend pour racine.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
