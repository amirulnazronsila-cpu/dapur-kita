"""Membaca fail naskah (naskah/*.txt) menjadi struktur data: adegan, dialog, lagu, melodi."""
import re, glob, os
from dataclasses import dataclass, field

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAG = re.compile(r'\{(ta|zh|en)\|([^{}]*)\}')

@dataclass
class Baris:
    teks: str
    watak: str = ''

@dataclass
class Bahagian:
    nama: str
    watak: str = ''
    jenis: str = 'inst'          # inst | rap | mel | cakap
    opt: dict = field(default_factory=dict)
    isi: list = field(default_factory=list)   # ('b', Baris) atau ('a', arahan)

@dataclass
class Lagu:
    no: str
    tajuk: str
    penyanyi: str
    meta: dict = field(default_factory=dict)
    nota: list = field(default_factory=list)  # (label, teks)
    bahagian: list = field(default_factory=list)
    mel: dict = field(default_factory=dict)

def potong(teks):
    """Pecah teks kepada [(bahasa, asal, rumi, maksud)]."""
    out, i = [], 0
    for m in TAG.finditer(teks):
        if m.start() > i: out.append(('ms', teks[i:m.start()], '', ''))
        p = (m.group(2).split('|') + ['', ''])[:3]
        out.append((m.group(1), p[0], p[1], p[2])); i = m.end()
    if i < len(teks): out.append(('ms', teks[i:], '', ''))
    return out

NOTA = {'suasana': 'Suasana', 'gaya': 'Gaya nyanyian', 'nada': 'Nada & emosi', 'nafas': 'Nafas & teknik',
        'sebut': 'Sebutan', 'gerak': 'Gerak pentas', 'muzik': 'Muzik', 'elak': 'Elakkan'}

def baca_lagu(baris, kepala):
    no, tajuk, siapa = [x.strip() for x in kepala.split('|')]
    lg = Lagu(no, tajuk, siapa); sek = None; mel = None
    for b in baris:
        s = b.strip()
        if s.startswith('%mel '): mel = s[5:].strip(); lg.mel[mel] = []; continue
        if s == '%tamat': mel = None; continue
        if mel is not None:
            if s: lg.mel[mel].append(s)
            continue
        if not s: continue
        if s.startswith('!'):
            k, v = s[1:].split(' ', 1)
            if k in NOTA: lg.nota.append((NOTA[k], v.strip()))
            else: lg.meta[k] = v.strip()
            continue
        if s.startswith('[') and s.endswith(']'):
            f = [x.strip() for x in s[1:-1].split(';')]
            sek = Bahagian(f[0])
            for x in f[1:]:
                if '=' in x:
                    k, v = x.split('=', 1); sek.opt[k.strip()] = v.strip()
                elif x in ('rap', 'inst', 'mel', 'cakap'): sek.jenis = x
                elif x: sek.watak = x
            if 'mel' in sek.opt: sek.jenis = 'mel'
            lg.bahagian.append(sek); continue
        if s.startswith('>'): sek.isi.append(('a', s[1:].strip())); continue
        m = re.match(r"^([A-Z][A-Z &,'()]+?):\s+(.*)$", s)
        if m: sek.isi.append(('b', Baris(m.group(2), m.group(1))))
        elif sek.jenis == 'cakap' and (m := re.match(r"^([A-Z][A-Z &,']+?)\s*(\([^)]*\)):\s+(.*)$", s)): sek.isi.append(('b', Baris(m.group(2)+' '+m.group(3), m.group(1))))
        else: sek.isi.append(('b', Baris(s)))
    return lg

def baca(fail=None):
    """Pulangkan senarai unsur: ('babak',..),('adegan',..),('arah',..),('dialog',w,p,t),('isyarat',t),('lagu',Lagu)"""
    out = []
    for f in sorted(fail or glob.glob(os.path.join(AKAR, 'naskah', '*.txt'))):
        L = open(f, encoding='utf8').read().split('\n'); i = 0
        while i < len(L):
            s = L[i].strip(); i += 1
            if not s or s.startswith('//'): continue
            if s.startswith('=== LAGU'):
                blok = []
                while not L[i].startswith('=== TAMAT'): blok.append(L[i]); i += 1
                i += 1; out.append(('lagu', baca_lagu(blok, s[8:].strip()))); continue
            if s.startswith('# '): out.append(('babak', s[2:])); continue
            if s.startswith('== '): out.append(('adegan', [x.strip() for x in s[3:].split('|')])); continue
            if s.startswith('>'): out.append(('arah', s[1:].strip())); continue
            if s.startswith('~'): out.append(('isyarat', s[1:].strip())); continue
            m = re.match(r"^([A-Z][A-Z0-9 &,'\-]+?)(?:\s*\(([^)]*)\))?:\s+(.*)$", s)
            if m: out.append(('dialog', m.group(1), m.group(2) or '', m.group(3))); continue
            raise SystemExit(f'{f}:{i}: baris tidak difahami: {s[:80]}')
    return out

