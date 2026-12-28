"""Menulis buku vokal (melodi + lirik + kord) dengan LilyPond."""
import sys, os, re, subprocess
from naskah import baca, AKAR
from muzik import Susun, WATAK, kunci
H = 'cdefgab'; PCS = (0,2,4,5,7,9,11)
def ejaan(sus):
    a = sus.kn[0]; li = H.index(a[0].lower()); peta = {}
    def nm(h, pc):
        d = (pc - PCS[h] + 6) % 12 - 6; return (h, d)
    for i, x in enumerate(sus.skala): peta[(sus.tonik+x) % 12] = nm((li+i) % 7, (sus.tonik+x) % 12)
    if sus.kn[1] == 'minor':
        for i in (6, 5): pc = (sus.tonik+sus.skala[i]+1) % 12; peta.setdefault(pc, nm((li+i) % 7, pc))
    fl = 'b' in a or a in ('F',) or (sus.kn[1] == 'minor' and a in ('D','G','C','F'))
    for pc in range(12):
        if pc not in peta:
            hs = [h for h in range(7) if (pc-PCS[h]+6) % 12-6 == (-1 if fl else 1) or (pc-PCS[h]) % 12 == 0]; peta[pc] = nm(hs[0], pc)
    return peta
AK = {0:'',1:'is',-1:'es',2:'isis',-2:'eses'}
def not_ly(p, e):
    h, d = e[p % 12]; o = (p-d)//12 - 4; return H[h]+AK[d]+("'"*o if o > 0 else ','*-o)
DUR = {1:'16',2:'8',3:'8.',4:'4',6:'4.',8:'2',12:'2.',16:'1'}
def pecah(pos, l, bar):
    out = []
    while l > 0:
        r = bar - pos % bar; m = min(l, r); g = pos % 4
        if g: m = min(m, 4-g)
        else: m = max(k for k in DUR if k <= m and (k <= 4 or k in (6,8,12,16)) and (k != 16 or bar == 16) and not (k == 12 and pos % bar and bar == 16) and not (k == 8 and pos % bar == 4 and bar == 16 and l > 8))
        if m not in DUR: m = 2 if m > 1 else 1
        out.append(m); pos += m; l -= m
    return out
KL = {'':'','m':':m','7':':7','m7':':m7','maj7':':maj7','sus4':':sus4','sus2':':sus2','add9':':5.9','madd9':':m5.9','dim':':dim','m7b5':':m7.5-','aug':':aug','6':':6','m6':':m6','5':':1.5','9':':9','m9':':m9','7sus4':':sus4.7'}
def kly(k, l):
    m = re.match(r'^([A-G])([#b]?)([^/]*)(?:/([A-G])([#b]?))?$', k['n']); f = {'#':'is','b':'es','':''}
    return f"{m[1].lower()}{f[m[2]]}{l}{KL[m[3]]}" + (f"/{m[4].lower()}{f[m[5]]}" if m[4] else '')
