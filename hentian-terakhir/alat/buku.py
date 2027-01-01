"""Menjana buku naskah (HTML untuk PDF) dan laman latihan. python buku.py <mp3dir> <outdir>"""
import sys, json, re, html, base64, os
from naskah import baca, potong, NOTA
from kandungan import *
E = html.escape
MP3, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
LG = {r['no']: r for r in json.load(open(f'{MP3}/lagu.json'))}
DATA = baca(); ROMAN = ['', 'Satu', 'Dua']
mmss = lambda s: f'{int(s//60)}:{int(s%60):02d}'
NN = ['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B']
nota = lambda p: f'{NN[p%12]}{p//12-1}'
kunci = lambda k: k.replace(' minor', ' minor').replace(' major', ' major')

def asal(t):
    o = ''
    for b, a, r, m in potong(t): o += E(a) if b == 'ms' else f'<span lang="{b}" class="{b}">{E(a)}</span>'
    return o
def dialog(t):
    o = ''; P = potong(t)
    for i, (b, a, r, m) in enumerate(P):
        if b == 'ms': o += E(a)
        elif b == 'en': o += f'<span lang="en">{E(a)}</span>'
        else:
            tanda = ''                     # tanda baca selepas frasa diletakkan sebelum sebutan
            if i+1 < len(P) and P[i+1][0] == 'ms' and (k := re.match(r'[.,!?]+', P[i+1][1])): tanda = k[0]; P[i+1] = ('ms', P[i+1][1][k.end():], '', '')
            o += f'<span lang="{b}" class="{b}">{E(a)}</span>{tanda} <span class="rm">(<i>{E(r)}</i> = {E(m)})</span>'
    return o
def lirik(t):
    P = [p for p in potong(t) if p[0] in ('ta', 'zh')]; o = f'<p class="l">{asal(t)}'
    if P: o += '<span class="tr">' + ' &nbsp;/&nbsp; '.join(f'<i>{E(r)}</i> = {E(m)}' for _, _, r, m in P) + '</span>'
    return o + '</p>'
CARA = {'rap': 'Rap', 'mel': 'Nyanyi', 'cakap': 'Dialog atas muzik', 'inst': 'Muzik'}
KUAT = {'1': 'lembut', '2': 'sederhana', '3': 'kuat', '4': 'penuh'}
def tahun(f):
    s = ' '.join(f); a, b = '1998' in s, '2027' in s or '2028' in s
    return 'dua' if 'serentak' in s else 'lama' if a else 'baru'
def isi_lagu(lg):
    r = LG[lg.no]; h = f'<section class="lagu" id="lagu-{lg.no}" data-no="{lg.no}"><header><p class="no">{"Lagu "+lg.no if lg.no != "0" else "Muzik pembuka"}</p><h3>{E(lg.tajuk)}</h3><p class="siapa">{E(lg.penyanyi)}</p><p class="fakta"><span>{kunci(lg.meta["key"])}</span><span>{lg.meta["bpm"]} bpm</span><span>{lg.meta.get("meter","4/4")}</span><span>{mmss(r["saat"])}</span></p></header>'
    if lg.no in INGGERIS:
        a, b, c = INGGERIS[lg.no]; h += f'<p class="en" lang="en"><b>How to sing it.</b> {E(a)}. <b>Tone:</b> {E(b[0].lower()+b[1:])}. {E(c)}</p>'
    h += '<dl class="nota">' + ''.join(f'<dt>{E(a)}</dt><dd>{E(b)}</dd>' for a, b in lg.nota)
    if r['julat']: h += '<dt>Julat suara</dt><dd>' + ', '.join(f'{E(k.title())} {nota(a)} hingga {nota(b)}' for k, (a, b) in r['julat'].items()) + '</dd>'
    h += '</dl><div class="lirik">'
    for i, (sk, t) in enumerate(zip(lg.bahagian, r['seksi'])):
        o = sk.opt; d = [CARA[sk.jenis], KUAT[o.get('lvl', '2')]] + (['harmoni'] if 'harm' in o else []) + (['makin kuat'] if 'cres' in o else []) + (['makin lembut'] if 'dim' in o else []) + ([f"{o['bpm']} bpm"] if o.get('bpm') and o['bpm'] != lg.meta['bpm'] else [])
        h += f'<div class="sek {sk.jenis}" data-i="{i}"><h4><span class="t">{mmss(t["t"])}</span> {E(sk.nama)} <small>{", ".join(d)}</small></h4><p class="kord">{E(o["ch"])}</p>'
        w = None; baru = True
        for k, b in sk.isi:
            if k == 'a': h += f'<p class="arah">{dialog(b)}</p>'; continue
            n = b.watak or sk.watak
            if sk.jenis == 'cakap' and n: h += f'<p class="dlg"><b>{E(n)}</b> {dialog(b.teks)}</p>'; continue
            if n and n != w: h += f'<p class="w">{E(n)}</p>'; w = n
            h += lirik(b.teks)
        h += '</div>'
    return h + '</div></section>'
