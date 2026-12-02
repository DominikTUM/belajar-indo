import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import {
  AKSARA_ITEMS,
  AKSARA_LESSONS,
  GRAMMAR_BY_ID,
  ID_VOCAB_BY_ID,
  JV_VOCAB_BY_ID,
  NGLEGENA,
  familyOf,
  type CardDef,
  type CustomWord,
} from '../content';
import { toAksara } from '../lib/aksara';
import type { Question } from '../lib/practice';
import { formatInterval, newCard, previewIntervals, type Grade, type SrsCard } from '../lib/srs';
import { checkAnswer, sample, shuffle, type Verdict } from '../lib/text';
import { speak } from '../lib/tts';
import { useStore } from '../lib/store';
import { ExerciseView } from './Exercise';
import { Button, LevelBadge, SpeakButton, cx } from './ui';
import { t } from '../i18n';

const GRADES: { g: Grade; label: string; cls: string }[] = [
  { g: 1, label: 'Nochmal', cls: 'bg-red-600 hover:bg-red-700' },
  { g: 2, label: 'Schwer', cls: 'bg-amber-600 hover:bg-amber-700' },
  { g: 3, label: 'Gut', cls: 'bg-emerald-600 hover:bg-emerald-700' },
  { g: 4, label: 'Leicht', cls: 'bg-sky-600 hover:bg-sky-700' },
];

function RatingButtons({ state, onRate, suggested }: { state?: SrsCard; onRate: (g: Grade) => void; suggested?: Grade }) {
  const intervals = useMemo(() => previewIntervals(state ?? newCard()), [state]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (['1', '2', '3', '4'].includes(e.key)) onRate(Number(e.key) as Grade);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onRate]);
  return (
    <div className="grid grid-cols-4 gap-2">
      {GRADES.map(({ g, label, cls }) => (
        <button
          key={g}
          onClick={() => onRate(g)}
          className={cx(
            'flex flex-col items-center rounded-xl px-1 py-2.5 text-white transition',
            cls,
            suggested && suggested !== g && 'opacity-60',
            suggested === g && 'ring-4 ring-offset-2 ring-nila-300 ring-offset-white dark:ring-offset-stone-900',
          )}
        >
          <span className="text-sm font-semibold">{t(label)}</span>
          <span className="text-[11px] opacity-85">{formatInterval(intervals[g])}</span>
        </button>
      ))}
    </div>
  );
}

function RevealButton({ onClick }: { onClick: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        onClick();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClick]);
  return (
    <Button size="lg" className="w-full" onClick={onClick}>
      {t("Aufdecken")}
    </Button>
  );
}

/** Typed answer: check → show solution → rate (suggested grade). */
function TypedAnswer({
  accepted,
  placeholder,
  state,
  onRate,
  solution,
}: {
  accepted: string[];
  placeholder: string;
  state?: SrsCard;
  onRate: (g: Grade) => void;
  solution: ReactNode;
}) {
  const [input, setInput] = useState('');
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const suggested: Grade | undefined = verdict === 'correct' ? 3 : verdict === 'close' ? 2 : verdict === 'wrong' ? 1 : undefined;
  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!verdict) setVerdict(input.trim() ? checkAnswer(input, accepted) : 'wrong');
          else if (suggested) onRate(suggested);
        }}
      >
        <input
          ref={ref}
          value={input}
          disabled={!!verdict}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          autoCapitalize={t("off")}
          autoCorrect={t("off")}
          autoComplete="off"
          spellCheck={false}
          className={cx(
            'w-full rounded-xl bg-white px-4 py-3 text-center text-xl ring-1 outline-none dark:bg-stone-900',
            !verdict && 'ring-stone-300 focus:ring-2 focus:ring-nila-500 dark:ring-stone-700',
            verdict === 'correct' && 'ring-2 ring-emerald-500',
            verdict === 'close' && 'ring-2 ring-amber-500',
            verdict === 'wrong' && 'ring-2 ring-red-500',
          )}
        />
        {!verdict && (
          <div className="mt-3 flex gap-2">
            <Button type="submit" size="lg" className="flex-1">
              {t("Prüfen")}
            </Button>
            <Button type="button" size="lg" variant="secondary" onClick={() => setVerdict('wrong')}>
              {t("Weiß nicht")}
            </Button>
          </div>
        )}
      </form>
      {verdict && (
        <div className="mt-4 space-y-4">
          <div
            className={cx(
              'rounded-xl p-3 text-center text-sm font-medium',
              verdict === 'correct' && 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
              verdict === 'close' && 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
              verdict === 'wrong' && 'bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-300',
            )}
          >
            {verdict === 'correct' ? t("Richtig!") : verdict === 'close' ? t("Fast – kleiner Tippfehler.") : t("Nicht ganz.")}
          </div>
          {solution}
          <RatingButtons state={state} onRate={onRate} suggested={suggested} />
        </div>
      )}
    </div>
  );
}

