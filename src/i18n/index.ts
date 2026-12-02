// Minimal UI i18n. The German source text is the key, so the app always falls back to German
// and a missing English entry never breaks anything. English strings live in ./en.ts.
import { useSyncExternalStore } from 'react';
import { EN } from './en';
import { getLang, subscribeLang, type UiLang } from './lang';

export { UI_LANGS, getLang, setLang, subscribeLang, type UiLang } from './lang';

/** Re-renders the calling component when the UI language changes. */
export function useLang(): UiLang {
  return useSyncExternalStore(subscribeLang, getLang, getLang);
}

/** Translate a German UI string. `{name}` placeholders are replaced from `vars`. */
export function t(de: string, vars?: Record<string, string | number>): string {
  const s = getLang() === 'en' ? (EN[de] ?? de) : de;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;
}

/** BCP-47 tag for number and date formatting. */
export const localeTag = (): string => (getLang() === 'en' ? 'en-GB' : 'de-DE');
