import { ExternalLink, Loader2, Plus } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CARD_BY_ID, customCardDef, customCardId, familyOf, ID_DICT, ID_FAMILIES, type VocabEntry } from '../content';
import { api } from '../lib/api';
import { cachedFetch } from '../lib/cache';
import { AFFIX_INFO, analyze } from '../lib/morph';
import { stageOf } from '../lib/srs';
import { useStore } from '../lib/store';
import { Button, LevelBadge, SpeakButton, StageBadge } from './ui';
import { t } from '../i18n';

export interface DictSense {
  pos: string;
  definitions: string[];
  examples: string[];
}
export interface DictEntry {
  lang: string;
  word: string;
  senses: DictSense[];
  url: string;
}

/** Online dictionary lookup, cached on the client (IndexedDB) for 30 days. */
export const dictLookup = (lang: string, word: string) =>
  cachedFetch(`dict:${lang}:${word}`, 30 * 86400_000, () => api<{ entry: DictEntry | null }>(`/dict/lookup?lang=${lang}&word=${encodeURIComponent(word)}`));

export const lookupLocal =(w: string) => ID_DICT.get(w.toLowerCase()) ?? [];
export const isRoot = (w: string) => ID_FAMILIES.has(w.toLowerCase());

export function VocabLine({ v }: { v: VocabEntry }) {
  const { cards, introduce } = useStore();
  const rec = CARD_BY_ID.get(`idv:${v.id}:r`)!;
  const st = cards.get(rec.id);
  return (
    <div className="flex items-start gap-2 rounded-xl bg-stone-50 p-3 dark:bg-stone-800/60">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-lg font-semibold">{v.word}</span>
          <LevelBadge level={v.level} />
          <span className="text-xs text-stone-500">{v.pos}</span>
        </div>
        <div>{v.de}</div>
        {v.ex && (
          <div className="mt-1 text-sm">
            <span className="italic">{v.ex}</span> <span className="text-stone-500">– {v.exDe}</span>
          </div>
        )}
      </div>
      <SpeakButton text={v.word} />
      {st ? (
        <StageBadge stage={stageOf(st.state)} />
      ) : (
        <Button size="sm" variant="secondary" onClick={() => introduce([rec])}>
          <Plus size={14} /> {t("Lernen")}
        </Button>
      )}
    </div>
  );
}