def isi():
    h = ''; bab = 0; buka = False; toc = []; adn = 0
    for x in DATA:
        if x[0] == 'babak':
            bab += 1; adn = 0; h += ('</section>' if buka else '') + f'<div class="babak" id="babak-{bab}"><h1>Babak {ROMAN[bab]}</h1></div>'; buka = False; toc.append(('b', f'Babak {ROMAN[bab]}', f'babak-{bab}', ''))
        elif x[0] == 'adegan':
            f = x[1]; adn += 1; i = f'b{bab}-a{adn}'; h += ('</section>' if buka else '') + f'<section class="adegan {tahun(f)}" id="{i}"><header class="kepala"><h2>{E(f[0].title())}</h2><p>{E(". ".join(f[1:]))}</p></header>'; buka = True
            toc.append(('a', f[0].title(), i, ', '.join(f[1:3])))
        elif x[0] == 'arah': h += f'<p class="arah">{dialog(x[1])}</p>'
        elif x[0] == 'isyarat': h += f'<p class="isyarat">{E(x[1])}</p>'
        elif x[0] == 'dialog': h += f'<p class="dlg"><b>{E(x[1])}</b> ' + (f'<i>({E(x[2])})</i> ' if x[2] else '') + dialog(x[3]) + '</p>'
        elif x[0] == 'lagu': h += isi_lagu(x[1]); toc.append(('l', x[1].tajuk, f'lagu-{x[1].no}', x[1].penyanyi, x[1].no))
    return h + ('</section>' if buka else ''), toc
