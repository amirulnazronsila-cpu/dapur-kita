import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RESEPI, resepiById } from '../data';
import type { Resepi } from '../data/types';
import { Batik } from '../components/Batik';
import { Foto } from '../components/Foto';
import { Ikon } from '../components/Ikon';
import { useSenarai, useStored } from '../lib/storage';
import { dariKunci, gabungBahan, kunci, namaHari, sesuaiUntuk, tambahHari, tarikhPendek, useMenu } from '../lib/menu';
import { paparMasa } from '../lib/format';
import { bolehBeku, tahanHari, tambahStok, usePeti } from '../lib/peti';

interface PilihanBorong {
  hidangan: { id: string; kali: number }[];
}

const LALAI: PilihanBorong = {
  hidangan: [
    { id: 'ayam-kentang-kicap', kali: 1 },
    { id: 'bebola-daging-beku', kali: 1 },
    { id: 'ayam-perap-beku', kali: 1 },
    { id: 'rempah-asas-beku', kali: 1 }
  ]
};

/** 1 bekas = 1 kali makan sekeluarga (2 dewasa + 2 budak ≈ 3 hidangan dewasa). */
const PORSI_BEKAS = 3;
/** Resepi persediaan yang dikira ikut beg / balang, bukan hidangan. */
const BEKAS_TETAP: Record<string, number> = { 'rempah-asas-beku': 1, 'sambal-tumis-balang': 3, 'ayam-perap-beku': 3, 'stok-ayam-asas': 5 };
const JADI_LAUK = new Set(['ayam-perap-beku', 'bebola-daging-beku', 'ayam-popcorn-af', 'jejari-ikan-af']);
const UNIT: Record<string, string> = { 'rempah-asas-beku': 'beg kiub', 'sambal-tumis-balang': 'balang', 'ayam-perap-beku': 'beg', 'stok-ayam-asas': 'bekas 2 cawan' };

const bilBekas = (r: Resepi, kali: number) =>
  BEKAS_TETAP[r.id] != null ? BEKAS_TETAP[r.id] * kali : Math.max(1, Math.round((r.hidangan * kali) / PORSI_BEKAS));

/** Sabtu ini (atau hari ini jika hujung minggu). */
function hariMasakLalai() {
  const d = new Date();
  const h = d.getDay();
  return kunci(h === 0 || h === 6 ? d : tambahHari(d, 6 - h));
}

