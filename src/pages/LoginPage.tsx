import { browserSupportsWebAuthn } from '@simplewebauthn/browser';
import { BookOpenCheck, Fingerprint, KeyRound, Sparkles, Bot } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Button, cx } from '../components/ui';
import { useStore } from '../lib/store';

const inputCls =
  'w-full rounded-xl bg-white px-4 py-3 ring-1 ring-stone-300 outline-none focus:ring-2 focus:ring-nila-500 dark:bg-stone-800 dark:ring-stone-700';

function friendly(e: unknown): string {
  const err = e as Error;
  if (err?.name === 'NotAllowedError') return 'Vorgang abgebrochen oder Zeit abgelaufen.';
  if (err?.name === 'InvalidStateError') return 'Dieser Passkey ist bereits registriert.';
  if (err?.name === 'SecurityError') return 'Passkeys benötigen HTTPS (oder localhost).';
  return err?.message ?? 'Unbekannter Fehler';
}

export function LoginPage() {
  const { login, loginWithPasskey, registerWithPasskey, registrationAllowed } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>(registrationAllowed ? 'register' : 'login');
  const [method, setMethod] = useState<'passkey' | 'password'>('passkey');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const webauthn = browserSupportsWebAuthn();
  const usePasskey = webauthn && method === 'passkey';

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError('');
    try {
      await fn();
    } catch (e) {
      setError(friendly(e));
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      if (usePasskey) run(loginWithPasskey);
      else run(() => login(username.trim(), password));
    } else {
      if (usePasskey) run(() => registerWithPasskey(username.trim()));
      else run(() => login(username.trim(), password, true));
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Hero */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-nila-800 via-nila-900 to-nila-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="aksara pointer-events-none absolute -right-10 -bottom-16 text-[18rem] leading-none text-white/5 select-none">ꦧꦼꦭꦗꦂ</div>
        <div className="flex items-center gap-2 text-lg font-bold">
          <img src="/icon.svg" alt="" className="h-8 w-8" /> Belajar
        </div>
        <div className="relative max-w-md space-y-6">
          <h2 className="text-4xl leading-tight font-bold">Indonesisch, Aksara Jawa & Basa Jawa – mit System.</h2>
          <ul className="space-y-3 text-nila-100">
            <li className="flex gap-3">
              <BookOpenCheck className="shrink-0 text-soga-300" /> Spaced Repetition (FSRS), Grammatik A1–C1, gestufte Lesetexte
            </li>
            <li className="flex gap-3">
              <Sparkles className="shrink-0 text-soga-300" /> Wortfamilien, Affix-Analyse und Online-Wörterbuch
            </li>
            <li className="flex gap-3">
              <Bot className="shrink-0 text-soga-300" /> KI-Tutor über MCP: Schreib- und Konversationstraining mit Fortschrittsprotokoll
            </li>
          </ul>
        </div>
        <div className="text-sm text-nila-300">Selamat belajar! · Sugeng sinau!</div>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center lg:hidden">
            <div className="aksara text-6xl text-nila-700 dark:text-nila-300">ꦧꦼꦭꦗꦂ</div>
            <h1 className="mt-2 text-2xl font-bold">Belajar</h1>
            <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">Indonesisch · Aksara Jawa · Basa Jawa</p>
          </div>

          <h2 className="text-2xl font-bold">{mode === 'login' ? 'Willkommen zurück' : 'Konto erstellen'}</h2>
          <p className="mt-1 mb-6 text-sm text-stone-600 dark:text-stone-400">
            {mode === 'login' ? 'Melde dich an, um weiterzulernen.' : 'Dein Lernstand wird sicher auf deinem Server gespeichert.'}
          </p>

          {webauthn && (
            <div className="mb-5 grid grid-cols-2 gap-1 rounded-xl bg-stone-200/70 p-1 dark:bg-stone-800/70">
              {(
                [
                  ['passkey', 'Passkey', Fingerprint],
                  ['password', 'Passwort', KeyRound],
                ] as const
              ).map(([m, label, Icon]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={cx(
                    'flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition',
                    method === m ? 'bg-white text-nila-800 shadow-sm dark:bg-stone-900 dark:text-nila-200' : 'text-stone-600 dark:text-stone-400',
                  )}
                >
                  <Icon size={16} /> {label}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={submit} className="space-y-3">
            {(mode === 'register' || !usePasskey) && (
              <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Benutzername" autoComplete="username webauthn" autoCapitalize="off" className={inputCls} />
            )}
            {!usePasskey && (
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Passwort"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                className={inputCls}
              />
            )}
            {usePasskey && (
              <p className="rounded-xl bg-nila-50 p-3 text-sm text-nila-900 dark:bg-nila-950/60 dark:text-nila-200">
                {mode === 'login'
                  ? 'Melde dich mit Fingerabdruck, Gesichtserkennung oder der Geräte-PIN an – ohne Passwort.'
                  : 'Es wird ein Passkey auf diesem Gerät erstellt (Fingerabdruck, Face ID oder PIN). Weitere Geräte und ein Passwort kannst du später im Konto hinzufügen.'}
              </p>
            )}
            {error && <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">{error}</div>}
            <Button type="submit" className="w-full" size="lg" disabled={busy || ((mode === 'register' || !usePasskey) && !username) || (!usePasskey && !password)}>
              {usePasskey && <Fingerprint size={18} />}
              {mode === 'login' ? (usePasskey ? 'Mit Passkey anmelden' : 'Anmelden') : usePasskey ? 'Passkey erstellen & registrieren' : 'Registrieren'}
            </Button>
            {registrationAllowed && (
              <button
                type="button"
                className="w-full pt-2 text-center text-sm text-nila-700 hover:underline dark:text-nila-300"
                onClick={() => {
                  setMode(mode === 'login' ? 'register' : 'login');
                  setError('');
                }}
              >
                {mode === 'login' ? 'Noch kein Konto? Registrieren' : 'Schon ein Konto? Anmelden'}
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