def lukisan(potong_=False):
    tk = ''.join(f'<rect x="{x}" y="196" width="78" height="76" rx="9" fill="#24324a"/><path d="M{x+8} 264 l34-60 h20 l-34 60z" fill="#fff" opacity=".16"/>' for x in (196, 286, 376, 466))
    kepala = ''.join(f'<circle cx="{x}" cy="{y}" r="15" fill="{c}"/><path d="M{x-24} 272 q0-30 24-30 t24 30z" fill="{c}"/>' for x, y, c in ((232, 234, '#131b2b'), (322, 230, '#0f1624'), (412, 236, '#131b2b'), (502, 231, '#0f1624')))
    return f'''<svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Bas mini merah jambu bernombor 27 menghampiri seorang lelaki tua yang duduk menunggu di hentian bas">
<defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#ff9db0"/><stop offset=".55" stop-color="#f3a6c0"/><stop offset="1" stop-color="#5d8fb5"/></linearGradient><linearGradient id="bs" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f0468f"/><stop offset="1" stop-color="#d81f70"/></linearGradient><linearGradient id="jl" x1="0" x2="1"><stop offset="0" stop-color="#5b3350"/><stop offset="1" stop-color="#1c3550"/></linearGradient></defs>
<rect width="1200" height="560" fill="url(#lg)"/><circle cx="742" cy="300" r="92" fill="#ffe1b8"/>
<g fill="#c9779b"><path d="M0 420V300h60v-40h50v60h40v-80h70v90h46v-50h60v70h50v-110h66v100h48v90z" opacity=".7"/></g><g fill="#5a7fa3" opacity=".75"><path d="M600 420V250l12-60 6-70 6 70 12 60v60h12v-60l12-60 6-70 6 70 12 60v170zM760 420v-90h64v90zM1010 420V230h110v190zM1130 420V280h70v140z"/></g>
<g fill="#ffe1b8" opacity=".85"><path d="M1026 250h14v16h-14zM1056 250h14v16h-14zM1086 290h14v16h-14zM1026 330h14v16h-14zM1086 250h14v16h-14zM1146 310h12v14h-12zM1168 340h12v14h-12z"/></g>
<rect y="412" width="1200" height="148" fill="url(#jl)"/><path d="M0 412h1200v10H0z" fill="#fff" opacity=".22"/><path d="M40 500h120v9H40zM240 500h120v9H240zM440 500h120v9H440zM640 500h120v9H640zM840 500h120v9H840zM1040 500h120v9h-120z" fill="#fff" opacity=".5"/>
<g transform="translate(0 6)"><ellipse cx="420" cy="446" rx="330" ry="14" fill="#160d1a" opacity=".45"/>
<path d="M150 190q0-34 34-34h440q34 0 44 34l22 92q6 20 6 40v92q0 14-14 14H164q-14 0-14-14z" fill="url(#bs)"/><path d="M150 372h546v42q0 14-14 14H164q-14 0-14-14z" fill="#a8124f"/><path d="M150 300h538l6 22v18H150z" fill="#fff"/><path d="M176 156h456q20 2 28 14H160q6-12 16-14z" fill="#ff8dbb"/>
{tk}{kepala}
<path d="M560 196h62q14 0 18 14l18 62h-98z" fill="#24324a"/><path d="M572 264l30-60h16l-30 60z" fill="#fff" opacity=".16"/><circle cx="606" cy="236" r="14" fill="#0f1624"/><path d="M582 272q2-26 24-26t26 26z" fill="#0f1624"/>
<rect x="556" y="196" width="7" height="216" fill="#a8124f"/>
<text x="172" y="333" font-family="BC,Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="33" fill="#c2185f">PUDU · KAMPUNG PANDAN</text><rect x="574" y="166" width="74" height="24" rx="4" fill="#160d1a"/><text x="611" y="186" text-anchor="middle" font-family="BC,Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="23" fill="#ffd257">27</text>
<circle cx="680" cy="356" r="13" fill="#ffd257"/><path d="M694 346l170 26v66l-170-70z" fill="#ffe9a8" opacity=".35"/><rect x="146" y="350" width="10" height="24" fill="#ff5a4a"/>
<g><circle cx="262" cy="420" r="38" fill="#160d1a"/><circle cx="262" cy="420" r="18" fill="#b9b3c0"/><circle cx="262" cy="420" r="7" fill="#160d1a"/><circle cx="596" cy="420" r="38" fill="#160d1a"/><circle cx="596" cy="420" r="18" fill="#b9b3c0"/><circle cx="596" cy="420" r="7" fill="#160d1a"/></g></g>
<g><ellipse cx="1000" cy="446" rx="130" ry="10" fill="#0d1826" opacity=".5"/><rect x="1086" y="150" width="11" height="296" fill="#e9edf2"/><rect x="1093" y="150" width="4" height="296" fill="#9fb3c6"/><rect x="1040" y="128" width="104" height="84" rx="8" fill="#fff"/><rect x="1040" y="128" width="104" height="30" rx="8" fill="#d81f70"/><text x="1092" y="150" text-anchor="middle" font-family="BC,Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="20" fill="#fff">HENTIAN</text><text x="1092" y="201" text-anchor="middle" font-family="BC,Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="44" fill="#1a1020">27</text>
<path d="M888 380h180v12H888z" fill="#8a5a3c"/><path d="M888 392h180v5H888z" fill="#5f3b27"/><path d="M900 397h12v48h-12zM1044 397h12v48h-12z" fill="#5f3b27"/>
<path d="M940 384q-6-66 22-72 32-4 34 34l2 38z" fill="#eef1f5"/><path d="M978 314q18 6 18 32l2 38h-18z" fill="#b9c8d6"/><path d="M944 370h62q14 0 14 14v54h-20v-42h-56z" fill="#2c3a52"/><path d="M998 436h30v10h-30z" fill="#160d1a"/><circle cx="970" cy="290" r="22" fill="#c98f6b"/><path d="M948 286q0-22 24-22 18 0 20 14-22-2-30 4-4 8-6 14z" fill="#e8e8ea"/><path d="M960 340q24 10 44 28l-6 8q-24-14-44-18z" fill="#dfe5ec"/></g></svg>'''
def css(fn): return base64.b64encode(open(fn, 'rb').read()).decode()
def buku():
    H, toc = isi(); F = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fon', 'barlow-condensed-latin-%s-normal.woff2')
    muz = sum(r['saat'] for r in LG.values())/60
    t = ''
    for x in toc:
        if x[0] == 'b': t += f'<li class="tb"><a href="#{x[2]}">{x[1]}</a></li>'
        elif x[0] == 'a': t += f'<li class="ta"><a href="#{x[2]}">{x[1]}</a><span>{E(x[3])}</span></li>'
        else: t += f'<li class="tl"><a href="#{x[2]}">{"" if x[4]=="0" else x[4]+". "}{E(x[1])}</a><span>{E(x[3])}</span></li>'
    tb = lambda rows, kep: '<table><thead><tr>' + ''.join(f'<th>{k}</th>' for k in kep) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table>'
    J = {}
    for r in LG.values():
        for k, (a, b) in r['julat'].items(): z = J.setdefault(k, [127, 0]); z[0] = min(z[0], a); z[1] = max(z[1], b)
    jl = lambda n: f'{nota(J[n][0])} hingga {nota(J[n][1])}' if n in J else ''
    isyarat = []; ad = ''; bab = 0
    for x in DATA:
        if x[0] == 'babak': bab += 1; ad = str(bab)
        if x[0] == 'adegan': ad = f'{bab}.{x[1][0].split()[-1]}'
        if x[0] == 'isyarat': isyarat.append((ad, E(x[1])))
        if x[0] == 'lagu':
            r = LG[x[1].no]; isyarat.append((ad or '1', f'<b>MUZIK {x[1].no}</b>, {E(x[1].tajuk)} ({mmss(r["saat"])}), fail <code>{r["fail"]}</code>'))
    lg = [x[1] for x in DATA if x[0] == 'lagu']
    depan = f'''<div class="kulit"><h1>Hentian Terakhir</h1><p>Sebuah teater muzikal dalam dua babak</p>{lukisan()}<div class="bawah"><p>Naskah penuh, lirik dan arahan nyanyian</p><p>Bahasa Melayu, Tamil, Mandarin dan Inggeris</p><p>Draf latihan 2, Januari 2027</p></div></div>
<div class="hal"><h2>Tentang persembahan</h2>{''.join(f"<p>{p}</p>" for p in SINOPSIS)}<h3>Tempoh</h3><p>Kira-kira 1 jam 55 minit, tidak termasuk rehat 15 minit. Muzik {round(muz)} minit; dialog, aksi dan pertukaran adegan kira-kira 30 minit (anggaran, untuk disahkan dalam latihan).</p><h3>Fiksyen dan fakta</h3><p>Bas mini Kuala Lumpur memang wujud. Perkhidmatannya bermula pada 1975 dan tamat pada 1 Julai 1998. Laluan 27, kemalangan, syarikat, akhbar dan semua watak dalam naskah ini direka. Hentian bas palsu untuk pesakit demensia juga wujud di beberapa tempat, termasuk di Jerman, dan masih diperdebatkan dari segi etika; naskah ini memasukkan perdebatan itu.</p></div>
<div class="hal"><h2>Kandungan</h2><ol class="toc">{t}</ol></div>
<div class="hal padat"><h2>Watak</h2>{tb([(f"<b>{a}</b>", b, c, f"{d}{'<br>'+jl(a.split(' (')[0]) if jl(a.split(' (')[0]) else ''}") for a, b, c, d in WATAK], ("Watak", "Umur", "Siapa dia", "Suara dan julat"))}<p class="kecil">C4 ialah nota C tengah pada piano.</p><h3>Pembahagian pelakon: 14 orang</h3><ol class="kol">{''.join(f"<li>{x}</li>" for x in GANDA)}</ol></div>
<div class="hal"><h2>Latar dan gaya pementasan</h2>{''.join(f"<h3>{a}</h3><p>{b}</p>" for a, b in LATAR)}<h3>Orkestra: 12 pemain</h3><ol class="kol">{''.join(f"<li>{x}</li>" for x in ORKESTRA)}</ol></div>
<div class="hal"><h2>Cara membaca naskah ini</h2><p class="dlg"><b>NAMA WATAK</b> <i>(cara menyebut)</i> Dialog ditulis selepas nama watak.</p><p class="arah">Arahan pentas ditulis condong dan menjorok seperti ini.</p><p class="isyarat">BUNYI dan CAHAYA: isyarat teknikal untuk pengurus pentas.</p><p>Setiap lagu bermula dengan arahan nyanyian, diikuti lirik mengikut bahagian. Tajuk bahagian menunjukkan <b>masa pada trek muzik</b>, cara (rap, nyanyi atau dialog atas muzik) dan tahap kekuatan. Baris kecil di bawahnya ialah kord, satu ruang satu bar.</p><p>Lirik dan dialog Tamil dan Mandarin ditulis dalam tulisan asal, diikuti sebutan rumi dan maksudnya. Melodi setiap lagu ada dalam <b>Buku Vokal</b> yang berasingan, dan boleh didengar dalam trek “panduan”.</p>
<h2 class="atas">Panduan nyanyian am</h2>{''.join(f"<p><b>{a}.</b> {b}</p>" for a, b in UMUM)}</div>'''
    belakang = f'''<div class="hal" lang="en"><h2>Singing guide in English</h2>{tb([(l.no, f"<b>{E(l.tajuk)}</b><br>{E(l.penyanyi)}", E(INGGERIS[l.no][0]), E(INGGERIS[l.no][1]), E(INGGERIS[l.no][2])) for l in lg if l.no in INGGERIS], ("No.", "Song", "Style", "Tone", "How to sing it"))}</div>
<div class="hal"><h2>Senarai isyarat bunyi, cahaya dan muzik</h2>{tb([(i+1, a, b) for i, (a, b) in enumerate(isyarat)], ("No.", "Babak.Adegan", "Isyarat"))}</div>
<div class="hal"><h2>Senarai prop</h2>{tb([(f"<b>{a}</b>", b) for a, b in PROP], ("Untuk", "Prop"))}<h2 class="atas">Nota sebelum pementasan</h2><p>Dialog dan lirik Tamil dan Mandarin perlu disemak oleh penutur asli sebelum latihan bermula, terutama sebutan rumi dan pecahan suku kata dalam melodi.</p><p>Adegan demensia, mandi pesakit dan kemalangan patut dilatih bersama penasihat: seorang jururawat geriatrik dan sebuah keluarga yang pernah menjaga pesakit demensia.</p><p>Muzik yang disertakan ialah trek latihan yang dimainkan oleh instrumen digital. Untuk pementasan, fail MIDI dan Buku Vokal boleh diserahkan kepada pengarah muzik untuk disusun bagi orkestra sebenar.</p></div>'''
    st = f'''@font-face{{font-family:BC;font-weight:700;src:url(data:font/woff2;base64,{css(F%700)})}}@font-face{{font-family:BC;font-weight:800;src:url(data:font/woff2;base64,{css(F%800)})}}
@page{{size:A4;margin:19mm 18mm 20mm 22mm}}@page:first{{margin:0}}*{{box-sizing:border-box}}
body{{font:10.6pt/1.5 "Noto Serif","Noto Serif Tamil","Noto Serif CJK SC",serif;color:#1a1020;margin:0;font-variant-ligatures:none}}
h1,h2,h3,h4,.no,.fakta,th,.w,.dlg>b,.isyarat{{font-family:BC,"Noto Sans",sans-serif}}h1,h2,h3{{line-height:1.05;margin:0;font-weight:800}}h2{{font-size:25pt;margin-bottom:5mm}}h2.atas{{margin-top:11mm}}h3{{font-size:14.5pt;margin:6mm 0 1.5mm}}p{{margin:0 0 2.4mm;orphans:2;widows:2}}
.kulit{{height:297mm;width:210mm;background:#d81f70;color:#fff;break-after:page;display:flex;flex-direction:column;padding-top:34mm;overflow:hidden}}.kulit h1{{font-size:92pt;line-height:.88;padding:0 17mm}}.kulit>p{{font-size:15pt;padding:0 17mm;margin:7mm 0 11mm}}.kulit svg{{display:block;width:210mm;height:98mm}}.bawah{{background:#1c3550;flex:1;padding:10mm 17mm;font-size:11.5pt}}
.hal{{break-after:page}}.akhir .hal{{break-after:auto;break-before:page}}.padat td{{padding:1mm 2.5mm 1mm 0;font-size:8.6pt;line-height:1.32}}.padat h3{{margin-top:4mm}}.kecil{{font-size:9pt}}.kol{{columns:2;padding-left:6mm;margin:0}}
.toc{{list-style:none;padding:0;margin:0;columns:2;column-gap:9mm;font-size:9pt;line-height:1.3}}.toc a{{color:inherit;text-decoration:none;font-weight:700}}.toc span{{display:block;font-size:8pt;color:#54475c}}.toc li{{break-inside:avoid;margin-bottom:1.5mm}}.tb{{font:800 15pt BC;color:#c2185f;margin-top:1mm}}.tl{{padding-left:4mm;border-left:1.4mm solid #d81f70}}
table{{width:100%;border-collapse:collapse;font-size:9pt;line-height:1.38}}th{{text-align:left;font-size:11pt;border-bottom:.6mm solid #1a1020;padding:1mm 2.5mm 1mm 0}}td{{vertical-align:top;border-bottom:.2mm solid #cfc7d3;padding:1.7mm 2.5mm 1.7mm 0}}tr{{break-inside:avoid}}code{{font-size:8.5pt}}
.babak{{break-before:page;break-after:page;height:250mm;display:flex;align-items:center}}.babak h1{{font-size:88pt;color:#d81f70}}
.adegan{{break-before:page}}.kepala{{border-top:2.2mm solid #d81f70;padding-top:3mm;margin-bottom:6mm;break-after:avoid}}.baru .kepala{{border-color:#1f6a93}}.dua .kepala{{border-image:linear-gradient(90deg,#d81f70 50%,#1f6a93 50%) 1}}.kepala h2{{margin:0 0 1mm}}.kepala p{{font-size:10.5pt;margin:0}}
.arah{{font-style:italic;padding-left:12mm;color:#43374b}}.arah .ta,.arah .zh{{font-style:normal}}.dlg{{padding-left:33mm;position:relative;break-inside:avoid}}.dlg>b{{position:absolute;left:0;width:31mm;font-weight:700;font-size:11.4pt;line-height:1.38}}.rm{{font-size:9pt;color:#54475c}}.isyarat{{background:#1a1020;color:#fff;font-weight:700;font-size:10.8pt;padding:1.4mm 3mm;break-inside:avoid;line-height:1.3}}
.lagu{{margin:7mm 0 8mm}}.lagu header{{background:#d81f70;color:#fff;padding:5mm 6mm;margin-bottom:4mm;break-after:avoid;break-inside:avoid}}.baru .lagu header{{background:#1c5e85}}.no{{font-weight:700;font-size:12pt;margin:0}}.lagu h3{{font-size:32pt;margin:0 0 1.5mm}}.siapa{{margin:0;font-size:10pt}}.fakta{{margin:2mm 0 0;font-weight:700;font-size:12pt}}.fakta span{{margin-right:7mm}}
p.en{{font-size:9.6pt;line-height:1.42;border:.35mm solid #1a1020;padding:2.4mm 3.4mm;margin-bottom:3.4mm;break-inside:avoid}}.nota{{display:grid;grid-template-columns:27mm 1fr;gap:1.1mm 3mm;font-size:9.4pt;line-height:1.42;margin:0 0 5mm}}.nota dt{{font:700 11pt/1.25 BC}}.nota dd{{margin:0}}
.sek{{margin:0 0 4mm 12mm}}.sek h4{{font-weight:800;font-size:13pt;margin:0;break-after:avoid;line-height:1.2}}.sek h4 small{{font:400 8.8pt "Noto Serif",serif;color:#54475c}}.t{{display:inline-block;width:12mm;margin-left:-12mm;color:#c2185f}}.kord{{font:600 8.2pt "Noto Sans",sans-serif;color:#6b5d74;margin:0 0 1.6mm;break-after:avoid}}.w{{font-weight:700;font-size:11.4pt;margin:1.6mm 0 .2mm;break-after:avoid;line-height:1.2}}.l{{margin:0 0 .7mm;padding-left:5mm;text-indent:-5mm;margin-left:5mm;break-inside:avoid;line-height:1.42}}.tr{{display:block;text-indent:0;font-size:8.4pt;color:#54475c;line-height:1.35;margin-bottom:.6mm}}.sek .dlg{{padding-left:30mm}}.sek .arah{{padding-left:5mm}}'''
    open(f'{OUT}/buku.html', 'w').write(f'<!DOCTYPE html><html lang="ms"><meta charset="utf-8"><title>Hentian Terakhir, naskah penuh</title><style>{st}</style><body>{depan}{H}<div class="akhir">{belakang}</div></body></html>')