/** Flashcard: front → reveal back → rate. */
function Flash({ front, back, state, onRate, onReveal }: { front: ReactNode; back: ReactNode; state?: SrsCard; onRate: (g: Grade) => void; onReveal?: () => void }) {
  const [shown, setShown] = useState(false);
  return (
    <div>
      {front}
      {shown ? (
        <div className="mt-5 space-y-5">
          <div className="border-t border-stone-200 pt-5 dark:border-stone-800">{back}</div>
          <RatingButtons state={state} onRate={onRate} />
        </div>
      ) : (
        <div className="mt-6">
          <RevealButton
            onClick={() => {
              setShown(true);
              onReveal?.();
            }}
          />
        </div>
      )}
    </div>
  );
}

const Big = ({ children, aksara }: { children: ReactNode; aksara?: boolean }) => (
  <div className={cx('text-center', aksara ? 'aksara text-6xl' : 'text-4xl font-bold tracking-tight')}>{children}</div>
);

const Kind = ({ children }: { children: ReactNode }) => (
  <div className="mb-4 text-center text-xs font-medium tracking-wide text-soga-700 uppercase dark:text-soga-300">{children}</div>
);

/** Auto-graded exercise card (grammar, aksara MC): correct → Good, wrong → Again. */
function AutoGraded({ q, onRate, lang }: { q: Question; onRate: (g: Grade) => void; lang: 'id' | 'jv' }) {
  return <ExerciseView q={q} lang={lang} onNext={(r) => onRate(r.verdict === 'correct' ? 3 : r.verdict === 'close' ? 2 : 1)} />;
}

