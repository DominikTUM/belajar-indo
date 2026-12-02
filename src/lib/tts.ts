// Text-to-speech via the browser's Web Speech API.
let voices: SpeechSynthesisVoice[] = [];

function loadVoices() {
  if (typeof speechSynthesis === 'undefined') return;
  voices = speechSynthesis.getVoices();
}
if (typeof speechSynthesis !== 'undefined') {
  loadVoices();
  speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

const matches = (v: SpeechSynthesisVoice, prefixes: string[]) =>
  prefixes.some((p) => v.lang.toLowerCase().replace('_', '-').startsWith(p));

export function voiceFor(lang: 'id' | 'jv'): SpeechSynthesisVoice | undefined {
  if (!voices.length) loadVoices();
  const order = lang === 'jv' ? [['jv'], ['id', 'in-'], ['ms']] : [['id', 'in-'], ['ms']];
  for (const prefixes of order) {
    const v = voices.find((v) => matches(v, prefixes));
    if (v) return v;
  }
  return undefined;
}

export const ttsAvailable = () => typeof speechSynthesis !== 'undefined';
export const hasNativeVoice = (lang: 'id' | 'jv') => {
  const v = voiceFor(lang);
  return !!v && matches(v, lang === 'jv' ? ['jv'] : ['id', 'in-']);
};

let rate = 0.9;
export const setTtsRate = (r: number) => {
  rate = r;
};

export function speak(text: string, lang: 'id' | 'jv' = 'id', opts: { rate?: number; onEnd?: () => void } = {}) {
  if (!ttsAvailable() || !text) return opts.onEnd?.();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = voiceFor(lang);
  if (v) u.voice = v;
  u.lang = v?.lang ?? (lang === 'jv' ? 'jv-ID' : 'id-ID');
  u.rate = opts.rate ?? rate;
  if (opts.onEnd) {
    u.onend = opts.onEnd;
    u.onerror = opts.onEnd;
  }
  speechSynthesis.speak(u);
}

export const stopSpeaking = () => ttsAvailable() && speechSynthesis.cancel();
