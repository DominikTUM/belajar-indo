import { browserSupportsWebAuthn } from '@simplewebauthn/browser';
import { Bot, Check, Copy, Fingerprint, KeyRound, LogOut, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { Button, Card, PageHeader, Tabs, cx } from '../components/ui';
import { api } from '../lib/api';
import { useStore } from '../lib/store';

interface AccountInfo {
  user: { id: string; username: string; createdAt: number; hasPassword: boolean };
  passkeys: { id: string; name: string; createdAt: number; lastUsed: number | null }[];
  tokens: { id: string; name: string; prefix: string; createdAt: number; lastUsed: number | null; useCount: number }[];
  mcpUrl: string;
}

const fmt = (t: number | null) => (t ? new Date(t).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' }) : 'nie');
const inputCls = 'min-w-0 flex-1 rounded-lg bg-stone-50 px-3 py-2 ring-1 ring-stone-300 dark:bg-stone-800 dark:ring-stone-700';

export function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
  const initials = name.slice(0, 2).toUpperCase();
  return (
    <span
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-soga-400 to-soga-600 font-bold text-white',
        size === 'sm' && 'h-8 w-8 text-xs',
        size === 'md' && 'h-12 w-12 text-base',
        size === 'lg' && 'h-16 w-16 text-xl',
      )}
    >
      {initials}
    </span>
  );
}