def laman():
    H, toc = isi(); L = [LG[x[1].no] for x in DATA if x[0] == 'lagu']; btn = lambda no: f'<button class="main" data-no="{no}"></button>'
    H = re.sub(r'(<section class="lagu" id="lagu-(\d+)".*?)</header>', lambda m: m[1]+btn(m[2])+'</header>', H, flags=re.S)
    H = re.sub(r'<h4><span class="t">([^<]*)</span>', r'<button class="t" aria-label="Main dari \1">\1</button><h4>', H)
    nav = '<a href="#lagu">Lagu</a>'; b = 0
    for x in toc:
        if x[0] == 'b': b += 1; nav += f'<a href="#{x[2]}">{x[1]}</a>'
        elif x[0] == 'a': nav += f'<a href="#{x[2]}">{b}.{x[1].split()[-1]}</a>'
    sen = ''.join(f'<li>{btn(r["no"])}<span><a href="#lagu-{r["no"]}">{"" if r["no"]=="0" else r["no"]+". "}{E(r["tajuk"])}</a><small>{E(s)}</small></span><small>{mmss(r["saat"])}</small></li>' for r, s in zip(L, [x[1].penyanyi for x in DATA if x[0] == 'lagu']))
    d = json.dumps([{k: r[k] for k in ('no', 'tajuk', 'fail', 'saat', 'vokal', 'seksi')} for r in L], ensure_ascii=False).replace('</', '<\\/')
    t = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'laman.html')).read()
    for k, v in (('LUKISAN', lukisan()), ('NAV', nav), ('SENARAI', sen), ('ISI', H), ('DATA', d)): t = t.replace(f'%%{k}%%', v)
    open(f'{OUT}/index.html', 'w').write(t)
if __name__ == '__main__': buku(); laman()
