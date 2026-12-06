// Séjours vol + hôtel au départ de Bâle-Mulhouse, REPRIS de sites de voyagistes (onglet « Séjours »).
// FlyBSL ne vend rien : chaque ligne renvoie vers l'offre chez le site qui la publie.
// Règles : uniquement des faits courts (aucun texte ni photo recopiés), prix vu sur la page du site source
// le jour `vuLe`, et l'offre disparaît du site après `jusquAu` (ou dès que la date de départ est trop proche).
// Pas de « −X % » ni de prix barré : seulement le prix affiché par le site.

export type Formule = 'petit-dejeuner' | 'demi-pension' | 'pension-complete' | 'tout-compris';

export interface Sejour {
  /** Ville ou région, telle qu'affichée (français). */
  destination: string;
  /** Code pays ISO (pour le drapeau et le nom du pays). */
  pays: string;
  /** Aéroport dont la photo illustre le séjour (même ville seulement) ; sinon déduit du nom de la destination. */
  code?: string;
  /** Hôtel ou nom du séjour, tel que publié par le site. */
  titre: string;
  /** Voyagiste qui organise le séjour (ex. Fram, Plein Vent). */
  voyagiste: string;
  /** Site où l'offre est publiée et réservée. */
  source: string;
  url: string;
  nuits: number;
  formule?: Formule;
  /** Date de départ affichée pour ce prix (AAAA-MM-JJ). */
  depart: string;
  /** Prix par personne, en euros, vol + hôtel. */
  prix: number;
  /** Jour où le prix a été vu sur le site source (AAAA-MM-JJ). */
  vuLe: string;
  /** Dernier jour d'affichage (AAAA-MM-JJ). */
  jusquAu: string;
}

export const SEJOURS: Sejour[] = [
  { destination: "Marrakech", pays: 'MA', titre: "Riad Les Jardins des Lilas", voyagiste: "Thalasso n°1 Flex", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/maroc/riad-les-jardins-des-lilas/492449?from=2685&duration=3-2', nuits: 2, depart: '2027-02-16', prix: 131, vuLe: '2026-12-06', jusquAu: '2026-12-27' },
  { destination: "Porticcio", pays: 'FR', titre: "Résidence Suite Home Porticcio 4*", voyagiste: "Thalasso n°1 Flex", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/france/residence-suite-home-porticcio-4-etoiles/540366?from=2685&duration=3-2', nuits: 2, depart: '2027-04-07', prix: 157, vuLe: '2026-12-06', jusquAu: '2026-12-27' },
  { destination: "Malte", pays: 'MT', titre: "Hôtel Relax Inn ***", voyagiste: "Plein Vent", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/malte/hotel-relax-inn-3-etoiles/292570?from=2685&duration=3-2', nuits: 2, formule: 'petit-dejeuner', depart: '2027-02-16', prix: 157, vuLe: '2026-12-06', jusquAu: '2026-12-27' },
  { destination: "Marrakech", pays: 'MA', titre: "Zalagh Kasbah & Spa", voyagiste: "Thalasso n°1 Flex", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/maroc/zalagh-kasbah-spa/486245?from=2685&duration=3-2', nuits: 2, depart: '2027-02-16', prix: 167, vuLe: '2026-12-06', jusquAu: '2026-12-27' },
  { destination: "Costa del Sol", pays: 'ES', titre: "Pierre & Vacances Terrazas Costa del Sol 4*", voyagiste: "Thalasso n°1 Flex", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/espagne/pierre-vacances-terrazas-costa-del-sol-4-etoiles/557446?from=2685&duration=4-3', nuits: 3, depart: '2027-01-31', prix: 169, vuLe: '2026-12-06', jusquAu: '2026-12-27' },
  { destination: "Porto", pays: 'PT', titre: "WOT Porto 3* - Sans transfert", voyagiste: "Boomerang Séjours", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/portugal/wot-porto-3-etoiles-sans-transfert/228073?from=2685&duration=3-2', nuits: 2, depart: '2027-02-23', prix: 170, vuLe: '2026-12-06', jusquAu: '2026-12-27' },
  { destination: "Ajaccio", pays: 'FR', titre: "Hôtel Du Golfe 3*", voyagiste: "Thalasso n°1 Flex", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/france/hotel-du-golfe-3-etoiles/568210?from=2685&duration=4-3', nuits: 3, depart: '2027-04-14', prix: 175, vuLe: '2026-12-06', jusquAu: '2026-12-27' },
  { destination: "Salou", pays: 'ES', titre: "Salou Sunset by Pierre & Vacances 3*", voyagiste: "Thalasso n°1 Flex", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/espagne/salou-sunset-by-pierre-vacances-3-etoiles/553187?from=2685&duration=4-3', nuits: 3, depart: '2027-03-19', prix: 177, vuLe: '2026-12-06', jusquAu: '2026-12-27' },
  { destination: "Canaries", pays: 'ES', titre: "Club Jumbo Royal Suite ***", voyagiste: "Plein Vent", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/clubs/espagne/club-jumbo-royal-suite-3-etoiles/467027?from=2685&duration=6-5', nuits: 5, formule: 'tout-compris', depart: '2027-01-28', prix: 340, vuLe: '2026-12-06', jusquAu: '2026-12-27' },
  { destination: "Marrakech", pays: 'MA', titre: "Club Framissima Les Idrissides Aqua Parc ****", voyagiste: "Fram", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/clubs/maroc/club-framissima-les-idrissides-aqua-parc-4-etoiles/7764?from=2685&duration=6-5', nuits: 5, formule: 'tout-compris', depart: '2027-01-14', prix: 364, vuLe: '2026-12-06', jusquAu: '2026-12-27' },
  { destination: "Minorque", pays: 'ES', titre: "Hôtel Beach Club ***", voyagiste: "Plein Vent", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/clubs/espagne/hotel-beach-club-3-etoiles/190473?from=2685&duration=6-5', nuits: 5, depart: '2027-05-08', prix: 375, vuLe: '2026-12-06', jusquAu: '2026-12-27' },
];

/** Séjours encore affichables : avant leur date limite et avec un départ dans au moins 3 jours. */
export function sejoursActifs(now = new Date()): Sejour[] {
  const jour = now.toISOString().slice(0, 10);
  const limiteDepart = new Date(now.getTime() + 3 * 86_400_000).toISOString().slice(0, 10);
  return SEJOURS.filter((s) => s.jusquAu >= jour && s.depart >= limiteDepart).sort((a, b) => a.prix - b.prix);
}

import { AIRPORTS } from '@/lib/airports';

const sansAccent = (x: string) => x.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Aéroport dont la photo peut illustrer le séjour : jamais la photo d'une autre ville. */
export function codePhoto(s: Sejour): string | null {
  if (s.code && AIRPORTS[s.code]) return s.code;
  const d = sansAccent(s.destination);
  return Object.keys(AIRPORTS).find((c) => d.startsWith(sansAccent(AIRPORTS[c].names[0]))) ?? null;
}
