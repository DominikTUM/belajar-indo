import { afterEach, describe, expect, it } from 'vitest';
import { EN } from '../src/i18n/en';
import { getLang, setLang } from '../src/i18n/lang';
import { t } from '../src/i18n';
import { localizeBundle } from '../src/content/localize';
import { buildBundleFromSource } from '../src/content/source';

afterEach(() => setLang('de'));

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe('ui translations', () => {
  it('defaults to German on the server and returns the key', () => {
    expect(getLang()).toBe('de');
    expect(t('Einstellungen')).toBe('Einstellungen');
  });
  it('translates and interpolates in English', () => {
    setLang('en');
    expect(t('Einstellungen')).toBe('Settings');
    expect(t('Ziel {dailyGoal}', { dailyGoal: 50 })).toBe('Goal 50');
  });
  it('falls back to the German text for unknown keys', () => {
    setLang('en');
    expect(t('Dieser Schlüssel existiert nicht')).toBe('Dieser Schlüssel existiert nicht');
  });
  it('keeps placeholders identical in every translation', () => {
    for (const [de, en] of Object.entries(EN)) expect(placeholders(en), de).toEqual(placeholders(de));
  });
  it('has no empty translations', () => {
    for (const [de, en] of Object.entries(EN)) expect(en.trim(), de).not.toBe('');
  });
});

describe('localized content', () => {
  const bundle = buildBundleFromSource();
  it('English overlay matches the German entries (checked while building)', () => {
    const withEn = bundle.idVocab.filter((v) => v.en);
    expect(withEn.length).toBeGreaterThan(150);
    expect(withEn.every((v) => v.level === 'A1')).toBe(true);
  });
  it('swaps German for English when available and keeps German otherwise', () => {
    const en = localizeBundle(bundle, 'en');
    const saya = en.idVocab.find((v) => v.word === 'saya')!;
    expect(saya.de).toBe('I (neutral-polite)');
    expect(saya.exDe).toBe('I am German.');
    const untranslated = bundle.idVocab.find((v) => !v.en)!;
    expect(en.idVocab.find((v) => v.id === untranslated.id)!.de).toBe(untranslated.de);
    expect(localizeBundle(bundle, 'de')).toBe(bundle);
  });
  it('does not change ids or card structure between languages', () => {
    const en = localizeBundle(bundle, 'en');
    expect(en.idVocab.map((v) => v.id)).toEqual(bundle.idVocab.map((v) => v.id));
    expect(en.grammar.map((g) => g.id)).toEqual(bundle.grammar.map((g) => g.id));
  });
});
