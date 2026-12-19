import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RESEPI, resepiById, resepiByKategori } from '../data';
import { WAKTU, kunci, useMenu } from '../lib/menu';
import { KATEGORI, pautanKategori } from '../data/kategori';
import { paparMasa } from '../lib/format';
import { Foto } from '../components/Foto';
import { Ikon, MeterPedas } from '../components/Ikon';
import { BarisResepi, KadResepi } from '../components/KadResepi';
import { Batik } from '../components/Batik';
import { KadPanduan, PANDUAN_BAYI, PANDUAN_PANTANG } from '../components/KadPanduan';
import { PERINGKAT } from './Kategori';
import { useResepiSendiri } from '../lib/resepiSendiri';

function salam() {
  const j = new Date().getHours();
  if (j < 11) return 'Selamat pagi';
  if (j < 15) return 'Selamat tengah hari';
  if (j < 19) return 'Selamat petang';
  return 'Selamat malam';
}

/** Pilihan hari ini berubah setiap hari, tetapi sama sepanjang hari. */
function pilihanHariIni() {
  const calon = RESEPI.filter((r) => r.kategori === 'melayu');
  const hari = Math.floor(Date.now() / 86400000);
  return calon[hari % calon.length];
}

export default function Utama() {
  const nav = useNavigate();
  const [menu] = useMenu();
  const menuHariIni = WAKTU.flatMap((w) => (menu[kunci(new Date())]?.[w.id] ?? []).map((id) => ({ w, r: resepiById(id) }))).filter((x) => x.r);
  const [q, setQ] = useState('');
  const [sendiri] = useResepiSendiri();
  const pilihan = pilihanHariIni();
  // Satu resepi untuk setiap peringkat umur, bertukar setiap hari
  const hari = Math.floor(Date.now() / 86400000);
  const kecil = PERINGKAT.map((p) => resepiByKategori('bayi-anak').filter((r) => p.padan(r.umurMin ?? 0)))
    .filter((l) => l.length)
    .map((l) => l[hari % l.length]);
  const pantang = resepiByKategori('berpantang').map((_, i, l) => l[(hari + i) % l.length]).slice(0, 4);
  const melayu = resepiByKategori('melayu').filter((r) => r.id !== pilihan.id);
  // Empat kuih / pencuci mulut, bertukar setiap hari
  const giliran = <T,>(l: T[], n: number) => l.map((_, i) => l[(hari + i) % l.length]).slice(0, n);
  const kuih = giliran(resepiByKategori('kuih'), 4);
  const manis = giliran(resepiByKategori('pencuci-mulut'), 4);
  const mamak = giliran(resepiByKategori('mamak-india'), 4);
  const cina = giliran(resepiByKategori('cina-halal'), 4);
  const negeri = giliran(resepiByKategori('negeri'), 4);
  const thai = giliran(resepiByKategori('thai'), 4);
  const jepun = giliran(resepiByKategori('jepun'), 4);
  const barat = giliran(resepiByKategori('barat'), 4);

  return (
    <main className="halaman utama">
      <Batik />
      <header className="atas">
        <div className="jenama">Dapur Kita</div>
        <div className="lencana-halal">
          <Ikon n="tick" size={14} strokeWidth={2.6} />
          100% Halal
        </div>
      </header>

      <div className="salam">
        <p className="salam-kecil">Assalamualaikum · {salam()}</p>
        <h1>
          Nak masak apa <em>hari ni?</em>
        </h1>
      </div>

      <form
        className="kotak-cari"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (q.trim()) nav(`/cari?q=${encodeURIComponent(q.trim())}`);
        }}
      >
        <Ikon n="cari" size={20} />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari resepi atau bahan dalam peti ais…"
          aria-label="Cari resepi atau bahan"
        />
      </form>

      <div className="cip-baris" aria-label="Kategori">
        {KATEGORI.map((k) => (
          <Link key={k.id} to={pautanKategori(k.id)} className="cip">
            {k.nama}
          </Link>
        ))}
      </div>

      <section className="sorotan" aria-labelledby="sorotan-tajuk">
        <div className="sorotan-foto">
          <Foto resepi={pilihan} eager />
          <span className="tag-gelap">Pilihan hari ini</span>
        </div>
        <div className="sorotan-isi">
          <div>
            <h2 id="sorotan-tajuk">{pilihan.nama}</h2>
            <p>{pilihan.ringkasan}</p>
          </div>
          <div className="sorotan-meta">
            <span className="meta-i">
              <Ikon n="jam" size={15} />
              {paparMasa(pilihan.masa)}
            </span>
            <span>{pilihan.tahap}</span>
            <MeterPedas tahap={pilihan.pedas} />
            {pilihan.versiAnak && <span className="lencana-anak">+ Versi anak</span>}
          </div>
          <div className="sorotan-butang">
            <Link to={`/resepi/${pilihan.id}`} className="btn btn-garis-terang">
              Lihat resepi
            </Link>
            <Link to={`/resepi/${pilihan.id}/masak`} className="btn btn-kunyit">
              Mula Masak <Ikon n="anakPanah" size={18} strokeWidth={2.4} />
            </Link>
          </div>
        </div>
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Menu hari ini</h2>
          <Link to="/menu">Minggu ini</Link>
        </div>
        {menuHariIni.length > 0 ? (
          <div className="senarai-baris">
            {menuHariIni.map(({ w, r }, i) => (
              <BarisResepi key={i} r={r!} label={w.nama} />
            ))}
          </div>
        ) : (
          <KadPanduan ke="/menu" tajuk="Rancang menu minggu ini" teks="Isi automatik 7 hari, kemudian jana senarai barang sekali tekan" ikon="kalendar" />
        )}
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Resepi kita</h2>
          <Link to="/resepi-kita">{sendiri.length ? 'Semua' : 'Buka'}</Link>
        </div>
        {sendiri.length > 0 ? (
          <div className="grid-kad">
            {sendiri.slice(0, 4).map((r) => (
              <KadResepi key={r.id} r={r} />
            ))}
          </div>
        ) : (
          <KadPanduan ke="/resepi-kita" tajuk="Simpan resepi mak & TikTok" teks="Tulis resepi keluarga atau tampal pautan video — semua dalam satu tempat" ikon="pensel" />
        )}
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Untuk si kecil</h2>
          <Link to="/kategori/bayi-anak">Semua</Link>
        </div>
        <div className="senarai-baris">
          {kecil.map((r) => (
            <BarisResepi key={r.id} r={r} />
          ))}
        </div>
        <KadPanduan {...PANDUAN_BAYI} teks="Bila mula, tekstur ikut umur & makanan dilarang" />
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Ibu berpantang</h2>
          <Link to="/kategori/berpantang">Semua</Link>
        </div>
        <div className="grid-kad">
          {pantang.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
        <KadPanduan {...PANDUAN_PANTANG} />
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Warisan negeri</h2>
          <Link to="/kategori/negeri">Semua</Link>
        </div>
        <div className="grid-kad">
          {negeri.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Mamak & India</h2>
          <Link to="/kategori/mamak-india">Semua</Link>
        </div>
        <div className="grid-kad">
          {mamak.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Cina halal</h2>
          <Link to="/kategori/cina-halal">Semua</Link>
        </div>
        <div className="grid-kad">
          {cina.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Kedai tomyam</h2>
          <Link to="/kategori/thai">Semua</Link>
        </div>
        <div className="grid-kad">
          {thai.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Jepun halal</h2>
          <Link to="/kategori/jepun">Semua</Link>
        </div>
        <div className="grid-kad">
          {jepun.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Barat halal</h2>
          <Link to="/kategori/barat">Semua</Link>
        </div>
        <div className="grid-kad">
          {barat.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Kuih minum petang</h2>
          <Link to="/kategori/kuih">Semua</Link>
        </div>
        <div className="grid-kad">
          {kuih.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Pencuci mulut</h2>
          <Link to="/kategori/pencuci-mulut">Semua</Link>
        </div>
        <div className="grid-kad">
          {manis.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Lauk Melayu</h2>
          <Link to="/kategori/melayu">Semua</Link>
        </div>
        <div className="grid-kad">
          {melayu.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      </section>
    </main>
  );
}