function CopyField({ label, value, mono = true }: { label?: string; value: string; mono?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <div>
      {label && <div className="mb-1 text-xs font-medium text-stone-500">{label}</div>}
      <div className="flex items-start gap-2 rounded-lg bg-stone-100 p-2 dark:bg-stone-800">
        <code className={cx('min-w-0 flex-1 text-xs break-all whitespace-pre-wrap', !mono && 'font-sans')}>{value}</code>
        <button
          type="button"
          className="shrink-0 rounded p-1 text-stone-500 hover:bg-stone-200 dark:hover:bg-stone-700"
          onClick={() => {
            navigator.clipboard?.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          aria-label="Kopieren"
        >
          {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
        </button>
      </div>
    </div>
  );
}

function Section({ icon, title, desc, children }: { icon: ReactNode; title: string; desc?: string; children: ReactNode }) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-start gap-3">
        <div className="rounded-xl bg-nila-100 p-2 text-nila-700 dark:bg-nila-900/60 dark:text-nila-300">{icon}</div>
        <div>
          <div className="font-semibold">{title}</div>
          {desc && <div className="text-sm text-stone-600 dark:text-stone-400">{desc}</div>}
        </div>
      </div>
      {children}
    </Card>
  );
}

export function AccountPage() {
  const { logout, addPasskey } = useStore();
  const [info, setInfo] = useState<AccountInfo | null>(null);
  const [tab, setTab] = useState<'security' | 'mcp'>('security');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pw, setPw] = useState({ old: '', new: '' });
  const [tokenName, setTokenName] = useState('Claude');
  const [newToken, setNewToken] = useState<string | null>(null);

  const load = useCallback(() => api<AccountInfo>('/account').then(setInfo).catch((e) => setMsg({ ok: false, text: e.message })), []);
  useEffect(() => {
    load();
  }, [load]);

  const act = async (fn: () => Promise<unknown>, ok: string) => {
    setMsg(null);
    try {
      await fn();
      setMsg({ ok: true, text: ok });
      await load();
    } catch (e) {
      const err = e as Error;
      setMsg({ ok: false, text: err.name === 'NotAllowedError' ? 'Vorgang abgebrochen.' : err.message });
    }
  };

  if (!info) return <Card>Lade Konto …</Card>;
  const tokenUrl = newToken ? `${info.mcpUrl}/${newToken}` : `${info.mcpUrl}/<TOKEN>`;
  const bearer = newToken ?? '<TOKEN>';

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <PageHeader title="Konto" />

      <Card className="flex flex-wrap items-center gap-4 p-5">
        <Avatar name={info.user.username} size="lg" />
        <div className="min-w-0 flex-1 basis-52">
          <div className="text-xl font-bold">{info.user.username}</div>
          <div className="text-sm text-stone-500">Mitglied seit {new Date(info.user.createdAt).toLocaleDateString('de-DE', { dateStyle: 'long' })}</div>
          <div className="mt-1 flex flex-wrap gap-1.5 text-xs">
            <span className="rounded-md bg-stone-100 px-1.5 py-0.5 dark:bg-stone-800">{info.passkeys.length} Passkey(s)</span>
            <span className="rounded-md bg-stone-100 px-1.5 py-0.5 dark:bg-stone-800">{info.user.hasPassword ? 'Passwort gesetzt' : 'kein Passwort'}</span>
            <span className="rounded-md bg-stone-100 px-1.5 py-0.5 dark:bg-stone-800">{info.tokens.length} MCP-Verbindung(en)</span>
          </div>
        </div>
        <div className="flex w-full gap-2 sm:w-auto sm:flex-col">
          <Button variant="secondary" size="sm" onClick={logout}>
            <LogOut size={14} /> Abmelden
          </Button>
          <Button variant="ghost" size="sm" onClick={() => confirm('Auf allen Geräten abmelden?') && act(() => api('/account/logout-all', { body: {} }).then(logout), 'Überall abgemeldet')}>
            Überall abmelden
          </Button>
        </div>
      </Card>

      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'security', label: 'Anmeldung & Sicherheit' },
          { id: 'mcp', label: 'KI-Tutor (MCP)' },
        ]}
      />

      {msg && <div className={cx('rounded-xl px-4 py-2 text-sm', msg.ok ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-300')}>{msg.text}</div>}

      {tab === 'security' && (
        <>
          <Section icon={<Fingerprint size={20} />} title="Passkeys" desc="Anmelden per Fingerabdruck, Face ID oder Geräte-PIN – sicherer als Passwörter und phishing-resistent.">
            <div className="space-y-2">
              {info.passkeys.length === 0 && <div className="text-sm text-stone-500">Noch kein Passkey eingerichtet.</div>}
              {info.passkeys.map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-xl bg-stone-50 p-3 dark:bg-stone-800/60">
                  <ShieldCheck className="shrink-0 text-emerald-600" size={20} />
                  <div className="min-w-0 flex-1">
                    <div className="font-medium">{p.name}</div>
                    <div className="text-xs text-stone-500">
                      Erstellt {fmt(p.createdAt)} · zuletzt benutzt {fmt(p.lastUsed)}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label="Umbenennen"
                    onClick={() => {
                      const name = prompt('Neuer Name', p.name);
                      if (name) act(() => api(`/account/passkeys/${encodeURIComponent(p.id)}`, { method: 'PATCH', body: { name } }), 'Umbenannt');
                    }}
                  >
                    Umbenennen
                  </Button>
                  <Button variant="ghost" size="sm" aria-label="Löschen" onClick={() => confirm(`„${p.name}“ entfernen?`) && act(() => api(`/account/passkeys/${encodeURIComponent(p.id)}`, { method: 'DELETE' }), 'Passkey entfernt')}>
                    <Trash2 size={16} />
                  </Button>
                </div>
              ))}
            </div>
            {browserSupportsWebAuthn() ? (
              <Button className="mt-3" variant="secondary" onClick={() => act(() => addPasskey(), 'Passkey hinzugefügt')}>
                <Plus size={16} /> Passkey auf diesem Gerät hinzufügen
              </Button>
            ) : (
              <div className="mt-3 text-sm text-stone-500">Dieser Browser unterstützt keine Passkeys.</div>
            )}
          </Section>

          <Section icon={<KeyRound size={20} />} title={info.user.hasPassword ? 'Passwort ändern' : 'Passwort festlegen'} desc={info.user.hasPassword ? undefined : 'Optional – als zusätzlicher Anmeldeweg, z. B. für Geräte ohne Passkey.'}>
            <form
              className="flex flex-wrap gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                act(() => api('/account/password', { body: { oldPassword: pw.old, newPassword: pw.new } }).then(() => setPw({ old: '', new: '' })), 'Passwort gespeichert');
              }}
            >
              {info.user.hasPassword && <input type="password" placeholder="Aktuelles Passwort" autoComplete="current-password" value={pw.old} onChange={(e) => setPw({ ...pw, old: e.target.value })} className={inputCls} />}
              <input type="password" placeholder="Neues Passwort (min. 8)" autoComplete="new-password" value={pw.new} onChange={(e) => setPw({ ...pw, new: e.target.value })} className={inputCls} />
              <Button type="submit" variant="secondary" disabled={pw.new.length < 8 || (info.user.hasPassword && !pw.old)}>
                Speichern
              </Button>
            </form>
          </Section>
        </>
      )}

      {tab === 'mcp' && (
        <>
          <Section
            icon={<Bot size={20} />}
            title="KI-Tutor über MCP verbinden"
            desc="Verbinde Claude (oder einen anderen MCP-Client) mit deinem Lernstand. Der Tutor kennt dann deinen Wortschatz, deine Schwachstellen und Testergebnisse, übt mit dir Schreiben und Konversation in beide Richtungen und trägt Fortschritt, neue Wörter und Lernthemen direkt in die App ein."
          >
            <div className="grid gap-2 text-sm sm:grid-cols-2">
              {[
                ['Lernstand & Schwachstellen', 'get_learning_status, get_weak_spots'],
                ['Wortschatz & Grammatik', 'get_vocabulary, search_vocabulary, get_grammar_lesson'],
                ['Schreiben & Konversation', 'get_writing_task, log_writing_session'],
                ['Fortschritt pflegen', 'add_words_to_deck, grade_words, log_issue'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-lg bg-stone-50 p-2.5 dark:bg-stone-800/60">
                  <div className="font-medium">{t}</div>
                  <div className="text-xs text-stone-500">{d}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-stone-600 dark:text-stone-400">
              Fertige Prompts im Client: <b>tutor</b>, <b>writing_practice</b>, <b>conversation_practice</b>. Ergebnisse siehst du unter{' '}
              <Link to="/journal" className="text-nila-700 underline dark:text-nila-300">
                Schreiben & Themen
              </Link>
              .
            </p>
          </Section>

          <Section icon={<KeyRound size={20} />} title="Zugangstokens" desc="Jede Verbindung bekommt ein eigenes Token. Das Token wird nur einmal angezeigt.">
            <form
              className="mb-4 flex flex-wrap gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                act(async () => {
                  const r = await api<{ token: string }>('/account/tokens', { body: { name: tokenName } });
                  setNewToken(r.token);
                }, 'Token erstellt – jetzt kopieren, es wird nicht noch einmal angezeigt.');
              }}
            >
              <input value={tokenName} onChange={(e) => setTokenName(e.target.value)} placeholder="Name, z. B. Claude Desktop" className={inputCls} />
              <Button type="submit">
                <Plus size={16} /> Token erstellen
              </Button>
            </form>

            {newToken && (
              <div className="mb-4 space-y-3 rounded-xl bg-soga-100/70 p-4 ring-1 ring-soga-300 dark:bg-stone-800 dark:ring-soga-800">
                <div className="font-semibold">Dein neues Token</div>
                <CopyField value={newToken} />
              </div>
            )}

            <div className="space-y-2">
              {info.tokens.length === 0 && <div className="text-sm text-stone-500">Noch keine Verbindung.</div>}
              {info.tokens.map((t) => (
                <div key={t.id} className="flex items-center gap-3 rounded-xl bg-stone-50 p-3 dark:bg-stone-800/60">
                  <span className={cx('h-2.5 w-2.5 shrink-0 rounded-full', t.lastUsed && Date.now() - t.lastUsed < 7 * 86400_000 ? 'bg-emerald-500' : 'bg-stone-300')} title={t.lastUsed ? 'aktiv' : 'unbenutzt'} />
                  <div className="min-w-0 flex-1">
                    <div className="font-medium">
                      {t.name} <code className="text-xs text-stone-500">{t.prefix}…</code>
                    </div>
                    <div className="text-xs text-stone-500">
                      Erstellt {fmt(t.createdAt)} · zuletzt benutzt {fmt(t.lastUsed)} · {t.useCount} Aufrufe
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => confirm(`Verbindung „${t.name}“ widerrufen?`) && act(() => api(`/account/tokens/${t.id}`, { method: 'DELETE' }), 'Token widerrufen')}>
                    Widerrufen
                  </Button>
                </div>
              ))}
            </div>
          </Section>

          <Section icon={<Bot size={20} />} title="Einrichtung" desc={newToken ? 'Die Befehle enthalten bereits dein neues Token.' : 'Erstelle zuerst ein Token – es wird dann hier eingesetzt.'}>
            <div className="space-y-4">
              <CopyField label="Claude Code (Terminal)" value={`claude mcp add --transport http belajar ${info.mcpUrl} --header "Authorization: Bearer ${bearer}"`} />
              <CopyField label="claude.ai / Claude Desktop → Einstellungen → Konnektoren → Benutzerdefinierten Konnektor hinzufügen (URL)" value={tokenUrl} />
              <CopyField
                label="Andere MCP-Clients (JSON-Konfiguration)"
                value={JSON.stringify({ mcpServers: { belajar: { type: 'http', url: info.mcpUrl, headers: { Authorization: `Bearer ${bearer}` } } } }, null, 2)}
              />
              <p className="text-xs text-stone-500">
                Die URL-Variante enthält das Token – behandle sie wie ein Passwort. Für den Zugriff von claude.ai muss der Server öffentlich per HTTPS erreichbar sein.
              </p>
            </div>
          </Section>
        </>
      )}
    </div>
  );
}
