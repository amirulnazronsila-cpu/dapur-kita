// Fasa 19: Komponen Jurnal Masak — borang catat, bintang & kotak sejarah di halaman resepi.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lembaran } from './Lembaran';
import { Ikon } from './Ikon';
import { ButangTambahFoto } from './FotoKita';
import { useFotoSemua } from '../lib/fotoSaya';
import { useSudahCuba } from '../lib/storage';
import { kunci, tambahHari, dariKunci, tarikhPenuh } from '../lib/menu';
import {
  LAGI,
  PEMASAK,
  REAKSI,
  TAG_JURNAL,
  berapaLama,
  idBaru,
  ringkasResepi,
  useJurnal,
  type CatatanJurnal
} from '../lib/jurnal';

export function Bintang({ n, saiz = 16 }: { n: number; saiz?: number }) {
  const bulat = Math.round(n);
  return (
    <span className="bintang-papar" role="img" aria-label={`${n.toFixed(n % 1 ? 1 : 0)} daripada 5 bintang`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ikon key={i} n="bintang" size={saiz} fill={i <= bulat ? 'currentColor' : 'none'} />
      ))}
    </span>
  );
}

/** Borang catat (atau sunting) satu catatan jurnal. */
export function LembaranJurnal({
  resepi,
  nama,
  asal,
  fotoAwal,
  tutup,
  lepasSimpan
}: {
  resepi: string;
  nama: string;
  asal?: CatatanJurnal;
  fotoAwal?: string;
  tutup: () => void;
  lepasSimpan?: () => void;
}) {
  const [, setJurnal] = useJurnal();
  const [cuba, setCuba] = useSudahCuba();
  const semuaFoto = useFotoSemua();
  const hariIni = kunci(new Date());
  const semalam = kunci(tambahHari(new Date(), -1));
  const [tarikh, setTarikh] = useState(asal?.tarikh ?? hariIni);
  const [bintang, setBintang] = useState(asal?.bintang ?? 0);
  const [anak, setAnak] = useState(asal?.anak);
  const [lagi, setLagi] = useState(asal?.lagi);
  const [oleh, setOleh] = useState(asal?.oleh);
  const [tag, setTag] = useState<string[]>(asal?.tag ?? []);
  const [nota, setNota] = useState(asal?.nota ?? '');
  const [foto, setFoto] = useState(asal?.foto ?? fotoAwal);
  const fotoPapar = semuaFoto.find((f) => f.id === foto);

  const simpan = () => {
    const c: CatatanJurnal = {
      id: asal?.id ?? idBaru(),
      resepi,
      tarikh,
      bintang,
      anak,
      lagi,
      oleh,
      tag,
      nota: nota.trim() || undefined,
      foto,
      dibuat: asal?.dibuat ?? Date.now()
    };
    setJurnal((l) => (asal ? l.map((x) => (x.id === asal.id ? c : x)) : [...l, c]));
    if (!cuba.includes(resepi)) setCuba((x) => [...x, resepi]);
    lepasSimpan?.();
    tutup();
  };
  const buang = () => {
    if (!asal || !window.confirm('Padam catatan jurnal ini?')) return;
    setJurnal((l) => l.filter((x) => x.id !== asal.id));
    tutup();
  };
  const togol = (t: string) => setTag((l) => (l.includes(t) ? l.filter((x) => x !== t) : [...l, t]));

  return (
    <Lembaran tajuk={asal ? 'Sunting catatan' : 'Catat dalam jurnal'} tutup={tutup}>
      <div className="borang-jurnal">
        <p className="jurnal-nama-resepi">{nama}</p>

        <fieldset>
          <legend>Bila dimasak?</legend>
          <div className="cip-baris balut">
            <button type="button" className={`cip ${tarikh === hariIni ? 'cip-aktif' : ''}`} aria-pressed={tarikh === hariIni} onClick={() => setTarikh(hariIni)}>
              Hari ini
            </button>
            <button type="button" className={`cip ${tarikh === semalam ? 'cip-aktif' : ''}`} aria-pressed={tarikh === semalam} onClick={() => setTarikh(semalam)}>
              Semalam
            </button>
            <label className="cip cip-tarikh">
              <Ikon n="kalendar" size={16} />
              <input type="date" value={tarikh} max={hariIni} onChange={(e) => e.target.value && setTarikh(e.target.value)} aria-label="Pilih tarikh" />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Berapa bintang?</legend>
          <div className="pilih-bintang" role="radiogroup" aria-label="Bintang">
            {[1, 2, 3, 4, 5].map((i) => (
              <button key={i} type="button" role="radio" aria-checked={bintang === i} aria-label={`${i} bintang`} className={i <= bintang ? 'penuh' : ''} onClick={() => setBintang(i)}>
                <Ikon n="bintang" size={34} fill={i <= bintang ? 'currentColor' : 'none'} />
              </button>
            ))}
          </div>
          <p className="bintang-label" aria-live="polite">
            {['Tekan bintang', 'Tak menjadi', 'Boleh la', 'Sedap', 'Sedap sangat', 'Terbaik — masak selalu!'][bintang]}
          </p>
        </fieldset>

        <fieldset>
          <legend>Anak-anak?</legend>
          <div className="cip-baris balut">
            {REAKSI.map((x) => (
              <button key={x.id} type="button" className={`cip ${anak === x.id ? 'cip-aktif' : ''}`} aria-pressed={anak === x.id} onClick={() => setAnak(anak === x.id ? undefined : x.id)}>
                {x.nama}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Apa yang perlu diingat?</legend>
          <div className="cip-baris balut">
            {TAG_JURNAL.map((t) => (
              <button key={t.teks} type="button" className={`cip cip-kecil ${tag.includes(t.teks) ? 'cip-aktif' : ''}`} aria-pressed={tag.includes(t.teks)} onClick={() => togol(t.teks)}>
                {t.teks}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="medan">
          <span>Nota untuk lain kali</span>
          <textarea rows={3} value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Cth. guna 2 sudu cili boh sahaja, anak 2 tahun suka kuahnya" />
        </label>

        <div className="dua-lajur">
          <fieldset>
            <legend>Masak lagi?</legend>
            <div className="cip-baris balut">
              {LAGI.map((x) => (
                <button key={x.id} type="button" className={`cip cip-kecil ${lagi === x.id ? 'cip-aktif' : ''}`} aria-pressed={lagi === x.id} onClick={() => setLagi(lagi === x.id ? undefined : x.id)}>
                  {x.nama}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Siapa masak?</legend>
            <div className="cip-baris balut">
              {PEMASAK.map((x) => (
                <button key={x.id} type="button" className={`cip cip-kecil ${oleh === x.id ? 'cip-aktif' : ''}`} aria-pressed={oleh === x.id} onClick={() => setOleh(oleh === x.id ? undefined : x.id)}>
                  {x.nama}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="jurnal-foto">
          {fotoPapar ? (
            <>
              <img src={fotoPapar.urlKecil} alt="Foto masakan untuk catatan ini" />
              <button type="button" className="btn-teks" onClick={() => setFoto(undefined)}>
                Buang dari catatan
              </button>
            </>
          ) : (
            <ButangTambahFoto resepi={resepi} kelas="btn btn-garis" lepas={(b) => b[0] && setFoto(b[0].id)}>
              <Ikon n="kamera" size={18} /> Tambah foto hasil masakan
            </ButangTambahFoto>
          )}
        </div>

        <div className="aksi-jurnal">
          {asal && (
            <button type="button" className="btn-teks bahaya" onClick={buang}>
              <Ikon n="sampah" size={16} /> Padam
            </button>
          )}
          <button type="button" className="btn btn-pandan" disabled={!bintang} onClick={simpan}>
            <Ikon n="buku" size={18} /> {asal ? 'Simpan perubahan' : 'Simpan dalam jurnal'}
          </button>
        </div>
      </div>
    </Lembaran>
  );
}

/** Kotak di halaman resepi: kali terakhir dimasak, purata bintang & peringatan dari kali lepas. */
export function KotakJurnalResepi({ resepi, nama }: { resepi: string; nama: string }) {
  const [jurnal] = useJurnal();
  const [buka, setBuka] = useState<CatatanJurnal | 'baru' | null>(null);
  const r = ringkasResepi(jurnal, resepi);
  return (
    <section className="kotak-jurnal" aria-labelledby="t-jurnal">
      <div className="kotak-jurnal-kepala">
        <h2 id="t-jurnal">
          <Ikon n="buku" size={20} /> Jurnal masak
        </h2>
        <button type="button" className="btn btn-garis btn-kecil" onClick={() => setBuka('baru')}>
          <Ikon n="tambah" size={16} /> Catat
        </button>
      </div>
      {r.terakhir ? (
        <>
          <p className="jurnal-ringkas">
            Dimasak <strong>{r.kali} kali</strong> · terakhir <strong>{berapaLama(r.terakhir.tarikh).toLowerCase()}</strong>
            <span className="jurnal-purata">
              <Bintang n={r.purata} /> {r.purata.toFixed(1)}
            </span>
          </p>
          {r.ingat.length > 0 && (
            <div className="jurnal-ingat">
              <strong>
                <Ikon n="mentol" size={16} /> Ingat dari kali lepas
              </strong>
              <ul>
                {r.ingat.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          )}
          <button type="button" className="btn-teks" onClick={() => setBuka(r.terakhir!)}>
            Lihat / sunting catatan terakhir ({tarikhPenuh(dariKunci(r.terakhir.tarikh))})
          </button>
          <Link to={`/jurnal?resepi=${encodeURIComponent(resepi)}`} className="btn-teks">
            Semua catatan resepi ini
          </Link>
        </>
      ) : (
        <p className="jurnal-kosong">Belum pernah dicatat. Lepas masak, catat bintang, reaksi anak & apa nak ubah — kali depan app akan ingatkan.</p>
      )}
      {buka && <LembaranJurnal resepi={resepi} nama={nama} asal={buka === 'baru' ? undefined : buka} tutup={() => setBuka(null)} />}
    </section>
  );
}
