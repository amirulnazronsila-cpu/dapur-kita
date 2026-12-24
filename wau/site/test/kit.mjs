// Shared by the browser tests: Wau's own website on this computer, a phone with a notch, and a made-up day.
import { createRequire } from 'node:module';
import { serve, LINK } from '../serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
export { DAY, WEEK, WROTE, SUNDAY } from '../../test/days.mjs'; export { LINK };
export const PASS = 'layang bulan merah', browser = await chromium.launch(), open = new Set();
// app: opened from the Home Screen, so no browser around it and the phone's clock lies over the page.
export async function phone(site, { width = 390, height = 844, dark = false, lang, time = '2026-12-22T09:20:00+08:00', app = true, touch = width < 700, scale = 1, still = true, context, hash = '' } = {}) {
  const c = context || await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, colorScheme: dark ? 'dark' : 'light', timezoneId: 'Asia/Kuala_Lumpur', locale: 'en-GB', hasTouch: touch, isMobile: touch, permissions: ['clipboard-read', 'clipboard-write'], reducedMotion: still ? 'reduce' : 'no-preference', ...(touch && { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 Version/26.1 Mobile/15E148 Safari/604.1' }) });
  const p = await c.newPage(); p.errors = []; p.setDefaultTimeout(12000); p.site = site;
  p.on('pageerror', (e) => p.errors.push(String(e.stack || e))); p.on('console', (m) => m.type() === 'error' && !/ERR_|Failed to load/.test(m.text()) && p.errors.push(m.text()));
  await p.clock.setFixedTime(new Date(time)); if (lang) await p.addInitScript((l) => { if (!localStorage.getItem('wau.lang')) localStorage.setItem('wau.lang', l); }, lang);
  if (app) { await p.addInitScript(() => Object.defineProperty(navigator, 'standalone', { value: true })); const s = await c.newCDPSession(p); await s.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: still ? 'reduce' : 'no-preference' }, { name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }] }); if (touch) await s.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 59, topMax: 59, bottom: 34, bottomMax: 34, left: 0, right: 0 } }); p.cdp = s; }
  await p.goto(site.url + '/' + hash); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(350); open.add(c); return p;
}
// Comes in through the one-time link or, once that is used, with the password.
export async function enter(p) { await p.fill('#door-pass', PASS); await p.click('.gate button[type=submit]'); await p.waitForSelector('body:not(.atdoor) #tabs a', { state: 'attached' }); await p.waitForTimeout(250); }
// Puts a made-up life into the site's store, as if it had been written on another device.
export async function fill(site, data) { const ops = Object.entries(data).flatMap(([l, all]) => Object.entries(all).map(([id, d]) => ({ l, id, d }))); for (let i = 0; i < ops.length; i += 100) site.env.home.write({ ops: ops.slice(i, i + 100) }); }
// The phone's own clock and signs, white as on an iPhone, drawn over the page only for pictures.
export const clock = (p, on = true) => p.evaluate((on) => { document.getElementById('ios')?.remove(); if (!on) return; const d = document.createElement('div'); d.id = 'ios'; d.style.cssText = 'position:fixed;inset:0 0 auto;height:59px;z-index:99;color:#fff;font:600 17px/1 -apple-system,Inter,system-ui,sans-serif;pointer-events:none'; d.innerHTML = '<span style="position:absolute;left:52px;top:22px">9:20</span><span style="position:absolute;left:50%;top:11px;width:124px;height:36px;margin-left:-62px;border-radius:20px;background:#000"></span><span style="position:absolute;right:30px;top:23px;width:25px;height:12px;border:1.5px solid #fff;border-radius:4px;box-shadow:inset 0 0 0 1.5px transparent;background:linear-gradient(#fff 0 0) 2px 50%/17px 7px no-repeat content-box"></span>'; document.body.append(d); }, on);
export { serve }; export const end = async () => { await browser.close(); };
