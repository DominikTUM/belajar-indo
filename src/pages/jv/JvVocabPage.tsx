import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button, Card, LevelBadge, LevelPicker, PageHeader, SpeakButton, StageBadge } from '../../components/ui';
import { CARD_BY_ID, JV_VOCAB, type Level } from '../../content';
import { toAksara } from '../../lib/aksara';
import { stageOf } from '../../lib/srs';
import { useStore } from '../../lib/store';
import { normalize } from '../../lib/text';
import { t } from '../../i18n';

export function JvVocabPage() {
  const { cards, introduce, settings, customWords } = useStore();
  const [levels, setLevels] = useState<Level[]>(['A1', 'A2', 'B1']);
  const [q, setQ] = useState('');
  const [showAksara, setShowAksara] = useState(false);

  const list = useMemo(() => {
    const nq = normalize(q);
    return JV_VOCAB.filter((v) => levels.includes(v.level)).filter(
      (v) => !nq || [v.ngoko, v.krama, v.ki ?? '', v.de].some((s) => normalize(s).includes(nq)),
    );
  }, [levels, q]);

  const notStarted = list.filter((v) => !cards.has(`jv:${v.id}:r`));
  const mine = customWords.filter((w) => w.lang === 'jv');

  return (
    <div>
      <PageHeader back="/jv" title={t("Javanischer Wortschatz")} subtitle={t("Jedes Wort mit Ngoko (vertraut), Krama (höflich) und Krama inggil (ehrend, für andere).")} />
      <div className="mb-4 space-y-3">
        <LevelPicker value={levels} onChange={setLevels} levels={['A1', 'A2', 'B1']} />
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-48 flex-1">
            <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-stone-400" size={16} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("Suchen…")}
              className="w-full rounded-xl bg-white py-2 pr-3 pl-9 ring-1 ring-stone-300 outline-none focus:ring-2 focus:ring-nila-500 dark:bg-stone-900 dark:ring-stone-700"
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={showAksara} onChange={(e) => setShowAksara(e.target.checked)} /> {t("Aksara zeigen")}
          </label>
          {notStarted.length > 0 && (
            <Button size="sm" variant="secondary" onClick={() => introduce(notStarted.slice(0, 15).map((v) => CARD_BY_ID.get(`jv:${v.id}:r`)!))}>
              {t("Nächste 15 lernen")}
            </Button>
          )}
        </div>
      </div>

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-stone-200 text-left text-xs text-stone-500 uppercase dark:border-stone-800">
              <th className="px-3 py-2">{t("Deutsch")}</th>
              <th className="px-3 py-2">{t("Ngoko")}</th>
              <th className="px-3 py-2">{t("Krama")}</th>
              <th className="px-3 py-2">{t("Krama inggil")}</th>
              <th className="px-3 py-2" />
            </tr>
          </thead>
          <tbody>
            {list.map((v) => {
              const st = cards.get(`jv:${v.id}:r`);
              const cell = (w?: string) =>
                w ? (
                  <div>
                    <div className="font-medium">{w}</div>
                    {showAksara && <div className="aksara text-base text-stone-500">{toAksara(w, { eAsTaling: settings.eAsTaling })}</div>}
                  </div>
                ) : (
                  <span className="text-stone-300">–</span>
                );
              return (
                <tr key={v.id} className="border-b border-stone-100 align-top dark:border-stone-800">
                  <td className="px-3 py-2">
                    <div>{v.de}</div>
                    <div className="mt-0.5 flex items-center gap-1">
                      <LevelBadge level={v.level} />
                      {v.note && <span className="text-xs text-stone-500" title={v.note}>💡 {v.note}</span>}
                    </div>
                  </td>
                  <td className="px-3 py-2">{cell(v.ngoko)}</td>
                  <td className={`px-3 py-2 ${v.krama === v.ngoko ? 'text-stone-400' : ''}`}>{cell(v.krama)}</td>
                  <td className="px-3 py-2">{cell(v.ki !== v.krama ? v.ki : undefined)}</td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <SpeakButton text={v.ngoko} lang="jv" size={16} />
                    <StageBadge stage={stageOf(st?.state)} started={!!st} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      {mine.length > 0 && (
        <>
          <h2 className="mt-6 mb-2 font-semibold">{t("Aus dem Wörterbuch hinzugefügt")}</h2>
          <Card className="divide-y divide-stone-100 p-0 dark:divide-stone-800">
            {mine.map((w) => (
              <div key={w.word} className="px-4 py-2">
                <b>{w.word}</b> <span className="text-sm text-stone-600 dark:text-stone-400">– {w.meaning}</span>
              </div>
            ))}
          </Card>
        </>
      )}
    </div>
  );
}
