import { Download, Upload, Volume2 } from 'lucide-react';
import { Link } from 'react-router';
import { useRef, useState, type ReactNode } from 'react';
import { Button, Card, LevelPicker, PageHeader } from '../components/ui';
import { DECKS, type DeckId, type Level } from '../content';
import { api } from '../lib/api';
import { useStore } from '../lib/store';
import { hasNativeVoice, speak, ttsAvailable, voiceFor } from '../lib/tts';

function Row({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="font-medium">{label}</div>
        {hint && <div className="text-xs text-stone-500">{hint}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

export function SettingsPage() {
  const { settings, updateSettings, user, reload } = useStore();
  const [msg, setMsg] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const setNew = (deck: DeckId, n: number) => updateSettings({ newPerDay: { ...settings.newPerDay, [deck]: n } });

  const importFile = async (f: File) => {
    try {
      const data = JSON.parse(await f.text());
      if (!confirm('Alle aktuellen Lerndaten werden durch die Sicherung ersetzt. Fortfahren?')) return;
      await api('/import', { body: data });
      await reload();
      setMsg('Sicherung importiert.');
    } catch (e) {
      setMsg(`Import fehlgeschlagen: ${(e as Error).message}`);
    }
  };

  const voiceId = voiceFor('id');
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <PageHeader title="Einstellungen" subtitle={`Angemeldet als ${user?.username}`} />

      <Card>
        <div className="mb-1 font-semibold">Lernplan</div>
        <div className="divide-y divide-stone-100 dark:divide-stone-800">
          <Row label="Niveaus Indonesisch" hint="Aus diesen Niveaus kommen neue Wörter in die Wiederholung.">
            <LevelPicker value={settings.levels.id} onChange={(v: Level[]) => updateSettings({ levels: { ...settings.levels, id: v } })} />
          </Row>
          <Row label="Niveaus Javanisch">
            <LevelPicker value={settings.levels.jv} levels={['A1', 'A2', 'B1']} onChange={(v: Level[]) => updateSettings({ levels: { ...settings.levels, jv: v } })} />
          </Row>
          {DECKS.filter((d) => !d.id.endsWith('grammar')).map((d) => (
            <Row key={d.id} label={`Neue Karten pro Tag · ${d.name}`}>
              <input
                type="number"
                min={0}
                max={100}
                value={settings.newPerDay[d.id] ?? 0}
                onChange={(e) => setNew(d.id, Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                className="w-20 rounded-lg bg-stone-50 px-2 py-1 text-right ring-1 ring-stone-300 dark:bg-stone-800 dark:ring-stone-700"
              />
            </Row>
          ))}
          <Row label="Tagesziel" hint="Anzahl Wiederholungen pro Tag">
            <input
              type="number"
              min={5}
              max={1000}
              value={settings.dailyGoal}
              onChange={(e) => updateSettings({ dailyGoal: Math.max(5, Number(e.target.value) || 50) })}
              className="w-20 rounded-lg bg-stone-50 px-2 py-1 text-right ring-1 ring-stone-300 dark:bg-stone-800 dark:ring-stone-700"
            />
          </Row>
          <Row label={`Ziel-Behaltensrate: ${Math.round(settings.retention * 100)} %`} hint="Höher = mehr Wiederholungen, sichereres Wissen (FSRS)">
            <input
              type="range"
              min={0.8}
              max={0.97}
              step={0.01}
              value={settings.retention}
              onChange={(e) => updateSettings({ retention: Number(e.target.value) })}
              className="w-40 accent-nila-700"
            />
          </Row>
        </div>
      </Card>

      <Card>
        <div className="mb-1 font-semibold">Audio & Darstellung</div>
        <div className="divide-y divide-stone-100 dark:divide-stone-800">
          <Row
            label="Sprachausgabe"
            hint={
              !ttsAvailable()
                ? 'Dein Browser unterstützt keine Sprachausgabe.'
                : hasNativeVoice('id')
                  ? `Stimme: ${voiceId?.name}`
                  : 'Keine indonesische Stimme gefunden – installiere eine in den Systemeinstellungen (Sprache → Indonesisch).'
            }
          >
            <Button variant="secondary" size="sm" onClick={() => speak('Selamat datang! Apa kabar?', 'id')}>
              <Volume2 size={16} /> Test
            </Button>
          </Row>
          <Row label={`Sprechtempo: ${settings.ttsRate.toFixed(2)}×`}>
            <input type="range" min={0.5} max={1.2} step={0.05} value={settings.ttsRate} onChange={(e) => updateSettings({ ttsRate: Number(e.target.value) })} className="w-40 accent-nila-700" />
          </Row>
          <Row label="Wörter automatisch vorlesen">
            <input type="checkbox" className="h-5 w-5 accent-nila-700" checked={settings.autoplay} onChange={(e) => updateSettings({ autoplay: e.target.checked })} />
          </Row>
          <Row label="Aksara: „e“ als taling (é)" hint="Standard: e = pepet (ê, Schwa). Für Wörter wie „sore“ eher é.">
            <input type="checkbox" className="h-5 w-5 accent-nila-700" checked={settings.eAsTaling} onChange={(e) => updateSettings({ eAsTaling: e.target.checked })} />
          </Row>
        </div>
      </Card>

      <Card>
        <div className="mb-3 font-semibold">Daten</div>
        <div className="flex flex-wrap gap-2">
          <a href="/api/export" download>
            <Button variant="secondary">
              <Download size={16} /> Sicherung herunterladen
            </Button>
          </a>
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>
            <Upload size={16} /> Sicherung importieren
          </Button>
          <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])} />
        </div>
        {msg && <div className="mt-2 text-sm">{msg}</div>}
      </Card>

      <Link to="/account">
        <Card className="flex items-center justify-between transition hover:ring-nila-300">
          <div>
            <div className="font-semibold">Konto, Passkeys & KI-Tutor (MCP)</div>
            <div className="text-sm text-stone-600 dark:text-stone-400">Anmeldung verwalten und Claude mit deinem Lernstand verbinden</div>
          </div>
          <span className="text-nila-700 dark:text-nila-300">→</span>
        </Card>
      </Link>

      <p className="text-center text-xs text-stone-500">
        Belajar · FSRS-Wiederholungsplanung · Wörterbuch: Wiktionary (CC BY-SA) · Schrift: Noto Sans Javanese
      </p>
    </div>
  );
}
