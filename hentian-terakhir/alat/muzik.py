"""Menggubah dan merender muzik iringan daripada naskah: MIDI -> fluidsynth -> MP3."""
import sys, os, re, math, random, subprocess, json, tempfile
import numpy as np, mido, soundfile as sf
from scipy.signal import butter, sosfilt
from naskah import baca, suku, AKAR
SF = '/usr/share/sounds/sf3/MuseScore_General_Full.sf3'; SR = 44100
NOT = {'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
KUAL = {'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'maj7':(0,4,7,11),'sus4':(0,5,7),'sus2':(0,2,7),
        'add9':(0,4,7,14),'madd9':(0,3,7,14),'dim':(0,3,6),'m7b5':(0,3,6,10),'aug':(0,4,8),'6':(0,4,7,9),'m6':(0,3,7,9),'5':(0,7,12),'9':(0,4,10,14),'m9':(0,3,10,14),'7sus4':(0,5,7,10)}
def akar(s):
    r = NOT[s[0]]
    for c in s[1:]: r += {'#':1,'b':-1}[c]
    return r % 12
def kord(s):
    m = re.match(r'^([A-G][#b]?)([^/]*)(?:/([A-G][#b]?))?$', s)
    if not m or m.group(2) not in KUAL: raise ValueError('kord? ' + s)
    r = akar(m.group(1)); return dict(n=s, r=r, pc=[(r+x) % 12 for x in KUAL[m.group(2)]], bas=akar(m.group(3)) if m.group(3) else r)
MAJ = (0,2,4,5,7,9,11); MIN = (0,2,3,5,7,8,10)
def kunci(s):
    a = s.split(); return akar(a[0]), (MIN if a[1] == 'minor' else MAJ), a

# Suara pemandu melodi & julat setiap watak (MIDI)
WATAK = {'SELVAM':(71,45,69),'RAHMAN MUDA':(66,47,67),'RAHMAN TUA':(42,45,65),'AISYAH':(73,53,76),'KAVIN':(68,46,68),
         'MEI':(75,57,74),'LETCHUMI':(40,52,73),'HALIMAH':(69,57,74),'ENCIK RAZIF':(70,45,64),'KAVIN KECIL':(74,60,74),'UNCLE LIM':(70,45,64),'SEMUA':(61,48,72)}

INS = dict(piano=0,lembut=(8,0),honky=3,ep=4,fm=5,celesta=8,glock=9,muzikbox=10,vibes=11,marimba=12,loceng=14,organ=16,reed=20,akordion=21,
  nylon=24,gitar=25,elektrik=27,palm=28,od=29,dist=30,kontrabas=32,bes=33,fretless=35,slap=36,popbes=37,synbes=38,synbes2=39,
  biola=(17,40),cello=(17,42),trem=44,pizz=45,harp=46,timpani=47,str=48,strl=49,synstr=50,choir=52,ooh=53,trompet=(17,56),brass=61,horn=60,synbrass=62,
  sopsax=(17,64),oboe=(17,68),klarinet=(17,71),flut=(17,73),seruling=(17,77),bansuri=(17,75),pad=89,halo=94,sitar=104,guzheng=107,kalimba=108,erhu=(17,110),nadas=(17,111),
  taiko=116,kayu=115,tom=117,atmos=99,steel=114,ukulele=(8,24),dulcimer=15,ctrem=(40,44),vcelli=(40,49),bass_trem=(50,44))
DR = dict(K=36,S=38,s=40,R=37,C=39,H=42,O=46,P=44,X=49,Y=57,D=51,T=54,B=56,L=64,M=63,U=62,G=70,l=41,m=45,h=48,W=76,w=77,k=35,t=81,A=60,a=61,Q=69,N=75)

# ---------- rentak: senarai lapisan (aras_min, aras_maks, jenis, ...) ----------
def G(**k): return k
RENTAK = {
 'kuthu': G(kit=16, L=[
   (1,9,'dr','A','x..x..x.x..x..x.',58),(1,9,'dr','L','..x..x...x..x.xx',62),(1,9,'dr','T','..x...x...x...x.',45),
   (2,9,'dr','K','X..x..x.x...x...',98),(2,9,'dr','S','....X.......X..o',92),(3,9,'dr','H','x.xxx.xxx.xxx.xx',50),(3,9,'dr','C','....X.......X...',80),
   (2,9,'bas','synbes','x..x..x.x..x..x.',84),(1,9,'arp','marimba','1.2.3.2.1.2.4.2.',52),(3,9,'stab','brass','x..x............',70),
   (2,9,'stab','elektrik','..x...x...x...x.',50),(3,9,'pad','str',44)]),
 'trap': G(kit=25, L=[
   (1,9,'arp','piano','1...3...2...4.3.',60),(2,9,'808','x......x..x.....',100),(2,9,'dr','K','x......x..x.....',84),(2,9,'dr','C','........X.......',92),(3,9,'dr','S','........X.......',72),
   (2,9,'dr','H','x.x.x.x.x.xxx.x.',56),(3,9,'dr','H','.......x.......x',44),(3,9,'pad','synstr',46),(4,9,'arp','fm','4.3.2.1.4.3.2.1.',48),(3,9,'dr','O','..............x.',42)]),
 'balada': G(kit=40, L=[
   (1,2,'arp','piano','0.1.2.3.4.3.2.1.',58),(3,9,'arp','piano','0.1.2.4.0.1.2.4.',68),(2,9,'pad','strl',46),(3,9,'pad','str',46),
   (3,9,'bas','fretless','x-----x-x-------',74),(3,9,'dr','K','x.......x.x.....',62),(3,9,'dr','R','....x.......x...',56),(3,9,'dr','H','x.x.x.x.x.x.x.x.',34),
   (4,9,'dr','S','....X.......X...',80),(4,9,'dr','D','x...x...x...x...',50),(4,9,'pad','choir',40)]),
 'joget': G(kit=0, L=[
   (1,9,'dr','M','x..x..x...x.x...',68),(1,9,'dr','L','......x.x......x',70),(1,9,'dr','T','x.xxx.xxx.xxx.xx',42),
   (1,9,'bas','kontrabas','x.....x.x...x...',88),(1,9,'stab','akordion','..x...x...x...x.',54),(2,9,'stab','gitar','..x.x...x.x.x...',52),
   (2,9,'dr','K','x.......x.......',76),(3,9,'dr','C','....x.......x...',66),(3,9,'pad','akordion',36),(3,9,'dr','H','..x...x...x...x.',46)]),
 'funk': G(kit=8, L=[
   (1,9,'bas','popbes','x..x..o.x.x..x..',88),(1,9,'stab','elektrik','..xx..x...xx..x.',52),(1,9,'dr','H','x.x.x.x.x.x.x.x.',46),
   (1,9,'dr','C','....x.......x...',72),(2,9,'dr','K','x..x..x...x.....',92),(2,9,'dr','S','....X..o....X.o.',84),(2,9,'stab','ep','x.....x.........',56),
   (3,9,'stab','brass','x..x..x.........',74),(3,9,'pad','synstr',40),(3,9,'dr','T','..x...x...x...x.',44),(4,9,'dr','D','x...x...x...x...',48)]),
 'rnb': G(kit=8, L=[
   (1,9,'stab','ep','x--------x------',60),(1,9,'arp','atmos','..3...4...2...3.',36),(2,9,'bas','bes','x--..xx--...x.x.',82),(2,9,'dr','K','x....x....x.....',84),
   (2,9,'dr','R','....x.......x...',70),(2,9,'dr','H','x.xxx.x.x.xxx.xo',42),(3,9,'pad','strl',44),(3,9,'dr','S','....x.......x..o',74),(4,9,'arp','piano','4.3.2.3.4.3.2.3.',52),(3,9,'dr','G','x.x.x.x.x.x.x.x.',34)]),
 'tempur': G(kit=16, L=[
   (1,9,'ost','str','1.11.1.12.22.2.2',62),(1,9,'bas','kontrabas','x.....x.x.......',84),(2,9,'dr','K','x..x....x.x.....',98),(2,9,'dr','S','....X.......X...',94),
   (2,9,'dr','H','x.x.x.x.x.x.x.x.',48),(3,9,'stab','brass','x.......x..x....',76),(3,9,'taiko','x..x..x.x.......',72),(3,9,'bas','synbes2','x..x....x.x.....',74),(4,9,'pad','choir',46),(2,9,'stab','piano','x..x....x.......',58)]),
 'buai': G(kit=40, tpb=12, L=[
   (1,9,'arp','nylon','0.1.2.3.2.1.',58),(1,9,'arp','celesta','....4.......',34),(2,9,'pad','strl',42),(3,9,'arp','harp','1.2.3.4.3.2.',40),(3,9,'bas','kontrabas','x-------x---',60),(3,9,'dr','D','x...x...x...',30)]),
 'bina': G(kit=16, L=[
   (1,9,'arp','piano','1.2.3.2.1.2.3.2.',62),(1,9,'dr','W','x.xx..x.x.xx..x.',46),(2,9,'dr','K','x...x...x...x...',92),(2,9,'stab','gitar','x.x.xx.xx.x.xx.x',50),
   (2,9,'bas','popbes','x.x.x.x.x.x.x.x.',80),(3,9,'dr','S','....X.......X...',90),(3,9,'dr','C','....X.......X...',80),(3,9,'dr','O','..x...x...x...x.',46),(3,9,'pad','str',46),(4,9,'stab','brass','x.....x...x.....',66),(4,9,'pad','choir',40)]),
 'ribut': G(kit=48, L=[
   (1,9,'ost','ctrem','1...1...2...2...',58),(2,9,'ost','str','1212121212121212',58),(2,9,'taiko','x..x..x.x..x..x.',78),(2,9,'bas','synbes2','x.x.x.x.x.x.x.x.',72),
   (3,9,'dr','K','x..x..x.x..x..x.',92),(3,9,'stab','brass','x.......x..x..x.',78),(3,9,'arp','piano','4321432143214321',56),(4,9,'pad','choir',56),(4,9,'dr','X','x...............',62),(4,9,'dr','S','....x..x....x.xx',82)]),
 'soal': G(kit=32, L=[
   (1,9,'dr','N','x...x...x...x...',40),(1,9,'ost','pizz','1..2..1.3..2..1.',60),(1,9,'bas','kontrabas','x.....x...x.....',80),(2,9,'dr','K','x.....x...x.....',78),(2,9,'dr','R','....x.......x..x',66),
   (2,9,'dr','H','..x...x...x...x.',44),(3,9,'pad','ctrem',44),(3,9,'dr','S','....X.......X...',84),(3,9,'stab','piano','x.....x.........',62),(4,9,'stab','brass','x.......x.......',68)]),
 'desa': G(kit=40, L=[
   (1,9,'arp','nylon','0.1.2.1.3.1.2.1.',58),(2,9,'arp','harp','....3...4...3...',42),(2,9,'pad','strl',44),(3,9,'dr','A','x..x..x.x..x..x.',40),(3,9,'dr','L','..x..x....x..x..',42),(3,9,'bas','fretless','x-----x-x-----x-',72),
   (3,9,'pad','str',42),(4,9,'arp','piano','0.1.2.4.3.4.2.4.',58),(4,9,'dr','K','x.......x.......',64)]),
 'teh': G(kit=25, L=[
   (1,9,'arp','guzheng','1..2..3.4...3.2.',56),(1,9,'pad','pad',36),(2,9,'808','x.........x.....',84),(2,9,'dr','R','....x.......x...',60),(2,9,'dr','H','x.x.x.xxx.x.x.x.',40),(3,9,'arp','piano','0.2.3.4.3.2.3.4.',56),(3,9,'pad','str',46),(3,9,'dr','S','....x.......x...',70),(3,9,'dr','K','x.........x.....',74)]),
 'hening': G(kit=40, L=[
   (1,9,'stab','lembut','x---------------',50),(2,9,'arp','lembut','0...2...3...2...',50),(2,9,'pad','strl',36),(3,9,'arp','muzikbox','4...3...2...3...',36),(3,9,'pad','vcelli',44),(4,9,'bas','fretless','x-------x-------',64)]),
 'marah': G(kit=16, L=[
   (1,9,'ost','piano','1.1.1.1.1.1.1.1.',64),(2,9,'808','x..x......x..x..',100),(2,9,'dr','K','X..x......x..x..',100),(2,9,'dr','S','....X.......X...',100),(2,9,'dr','H','xxx.xxx.xxx.xxxx',50),
   (3,9,'stab','dist','x-------x---x---',58),(3,9,'ost','str','2.2.1.1.2.2.1.1.',56),(4,9,'pad','choir',52),(4,9,'stab','brass','x..x......x.....',76),(4,9,'dr','X','x...............',70)]),
 'buaibayi': G(kit=40, L=[(1,9,'arp','muzikbox','1.3.2.4.3.2.4.3.',46),(1,9,'pad','strl',38)]),
 'epik': G(kit=16, L=[
   (1,9,'arp','piano','0.1.2.4.3.4.2.4.',64),(1,9,'pad','strl',44),(2,9,'bas','bes','x-------x-----x-',80),(2,9,'dr','K','x.......x.x.....',82),(2,9,'dr','R','....x.......x...',62),(2,9,'dr','H','x.x.x.x.x.x.x.x.',40),
   (3,9,'pad','str',50),(3,9,'dr','S','....X.......X...',94),(3,9,'stab','gitar','x...x.x.x...x.x.',50),(3,9,'dr','D','x...x...x...x...',46),(4,9,'pad','choir',52),(4,9,'stab','horn','x-------x-------',62),(4,9,'taiko','x.......x.......',68)]),
}

class Susun:
    def __init__(s, lg):
        s.lg = lg; s.ev = []; s.ev2 = []; s.sub = []; s.tempo = []; s.fx = []; s.rnd = random.Random(int(re.sub(r'\D','',lg.no) or 77)*7+5)
        s.tonik, s.skala, s.kn = kunci(lg.meta['key']); s.bpm = float(lg.meta['bpm']); s.seksi = []; s.amaran = []; s.lembaran = []; s.julat = {}
        s.t = 0.0; s.prev = None; s.beat = int(lg.meta.get('meter','4/4')[0]); s.bar_len = float(s.beat)
    def add(s, ins, t, d, p, v, guide=False):
        if d <= 0: return
        (s.ev2 if guide else s.ev).append((ins, max(0, t + s.rnd.gauss(0, .006) if not guide else t), d, int(p), int(max(8, min(127, v + s.rnd.gauss(0, 4))))))
    # ----- suara kord -----
    def voic(s, k, lo=55, hi=74, n=4):
        pcs = list(dict.fromkeys(k['pc']))
        best = None
        for start in range(lo, lo + 12):
            v = []; p = start
            while len(v) < n and p < hi + 8:
                if p % 12 in pcs: v.append(p)
                p += 1
            if len(v) < n or v[0] != start: continue
            c = sum(abs(a-b) for a, b in zip(v, s.prev)) if s.prev else abs(np.mean(v) - (lo+hi)/2)
            if v[-1] > hi: c += 6 * (v[-1]-hi)
            if best is None or c < best[0]: best = (c, v)
        s.prev = best[1]; return best[1]
    def bas(s, k, lo=33):
        p = k['bas']
        while p < lo: p += 12
        return p
    def deg(s, d, okt=0):
        m = re.match(r"^([#b]?)([1-7])([',]*)$", d)
        p = s.tonik + s.skala[int(m.group(2))-1] + {'':0,'#':1,'b':-1}[m.group(1)] + 12*(m.group(3).count("'")-m.group(3).count(','))
        return p + okt
    # ----- satu bar iringan -----
    def bar(s, rent, t, ks, lvl, dyn=1.0, awal=False, isi=False, tanpa=()):
        g = RENTAK[rent]; N = int(s.beat*4); st = .25
        seg = []; n = len(ks); L = s.bar_len / n
        for i, k in enumerate(ks): seg.append((t+i*L, t+(i+1)*L, k, s.voic(k)))
        def at(x):
            for a, b, k, v in seg:
                if x < b - 1e-6: return a, b, k, v
            return seg[-1]
        for la in g['L']:
            if not (la[0] <= lvl <= la[1]): continue
            jn = la[2]
            if jn in tanpa or (len(la) > 3 and la[3] in tanpa): continue
            if jn == 'dr':
                pat = (la[4]*2)[:N]
                if isi and la[3] in 'KSHC' : pat = pat[:N-4] + '....'
                for i, c in enumerate(pat):
                    if c != '.': s.add(('D', g['kit']), t+i*st, .2, DR[la[3]], la[5]*dyn*{'x':1,'X':1.15,'o':.5}[c])
            elif jn == 'taiko':
                for i, c in enumerate((la[3]*2)[:N]):
                    if c == 'x': s.add('taiko', t+i*st, .6, 41 if i % 8 else 36, la[4]*dyn)
            elif jn == '808':
                on = [i for i, c in enumerate((la[3]*2)[:N]) if c == 'x']
                for a, b in zip(on, on[1:]+[N]): s.sub.append((t+a*st, (b-a)*st*.95, s.bas(at(t+a*st)[2], 28), la[4]*dyn))
            elif jn in ('bas', 'stab'):
                pat = (la[4]*2)[:N]; on = [i for i, c in enumerate(pat) if c in 'xXo']
                for a, b in zip(on, on[1:]+[N]):
                    d = 1
                    while a+d < b and pat[a+d] == '-': d += 1
                    x = t+a*st; A, B, k, v = at(x); vel = la[5]*dyn*(.6 if pat[a]=='o' else 1)
                    if jn == 'bas':
                        p = s.bas(k)
                        if a % 8 == 6 and s.rnd.random() < .5: p += 7 if (p+7) % 12 in k['pc'] else 12
                        dd = d*st if d > 1 else min((b-a)*st*.9, .9)
                        s.add(la[3], x, min(dd, B-x), p, vel)
                    else:
                        dd = min(d*st if d > 1 else .3, B-x)
                        for q in v: s.add(la[3], x + (.012*v.index(q) if la[3] in ('gitar','nylon') else 0), dd, q, vel)
            elif jn == 'arp':
                pat = (la[4]*2)[:N]
                for i, c in enumerate(pat):
                    if c == '.': continue
                    x = t+i*st; A, B, k, v = at(x)
                    p = s.bas(k, 36) if c == '0' else v[(int(c)-1) % 4] + (12 if la[3] in ('celesta','muzikbox','glock','guzheng','fm') else 0)
                    s.add(la[3], x, min(1.6, B-x), p, la[5]*dyn*(1.1 if i % 4 == 0 else .92))
                    if c == '0' and la[3] == 'piano' and lvl >= 3: s.add('piano', x, min(1.6, B-x), p-12 if p > 40 else p+12, la[5]*dyn*.8)
            elif jn == 'ost':
                for i, c in enumerate((la[4]*2)[:N]):
                    if c == '.': continue
                    x = t+i*st; A, B, k, v = at(x); r = s.bas(k, 48); sel = {'1':r,'2':[q for q in range(r+2, r+9) if q % 12 in k['pc']][0],'3':r+12}[c]
                    s.add(la[3], x, .22 if la[3] != 'ctrem' else 1.0, sel, la[5]*dyn)
            elif jn == 'pad':
                for A, B, k, v in seg:
                    for q in v[:3 if lvl < 4 else 4]: s.add(la[3], A, (B-A)*1.02, q - (12 if la[3] == 'vcelli' else 0), la[4]*dyn)
        if awal and lvl >= 3: s.add(('D', g['kit']), t, .5, 49, 74*dyn)
        if isi and lvl >= 2:
            for i, (c, v) in enumerate([('h',70),('h',74),('m',80),('l',88)]): s.add(('D', g['kit']), t+s.bar_len-1+i*.25, .25, DR[c], v*dyn)
    # ----- melodi -----
    def parse_mel(s, baris, unit=8):
        o = []
        for tok in baris.replace('|', ' ').split():
            m = re.match(r"^([#b]?[0-7][',]*)(?:\*(\d+))?$", tok)
            if not m: raise ValueError(f'{s.lg.tajuk}: not? {tok}')
            o.append([m.group(1), int(m.group(2) or 1)*2])      # dalam per-16
        tot = sum(x[1] for x in o); bar = int(s.beat*4)
        if tot % bar: raise ValueError(f'{s.lg.tajuk}: melodi tidak genap bar ({tot}/16): {baris}')
        return o, tot // bar
    def padan(s, mel, ss, baris):
        """Padankan nota dengan suku kata; pulangkan [(deg, len16, suku|None|'_')]."""
        n = sum(1 for d, _ in mel if d[0] != '0'); m = [list(x) for x in mel]; k = len(ss)
        if abs(n-k) > 4: s.amaran.append(f'beza {k-n:+d}: {baris}')
        while n < k:
            i = max((i for i, x in enumerate(m) if x[0][0] != '0'), key=lambda i: (m[i][1], i < len(m)-1, -i))
            if m[i][1] >= 2:
                a = m[i][1] // 2 if m[i][1] < 4 else (m[i][1] - (m[i][1]//2 if m[i][1] % 4 == 0 else 2))
                m[i:i+1] = [[m[i][0], a], [m[i][0], m[i][1]-a]]; n += 1
            else:
                j = next((j for j, x in enumerate(m) if x[0][0] == '0' and x[1] >= 2), None)
                if j is None: break
                m[j:j+1] = ([[ '0', m[j][1]-1]] if m[j][1] > 1 else []) + [[m[j+1][0] if j+1 < len(m) else m[j-1][0], 1]]; n += 1
        out = []; i = 0; lebih = n - k; idx = [j for j, x in enumerate(m) if x[0][0] != '0']
        # nota berlebihan: gabung nota pendek sama nada dahulu, kemudian melisma di hujung
        while lebih > 0:
            c = [j for j in range(len(m)-1) if m[j][0] == m[j+1][0] and m[j][0][0] != '0']
            if not c: break
            j = min(c, key=lambda j: m[j][1]+m[j+1][1]); m[j][1] += m[j+1][1]; del m[j+1]; lebih -= 1
        notes = [j for j, x in enumerate(m) if x[0][0] != '0']; mels = set(notes[-1-lebih+1:]) if lebih > 0 else set()
        if lebih > 0: mels = set(notes[-lebih:])
        for j, (d, l) in enumerate(m):
            if d[0] == '0': out.append((d, l, None))
            elif j in mels: out.append((d, l, '_'))
            else: out.append((d, l, ss[i] if i < k else '_')); i += 1
        return out
    def okt(s, w, mels):
        ins, lo, hi = WATAK.get(w, WATAK['SEMUA']); ps = [s.deg(d) for ln in mels for d, _ in ln if d[0] != '0']
        best = min(range(24, 85, 12), key=lambda o: max(0, lo-(min(ps)+o))*1.0 + max(0, max(ps)+o-hi)*1.3 + abs((min(ps)+max(ps))/2+o-(lo+hi)/2)*.25)
        return best
    def snap(s, p, k, kuat):
        if not kuat or p % 12 in k['pc']: return p
        r = (p - k['r']) % 12
        if r in (2, 9, 10, 5) and not any((p-q) % 12 in (1, 11) for q in k['pc']): return p      # 9, 6, 7, 4 dibenarkan
        for d in (-1, 1, -2, 2):
            if (p+d) % 12 in k['pc']: return p+d
        return p
    # ----- lagu penuh -----
    def jalan(s):
        M = s.lg.meta; feel = M['feel']; secs = s.lg.bahagian
        for si, sek in enumerate(secs):
            o = sek.opt; bpm = float(o.get('bpm', s.bpm)); lvl = int(o.get('lvl', 2)); rent = o.get('g', feel); dyn = float(o.get('dyn', 1))
            chs = [[kord(c) for c in b.split()] for b in o['ch'].split('|')]
            baris = [x[1] for x in sek.isi if x[0] == 'b']; nb = 0; vok = []
            if sek.jenis == 'mel':
                src = [s.parse_mel(x) for x in s.lg.mel[o['mel']]]; ow = {}
                w = sek.watak
                for i, b in enumerate(baris):
                    w = b.watak or w; mel, n = src[i % len(src)]; ss = suku(b.teks); al = s.padan(mel, ss, b.teks); vok.append((nb, n, w, al, b)); nb += n
                for w in {v[2] for v in vok}:
                    w1 = w.split(' & ')[0]; ow[w] = s.okt(w1, [[(d, l) for d, l, _ in v[3]] for v in vok if v[2] == w]) + 12*int(o.get('okt', 0))
            elif sek.jenis == 'rap':
                rb = int(o.get('rapbars', 1)); w = sek.watak
                for b in baris:
                    w = b.watak or w; ss = suku(b.teks); n = rb if len(ss) <= 15*rb else rb+1; vok.append((nb, n, w, ss, b)); nb += n
                if nb % 2: nb += 1
            nb += int(o.get('tail', 0)); nb = max(nb, int(o.get('bars', 0)))
            nx = int(secs[si+1].opt.get('lvl', 2)) if si+1 < len(secs) else 1
            s.tempo.append((s.t, bpm)); s.seksi.append(dict(nama=sek.nama, t=s.t, bars=nb, bpm=bpm)); lem = dict(sek=sek, bars=nb, bpm=bpm, ch=[], vok=[])
            for b in range(nb):
                ks = chs[b % len(chs)]; lem['ch'].append(ks)
                d = dyn * (1 + (.18*(b/nb) if 'cres' in o else 0) - (.35*(b/nb) if 'dim' in o else 0))
                s.bar(rent, s.t+b*s.bar_len, ks, lvl, d, awal=b == 0, isi=(b == nb-1 and nb >= 4 and nx >= lvl and 'nofill' not in o), tanpa=o.get('tanpa', '').split(','))
            for f in o.get('fx', '').split(','):
                if f: s.fx.append((f.strip(), s.t, s.t+nb*s.bar_len))
            def ch_at(x):
                b = int(x // s.bar_len); ks = chs[b % len(chs)]; return ks[min(len(ks)-1, int((x % s.bar_len)/(s.bar_len/len(ks))))]
            if 'hook' in o:
                nm, ins = o['hook'].split('@'); hl = []; 
                for x in s.lg.mel[nm]: hl += s.parse_mel(x)[0]
                oc = s.okt('AISYAH' if ins not in ('cello','horn','klarinet') else 'KAVIN', [hl]) + 12*int(o.get('hokt', 0)); x = 0.0; mula = float(o.get('hmula', 0))*s.bar_len
                while x < nb*s.bar_len - mula - 1e-6:
                    for d, l in hl:
                        if x >= nb*s.bar_len - mula - 1e-6: break
                        if d[0] != '0': s.add(ins, s.t+mula+x, l*.25*.97, s.snap(s.deg(d, oc), ch_at(mula+x), l >= 4), float(o.get('hv', 78))*dyn)
                        x += l*.25
            for (b0, n, w, al, br) in vok:
                x = b0*s.bar_len; w1 = w.split(' & ')[0]; ins = WATAK.get(w1, WATAK['SEMUA'])[0]; harm = 'harm' in o; nts = []
                if sek.jenis == 'mel':
                    for d, l, sk in al:
                        if d[0] == '0': nts.append((None, l, None)); x += l*.25; continue
                        k = ch_at(x); p = s.snap(s.deg(d, ow[w]), k, l >= 4 or x % 2 == 0)
                        s.add(('G', ins), s.t+x, l*.25*.96, p, 96, True); ps = [p]
                        if harm:
                            q = next(p-i for i in range(3, 9) if (p-i) % 12 in k['pc']); s.add(('G', 52), s.t+x, l*.25*.96, q, 74, True); ps = [q, p]
                        for ww in w.split(' & ')[:1]:
                            a, c = s.julat.get(ww, (127, 0)); s.julat[ww] = (min(a, p), max(c, p))
                        nts.append((ps, l, sk)); x += l*.25
                else:
                    N = int(s.beat*4)*n; k = len(al); E = N-4 if k <= N-3 else N-1; pos = [round(i*E/max(1, k-1)) for i in range(k)]
                    pos = sorted(set(pos)) if len(set(pos)) == k else list(range(k))
                    base = 60 + ((s.tonik+7) % 12) - (12 if WATAK.get(w1, (0,48,67))[2] < 70 else 0)
                    if pos and pos[0] > 0: nts.append((None, pos[0], None))
                    for i, q in enumerate(pos):
                        l = (pos[i+1] if i+1 < k else min(N, q+2)) - q
                        p = base + (3 if i == k-1 else 0) + (0 if q % 4 else 2)
                        s.add(('G', 12), s.t+x+q*.25, l*.25*.8, p, 100 if q % 4 == 0 or i == k-1 else 78, True); nts.append(('x', l, al[i]))
                    end = (pos[-1] + (min(N, pos[-1]+2)-pos[-1])) if pos else 0
                    if N-end > 0: nts.append((None, N-end, None))
                lem['vok'].append((b0, n, w, nts))
            s.lembaran.append(lem); s.t += nb*s.bar_len
        # hujung: kord akhir berdering
        k = kord(M['akhir']) if 'akhir' in M else chs[-1][-1]; s.lembaran.append(dict(akhir=k)); s.tempo.append((s.t, bpm)); v = s.voic(k)
        for ins, vel in (('piano', 66), ('strl', 48)):
            for q in v+[s.bas(k)]: s.add(ins, s.t, s.bar_len*1.6, q, vel)
        if M.get('hentam'): s.add(('D', 16), s.t, 1, 49, 100); s.add(('D', 16), s.t, 1, 36, 110); [s.add('brass', s.t, 1.2, q, 88) for q in v]
        s.t += s.bar_len*2; return s
    def saat(s, b):
        tot = 0; tp = s.tempo
        for i, (t, q) in enumerate(tp):
            e = tp[i+1][0] if i+1 < len(tp) else 1e9
            if b <= t: break
            tot += (min(b, e)-t)*60/q
        return tot
    def midi(s, ev, fn):
        TPB = 480; mf = mido.MidiFile(ticks_per_beat=TPB); tr = mido.MidiTrack(); mf.tracks.append(tr); last = 0
        for t, q in s.tempo: tr.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(q), time=round(t*TPB)-last)); last = round(t*TPB)
        keys = list(dict.fromkeys(e[0] for e in ev)); mel = [k for k in keys if not (isinstance(k, tuple) and k[0] == 'D')]; dr = [k for k in keys if k not in mel]
        ch = {}; free = [c for c in range(16) if c != 9]
        assert len(mel) <= 15, f'{s.lg.tajuk}: {len(mel)} instrumen: {mel}'
        for k in mel: ch[k] = free.pop(0)
        for k in dr: ch[k] = 9
        PAN = dict(piano=58, elektrik=88, gitar=38, nylon=50, celesta=84, glock=88, marimba=84, str=70, strl=56, brass=80, akordion=44, harp=36, guzheng=42, pad=64, choir=64, taiko=64, sitar=80, biola=48, cello=80, erhu=50, ep=52, muzikbox=80, horn=40)
        for k in keys:
            t = mido.MidiTrack(); mf.tracks.append(t); c = ch[k]
            if isinstance(k, tuple) and k[0] == 'D': t.append(mido.Message('program_change', channel=9, program=k[1]))
            else:
                p = k[1] if isinstance(k, tuple) else INS[k]; bank, prog = p if isinstance(p, tuple) else (0, p)
                if isinstance(k, tuple) and prog in range(40, 80) and prog not in (52, 61): bank = 17
                t.append(mido.Message('control_change', channel=c, control=0, value=bank)); t.append(mido.Message('program_change', channel=c, program=prog))
                t.append(mido.Message('control_change', channel=c, control=10, value=PAN.get(k, 64) if isinstance(k, str) else 64))
                t.append(mido.Message('control_change', channel=c, control=2, value=100)); t.append(mido.Message('control_change', channel=c, control=11, value=112))
                t.append(mido.Message('control_change', channel=c, control=91, value=64 if k in ('str','strl','choir','piano','lembut','cello','biola','erhu','bansuri','nadas') or isinstance(k, tuple) else 38))
            m = []
            for _, a, d, p, v in (e for e in ev if e[0] == k): m += [(round(a*TPB), 1, p, v), (max(round(a*TPB)+20, round((a+d)*TPB)-4), 0, p, 0)]
            m.sort(); last = 0
            for a, on, p, v in m: t.append(mido.Message('note_on' if on else 'note_off', channel=c, note=max(0, min(127, p)), velocity=v, time=a-last)); last = a
        mf.save(fn)
    def render(s, out, simpan_midi=None):
        os.makedirs(out, exist_ok=True); nm = fail_lagu(s.lg); tot = s.saat(s.t) + 1.5; N = int(tot*SR); stem = []
        with tempfile.TemporaryDirectory() as td:
            pr = []
            for i, ev in enumerate((s.ev, s.ev2)):
                if not ev: stem.append(None); continue
                mf = f'{td}/{i}.mid'; s.midi(ev, mf)
                pr.append((i, subprocess.Popen(['fluidsynth','-ni','-q','-g','0.55','-r',str(SR),'-o','synth.reverb.room-size=0.62','-o','synth.reverb.level=0.5','-o','synth.chorus.active=0','-o','synth.polyphony=512','-F',f'{td}/{i}.wav',SF,mf], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))); stem.append(i)
            for i, p in pr: p.wait()
            au = []
            for i in stem:
                a = np.zeros((N, 2), np.float32)
                if i is not None:
                    x, _ = sf.read(f'{td}/{i}.wav', dtype='float32'); m = min(N, len(x)); a[:m] = x[:m]
                au.append(a)
            au[0] += s.sintetik(N)
            if simpan_midi: s.midi(s.ev+s.ev2 if len({e[0] for e in s.ev+s.ev2 if not (isinstance(e[0], tuple) and e[0][0]=='D')}) <= 15 else s.ev, f'{simpan_midi}/{nm}.mid')
            pre = lambda a: a/ (np.sqrt(np.mean(a**2))+1e-9)
            b = pre(angkat(pre(au[0])))*.1; g = au[1]; act = np.sqrt(np.mean(g[np.abs(g).max(1) > 1e-3]**2)) if s.ev2 else 1
            mix = {'iringan': b}
            if s.ev2: mix['panduan'] = b*.72 + g/act*.105
            pp = []
            for k, a in mix.items():
                fade = np.ones(N); f = int(1.2*SR); fade[-f:] = np.linspace(1, 0, f)**2; a = a*fade[:, None]
                w = f'{td}/{k}.wav'; sf.write(w, np.clip(a, -4, 4), SR, subtype='FLOAT'); d = f'{out}/{nm}__{k}.mp3'
                pp.append(subprocess.Popen(['ffmpeg','-y','-loglevel','error','-i',w,'-af','highpass=f=28,acompressor=threshold=0.13:ratio=2.2:attack=18:release=180:makeup=1.3,loudnorm=I=-15.5:TP=-1.3:LRA=14','-ar','44100','-b:a','128k','-metadata',f'title={s.lg.no}. {s.lg.tajuk} ({k})','-metadata','album=Hentian Terakhir',d]))
            for p in pp: assert p.wait() == 0
        return tot
    def sintetik(s, N):
        o = np.zeros(N, np.float32); rng = np.random.default_rng(3)
        for t, d, p, v in s.sub:
            a = int(s.saat(t)*SR); L = int((s.saat(t+d)-s.saat(t))*SR)+800; L = min(L, N-a)
            if L <= 0: continue
            x = np.arange(L)/SR; f = 440*2**((p-69)/12); ph = 2*np.pi*(f*x + f*.9*.03*(1-np.exp(-x/.03)))
            e = np.exp(-x/.85)*np.minimum(1, x/.004)*np.minimum(1, (L-np.arange(L))/800); o[a:a+L] += (np.tanh(1.8*np.sin(ph)*e)*.17*v/100).astype(np.float32)
        st = np.stack([o, o], 1)
        for f, a, b in s.fx:
            i, j = int(s.saat(a)*SR), min(N, int(s.saat(b)*SR)); L = j-i; e = np.minimum(1, np.minimum(np.arange(L), L-np.arange(L))/(1.5*SR))
            if f == 'hujan':
                for c in (0, 1):
                    w = sosfilt(butter(2, [900, 7000], 'band', fs=SR, output='sos'), rng.normal(size=L)); st[i:j, c] += (w*e*.016).astype(np.float32)
            if f == 'enjin':
                x = np.arange(L)/SR; w = sum(np.sin(2*np.pi*(38*h*x + .5*np.sin(2*np.pi*.4*x)))/h for h in (1, 2, 3, 5)); w *= 1+.3*np.sin(2*np.pi*9.5*x); st[i:j] += (w*e*.022).astype(np.float32)[:, None]
            if f in ('ketuk2', 'ketuk1'):        # dua ketukan = jalan, satu = berhenti
                for q in range(2 if f == 'ketuk2' else 1):
                    z = i+int(q*.28*SR); x = np.arange(int(.25*SR))/SR; k = (np.sin(2*np.pi*190*x)*np.exp(-x/.035)+.6*np.sin(2*np.pi*430*x)*np.exp(-x/.018)+.4*rng.normal(size=len(x))*np.exp(-x/.004))*.34; m = min(len(k), N-z); st[z:z+m] += k[:m, None].astype(np.float32)
        return st

