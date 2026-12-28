"""Semakan: nisbah bahasa, anggaran masa, sebutan rumi/pinyin."""
import re
from naskah import baca, kira, potong, TAG
L = dict(ms=0, ta=0, zh=0, en=0); D = dict(L); arah = 0; babak = 0; per = {}
tid = {}
for x in baca():
    if x[0] == 'babak': babak += 1; per[babak] = dict(dialog=0, arah=0, dlagu=0)
    if x[0] == 'dialog':
        c = kira(x[3]); per[babak]['dialog'] += sum(c.values())
        for k in c: D[k] += c[k]
    if x[0] == 'arah': per[babak]['arah'] += len(x[1].split())
    if x[0] == 'lagu':
        c0 = dict(ms=0, ta=0, zh=0, en=0)
        for s in x[1].bahagian:
            for t, b in s.isi:
                if t != 'b': continue
                c = kira(b.teks)
                for k in c: (D if s.jenis == 'cakap' else L)[k] += c[k]; c0[k] += c[k]
        n = sum(c0.values()) or 1; tid[x[1].no] = {k: round(100*v/n) for k, v in c0.items()}
for nm, d in (('LIRIK', L), ('DIALOG', D), ('SEMUA', {k: L[k]+D[k] for k in L})):
    n = sum(d.values()); print(nm, round(n), {k: f'{100*v/n:.1f}%' for k, v in d.items()})
from naskah import suku
K = dict(ms=0, ta=0, zh=0, en=0)
for x in baca():
    if x[0] == 'lagu':
        for q in x[1].bahagian:
            if q.jenis in ('rap', 'mel'):
                for t, b in q.isi:
                    if t == 'b':
                        for bh, a, r, m in potong(b.teks): K[bh] += len(suku(a if bh == 'ms' else '{%s|%s|%s|}' % (bh, a, r)))
n = sum(K.values()); print('SUKU KATA LIRIK', n, {k: f'{100*v/n:.1f}%' for k, v in K.items()})
print(tid); print(per)
