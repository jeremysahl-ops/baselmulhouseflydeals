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
  { destination: "Malte", pays: 'MT', titre: "Hôtel Relax Inn ***", voyagiste: "Plein Vent", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/malte/hotel-relax-inn-3-etoiles/292570?from=2685&duration=3-2', nuits: 2, formule: 'petit-dejeuner', depart: '2027-02-23', prix: 149, vuLe: '2026-12-30', jusquAu: '2027-01-20' },
  { destination: "Marrakech", pays: 'MA', titre: "Riad Les Jardins des Lilas", voyagiste: "Thalasso n°1 Flex", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/maroc/riad-les-jardins-des-lilas/492449?from=2685&duration=3-2', nuits: 2, formule: 'petit-dejeuner', depart: '2027-01-19', prix: 152, vuLe: '2026-12-30', jusquAu: '2027-01-18' },
  { destination: "Salou", pays: 'ES', titre: "Salou Sunset by Pierre & Vacances 3* (Adult Only)", voyagiste: "Thalasso n°1 Flex", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/espagne/salou-sunset-by-pierre-vacances-3-etoiles-adult-only/553187?from=2685&duration=4-3', nuits: 3, depart: '2027-03-19', prix: 170, vuLe: '2026-12-30', jusquAu: '2027-01-20' },
  { destination: "Istanbul", pays: 'TR', titre: "Santa Sophia Hotel", voyagiste: "Thalasso n°1 Flex", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/turquie/santa-sophia-hotel/507344?from=2685&duration=4-3', nuits: 3, depart: '2027-02-09', prix: 182, vuLe: '2026-12-30', jusquAu: '2027-01-20' },
  { destination: "Ajaccio", pays: 'FR', titre: "Hôtel Fesch & Spa 3*", voyagiste: "Thalasso n°1 Flex", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/france/hotel-fesch-spa-3-etoiles/539411?from=2685&duration=3-2', nuits: 2, depart: '2027-04-05', prix: 190, vuLe: '2026-12-30', jusquAu: '2027-01-20' },
  { destination: "Barcelone", pays: 'ES', titre: "BCN Urbaness Hotels Del Comte", voyagiste: "Thalasso n°1 Flex", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/espagne/bcn-urbaness-hotels-del-comte/519610?from=2685&duration=4-3', nuits: 3, depart: '2027-02-21', prix: 194, vuLe: '2026-12-30', jusquAu: '2027-01-20' },
  { destination: "Porto", pays: 'PT', titre: "WOT Porto 3* - Sans transfert", voyagiste: "Boomerang Séjours", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/portugal/wot-porto-3-etoiles-sans-transfert/228073?from=2685&duration=3-2', nuits: 2, depart: '2027-02-23', prix: 197, vuLe: '2026-12-30', jusquAu: '2027-01-20' },
  { destination: "Lisbonne", pays: 'PT', titre: "voco The 7 - Lisbon", voyagiste: "Thalasso n°1 Flex", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/sejours/portugal/voco-the-7-lisbon/520436?from=2685&duration=4-3', nuits: 3, depart: '2027-02-22', prix: 198, vuLe: '2026-12-30', jusquAu: '2027-01-20' },
  { destination: "Djerba", pays: 'TN', titre: "Club Framissima Golf Beach & Spa ****", voyagiste: "Fram", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/clubs/tunisie/club-framissima-golf-beach-spa-4-etoiles/248691?from=2685&duration=6-5', nuits: 5, formule: 'tout-compris', depart: '2027-04-09', prix: 382, vuLe: '2026-12-30', jusquAu: '2027-01-20' },
  { destination: "Monténégro", pays: 'ME', titre: "Club Framissima Bijela Park ****", voyagiste: "Fram", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/clubs/montenegro/club-framissima-bijela-park-4-etoiles/201906?from=2685&duration=6-5', nuits: 5, formule: 'tout-compris', depart: '2027-03-31', prix: 408, vuLe: '2026-12-30', jusquAu: '2027-01-20' },
  { destination: "Split", pays: 'HR', titre: "Club Jumbo Zora ***", voyagiste: "Plein Vent", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/clubs/croatie/club-jumbo-zora-3-etoiles/408330?from=2685&duration=6-5', nuits: 5, formule: 'pension-complete', depart: '2027-10-23', prix: 410, vuLe: '2026-12-30', jusquAu: '2027-01-20' },
  { destination: "Canaries", pays: 'ES', titre: "Club Jumbo Chatur Costa Caleta ***", voyagiste: "Plein Vent", source: 'Salaün Holidays', url: 'https://www.salaun-holidays.com/clubs/espagne/club-jumbo-chatur-costa-caleta-3-etoiles/252470?from=2685&duration=6-5', nuits: 5, formule: 'tout-compris', depart: '2027-01-28', prix: 454, vuLe: '2026-12-30', jusquAu: '2027-01-20' },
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
