// UI language state. Pure TypeScript (no React, no DOM requirement) so the content layer can
// share it with the server, where the language is always German.
export type UiLang = 'de' | 'en';
export const UI_LANGS: { id: UiLang; label: string }[] = [
  { id: 'de', label: 'Deutsch' },
  { id: 'en', label: 'English' },
];

const STORAGE_KEY = 'belajar.lang';
const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';

function detect(): UiLang {
  if (!isBrowser) return 'de';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'de' || saved === 'en') return saved;
  } catch {
    /* storage unavailable */
  }
  return (navigator.language ?? 'de').toLowerCase().startsWith('de') ? 'de' : 'en';
}

let current: UiLang = detect();
if (isBrowser) document.documentElement.lang = current;
const listeners = new Set<() => void>();

export const getLang = (): UiLang => current;

/** Low-level subscription; listeners run in registration order. */
export function subscribeLang(cb: () => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function setLang(lang: UiLang): void {
  if (lang === current) return;
  current = lang;
  if (isBrowser) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
    document.documentElement.lang = lang;
  }
  listeners.forEach((l) => l());
}
