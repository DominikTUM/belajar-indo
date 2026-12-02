import { CheckCircle2, Circle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import { QuizRunner } from '../../components/Exercise';
import { Button, Card, Markdown, PageHeader, StageBadge } from '../../components/ui';
import { AKSARA_LESSONS, CARD_BY_ID } from '../../content';
import { aksaraLetters } from '../../lib/practice';
import { stageOf } from '../../lib/srs';
import { useStore } from '../../lib/store';
import { WritingPad } from './AksaraTools';
import { t } from '../../i18n';

export function AksaraLessons() {
  const { cards } = useStore();
  return (
    <div>
      <PageHeader back="/jv" title={t("Aksara Jawa")} subtitle={t("Lerne die Schrift Lektion für Lektion. Neue Zeichen kommen automatisch in deine täglichen Wiederholungen.")} />
      <div className="grid gap-3 sm:grid-cols-2">
        {AKSARA_LESSONS.map((l, i) => {
          const started = l.items.filter((it) => cards.has(`ak:${it.id}:r`)).length;
          return (
            <Link key={l.id} to={`/jv/aksara/${l.id}`}>
              <Card className="h-full transition hover:ring-nila-300">
                <div className="flex items-center gap-3">
                  {started === l.items.length ? <CheckCircle2 className="text-emerald-600" /> : <Circle className="text-stone-300" />}
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-stone-500">{t("Lektion")} {i + 1}</div>
                    <div className="font-semibold">{t(l.title)}</div>
                    <div className="aksara truncate text-xl text-soga-800 dark:text-soga-300">{l.items.slice(0, 6).map((x) => x.glyph).join(' ')}</div>
                  </div>
                  <div className="text-xs text-stone-500 tabular-nums">
                    {started}/{l.items.length}
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function AksaraLessonPage() {
  const { lid } = useParams();
  const lesson = AKSARA_LESSONS.find((l) => l.id === lid);
  const { cards, introduce } = useStore();
  const [mode, setMode] = useState<'learn' | 'quiz' | 'write'>('learn');
  const [writeIdx, setWriteIdx] = useState(0);
  const [round, setRound] = useState(0);
  const quiz = useMemo(() => (lesson ? aksaraLetters(Math.min(10, lesson.items.length * 2), [lesson.id]) : []), [lesson, round]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!lesson) return <Card>{t("Lektion nicht gefunden.")}</Card>;
  const idx = AKSARA_LESSONS.indexOf(lesson);
  const next = AKSARA_LESSONS[idx + 1];
  const lessonCards = lesson.items.flatMap((it) => [`ak:${it.id}:r`]).map((id) => CARD_BY_ID.get(id)!).filter(Boolean);
  const notStarted = lessonCards.filter((c) => !cards.has(c.id));

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader back="/jv/aksara" title={t("Lektion {v1}: {title}", { v1: idx + 1, title: t(lesson.title) })} />
      <Card className="mb-4">
        <Markdown src={t(lesson.intro)} />
      </Card>

      <div className="mb-4 flex flex-wrap gap-2">
        <Button variant={mode === 'learn' ? 'primary' : 'secondary'} onClick={() => setMode('learn')}>
          {t("Zeichen")}
        </Button>
        <Button variant={mode === 'quiz' ? 'primary' : 'secondary'} onClick={() => { setRound(round + 1); setMode('quiz'); }}>
          {t("Quiz")}
        </Button>
        <Button variant={mode === 'write' ? 'primary' : 'secondary'} onClick={() => setMode('write')}>
          {t("Schreiben")}
        </Button>
        {notStarted.length > 0 && (
          <Button variant="success" className="ml-auto" onClick={() => introduce(notStarted)}>
            {t("Alle")} {notStarted.length} {t("in Wiederholung aufnehmen")}
          </Button>
        )}
      </div>

      {mode === 'learn' && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {lesson.items.map((it) => {
            const st = cards.get(`ak:${it.id}:r`);
            return (
              <Card key={it.id} className="text-center">
                <div className="aksara text-5xl">{it.glyph}</div>
                <div className="mt-1 text-lg font-semibold">{it.latin}</div>
                {it.name && <div className="text-xs text-stone-500">{it.name}</div>}
                {it.note && <div className="mt-1 text-xs text-stone-600 dark:text-stone-400">{t(it.note)}</div>}
                <div className="mt-2">
                  <StageBadge stage={stageOf(st?.state)} started={!!st} />
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {mode === 'quiz' && <QuizRunner key={round} questions={quiz} lang="jv" summary={() => (
        <div className="mt-4 flex justify-center gap-2">
          <Button variant="secondary" onClick={() => setRound(round + 1)}>{t("Nochmal")}</Button>
          {next && <Link to={`/jv/aksara/${next.id}`} onClick={() => setMode('learn')}><Button>{t("Nächste Lektion →")}</Button></Link>}
        </div>
      )} />}

      {mode === 'write' && (
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => setWriteIdx((writeIdx - 1 + lesson.items.length) % lesson.items.length)}>
              ←
            </Button>
            <div className="text-center">
              <div className="text-lg font-semibold">{lesson.items[writeIdx].latin}</div>
              <div className="text-xs text-stone-500">{t("Zeichne das Zeichen nach")}</div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setWriteIdx((writeIdx + 1) % lesson.items.length)}>
              →
            </Button>
          </div>
          <WritingPad key={writeIdx} glyph={lesson.items[writeIdx].glyph} />
        </Card>
      )}

      {next && (
        <div className="mt-6 text-right text-sm">
          <Link to={`/jv/aksara/${next.id}`} onClick={() => setMode('learn')} className="text-nila-700 hover:underline dark:text-nila-300">
            {t("Nächste Lektion:")} {t(next.title)} →
          </Link>
        </div>
      )}
    </div>
  );
}
