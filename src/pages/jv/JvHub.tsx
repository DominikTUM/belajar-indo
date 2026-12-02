import { BookOpen, BookText, Dumbbell, GraduationCap, PenTool } from 'lucide-react';
import { useMemo } from 'react';
import { Card, PageHeader } from '../../components/ui';
import { AKSARA_ITEMS, JV_GRAMMAR, JV_VOCAB } from '../../content';
import { useStore } from '../../lib/store';
import { HubTile } from '../id/IdHub';
import { t } from '../../i18n';

export function JvHub() {
  const { cards } = useStore();
  const aksaraStarted = useMemo(() => [...AKSARA_ITEMS.keys()].filter((k) => cards.has(`ak:${k}:r`)).length, [cards]);
  const vocabStarted = useMemo(() => JV_VOCAB.filter((v) => cards.has(`jv:${v.id}:r`)).length, [cards]);
  const grammarDone = JV_GRAMMAR.filter((g) => cards.has(`gram:${g.id}`)).length;
  return (
    <div>
      <PageHeader title={t("Basa Jawa")} subtitle={t("Die Schrift Aksara Jawa (Hanacaraka) und Javanisch mit seinen Sprachebenen Ngoko, Krama und Krama inggil.")} />
      <Card className="mb-4 bg-gradient-to-br from-soga-100 to-soga-50 text-center dark:from-stone-900 dark:to-stone-900">
        <div className="aksara text-4xl text-soga-800 dark:text-soga-300">{t("ꦲꦤꦕꦫꦏ ꦢꦠꦱꦮꦭ ꦥꦝꦗꦪꦚ ꦩꦒꦧꦛꦔ")}</div>
        <div className="mt-1 text-sm text-stone-600 dark:text-stone-400">{t("Hana caraka · data sawala · padha jayanya · maga bathanga")}</div>
      </Card>
      <div className="grid gap-3 sm:grid-cols-2">
        <HubTile to="/jv/aksara" icon={<span className="aksara text-xl leading-none">ꦲ</span>} title={t("Aksara Jawa")} desc={t("12 Lektionen: Grundbuchstaben, Vokalzeichen, Pasangan, Murda, Ziffern")} progress={[aksaraStarted, AKSARA_ITEMS.size]} />
        <HubTile to="/jv/tools" icon={<PenTool size={22} />} title={t("Transliterator & Schreibpad")} desc={t("Latein → Aksara umwandeln, Zeichen nachzeichnen")} />
        <HubTile to="/jv/vocab" icon={<BookText size={22} />} title={t("Wortschatz")} desc={t("Wörter mit Ngoko-, Krama- und Krama-inggil-Formen")} progress={[vocabStarted, JV_VOCAB.length]} />
        <HubTile to="/jv/grammar" icon={<BookOpen size={22} />} title={t("Grammatik")} desc={t("Sprachebenen, Pronomen, Affixe, Partikeln")} progress={[grammarDone, JV_GRAMMAR.length]} />
        <HubTile to="/practice" icon={<Dumbbell size={22} />} title={t("Übungen")} desc={t("Aksara-Drills, Krama-Training, Sprachebenen-Trainer")} />
        <HubTile to="/tests" icon={<GraduationCap size={22} />} title={t("Niveautests")} desc={t("A1–B1 Javanisch & Aksara")} />
      </div>
      <p className="mt-4 text-xs text-stone-500">
        {t("Hinweis: Javanische Sprachebenen variieren regional; die App folgt dem Standard von Solo/Yogyakarta. Bei Zweifeln lohnt der Abgleich mit einem Wörterbuch (z. B. Bausastra Jawa) oder Muttersprachlern.")}
      </p>
    </div>
  );
}
