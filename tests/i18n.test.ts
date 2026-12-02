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
    // C2 content is German-only for now (the app falls back to German for it)
    const translatable = bundle.idVocab.filter((v) => v.level !== 'C2');
    expect(translatable.filter((v) => !v.en).length).toBe(0);
    expect(translatable.filter((v) => v.ex && !v.exEn)).toEqual([]);
  });
  it('swaps German for English when available and keeps German otherwise', () => {
    const en = localizeBundle(bundle, 'en');
    const saya = en.idVocab.find((v) => v.word === 'saya')!;
    expect(saya.de).toBe('I (neutral-polite)');
    expect(saya.exDe).toBe('I am German.');
    // entries without an English overlay keep the German text
    const partial = { ...bundle, idVocab: bundle.idVocab.map((v, i) => (i === 0 ? { ...v, en: undefined, exEn: undefined } : v)) };
    expect(localizeBundle(partial, 'en').idVocab[0].de).toBe(bundle.idVocab[0].de);
    expect(bundle.jvVocab.every((v) => v.en)).toBe(true);
    expect(bundle.jvVocab.filter((v) => v.note && !v.noteEn)).toEqual([]);
    const g = en.grammar.find((x) => x.id === 'verneinung')!;
    const g0 = bundle.grammar.find((x) => x.id === 'verneinung')!;
    expect(g.title).toBe('Negation: tidak, bukan, belum, jangan');
    expect(g.exercises.length).toBe(g0.exercises.length);
    expect(g.exercises.map((e) => e.type)).toEqual(g0.exercises.map((e) => e.type));
    // every translated lesson keeps the shape of its exercises (no silently dropped option translations)
    for (const lesson of bundle.grammar.filter((x) => x.en)) {
      const loc = en.grammar.find((x) => x.id === lesson.id)!;
      lesson.exercises.forEach((e, i) => {
        const l = loc.exercises[i];
        expect(l.type).toBe(e.type);
        if (e.type === 'mc' && l.type === 'mc') expect(l.options.length).toBe(e.options.length);
      });
      expect(lesson.en!.ex?.length ?? lesson.exercises.length).toBe(lesson.exercises.length);
    }
    // nothing that ships in the repo is left without an English version
    expect(bundle.grammar.filter((x) => x.level !== 'C2' && !x.en).map((x) => x.id)).toEqual([]);
    expect(bundle.readings.filter((r) => r.level !== 'C2' && (!r.en || !r.titleEn)).map((r) => r.id)).toEqual([]);
    expect([...bundle.cando.id, ...bundle.cando.jv].filter((c) => c.level !== 'C2' && !c.itemsEn).map((c) => c.level)).toEqual([]);
    expect(localizeBundle(bundle, 'de')).toBe(bundle);
  });
  it('does not change ids or card structure between languages', () => {
    const en = localizeBundle(bundle, 'en');
    expect(en.idVocab.map((v) => v.id)).toEqual(bundle.idVocab.map((v) => v.id));
    expect(en.grammar.map((g) => g.id)).toEqual(bundle.grammar.map((g) => g.id));
  });
});
