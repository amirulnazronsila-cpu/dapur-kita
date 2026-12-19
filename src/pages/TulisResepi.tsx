import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import type { AsalResepi, Resepi, Tahap } from '../data/types';
import { Batik } from '../components/Batik';
import { Ikon } from '../components/Ikon';
import { skalaBahan } from '../lib/format';
import { buangFoto, tambahFoto, useFotoResepi, usePilihanUtama } from '../lib/fotoSaya';
import {
  ASAL,
  cariPautan,
  dariTikTok,
  huraiBahan,
  huraiLangkah,
  idBaru,
  keTeksBahan,
  keTeksLangkah,
  padamResepi,
  simpanResepi,
  tajukTikTok,
  useResepiSendiri
} from '../lib/resepiSendiri';

const TAHAP: Tahap[] = ['Mudah', 'Sederhana', 'Mencabar'];
const CONTOH_SIAPA: Record<AsalResepi, string> = {
  mak: 'Cth. Mak, Mak mertua, Opah',
  tiktok: 'Cth. @akaun TikTok',
  sendiri: 'Cth. Abang, Sayang',
  kawan: 'Cth. Kak Ani sebelah rumah',
  buku: 'Cth. nama buku atau laman web'
};

/** Borang baharu setiap kali tukar resepi / pautan (elak keadaan lama terbawa). */
export default function TulisResepi() {
  const { id } = useParams();
  const loc = useLocation();
  return <Borang key={id ?? 'baru' + loc.search} />;
}

