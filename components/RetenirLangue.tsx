'use client';

import { useEffect } from 'react';
import type { Lang } from '@/lib/i18n';

const UN_AN = 60 * 60 * 24 * 365;

/** Écrit le cookie `lang` depuis le navigateur (pas depuis le serveur, pour que les pages restent en réserve chez Vercel). */
export function retenirLangue(lang: Lang) {
  document.cookie = `lang=${lang}; max-age=${UN_AN}; path=/; samesite=lax`;
}

/**
 * Retient la langue de la page vue : toujours sur /de et /en, et en français seulement si rien n'est encore choisi
 * (un visiteur qui a choisi l'allemand et suit un lien français est renvoyé vers l'allemand, comme avant).
 */
export default function RetenirLangue({ lang }: { lang: Lang }) {
  useEffect(() => {
    const actuel = document.cookie.match(/(?:^|;\s*)lang=([^;]*)/)?.[1];
    if (actuel === lang) return;
    if (lang !== 'fr' || !actuel) retenirLangue(lang);
  }, [lang]);
  return null;
}