def angkat(a, tetingkap=2.5):
    """Naikkan bahagian yang terlalu lembut (paling banyak 9 dB) supaya masih boleh didengar semasa berlatih."""
    h = SR//10; n = len(a)//h; r = np.sqrt((a[:n*h]**2).mean(1).reshape(n, h).mean(1)); w = int(tetingkap*10); k = np.hanning(w); k /= k.sum()
    db = 20*np.log10(np.sqrt(np.convolve(r**2, k, 'same'))+1e-6); kurang = np.percentile(db, 90) - 9 - db
    g = np.where(kurang < 40, np.clip(kurang*.55, 0, 9), 0); g = np.convolve(np.pad(g, w, 'edge'), k, 'same')[w:-w]
    return a*(10**(np.interp(np.arange(len(a)), np.arange(n)*h+h/2, g)/20))[:, None].astype(np.float32)
def fail_lagu(lg): return f"{int(re.sub(r'[^0-9]','',lg.no) or 0):02d}{re.sub(r'[0-9]','',lg.no).lower()}-" + re.sub(r'[^a-z0-9]+', '-', lg.tajuk.lower()).strip('-')

def kerja(a):
    lg, out, mid = a; s = Susun(lg).jalan(); d = s.render(out, mid)
    return dict(no=lg.no, tajuk=lg.tajuk, fail=fail_lagu(lg), saat=round(d, 1), vokal=bool(s.ev2), seksi=[dict(nama=x['nama'], t=round(s.saat(x['t']), 2)) for x in s.seksi], julat=s.julat, amaran=s.amaran)

