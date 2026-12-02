// Produces a view of the content bundle in the requested UI language. German is the
// base language; English fields are optional overlays and fall back to German.
import type { ContentBundle } from './types.ts';

export function localizeBundle(b: ContentBundle, lang: 'de' | 'en'): ContentBundle {
  if (lang !== 'en') return b;
  return {
    ...b,
    idVocab: b.idVocab.map((v) => (v.en || v.exEn ? { ...v, de: v.en ?? v.de, exDe: v.exEn ?? v.exDe } : v)),
    jvVocab: b.jvVocab.map((v) => (v.en || v.noteEn ? { ...v, de: v.en ?? v.de, note: v.noteEn ?? v.note } : v)),
    grammar: b.grammar.map((g) =>
      g.en
        ? {
            ...g,
            title: g.en.title,
            summary: g.en.summary,
            body: g.en.body,
            examples: g.examples.map(([a, de], i): [string, string] => [a, g.en?.examples?.[i] ?? de]),
            exercises: g.en.exercises ?? g.exercises,
          }
        : g,
    ),
    readings: b.readings.map((r) => (r.en || r.titleEn ? { ...r, titleDe: r.titleEn ?? r.titleDe, de: r.en ?? r.de } : r)),
    cando: {
      id: b.cando.id.map((c) => (c.itemsEn ? { ...c, items: c.itemsEn } : c)),
      jv: b.cando.jv.map((c) => (c.itemsEn ? { ...c, items: c.itemsEn } : c)),
    },
  };
}