# ---------- suku kata ----------
V = 'aeiouāīūēōéèêáàâíìúùóòǎěǐǒǔǖǘǚǜü'
DG = ('ng', 'ny', 'sy', 'kh', 'gh', 'th', 'dh', 'ch', 'sh', 'zh', 'nj', 'tr', 'pr', 'kr', 'br', 'dr', 'st', 'gr', 'kl', 'pl', 'bl')
def _suku(w, tamil=False):
    lo = w.lower(); n = len(w); nuk = []; i = 0
    while i < n:
        if lo[i] in V:
            j = i + 1
            if tamil:
                while j < n and lo[j] in V: j += 1
            elif j < n and lo[i:j+1] in ('ai', 'au', 'oi') and (j + 1 == n): j += 1
            nuk.append((i, j)); i = j
        else: i += 1
    if len(nuk) <= 1: return [w]
    pot = [0]
    for (a, b), (c, d) in zip(nuk, nuk[1:]):
        k = lo[b:c]
        if len(k) <= 1: p = b
        elif k in DG: p = b
        elif len(k) == 2: p = b + 1
        elif k[:2] in DG: p = b + 2
        else: p = b + 1
        if not tamil and k == 'st': p = b + 1
        pot.append(p)
    pot.append(n)
    return [w[x:y] for x, y in zip(pot, pot[1:])]

EN = {w.replace('-', ''): w for w in '''daugh-ter fa-ther fa-thers neigh-bour peo-ple's peo-ple short-cut some-thing teach-er's thurs-day to-geth-er ev-ery min-utes time-ta-ble oth-er keep-ing bring-ing hang-ing stand-ing want-ed some-bo-dy some-bo-dy's man-age-ment some-times com-ing driv-er num-bers brav-er un-stead-y read-y sec-ond in-ter-est liv-ing nev-er hav-en't in-sur-ance laugh-ing no-thing them-selves'''.split()}
def _en(w):
    lo = re.sub(r"[^a-z']", '', w.lower())
    if lo in EN: return EN[lo].split('-')
    c = re.sub(r'(?<=[^aeiouy])e$|(?<=[^aeiouytd])es$|(?<=[^aeiouytd])ed$', '', lo)
    g = re.findall(r'[aeiouy]+', c)
    if len(g) <= 1: return [w]
    # potong kasar: V-CV
    pot = []; it = list(re.finditer(r'[aeiouy]+', c))
    for a, b in zip(it, it[1:]):
        k = b.start() - a.end(); pot.append(a.end() + (0 if k == 1 else 1))
    pot = [0] + pot + [len(lo)]
    return [lo[x:y] for x, y in zip(pot, pot[1:])]

def suku(teks):
    """Senarai (suku, sambung?) untuk satu baris lirik."""
    out = []
    for bhs, asal, rumi, _ in potong(teks):
        sumber = asal if bhs in ('ms', 'en') else rumi
        for w in re.split(r'[\s—–/]+', sumber.replace('…', ' ')):
            w = re.sub(r"[^\w'’\-]", '', w).strip("-'’")
            if not w or not re.search(r'\w', w): continue
            for bit in w.split('-'):
                if not bit: continue
                if re.fullmatch(r'\d+', bit): ss = [bit]
                elif bhs == 'zh': ss = [bit]
                elif bhs == 'en': ss = _en(bit)
                else: ss = _suku(bit, bhs == 'ta')
                for i, s in enumerate(ss): out.append((s, i < len(ss) - 1))
    return out

def kira(teks):
    """Bilangan perkataan mengikut bahasa. Cina: 1 perkataan dikira 1.5 aksara."""
    c = dict(ms=0, ta=0, zh=0, en=0)
    for b, a, r, _ in potong(teks):
        if b == 'zh': c['zh'] += len(re.findall(r'[\u4e00-\u9fff]', a)) / 1.5
        else: c[b] += len([w for w in re.split(r'[\s—–]+', a) if re.search(r'\w', w)])
    return c
