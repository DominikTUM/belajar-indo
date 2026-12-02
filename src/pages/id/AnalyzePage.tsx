import { Search } from 'lucide-react';
import { useState } from 'react';
import { Card, PageHeader, Tabs } from '../../components/ui';
import { WordInfo } from '../../components/WordInfo';
import { AFFIX_INFO } from '../../lib/morph';
import { t } from '../../i18n';

const EXAMPLES = ['mempertimbangkan', 'kesehatan', 'pembelian', 'diperbaiki', 'berjalan-jalan', 'ketinggalan', 'pengiriman', 'rumahnya'];

export function AnalyzePage() {
  const [input, setInput] = useState('');
  const [word, setWord] = useState('');
  const [lang, setLang] = useState<'id' | 'jv'>('id');

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader back="/id" title={t("Wortanalyse & Wörterbuch")} subtitle={t("Gib ein Wort ein – die App zerlegt Affixe, findet die Wurzel und schlägt online nach (Wiktionary, gecacht).")} />
      <Tabs
        value={lang}
        onChange={(l) => {
          setLang(l);
          setWord('');
        }}
        tabs={[
          { id: 'id', label: t("Indonesisch") },
          { id: 'jv', label: t("Javanisch") },
        ]}
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setWord(input.trim().toLowerCase());
        }}
        className="relative mb-4"
      >
        <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-stone-400" size={18} />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={lang === 'id' ? t("z. B. mempertimbangkan") : t("z. B. tindak")}
          autoCapitalize={t("off")}
          className="w-full rounded-xl bg-white py-3 pr-3 pl-10 text-lg ring-1 ring-stone-300 outline-none focus:ring-2 focus:ring-nila-500 dark:bg-stone-900 dark:ring-stone-700"
        />
      </form>
      {word ? (
        <Card>
          <WordInfo key={`${lang}-${word}`} word={word} lang={lang} />
        </Card>
      ) : (
        lang === 'id' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {EXAMPLES.map((w) => (
                <button
                  key={w}
                  onClick={() => {
                    setInput(w);
                    setWord(w);
                  }}
                  className="rounded-lg bg-white px-3 py-1.5 text-sm ring-1 ring-stone-300 hover:ring-nila-400 dark:bg-stone-900 dark:ring-stone-700"
                >
                  {w}
                </button>
              ))}
            </div>
            <Card>
              <div className="mb-2 font-semibold">{t("Affix-Übersicht")}</div>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                {Object.entries(AFFIX_INFO).map(([a, d]) => (
                  <div key={a} className="contents">
                    <dt className="font-semibold text-nila-800 dark:text-nila-300">{a}</dt>
                    <dd className="text-stone-700 dark:text-stone-300">{t(d)}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </div>
        )
      )}
    </div>
  );
}
