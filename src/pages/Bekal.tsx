import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RESEPI, resepiById } from '../data';
import { Batik } from '../components/Batik';
import { Foto } from '../components/Foto';
import { Ikon } from '../components/Ikon';
import { PemilihResepi } from '../components/Lembaran';
import { useSenarai } from '../lib/storage';
import { dariKunci, gabungBahan, hariMinggu, isninMinggu, kunci, labelMinggu, namaHari, sesuaiUntuk, tambahHari, tarikhPendek, useMenu } from '../lib/menu';
import { paparMasa } from '../lib/format';
import { statusItem, usePeti } from '../lib/peti';

/** Buah & sayur ringan untuk petak kedua bekas — bergilir ikut hari. */
const BUAH = [
  'Pisang (bawa sebiji, kupas di sekolah)',
  'Epal hiris (perah limau supaya tak perang)',
  'Anggur dibelah 4',
  'Betik potong dadu',
  'Timun & lobak merah batang',
  'Oren ulas (buang biji)',
  'Tembikai potong dadu',
  'Jagung manis rebus',
  'Tomato ceri dibelah 4',
  'Jambu batu hiris nipis'
];

/** Isnin–Jumaat minggu ini; mulai Sabtu, minggu depan. */
function mingguBekal(anjak: number) {
  const hariIni = new Date();
  const asas = hariIni.getDay() === 6 || hariIni.getDay() === 0 ? tambahHari(hariIni, 7) : hariIni;
  return hariMinggu(isninMinggu(tambahHari(asas, anjak * 7))).slice(0, 5);
}