export function ReviewCard({ def, state, onRate }: { def: CardDef; state?: SrsCard; onRate: (g: Grade) => void }) {
  const { settings, customWords } = useStore();
  const autoplay = settings.autoplay;

  switch (def.kind) {
    case 'idv-r':
    case 'idv-p': {
      const v = ID_VOCAB_BY_ID.get(def.ref)!;
      const fam = familyOf(v).filter((x) => x.id !== v.id).slice(0, 6);
      const back = (
        <div className="space-y-3 text-center">
          {def.kind === 'idv-p' && (
            <div className="flex items-center justify-center gap-2 text-3xl font-bold">
              {v.word} <SpeakButton text={v.word} />
            </div>
          )}
          <div className="text-xl">{v.de}</div>
          <div className="flex items-center justify-center gap-2 text-xs text-stone-500">
            <LevelBadge level={v.level} /> {v.pos}
            {v.root && v.root !== v.word && <span>{t("· Wurzel:")} <b>{v.root}</b></span>}
          </div>
          {v.ex && (
            <div className="rounded-xl bg-soga-100/60 p-3 text-left dark:bg-stone-800/60">
              <div className="flex items-start gap-1">
                <span className="flex-1 font-medium">{v.ex}</span>
                <SpeakButton text={v.ex} size={16} />
              </div>
              <div className="text-sm text-stone-600 dark:text-stone-400">{v.exDe}</div>
            </div>
          )}
          {fam.length > 0 && (
            <div className="text-left text-sm">
              <div className="mb-1 text-xs font-medium text-stone-500 uppercase">{t("Wortfamilie")}</div>
              <div className="flex flex-wrap gap-1.5">
                {fam.map((f) => (
                  <span key={f.id} className="rounded-lg bg-nila-50 px-2 py-0.5 dark:bg-nila-950/60">
                    <b>{f.word}</b> <span className="text-stone-500">{f.de.split(/[;,(]/)[0]}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      );
      if (def.kind === 'idv-r')
        return (
          <Flash
            front={
              <>
                <Kind>{t("Indonesisch → Deutsch")}</Kind>
                <AutoSpeak text={v.word} enabled={autoplay} />
                <Big>
                  <span className="inline-flex items-center gap-2">
                    {v.word} <SpeakButton text={v.word} size={22} />
                  </span>
                </Big>
              </>
            }
            back={back}
            state={state}
            onRate={onRate}
          />
        );
      return (
        <div>
          <Kind>{t("Deutsch → Indonesisch")}</Kind>
          <div className="mb-1 text-center text-2xl font-semibold">{v.de}</div>
          <div className="mb-5 text-center text-xs text-stone-500">{v.pos}</div>
          <TypedAnswer
            accepted={[v.word]}
            placeholder={t("Indonesisch …")}
            state={state}
            onRate={onRate}
            solution={<SpeakOnMount text={v.word} enabled={autoplay}>{back}</SpeakOnMount>}
          />
        </div>
      );
    }

    case 'jv-r':
    case 'jv-k':
    case 'jv-ki': {
      const v = JV_VOCAB_BY_ID.get(def.ref)!;
      const table = (
        <div className="space-y-3">
          <div className="text-center text-xl">{v.de}</div>
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            {(
              [
                [t("Ngoko"), v.ngoko],
                [t("Krama"), v.krama],
                [t("Krama inggil"), v.ki ?? '–'],
              ] as const
            ).map(([label, w]) => (
              <div key={label} className="rounded-xl bg-stone-100 p-2 dark:bg-stone-800">
                <div className="text-[11px] text-stone-500 uppercase">{label}</div>
                <div className="font-semibold">{w}</div>
                {w !== '–' && <div className="aksara text-base text-stone-500">{toAksara(w, { eAsTaling: settings.eAsTaling })}</div>}
              </div>
            ))}
          </div>
          {v.note && <div className="rounded-lg bg-soga-100/60 p-2 text-sm dark:bg-stone-800/60">💡 {v.note}</div>}
        </div>
      );
      if (def.kind === 'jv-r')
        return (
          <Flash
            front={
              <>
                <Kind>{t("Javanisch (ngoko) → Deutsch")}</Kind>
                <Big>{v.ngoko}</Big>
                <div className="aksara mt-1 text-center text-2xl text-stone-500">{toAksara(v.ngoko, { eAsTaling: settings.eAsTaling })}</div>
              </>
            }
            back={table}
            state={state}
            onRate={onRate}
          />
        );
      const isKi = def.kind === 'jv-ki';
      return (
        <div>
          <Kind>{isKi ? t("Krama inggil (für Respektspersonen)") : t("Ngoko → Krama")}</Kind>
          <div className="mb-1 text-center text-3xl font-bold">{v.ngoko}</div>
          <div className="mb-5 text-center text-stone-600 dark:text-stone-400">„{v.de}“</div>
          <TypedAnswer accepted={[isKi ? v.ki! : v.krama]} placeholder={isKi ? t("Krama inggil …") : t("Krama …")} state={state} onRate={onRate} solution={table} />
        </div>
      );
    }

    case 'gram': {
      const g = GRAMMAR_BY_ID.get(def.ref)!;
      return <GrammarReview gid={g.id} onRate={onRate} lang={g.lang} />;
    }

    case 'ak-r':
    case 'ak-p': {
      const it = AKSARA_ITEMS.get(def.ref)!;
      const lesson = AKSARA_LESSONS.find((l) => l.id === it.lesson)!;
      return <AksaraMC itemId={it.id} reverse={def.kind === 'ak-p'} pool={lesson.items.length >= 4 ? lesson.items : [...lesson.items, ...NGLEGENA.map((l) => ({ id: l.latin, glyph: l.glyph, latin: l.latin }))]} onRate={onRate} />;
    }

    case 'ak-w': {
      const glyph = toAksara(def.ref, { eAsTaling: settings.eAsTaling });
      return (
        <div>
          <Kind>{t("Aksara lesen")}</Kind>
          <div className="aksara mb-6 text-center text-5xl">{glyph}</div>
          <TypedAnswer accepted={[def.ref]} placeholder={t("lateinisch …")} state={state} onRate={onRate} solution={<div className="text-center text-2xl font-semibold">{def.ref}</div>} />
        </div>
      );
    }

    case 'cw-r': {
      const [lang, ...rest] = def.ref.split(':');
      const word = rest.join(':');
      const w = customWords.find((x: CustomWord) => x.lang === lang && x.word === word);
      return (
        <Flash
          front={
            <>
              <Kind>{t("Wörterbuch ·")} {lang === 'id' ? t("Indonesisch") : t("Javanisch")}</Kind>
              <AutoSpeak text={word} lang={lang as 'id' | 'jv'} enabled={autoplay && lang === 'id'} />
              <Big>
                <span className="inline-flex items-center gap-2">
                  {word} <SpeakButton text={word} lang={lang as 'id' | 'jv'} size={22} />
                </span>
              </Big>
            </>
          }
          back={
            <div className="space-y-2 text-center">
              <div className="text-lg">{w?.meaning ?? '—'}</div>
              {w?.pos && <div className="text-xs text-stone-500">{w.pos}</div>}
              {w?.example && <div className="text-sm text-stone-600 italic dark:text-stone-400">{w.example}</div>}
              <div className="text-[11px] text-stone-400">{t("Quelle: Wiktionary (EN)")}</div>
            </div>
          }
          state={state}
          onRate={onRate}
        />
      );
    }
  }
}

function AutoSpeak({ text, lang = 'id', enabled }: { text: string; lang?: 'id' | 'jv'; enabled: boolean }) {
  useEffect(() => {
    if (enabled) {
      const t = setTimeout(() => speak(text, lang), 200);
      return () => clearTimeout(t);
    }
  }, [text, lang, enabled]);
  return null;
}

function SpeakOnMount({ text, enabled, children }: { text: string; enabled: boolean; children: ReactNode }) {
  return (
    <>
      <AutoSpeak text={text} enabled={enabled} />
      {children}
    </>
  );
}

function GrammarReview({ gid, onRate, lang }: { gid: string; onRate: (g: Grade) => void; lang: 'id' | 'jv' }) {
  const g = GRAMMAR_BY_ID.get(gid)!;
  const q = useMemo<Question>(() => ({ ...sample(g.exercises, 1)[0], section: t('Grammatik · {title}', { title: g.title }) }), [g]);
  return (
    <div>
      <AutoGraded q={q} onRate={onRate} lang={lang} />
      <div className="mt-3 text-right text-xs">
        <Link to={`/${lang}/grammar/${g.id}`} className="text-nila-700 hover:underline dark:text-nila-300">
          {t("Lektion ansehen →")}
        </Link>
      </div>
    </div>
  );
}

function AksaraMC({
  itemId,
  reverse,
  pool,
  onRate,
}: {
  itemId: string;
  reverse: boolean;
  pool: { id: string; glyph: string; latin: string }[];
  onRate: (g: Grade) => void;
}) {
  const it = AKSARA_ITEMS.get(itemId)!;
  const q = useMemo<Question>(() => {
    const others = shuffle(pool.filter((p) => p.latin !== it.latin && p.glyph !== it.glyph)).slice(0, 3);
    if (reverse) {
      const options = shuffle([it.glyph, ...others.map((o) => o.glyph)]);
      return { type: 'mc', q: t('Welches Zeichen ist „{latin}“?', { latin: it.latin }), options, correct: options.indexOf(it.glyph), bigClass: 'aksara', section: t('Aksara schreiben') } as Question;
    }
    const options = shuffle([it.latin, ...others.map((o) => o.latin)]);
    return { type: 'mc', q: t('Wie liest man das?'), options, correct: options.indexOf(it.latin), big: it.glyph, bigClass: 'aksara', section: it.name ? t('Aksara · {name}', { name: it.name }) : t('Aksara lesen'), explain: it.note ? t(it.note) : undefined } as Question;
  }, [it, reverse, pool]);
  return <AutoGraded q={q} onRate={onRate} lang="jv" />;
}
