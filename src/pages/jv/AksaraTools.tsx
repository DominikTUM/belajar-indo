import { Copy, Eraser, Eye, EyeOff } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Button, Card, PageHeader, cx } from '../../components/ui';
import { NGLEGENA } from '../../content';
import { toAksara } from '../../lib/aksara';
import { useStore } from '../../lib/store';
import { t } from '../../i18n';

/** Canvas to trace a glyph with finger/mouse. */
export function WritingPad({ glyph }: { glyph: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [guide, setGuide] = useState(true);
  const [strokes, setStrokes] = useState(0);

  useEffect(() => {
    const c = canvas.current!;
    const ratio = window.devicePixelRatio || 1;
    const size = c.clientWidth;
    c.width = size * ratio;
    c.height = size * ratio;
    const ctx = c.getContext('2d')!;
    ctx.scale(ratio, ratio);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const pos = (e: PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const clear = () => {
    const c = canvas.current!;
    c.getContext('2d')!.clearRect(0, 0, c.width, c.height);
    setStrokes(0);
  };

  return (
    <div>
      <div className="relative mx-auto aspect-square w-full max-w-80 overflow-hidden rounded-2xl bg-soga-50 ring-1 ring-stone-300 dark:bg-stone-950 dark:ring-stone-700">
        {/* guide lines */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-stone-300 dark:border-stone-700" />
        <div className="pointer-events-none absolute inset-y-0 left-1/2 border-l border-dashed border-stone-300 dark:border-stone-700" />
        {guide && (
          <div className="aksara pointer-events-none absolute inset-0 flex items-center justify-center text-[9rem] text-stone-300/70 select-none dark:text-stone-700">
            {glyph}
          </div>
        )}
        <canvas
          ref={canvas}
          className="absolute inset-0 h-full w-full touch-none"
          onPointerDown={(e) => {
            drawing.current = true;
            last.current = pos(e);
            (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!drawing.current) return;
            const ctx = canvas.current!.getContext('2d')!;
            const p = pos(e);
            ctx.strokeStyle = window.matchMedia('(prefers-color-scheme: dark)').matches ? '#c3c8f0' : '#3d34a0';
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.moveTo(last.current!.x, last.current!.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
            last.current = p;
          }}
          onPointerUp={() => {
            if (drawing.current) setStrokes((s) => s + 1);
            drawing.current = false;
          }}
        />
      </div>
      <div className="mt-3 flex justify-center gap-2">
        <Button variant="secondary" size="sm" onClick={clear}>
          <Eraser size={16} /> {t("Löschen")}
        </Button>
        <Button variant="secondary" size="sm" onClick={() => setGuide(!guide)}>
          {guide ? <EyeOff size={16} /> : <Eye size={16} />} {t("Vorlage")}
        </Button>
        <span className="self-center text-xs text-stone-500">{strokes} {t("Striche")}</span>
      </div>
    </div>
  );
}

export function AksaraTools() {
  const { settings } = useStore();
  const [text, setText] = useState('Sugeng enjing. Kula sinau basa Jawa.');
  const [eAsTaling, setEAsTaling] = useState(settings.eAsTaling);
  const [spaces, setSpaces] = useState(false);
  const [pad, setPad] = useState(NGLEGENA[0].glyph);
  const out = toAksara(text, { eAsTaling, keepSpaces: spaces });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader back="/jv" title={t("Transliterator & Schreibpad")} />
      <Card>
        <div className="mb-2 font-semibold">{t("Latein → Aksara Jawa")}</div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          className="w-full rounded-xl bg-stone-50 p-3 ring-1 ring-stone-300 outline-none focus:ring-2 focus:ring-nila-500 dark:bg-stone-800 dark:ring-stone-700"
        />
        <div className="mt-2 flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={eAsTaling} onChange={(e) => setEAsTaling(e.target.checked)} />
            {t("„e“ als é (taling) statt ê (pepet)")}
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={spaces} onChange={(e) => setSpaces(e.target.checked)} />
            {t("Leerzeichen behalten")}
          </label>
        </div>
        <div className="aksara mt-4 min-h-20 rounded-xl bg-soga-100/60 p-4 text-4xl break-words dark:bg-stone-800/60">{out}</div>
        <div className="mt-2 flex items-center justify-between text-xs text-stone-500">
          <span>{t("dh/th = retroflex (ꦝ/ꦛ) · é/è = taling · ê = pepet · Zahlen in ꧇…꧇")}</span>
          <Button variant="ghost" size="sm" onClick={() => navigator.clipboard?.writeText(out)}>
            <Copy size={14} /> {t("Kopieren")}
          </Button>
        </div>
      </Card>

      <Card>
        <div className="mb-2 font-semibold">{t("Schreibpad")}</div>
        <div className="mb-3 flex flex-wrap justify-center gap-1">
          {NGLEGENA.map((l) => (
            <button
              key={l.latin}
              onClick={() => setPad(l.glyph)}
              className={cx('aksara rounded-lg px-2 text-2xl ring-1', pad === l.glyph ? 'bg-nila-100 ring-nila-400 dark:bg-nila-900/60' : 'ring-stone-200 dark:ring-stone-700')}
              title={l.latin}
            >
              {l.glyph}
            </button>
          ))}
        </div>
        <WritingPad key={pad} glyph={pad} />
      </Card>
    </div>
  );
}