q = lambda t: '"' + t.replace('\\', '').replace('"', "'") + '"'
def lagu_ly(lg):
    s = Susun(lg).jalan(); e = ejaan(s); bar = int(s.beat*4); mel = []; lir = []; kr = []; wak = None; pos = 0; clef = None; full = '1' if bar == 16 else '2.'
    bpm0 = None
    for lem in s.lembaran:
        if 'akhir' in lem:
            kr.append(kly(lem['akhir'], full)); mel.append(f'R{full} \\bar "|."'); continue
        sek = lem['sek']; w0 = (lem['vok'][0][2] if lem['vok'] else sek.watak or wak or 'SEMUA'); c = 'treble' if WATAK.get(w0.split(' & ')[0], WATAK['SEMUA'])[2] >= 72 and w0 != 'SEMUA' else 'treble_8'
        mel.append(f'\\mark \\markup \\box \\bold {q(sek.nama)}')
        if c != clef and lem['vok']: mel.append(f'\\clef "{c}"'); clef = c
        if lem['bpm'] != bpm0: mel.append(f"\\tempo 4 = {int(lem['bpm'])}"); bpm0 = lem['bpm']
        for ks in lem['ch']: kr += [kly(k, {1: full, 2: '2' if bar == 16 else '4.', 4: '4', 3: '4'}[len(ks)]) for k in ks]
        b = 0; wak = None
        def rehat(n):
            if n > 0: mel.append(f'R{full}*{n}' + ('^\\markup \\italic "dialog atas muzik"' if sek.jenis == 'cakap' else ''))
        for b0, n, w, nts in lem['vok']:
            rehat(b0-b); b = b0+n; p = 0; pend = f'^\\markup \\smallCaps \\bold {q(w.title())}' if w != wak else ''; wak = w; x = None
            tot = sum(z[1] for z in nts)
            for i, (ps, l, sk) in enumerate(nts):
                l = min(l, bar*n-p); 
                if l <= 0: continue
                ds = pecah(p, l, bar)
                if ps is None: mel += [f'r{DUR[d]}' for d in ds]
                else:
                    if ps == 'x':
                        if x is not True: mel.append('\\xNotesOn'); x = True
                        nn = ('bes' if (10-s.tonik) % 12 in s.skala else 'b') + ('' if clef == 'treble_8' else "'")
                    else:
                        if x: mel.append('\\xNotesOff'); x = False
                        nn = not_ly(ps[0], e) if len(ps) == 1 else '<' + ' '.join(not_ly(z, e) for z in ps) + '>'
                    for j, d in enumerate(ds): mel.append(nn+DUR[d]+('~' if j < len(ds)-1 else '')+(pend if j == 0 else ''))
                    pend = ''; lir.append('_' if sk == '_' else q(sk[0]) + (' --' if sk[1] else ''))
                p += l
            if x: mel.append('\\xNotesOff')
        rehat(lem['bars']-b); mel.append('\\bar "||"')
    kk = lg.meta['key'].split(); ks = H[H.index(kk[0][0].lower())] + {'':'','#':'is','b':'es'}[kk[0][1:]]
    return f'''\\bookpart {{ \\header {{ title = {q((lg.no+'. ' if lg.no!='0' else '')+lg.tajuk)} subtitle = {q(lg.penyanyi)} piece = {q(lg.meta['key'].replace('minor','minor').replace('major','major')+'  ·  '+lg.meta['bpm']+' bpm')} tagline = ##f }}
\\score {{ << \\new ChordNames \\chordmode {{ \\set chordChanges = ##t {' '.join(kr)} }}
\\new Staff \\with {{ \\consists Mark_engraver }} {{ \\compressEmptyMeasures \\time {int(s.beat)}/4 \\key {ks} \\{kk[1]} \\clef "treble_8" {' '.join(mel)} }}
\\addlyrics {{ {' '.join(lir)} }} >> \\layout {{ \\context {{ \\Score \\remove Mark_engraver }} }} }} }}'''
HEAD = '''\\version "2.24.0"
#(set-global-staff-size 16.5)
\\paper { #(set-paper-size "a4") top-margin = 12 bottom-margin = 14 left-margin = 14 right-margin = 14 indent = 0 ragged-last = ##t print-all-headers = ##f
 #(define fonts (set-global-fonts #:roman "Noto Serif" #:sans "Noto Sans" #:factor (/ staff-height pt 20)))
 oddFooterMarkup = \\markup \\fill-line { "Hentian Terakhir · Buku Vokal" \\fromproperty #'page:page-number-string } evenFooterMarkup = \\oddFooterMarkup print-first-page-number = ##t }
\\layout { \\context { \\Lyrics \\override LyricText.font-size = #0.2 \\override LyricHyphen.minimum-distance = #0.6 \\override LyricSpace.minimum-distance = #0.9 } \\context { \\ChordNames \\override ChordName.font-size = #0.5 \\override ChordName.font-series = #'bold } }
'''
if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); pl = set(sys.argv[2:]); L = [x[1] for x in baca() if x[0] == 'lagu' and x[1].meta.get('vokal') != 'tiada' and any(b.jenis in ('rap','mel') for b in x[1].bahagian) and (not pl or x[1].no in pl)]
    open(f'{out}/buku-vokal.ly', 'w').write(HEAD + '\n'.join(lagu_ly(l) for l in L))
    r = subprocess.run(['lilypond', '-dno-point-and-click', '--loglevel=WARNING', '-o', f'{out}/buku-vokal', f'{out}/buku-vokal.ly'], capture_output=True, text=True); print(r.stderr[-3000:]); print('ok' if r.returncode == 0 else 'GAGAL')