/** Explains a word: local dictionary, morphological analysis, family, online dictionary fallback. */
export function WordInfo({ word, lang = 'id' }: { word: string; lang?: 'id' | 'jv' }) {
  const { addCustomWord, introduce, customWords, cards } = useStore();
  const a = useMemo(() => (lang === 'id' ? analyze(word, lookupLocal, isRoot) : null), [word, lang]);
  const local = a ? (a.entries.length ? a.entries : a.stemEntries) : [];
  const [online, setOnline] = useState<DictEntry | null | 'loading' | 'error'>(null);

  const needOnline = lang === 'jv' || !a?.entries.length;
  useEffect(() => {
    setOnline(null);
    if (!needOnline) return;
    const target = lang === 'id' && a?.stem && !a.entries.length && !a.stemEntries.length ? a.stem : word;
    setOnline('loading');
    let cancelled = false;
    dictLookup(lang, word.toLowerCase())
      .then(async (r) => {
        if (r.entry || target === word) return r;
        return dictLookup(lang, target);
      })
      .then((r) => !cancelled && setOnline(r.entry))
      .catch(() => !cancelled && setOnline('error'));
    return () => {
      cancelled = true;
    };
  }, [word, lang, needOnline, a]);

  const fam = local[0] ? familyOf(local[0]) : [];
  const onlineEntry = online && typeof online === 'object' ? online : null;
  const already = onlineEntry && customWords.some((w) => w.lang === lang && w.word === onlineEntry.word);
  const addOnline = () => {
    if (!onlineEntry) return;
    const s = onlineEntry.senses[0];
    const w = {
      lang,
      word: onlineEntry.word,
      meaning: onlineEntry.senses.flatMap((x) => x.definitions).slice(0, 3).join('; '),
      pos: s?.pos,
      example: s?.examples[0],
      addedAt: Date.now(),
    };
    addCustomWord(w);
    if (!cards.has(customCardId(w))) introduce([customCardDef(w)]);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold">{word}</span>
        <SpeakButton text={word} lang={lang} />
      </div>

      {a && a.stem && a.affixes.length > 0 && (
        <div className="rounded-xl bg-nila-50 p-3 dark:bg-nila-950/50">
          <div className="mb-1 text-xs font-medium tracking-wide text-nila-700 uppercase dark:text-nila-300">{t("Wortanalyse")}</div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-white px-2 py-0.5 font-semibold dark:bg-stone-900">{a.stem}</span>
            {a.affixes.map((af) => (
              <span key={af} className="rounded-md bg-soga-200 px-2 py-0.5 text-sm font-medium text-soga-900" title={t(AFFIX_INFO[af] ?? '')}>
                {af}
              </span>
            ))}
          </div>
          <ul className="mt-2 space-y-0.5 text-sm text-stone-700 dark:text-stone-300">
            {a.affixes.map((af) => (
              <li key={af}>
                <b>{af}</b>: {t(AFFIX_INFO[af] ?? '')}
              </li>
            ))}
          </ul>
        </div>
      )}

      {local.length > 0 && (
        <div className="space-y-2">
          {local.map((v) => (
            <VocabLine key={v.id} v={v} />
          ))}
        </div>
      )}

      {fam.length > 1 && (
        <div>
          <div className="mb-1 text-xs font-medium tracking-wide text-stone-500 uppercase">{t("Wortfamilie „")}{local[0].root ?? local[0].word}“</div>
          <div className="flex flex-wrap gap-1.5">
            {fam.map((f) => (
              <span key={f.id} className="rounded-lg bg-stone-100 px-2 py-1 text-sm dark:bg-stone-800">
                <b>{f.word}</b> <span className="text-stone-500">{f.de.split(/[;,(]/)[0]}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {needOnline && (
        <div className="rounded-xl ring-1 ring-stone-200 p-3 dark:ring-stone-800">
          <div className="mb-1 flex items-center justify-between text-xs font-medium tracking-wide text-stone-500 uppercase">
            {t("Online-Wörterbuch (Wiktionary, englisch)")}
            {onlineEntry && (
              <a href={onlineEntry.url} target="_blank" rel="noreferrer" className="text-nila-700 dark:text-nila-300" aria-label={t("Wiktionary öffnen")}>
                <ExternalLink size={14} />
              </a>
            )}
          </div>
          {online === 'loading' && (
            <div className="flex items-center gap-2 text-sm text-stone-500">
              <Loader2 className="animate-spin" size={16} /> {t("Suche …")}
            </div>
          )}
          {online === 'error' && <div className="text-sm text-stone-500">{t("Wörterbuch nicht erreichbar.")}</div>}
          {online === null && <div className="text-sm text-stone-500">{t("Kein Eintrag gefunden.")}</div>}
          {onlineEntry && (
            <div className="space-y-2">
              {onlineEntry.word !== word && <div className="text-sm text-stone-500">{t("Eintrag für:")} <b>{onlineEntry.word}</b></div>}
              {onlineEntry.senses.map((s, i) => (
                <div key={i}>
                  <div className="text-xs text-stone-500 italic">{s.pos}</div>
                  <ol className="ml-5 list-decimal text-sm">
                    {s.definitions.map((d, j) => (
                      <li key={j}>{d}</li>
                    ))}
                  </ol>
                  {s.examples[0] && <div className="mt-1 text-sm text-stone-600 italic dark:text-stone-400">{s.examples[0]}</div>}
                </div>
              ))}
              <Button size="sm" variant={already ? 'secondary' : 'primary'} disabled={!!already} onClick={addOnline}>
                <Plus size={14} /> {already ? t("In deinen Karten") : t("Zu meinen Karten")}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
