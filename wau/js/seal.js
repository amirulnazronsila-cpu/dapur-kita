// The lock between the computer and the phone. The computer makes a code, you type it once on the phone, and everything the two
// pass through Wau's store is locked with it. The store itself, and anything else that may read or write there, never has the code,
// so it can neither read a chat nor slip in a message to be sent.
const enc = new TextEncoder(), dec = new TextDecoder(), LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0 O 1 I L
const pack = (u) => { let s = ''; for (const b of u) s += String.fromCharCode(b); return btoa(s); }, unpack = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const some = (n) => crypto.getRandomValues(new Uint8Array(n));
export const newLink = () => { let code = ''; while (code.length < 10) for (const b of some(16)) if (b < 248 && code.length < 10) code += LETTERS[b % 31]; return { id: pack(some(12)).replace(/\W/g, ''), code }; };
export const show = (code) => `${code.slice(0, 5)}-${code.slice(5)}`;
export const typed = (s) => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '');
export const isCode = (s) => s.length === 10 && [...s].every((c) => LETTERS.includes(c));

const keys = new Map();
const keyOf = ({ id, code }) => { const k = id + code; if (!keys.has(k)) keys.set(k, crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveKey']).then((raw) => crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('wau:' + id), iterations: 300000 }, raw, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']))); return keys.get(k); };
// "where" is the item's own place, so a locked note cannot be moved to stand for another.
export async function seal(link, where, x) { const iv = some(12), body = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(where) }, await keyOf(link), enc.encode(JSON.stringify(x))); const out = new Uint8Array(12 + body.byteLength); out.set(iv); out.set(new Uint8Array(body), 12); return pack(out); }
export async function unseal(link, where, s) { try { const u = unpack(s); return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12), additionalData: enc.encode(where) }, await keyOf(link), u.slice(12)))); } catch { return null; } }
// A short name for a chat that says nothing about it. Only the computer knows which chat it stands for.
export function tag(s) { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return 'c' + (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); }