export default function MasakBorong() {
  const nav = useNavigate();
  const [p, setP] = useStored<PilihanBorong>('borong-pilihan', LALAI);
  const [tarikh, setTarikh] = useState(hariMasakLalai);
  const [, setSenarai] = useSenarai();
  const [, setPeti] = usePeti();
  const [menu, setMenu] = useMenu();
  const [mesej, setMesej] = useState('');

  const dipilih = p.hidangan.map((h) => ({ ...h, r: resepiById(h.id) })).filter((h): h is typeof h & { r: Resepi } => !!h.r);
  const calon = RESEPI.filter((r) => bolehBeku(r) && r.simpan && !r.simpan.bilik && r.kategori !== 'bayi-anak' && !p.hidangan.some((h) => h.id === r.id));
  const calonCepat = calon.filter((r) => r.cara?.includes('borong'));
  const calonLain = calon.filter((r) => !r.cara?.includes('borong'));
  const jumlahBekas = dipilih.reduce((n, h) => n + bilBekas(h.r, h.kali), 0);
  // Perapan & bebola juga jadi makan malam (cairkan, masak 20–30 minit)
  const lauk = dipilih.filter((h) => sesuaiUntuk(h.r, 'malam') || JADI_LAUK.has(h.id));
  const bekasLauk = lauk.reduce((n, h) => n + bilBekas(h.r, h.kali), 0);

  // Susunan: yang paling lama dimasak dahulu supaya boleh bertindih
  const susun = [...dipilih].sort((a, b) => b.r.masa - a.r.masa);
  const anggaran = susun.length ? Math.ceil((susun[0].r.masa + susun.slice(1).reduce((n, h) => n + h.r.masa, 0) * 0.5 + 30) / 15) * 15 : 0;
  const perluBawang = dipilih.filter((h) => h.r.bahan.some((k) => k.bahan.some((b) => /bawang (merah|putih|besar)/.test(b.nama)))).length;

  const tambah = (id: string) => setP({ ...p, hidangan: [...p.hidangan, { id, kali: 1 }] });
  const buang = (id: string) => setP({ ...p, hidangan: p.hidangan.filter((h) => h.id !== id) });
  const ubahKali = (id: string, d: number) => setP({ ...p, hidangan: p.hidangan.map((h) => (h.id === id ? { ...h, kali: Math.max(1, Math.min(4, h.kali + d)) } : h)) });

  const masukSenarai = () => {
    const nama = 'Masak Borong';
    const items = gabungBahan(dipilih.map((h) => ({ r: h.r, kali: h.kali })), nama);
    setSenarai((s) => [...s.filter((x) => x.resepi !== nama && x.resepi !== 'Semak stok dapur'), ...items]);
    nav('/senarai');
  };

  const simpanKePeti = () => {
    const hariIni = kunci(new Date());
    const dibuat = tarikh > hariIni ? hariIni : tarikh;
    setPeti((l) =>
      dipilih.reduce(
        (acc, h) => tambahStok(acc, { nama: h.r.nama, resepi: h.r.id, bekas: bilBekas(h.r, h.kali), tempat: 'beku', dibuat, hari: tahanHari(h.r, 'beku') ?? 56 }),
        l
      )
    );
    nav('/peti-beku');
  };

  /** Isi makan malam yang masih kosong selepas hari masak, giliran ikut bekas lauk. */
  const agihMenu = () => {
    const baki = lauk.map((h) => ({ id: h.id, n: bilBekas(h.r, h.kali) }));
    const baru = { ...menu };
    let diisi = 0;
    let i = 0;
    for (let d = 1; d <= 7 && baki.some((b) => b.n > 0); d++) {
      const k = kunci(tambahHari(dariKunci(tarikh), d));
      if (baru[k]?.malam?.length) continue;
      while (baki[i % baki.length].n === 0) i++;
      const b = baki[i % baki.length];
      baru[k] = { ...(baru[k] ?? {}), malam: [b.id] };
      b.n--;
      i++;
      diisi++;
    }
    setMenu(baru);
    setMesej(diisi ? `${diisi} makan malam selepas ${tarikhPendek(dariKunci(tarikh))} sudah diisi. Baki bekas kekal dalam peti beku.` : 'Makan malam 7 hari selepas itu sudah penuh dalam menu.');
  };

  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <Link to="/kategori/cepat" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Cepat & Mudah
      </Link>
      <h1 className="tajuk-halaman">Masak Borong</h1>
      <p className="sub-halaman">Dua tiga jam pada hujung minggu — makan malam hari bekerja tinggal panaskan. Masak ketika anak tidur, atau bergilir: seorang jaga baby, seorang di dapur.</p>

      <label className="medan kotak-tarikh-borong">
        Hari masak
        <input type="date" value={tarikh} onChange={(e) => e.target.value && setTarikh(e.target.value)} />
      </label>

      <section className="seksyen" aria-labelledby="t-pilih">
        <div className="seksyen-kepala">
          <div>
            <h2 id="t-pilih">Apa nak dimasak</h2>
            <p className="seksyen-ket">
              {jumlahBekas} bekas · {bekasLauk} kali makan malam
            </p>
          </div>
        </div>
        <ul className="senarai-raya">
          {dipilih.map((h) => (
            <li key={h.id} className="baris-raya">
              <Link to={`/resepi/${h.id}`} className="baris-raya-pautan">
                <Foto resepi={h.r} className="baris-foto" />
                <span>
                  <strong>{h.r.nama}</strong>
                  <small>
                    {paparMasa(h.r.masa)} · {bilBekas(h.r, h.kali)} {UNIT[h.id] ?? 'bekas'}
                    {h.kali > 1 ? ` · ${h.kali}× resepi` : ''}
                  </small>
                </span>
              </Link>
              <div className="stepper kecil">
                <button className="btn-bulat" onClick={() => ubahKali(h.id, -1)} aria-label={`Kurang gandaan ${h.r.nama}`}>
                  <Ikon n="tolak" size={14} />
                </button>
                <button className="btn-bulat" onClick={() => ubahKali(h.id, 1)} aria-label={`Gandakan ${h.r.nama}`}>
                  <Ikon n="tambah" size={14} />
                </button>
              </div>
              <button className="btn-bulat kecil-bulat" onClick={() => buang(h.id)} aria-label={`Buang ${h.r.nama}`}>
                <Ikon n="tutup" size={16} />
              </button>
            </li>
          ))}
        </ul>
        {dipilih.length === 0 && <p className="sub-halaman">Pilih sekurang-kurangnya satu hidangan di bawah.</p>}

        {calonCepat.length > 0 && (
          <>
            <h3 className="sub-tajuk">Tambah: persediaan & lauk borong</h3>
            <div className="cip-baris balut">
              {calonCepat.map((r) => (
                <button key={r.id} type="button" className="cip" onClick={() => tambah(r.id)}>
                  <Ikon n="tambah" size={14} /> {r.nama}
                </button>
              ))}
            </div>
          </>
        )}
        <details className="kotak-butiran tambah-lain">
          <summary>Lauk lain yang sesuai dibekukan ({calonLain.length})</summary>
          <div className="cip-baris balut">
            {calonLain.map((r) => (
              <button key={r.id} type="button" className="cip" onClick={() => tambah(r.id)}>
                <Ikon n="tambah" size={14} /> {r.nama}
              </button>
            ))}
          </div>
        </details>
      </section>

      {dipilih.length > 0 && (
        <>
          <button type="button" className="btn btn-kunyit btn-besar penuh" onClick={masukSenarai}>
            <Ikon n="beg" size={20} /> Masukkan bahan ke senarai barang
          </button>

          <section className="seksyen" aria-labelledby="t-susun">
            <div className="seksyen-kepala">
              <div>
                <h2 id="t-susun">Susunan masak</h2>
                <p className="seksyen-ket">Anggaran {paparMasa(anggaran)} jika dimasak bertindih</p>
              </div>
            </div>
            <ol className="jadual-raya">
              <li>
                <header><strong>Mula</strong><small>±30 minit</small></header>
                <div className="tugas">
                    <span>
                      <strong>Persediaan sekali gus</strong>
                      <small>
                        {perluBawang > 1 ? `Kupas & kisar bawang untuk ${perluBawang} resepi serentak. ` : ''}Basuh & potong semua ayam/daging. Keluarkan semua bekas, beg zip & pen untuk label.
                      </small>
                    </span>
                  </div>
              </li>
              {susun.map((h, i) => (
                <li key={h.id}>
                  <header><strong>Langkah {i + 1}</strong></header>
                <div className="tugas">
                      <Link to={`/resepi/${h.id}`} className="tugas-pautan">
                        <strong>
                          {h.r.nama}
                          {h.kali > 1 ? ` (${h.kali}×)` : ''}
                        </strong>
                        <small>
                          {paparMasa(h.r.masa)}
                          {i === 0 && susun.length > 1 ? ' — mula dahulu. Sementara mereneh, sambung yang seterusnya.' : ''}
                          {i > 0 && h.r.masa >= 45 ? ' — sementara ini mereneh, sambung yang seterusnya.' : ''}
                        </small>
                      </Link>
                    </div>
              </li>
              ))}
              <li>
                <header><strong>Akhir</strong></header>
                <div className="tugas">
                    <span>
                      <strong>Sejuk, bahagi & label</strong>
                      <small>
                        Sejukkan dalam 2 jam dalam bekas cetek. Bahagi {jumlahBekas} bekas — 1 bekas 1 kali makan. Tulis nama & tarikh, leperkan beg zip supaya cepat beku.
                      </small>
                    </span>
                  </div>
              </li>
            </ol>
          </section>

          <section className="seksyen" aria-labelledby="t-lepas">
            <div className="seksyen-kepala">
              <h2 id="t-lepas">Lepas masak</h2>
            </div>
            <div className="dua-butang">
              <button type="button" className="btn btn-pandan penuh" onClick={simpanKePeti}>
                <Ikon n="salji" size={18} /> Siap — simpan ke Peti Beku Kita
              </button>
              {lauk.length > 0 && (
                <button type="button" className="btn btn-garis penuh" onClick={agihMenu}>
                  <Ikon n="kalendar" size={18} /> Agih ke makan malam minggu ini
                </button>
              )}
            </div>
            {mesej && (
              <p className="sub-halaman" role="status">
                {mesej} <Link to={`/menu?minggu=${kunci(tambahHari(dariKunci(tarikh), 1))}`}>Lihat menu</Link>
              </p>
            )}
            <p className="medan-nota">
              Hari masak: {namaHari(dariKunci(tarikh))}, {tarikhPendek(dariKunci(tarikh))}. Agihan bermula hari berikutnya dan hanya mengisi makan malam yang kosong.
            </p>
          </section>
        </>
      )}

      <section className="seksyen">
        <details className="kotak-butiran">
          <summary>Petua masak borong dengan bayi di rumah</summary>
          <div className="panduan-isi">
            <ul>
              <li>Pilih 2–3 resepi sahaja untuk kali pertama. Lebih baik siap 3 daripada separuh siap 6.</li>
              <li>Pilih resepi yang guna bahan sama (bawang, ayam) supaya sekali beli, sekali potong.</li>
              <li>Masak yang lama mereneh dahulu (rendang, kari, stok). Sementara itu buat yang cepat.</li>
              <li>Gunakan periuk nasi atau periuk perlahan untuk satu hidangan — satu dapur kurang perlu dijaga.</li>
              <li>Jangan bekukan: sayur hijau, telur rebus, mi dalam kuah, kentang goreng. Masak baru sahaja.</li>
              <li>Simpan bekas pertama di depan, yang baru di belakang — guna ikut giliran.</li>
            </ul>
          </div>
        </details>
      </section>
    </main>
  );
}
