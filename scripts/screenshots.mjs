// Takes the screenshots used in docs/ (German and English UI, phone and desktop).
// Usage: node scripts/screenshots.mjs <baseUrl> <chromePath> <outDir>
// Needs a running app with ALLOW_REGISTRATION=true, ORIGIN=<baseUrl>, RP_ID=localhost and seeded content.
// Registers a throw-away user per language with a virtual passkey and reviews a few cards for realistic data.
import { mkdirSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const [base = 'http://localhost:3999', chrome, out = 'docs/screenshots'] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const L = {
  de: { create: 'Passkey erstellen', reveal: 'Aufdecken', good: 'Gut', check: 'Prüfen', again: 'Nochmal', analyze: 'Analys' },
  en: { create: 'Create passkey', reveal: 'Reveal', good: 'Good', check: 'Check', again: 'Again', analyze: 'Analy' },
};

const PAGES = [
  ['dashboard', '/', 'both'],
  ['id-hub', '/id', 'both'],
  ['id-vocab', '/id/vocab'],
  ['id-grammar', '/id/grammar'],
  ['id-grammar-lesson', '/id/grammar/men', 'both'],
  ['id-readings', '/id/read'],
  ['id-reading', '/id/read/r-a2-liburan', 'both'],
  ['id-analyze', '/id/analyze'],
  ['jv-hub', '/jv'],
  ['jv-aksara', '/jv/aksara'],
  ['jv-aksara-lesson', '/jv/aksara/l7'],
  ['jv-tools', '/jv/tools'],
  ['jv-vocab', '/jv/vocab'],
  ['jv-grammar-lesson', '/jv/grammar/jv-undha-usuk'],
  ['practice', '/practice'],
  ['tests', '/tests'],
  ['discover', '/discover'],
  ['progress', '/progress', 'both'],
  ['journal', '/journal'],
  ['settings', '/settings'],
];

const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox'] });

for (const lang of ['de', 'en']) {
  const T = L[lang];
  const dir = `${out}/${lang}`;
  mkdirSync(dir, { recursive: true });
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.evaluateOnNewDocument((l) => localStorage.setItem('belajar.lang', l), lang);
  const phone = { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
  const desktop = { width: 1280, height: 800, deviceScaleFactor: 1.5 };
  await page.setViewport(phone);

  const cdp = await page.createCDPSession();
  await cdp.send('WebAuthn.enable');
  await cdp.send('WebAuthn.addVirtualAuthenticator', {
    options: { protocol: 'ctap2', transport: 'internal', hasResidentKey: true, hasUserVerification: true, isUserVerified: true, automaticPresenceSimulation: true },
  });

  const shot = (name) => page.screenshot({ path: `${dir}/${name}.png` });
  const clickText = async (text) => {
    const ok = await page.evaluate((t) => {
      const el = [...document.querySelectorAll('button, a')].find((b) => b.textContent?.trim().includes(t));
      el?.click();
      return !!el;
    }, text);
    if (!ok) throw new Error(`"${text}" not found`);
    await sleep(350);
  };
  const settle = async () => {
    await page.waitForNetworkIdle({ idleTime: 400, timeout: 15000 }).catch(() => {});
    await sleep(400);
  };

  // login + registration
  await page.goto(base, { waitUntil: 'networkidle0' });
  await page.type('input[autocomplete^=username]', `docs${lang}`);
  await shot('login');
  await clickText(T.create);
  await page.waitForFunction(() => document.body.innerText.includes('Selamat'), { timeout: 15000 });
  await settle();

  // review a few cards: capture front and back once, then answer
  await page.goto(`${base}/review`, { waitUntil: 'networkidle0' });
  await settle();
  await shot('review-front');
  let n = 0;
  for (let i = 0; i < 12; i++) {
    const btns = await page.evaluate(() => [...document.querySelectorAll('button')].map((b) => b.textContent?.trim() ?? ''));
    if (btns.some((b) => b.includes(T.reveal))) {
      await clickText(T.reveal);
      if (n === 0) await shot('review-back');
      await clickText(T.good);
      n++;
    } else if (await page.$('main input[placeholder]')) {
      await page.type('main input[placeholder]', 'x');
      await clickText(T.check);
      await shot(n === 1 ? 'review-typed' : '_tmp');
      await clickText(T.again);
      n++;
    } else break;
  }

  // a word to analyse
  await page.goto(`${base}/id/analyze`, { waitUntil: 'networkidle0' });
  await page.type('main input', 'mempertimbangkan');
  await page.keyboard.press('Enter');
  await settle();
  await shot('id-analyze-result');

  for (const [name, path, both] of PAGES) {
    await page.setViewport(phone);
    await page.goto(base + path, { waitUntil: 'networkidle0' });
    await settle();
    await shot(name);
    if (both) {
      await page.setViewport(desktop);
      await settle();
      await page.screenshot({ path: `${dir}/${name}-desktop.png` });
    }
  }
  await ctx.close();
  console.log(`${lang}: done (${n} cards reviewed)`);
}
await browser.close();