export default function Bekal() {
  const nav = useNavigate();
  const [anjak, setAnjak] = useState(0);
  const [menu, setMenu] = useMenu();
  const [, setSenarai] = useSenarai();
  const [peti] = usePeti();
  const [pilihUntuk, setPilihUntuk] = useState<string | null>(null);
  const hari = mingguBekal(anjak);
  const pool = RESEPI.filter((r) => sesuaiUntuk(r, 'bekal')).map((r) => r.id);
  const dalamMinggu = new Set(hari.flatMap((d) => menu[kunci(d)]?.bekal ?? []));
  // Bekal yang ada dalam peti beku — guna dahulu
  const dariPeti = peti.filter((x) => x.resepi && pool.includes(x.resepi) && statusItem(x).jenis !== 'lewat').map((x) => x.resepi!);

  const rawak = (kecuali: Set<string>) => {
    const utama = dariPeti.filter((id) => !kecuali.has(id));
    // Pagi sekolah: yang siap ≤30 minit (atau ada dalam peti beku)
    const lain = pool.filter((id) => !kecuali.has(id) && (resepiById(id)?.masa ?? 99) <= 30);
    const l = utama.length ? utama : lain.length ? lain : pool;
    return l[Math.floor(Math.random() * l.length)];
  };
  const letak = (k: string, ids: string[]) => setMenu((m) => ({ ...m, [k]: { ...(m[k] ?? {}), bekal: ids } }));

  const isiMinggu = () => {
    const guna = new Set(dalamMinggu);
    setMenu((m) => {
      const baru = { ...m };
      for (const d of hari) {
        const k = kunci(d);
        if (baru[k]?.bekal?.length) continue;
        const id = rawak(guna);
        guna.add(id);
        baru[k] = { ...(baru[k] ?? {}), bekal: [id] };
      }
      return baru;
    });
  };

  const masukSenarai = () => {
    const nama = `Bekal ${labelMinggu(isninMinggu(hari[0]))}`;
    const l = hari.flatMap((d) => (menu[kunci(d)]?.bekal ?? []).map((id) => resepiById(id))).filter((r) => !!r);
    // Bekal untuk seorang budak: kira 1 hidangan setiap hari (resepi biasanya 4 orang)
    const items = gabungBahan(l.map((r) => ({ r: r!, kali: 1 / Math.max(1, r!.hidangan) })), nama);
    setSenarai((s) => [...s.filter((x) => x.resepi !== nama), ...items]);
    nav('/senarai');
  };
  const adaIsi = hari.some((d) => menu[kunci(d)]?.bekal?.length);

  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <Link to="/kategori/cepat" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Cepat & Mudah
      </Link>
      <h1 className="tajuk-halaman">Bekal Tadika</h1>
      <p className="sub-halaman">Bekal si 5 tahun untuk Isnin hingga Jumaat. Bekal yang dipilih masuk ke Menu minggu ini sebagai "Bekal anak".</p>

      <div className="minggu-nav">
        <button className="btn-bulat" onClick={() => setAnjak((a) => a - 1)} aria-label="Minggu sebelum" disabled={anjak <= -1}>
          <Ikon n="kiri" />
        </button>
        <strong>{labelMinggu(isninMinggu(hari[0]))}</strong>
        <button className="btn-bulat" onClick={() => setAnjak((a) => a + 1)} aria-label="Minggu depan" disabled={anjak >= 3}>
          <Ikon n="kanan" />
        </button>
      </div>

      <ul className="senarai-bekal">
        {hari.map((d, i) => {
          const k = kunci(d);
          const ids = menu[k]?.bekal ?? [];
          const buah = BUAH[(Math.floor(d.getTime() / 86400000) + i) % BUAH.length];
          return (
            <li key={k} className={`hari-bekal ${k === kunci(new Date()) ? 'kini' : ''}`}>
              <header>
                <strong>{namaHari(d)}</strong>
                <small>{tarikhPendek(d)}</small>
              </header>
              {ids.map((id) => {
                const r = resepiById(id);
                if (!r) return null;
                const beku = peti.some((x) => x.resepi === id && x.tempat === 'beku');
                return (
                  <div key={id} className="baris-raya">
                    <Link to={`/resepi/${id}`} className="baris-raya-pautan">
                      <Foto resepi={r} className="baris-foto" />
                      <span>
                        <strong>{r.nama}</strong>
                        <small>
                          {paparMasa(r.masa)}
                          {beku ? ' · ada dalam peti beku' : ''}
                        </small>
                      </span>
                    </Link>
                    <button
                      className="btn-bulat kecil-bulat"
                      onClick={() => letak(k, ids.map((x) => (x === id ? rawak(new Set([...dalamMinggu, id])) : x)))}
                      aria-label={`Tukar ${r.nama}`}
                    >
                      <Ikon n="ulang" size={16} />
                    </button>
                    <button className="btn-bulat kecil-bulat" onClick={() => letak(k, ids.filter((x) => x !== id))} aria-label={`Buang ${r.nama}`}>
                      <Ikon n="tutup" size={16} />
                    </button>
                  </div>
                );
              })}
              {ids.length === 0 && (
                <div className="aksi-baris">
                  <button className="btn btn-garis kecil" onClick={() => letak(k, [rawak(dalamMinggu)])}>
                    <Ikon n="ulang" size={16} /> Cadangkan
                  </button>
                  <button className="btn btn-garis kecil" onClick={() => setPilihUntuk(k)}>
                    <Ikon n="cari" size={16} /> Pilih sendiri
                  </button>
                </div>
              )}
              <p className="bekal-buah">
                <span aria-hidden="true">+</span> {buah} · air kosong
              </p>
            </li>
          );
        })}
      </ul>

      <div className="dua-butang">
        <button type="button" className="btn btn-pandan penuh" onClick={isiMinggu}>
          <Ikon n="kilat" size={18} /> Isi hari yang kosong
        </button>
        {adaIsi && (
          <button type="button" className="btn btn-garis penuh" onClick={masukSenarai}>
            <Ikon n="beg" size={18} /> Bahan bekal ke senarai barang
          </button>
        )}
      </div>
      {dariPeti.length > 0 && <p className="medan-nota">Cadangan mengutamakan bekal yang sudah ada dalam Peti Beku Kita.</p>}

      <section className="seksyen">
        <details className="kotak-butiran" open>
          <summary>Formula bekal seimbang</summary>
          <div className="panduan-isi">
            <ul>
              <li><strong>½ bekas: karbohidrat</strong> — nasi, mi, roti, kentang. Untuk 5 tahun, nasi lebih kurang sebesar kepalan tangannya.</li>
              <li><strong>¼ bekas: protein</strong> — ayam, ikan, telur, tauhu, daging.</li>
              <li><strong>¼ bekas: sayur atau buah</strong> — lihat cadangan buah setiap hari di atas.</li>
              <li><strong>Air kosong</strong> dalam botol berlabel nama. Elak air manis & minuman berkotak setiap hari.</li>
            </ul>
          </div>
        </details>
      </section>
      <section className="seksyen">
        <details className="kotak-butiran">
          <summary>Selamat sampai waktu rehat</summary>
          <div className="panduan-isi">
            <ul>
              <li>Masak pada pagi, atau malam sebelumnya dan simpan dalam peti sejuk. Jangan bungkus makanan yang masih panas — wap jadi air dan cepat basi.</li>
              <li>Letak pek ais dalam beg bekal untuk nasi, ayam, telur & mayonis. Makanan ini tidak patut berada di luar peti lebih 4 jam.</li>
              <li>Untuk bekal panas (spageti, mi, sup), guna bekas termos: isi air panas 5 minit dahulu, buang, baru isi makanan panas.</li>
              <li>Dari peti beku: pindahkan ke peti sejuk malam sebelumnya, panaskan sampai berasap pada pagi, baru masuk termos. Kek & muffin boleh terus masuk beku — cair sendiri sebelum rehat.</li>
            </ul>
          </div>
        </details>
      </section>
      <section className="seksyen">
        <details className="kotak-butiran">
          <summary>Bahaya tercekik & alahan</summary>
          <div className="panduan-isi">
            <ul>
              <li>Belah anggur dan tomato ceri kepada 4. Potong sosej memanjang dahulu, kemudian kecil.</li>
              <li>Elak kacang tanah bulat, gula-gula keras dan bertih jagung untuk kanak-kanak bawah 5 tahun — ini juga penting untuk si 2 tahun di rumah.</li>
              <li>Semak peraturan tadika: ada tadika yang tidak membenarkan kacang (kerana kawan yang alah), makanan bergula atau minuman bergas.</li>
              <li>Ajar anak tidak bertukar bekal dengan kawan jika ada alahan dalam kelas.</li>
            </ul>
          </div>
        </details>
      </section>
      <section className="seksyen">
        <details className="kotak-butiran">
          <summary>Supaya bekal habis dimakan</summary>
          <div className="panduan-isi">
            <ul>
              <li>Beri dua pilihan, biar dia pilih satu. Budak lebih cenderung habiskan apa yang dia pilih sendiri.</li>
              <li>Cuba bekas di rumah dahulu — pastikan dia boleh buka penutup sendiri.</li>
              <li>Potong kecil dan senang dipegang: roda wrap, segi empat pizza, ayam popcorn, nasi kepal.</li>
              <li>Makanan baharu: cuba di rumah pada hujung minggu dahulu, bukan terus dalam bekal.</li>
              <li>Bekal balik penuh? Tanya apa yang dia tak suka, bukan marah — tukar minggu depan.</li>
            </ul>
          </div>
        </details>
      </section>

      {pilihUntuk && (
        <PemilihResepi
          waktu="bekal"
          tajuk={`Bekal ${namaHari(dariKunci(pilihUntuk))}`}
          pilih={(id) => {
            letak(pilihUntuk, [...(menu[pilihUntuk]?.bekal ?? []), id]);
            setPilihUntuk(null);
          }}
          tutup={() => setPilihUntuk(null)}
        />
      )}
    </main>
  );
}