function Borang() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const nav = useNavigate();
  const [semua] = useResepiSendiri();
  const asal = id ? semua.find((r) => r.id === id) : undefined;
  const [, setPilihan] = usePilihanUtama();
  const fotoLama = useFotoResepi(id ?? '');

  // Pautan dari menu kongsi telefon (TikTok → Kongsi → Dapur Kita) atau dari borang pautan
  const pautanMasuk = params.get('url') ?? cariPautan(params.get('teks') ?? '') ?? '';
  const modPautan = !asal && (params.get('jenis') === 'pautan' || !!pautanMasuk);

  const [pautan, setPautan] = useState(asal?.pautan ?? pautanMasuk);
  const [nama, setNama] = useState(asal?.nama ?? (params.get('tajuk') || ''));
  const [asalResepi, setAsalResepi] = useState<AsalResepi>(asal?.asal ?? (modPautan ? 'tiktok' : 'mak'));
  const [dariSiapa, setDariSiapa] = useState(asal?.dariSiapa ?? '');
  const [ringkasan, setRingkasan] = useState(asal?.ringkasan ?? (params.get('teks') ?? '').replace(pautanMasuk, '').trim());
  const [masa, setMasa] = useState(asal?.masa ? String(asal.masa) : '');
  const [hidangan, setHidangan] = useState(String(asal?.hidangan ?? 4));
  const [tahap, setTahap] = useState<Tahap>(asal?.tahap ?? 'Mudah');
  const [pedas, setPedas] = useState<0 | 1 | 2 | 3>(asal?.pedas ?? 0);
  const [bahan, setBahan] = useState(asal ? keTeksBahan(asal.bahan) : '');
  const [langkah, setLangkah] = useState(asal ? keTeksLangkah(asal.langkah) : '');
  const [petua, setPetua] = useState(asal?.petua?.join('\n') ?? '');
  const [penuh, setPenuh] = useState(!modPautan);
  const [foto, setFoto] = useState<File[]>([]);
  const [sibuk, setSibuk] = useState(false);
  const [mesej, setMesej] = useState('');
  const [cariTajuk, setCariTajuk] = useState(false);

  const bahanDibaca = useMemo(() => huraiBahan(bahan), [bahan]);
  const langkahDibaca = useMemo(() => huraiLangkah(langkah), [langkah]);
  const bilBahan = bahanDibaca.reduce((n, k) => n + k.bahan.length, 0);

  if (id && !asal) {
    return (
      <main className="halaman">
        <p>Resepi tidak dijumpai.</p>
        <Link to="/resepi-kita">Kembali ke Resepi Kita</Link>
      </main>
    );
  }

  const isiTajuk = async () => {
    if (nama.trim() || !dariTikTok(pautan)) return;
    setCariTajuk(true);
    const t = await tajukTikTok(pautan.trim());
    setCariTajuk(false);
    if (t) {
      setNama((n) => n || t.tajuk.replace(/#\S+/g, '').trim().slice(0, 80));
      if (t.akaun) setDariSiapa((d) => d || t.akaun!);
    }
  };

  const simpan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim()) {
      setMesej('Tulis nama resepi dahulu.');
      return;
    }
    setSibuk(true);
    const r: Resepi = {
      ...(asal ?? {}),
      id: asal?.id ?? idBaru(),
      nama: nama.trim(),
      ringkasan: ringkasan.trim(),
      kategori: 'sendiri',
      masa: Math.max(0, Math.round(Number(masa) || 0)),
      tahap,
      pedas,
      hidangan: Math.min(30, Math.max(1, Math.round(Number(hidangan) || 4))),
      bahan: bahanDibaca,
      langkah: langkahDibaca,
      petua: petua.split('\n').map((p) => p.trim()).filter(Boolean),
      asal: asalResepi,
      dariSiapa: dariSiapa.trim() || undefined,
      pautan: pautan.trim() || undefined,
      draf: !bahanDibaca.length && !langkahDibaca.length
    };
    if (!r.petua?.length) delete r.petua;
    const disimpan = simpanResepi(r);
    if (foto.length) {
      try {
        const baru = await tambahFoto(disimpan.id, foto);
        if (baru.length) setPilihan((p) => (p[disimpan.id] ? p : { ...p, [disimpan.id]: baru[0].id }));
      } catch {
        /* resepi tetap disimpan; foto boleh ditambah kemudian */
      }
    }
    setSibuk(false);
    nav(`/resepi/${disimpan.id}`, { replace: true });
  };

  const padam = () => {
    if (!asal || !window.confirm(`Padam "${asal.nama}" dari telefon ini?`)) return;
    padamResepi(asal.id);
    fotoLama.forEach((f) => void buangFoto(f.id));
    setPilihan((p) => {
      const b = { ...p };
      delete b[asal.id];
      return b;
    });
    nav('/resepi-kita', { replace: true });
  };

  return (
    <main className="halaman tulis">
      <Batik tinggi={140} />
      <Link to={asal ? `/resepi/${asal.id}` : '/resepi-kita'} className="pautan-balik">
        <Ikon n="kiri" size={18} /> {asal ? asal.nama : 'Resepi Kita'}
      </Link>
      <h1 className="tajuk-halaman">{asal ? 'Sunting resepi' : modPautan ? 'Simpan pautan video' : 'Tulis resepi'}</h1>
      <p className="sub-halaman">
        {modPautan
          ? 'Simpan video resepi dari TikTok supaya senang jumpa. Bahan & langkah boleh ditulis sekarang atau kemudian.'
          : 'Resepi mak, resepi kawan atau ciptaan sendiri. Disimpan dalam telefon ini — hantar kepada pasangan bila siap.'}
      </p>

      <form className="borang" onSubmit={simpan}>
        <label className="medan">
          Pautan video {modPautan ? '' : '(pilihan)'}
          <input
            type="url"
            inputMode="url"
            value={pautan}
            onChange={(e) => setPautan(e.target.value)}
            onBlur={isiTajuk}
            placeholder="https://vt.tiktok.com/…"
          />
          {cariTajuk && <span className="nota-kecil">Mencari tajuk video…</span>}
        </label>

        <label className="medan">
          Nama resepi
          <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Cth. Ayam masak merah mak" required />
        </label>

        <fieldset className="medan">
          <legend>Dari mana resepi ini?</legend>
          <div className="cip-baris balut">
            {ASAL.map((a) => (
              <button
                type="button"
                key={a.id}
                className={`cip ${asalResepi === a.id ? 'cip-aktif' : ''}`}
                aria-pressed={asalResepi === a.id}
                onClick={() => setAsalResepi(a.id)}
              >
                {a.label}
              </button>
            ))}
          </div>
          <input value={dariSiapa} onChange={(e) => setDariSiapa(e.target.value)} placeholder={CONTOH_SIAPA[asalResepi]} aria-label="Siapa" />
        </fieldset>

        <label className="medan">
          {modPautan && !penuh ? 'Nota (pilihan)' : 'Ringkasan (pilihan)'}
          <textarea rows={2} value={ringkasan} onChange={(e) => setRingkasan(e.target.value)} placeholder="Cth. kuah pekat, anak-anak suka" />
        </label>

        {!penuh ? (
          <button type="button" className="btn btn-garis penuh" onClick={() => setPenuh(true)}>
            <Ikon n="pensel" size={18} /> Tulis bahan & langkah sekarang
          </button>
        ) : (
          <>
            <div className="medan-baris">
              <label className="medan">
                Masa (minit)
                <input type="number" inputMode="numeric" min={0} value={masa} onChange={(e) => setMasa(e.target.value)} placeholder="45" />
              </label>
              <label className="medan">
                Hidangan (orang)
                <input type="number" inputMode="numeric" min={1} max={30} value={hidangan} onChange={(e) => setHidangan(e.target.value)} />
              </label>
            </div>

            <fieldset className="medan">
              <legend>Tahap</legend>
              <div className="cip-baris balut">
                {TAHAP.map((t) => (
                  <button type="button" key={t} className={`cip ${tahap === t ? 'cip-aktif' : ''}`} aria-pressed={tahap === t} onClick={() => setTahap(t)}>
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="medan">
              <legend>Pedas</legend>
              <div className="cip-baris balut">
                {(['Tak pedas', 'Sikit', 'Sederhana', 'Pedas'] as const).map((t, i) => (
                  <button
                    type="button"
                    key={t}
                    className={`cip ${pedas === i ? 'cip-aktif' : ''}`}
                    aria-pressed={pedas === i}
                    onClick={() => setPedas(i as 0 | 1 | 2 | 3)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="medan">
              Bahan-bahan
              <span className="bantuan">Satu bahan satu baris, cth. "2 cawan tepung gandum". Tulis tajuk diikuti titik bertindih untuk kumpulan, cth. "Bahan kisar:"</span>
              <textarea
                rows={8}
                value={bahan}
                onChange={(e) => setBahan(e.target.value)}
                placeholder={'1 ekor ayam (potong 12)\n5 ulas bawang merah\n2 sudu besar cili kisar\n1 cawan santan\nGaram secukup rasa'}
              />
            </label>
            {bilBahan > 0 && (
              <details className="semak-bacaan">
                <summary>
                  {bilBahan} bahan — semak sukatan yang dibaca (untuk tukar bilangan hidangan)
                </summary>
                {bahanDibaca.map((k, i) => (
                  <div key={i}>
                    {k.tajuk && <strong>{k.tajuk}</strong>}
                    <ul>
                      {k.bahan.map((b, j) => (
                        <li key={j}>
                          {b.qty != null ? (
                            <>
                              <span className="sukatan">{skalaBahan({ ...b, nama: '' }, 1).trim()}</span> {b.nama}
                            </>
                          ) : (
                            <span className="tiada-sukatan">{b.nama}</span>
                          )}
                          {b.nota && <em> ({b.nota})</em>}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </details>
            )}

            <label className="medan">
              Cara memasak
              <span className="bantuan">Satu langkah satu baris. Tulis masa seperti "masak 15 minit" — pemasa dibuat automatik dalam Mod Masak.</span>
              <textarea
                rows={8}
                value={langkah}
                onChange={(e) => setLangkah(e.target.value)}
                placeholder={'Tumis bahan kisar hingga pecah minyak, 10 minit.\nMasukkan ayam, gaul rata.\nMasukkan santan, reneh 20 minit.'}
              />
            </label>
            {langkahDibaca.length > 0 && (
              <p className="nota-kecil">
                {langkahDibaca.length} langkah
                {langkahDibaca.some((l) => l.minit) && ` · ${langkahDibaca.filter((l) => l.minit).length} dengan pemasa`}
              </p>
            )}

            <label className="medan">
              Petua (pilihan)
              <textarea rows={3} value={petua} onChange={(e) => setPetua(e.target.value)} placeholder="Satu petua satu baris" />
            </label>
          </>
        )}

        <label className="btn btn-garis penuh">
          <input
            type="file"
            accept="image/*"
            multiple
            className="input-tersorok"
            onChange={(e) => {
              setFoto(Array.from(e.target.files ?? []));
              e.target.value = '';
            }}
          />
          <Ikon n="kamera" size={18} /> {foto.length ? `${foto.length} foto dipilih` : 'Tambah foto masakan (pilihan)'}
        </label>

        {mesej && (
          <p className="toast amaran" role="alert">
            {mesej}
          </p>
        )}
        <button type="submit" className="btn btn-pandan btn-besar penuh" disabled={sibuk}>
          <Ikon n="tick" size={18} /> {sibuk ? 'Menyimpan…' : asal ? 'Simpan perubahan' : 'Simpan resepi'}
        </button>
        {asal && (
          <button type="button" className="btn btn-garis penuh bahaya" onClick={padam}>
            <Ikon n="sampah" size={18} /> Padam resepi ini
          </button>
        )}
      </form>
    </main>
  );
}