def semak(pilih=()):
    tot = 0; J = {}
    for x in baca():
        if x[0] != 'lagu' or (pilih and x[1].no not in pilih): continue
        s = Susun(x[1]).jalan(); d = s.saat(s.t)+1.5; tot += d
        print(f"{x[1].no:>3} {x[1].tajuk:<28}{int(d//60)}:{int(d%60):02d}", {k: f'{a}-{b}' for k, (a, b) in s.julat.items()})
        for a in s.amaran: print('      !', a)
        for w, (a, b) in s.julat.items():
            J.setdefault(w, [127, 0]); J[w] = [min(J[w][0], a), max(J[w][1], b)]
            r = WATAK.get(w.split(' & ')[0], WATAK['SEMUA']); 
            if a < r[1] or b > r[2]: print(f'      ! julat {w} {a}-{b} luar {r[1]}-{r[2]}')
        mel = len({e[0] for e in s.ev if not (isinstance(e[0], tuple) and e[0][0] == 'D')})
        if mel > 15: print('      ! instrumen', mel)
    print('jumlah muzik', round(tot/60, 1), 'minit', J)

if __name__ == '__main__' and sys.argv[1] == '--semak': semak(sys.argv[2:])
elif __name__ == '__main__':
    from multiprocessing import Pool
    pilih = set(sys.argv[2:]); out = sys.argv[1]; mid = os.path.join(AKAR, 'midi'); os.makedirs(mid, exist_ok=True)
    lagu = [x[1] for x in baca() if x[0] == 'lagu' and (not pilih or x[1].no in pilih)]
    with Pool(4) as p: R = p.map(kerja, [(l, out, mid) for l in lagu], chunksize=1)
    fn = f'{out}/lagu.json'; old = {r['no']: r for r in json.load(open(fn))} if os.path.exists(fn) else {}
    old.update({r['no']: r for r in R}); json.dump(list(old.values()), open(fn, 'w'), ensure_ascii=False, indent=1)
    for r in R:
        print(r['no'], r['tajuk'], f"{int(r['saat']//60)}:{int(r['saat']%60):02d}", {k: f'{a}-{b}' for k, (a, b) in r['julat'].items()}); [print('   !', x) for x in r['amaran']]
