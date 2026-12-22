import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RESEPI, resepiById, resepiByKategori } from '../data';
import { WAKTU_SEMUA, kunci, useMenu } from '../lib/menu';
import { JENIS_KUIH, JENIS_LAUK, KATEGORI, pautanKategori } from '../data/kategori';
import { Lencana } from '../components/Bendera';
import { statistik, useJurnal } from '../lib/jurnal';
import { TEKNIK } from '../data/teknik';
import { useTeknikMahir } from '../lib/storage';
import { paparMasa } from '../lib/format';
import { Foto } from '../components/Foto';
import { Ikon, MeterPedas } from '../components/Ikon';
import { BarisResepi, KadResepi } from '../components/KadResepi';
import { Batik } from '../components/Batik';
import { KadPanduan, PANDUAN_APA_ADA, PANDUAN_BAYI, PANDUAN_MAKANAN_PERTAMA, PANDUAN_BORONG, PANDUAN_PANTANG } from '../components/KadPanduan';
import { hampirHabis, useDapur } from '../lib/dapur';
import { ikutTamat, statusItem, teksLagi, usePeti } from '../lib/peti';
import { PERINGKAT } from './Kategori';
import { useResepiSendiri } from '../lib/resepiSendiri';
import { fasaMusim, useMusim } from '../lib/musim';
import { StatusMusim, WaktuHariIni } from './Ramadan';
import type { Musim, Resepi } from '../data/types';
import { perluIngat, tundaIngat, useSandaranTerakhir } from '../lib/sandaran';

/** Peringatan lembut bila data belum disandar ≥ 14 hari. */
function IngatSandar() {
  useSandaranTerakhir();
  const [, segar] = useState(0);
  const hari = perluIngat();
  if (hari == null) return null;
  return (
    <div className="kotak-ingat" role="note">
      <Ikon n="sandar" />
      <div>
        <strong>{hari === Infinity ? 'Data kita belum pernah disandar' : `Sudah ${hari} hari tidak disandar`}</strong>
        <small>Simpan satu fail sandaran ke Google Drive atau WhatsApp — jika telefon hilang, resepi & catatan tidak hilang.</small>
        <span className="kotak-ingat-aksi">
          <Link to="/data-kita" className="btn btn-pandan kecil">
            Sandar sekarang
          </Link>
          <button
            className="pautan-butang"
            onClick={() => {
              tundaIngat(7);
              segar((x) => x + 1);
            }}
          >
            Ingatkan minggu depan
          </button>
        </span>
      </div>
    </div>
  );
}

function salam() {
  const j = new Date().getHours();
  if (j < 11) return 'Selamat pagi';
  if (j < 15) return 'Selamat tengah hari';
  if (j < 19) return 'Selamat petang';
  return 'Selamat malam';
}

/** Satu lauk dari setiap cip (ayam, daging, ikan…) — bertukar setiap hari, utamakan yang ada foto. */
function giliranLauk(hari: number, cip: { id: string }[] = JENIS_LAUK, jenis: (r: Resepi) => string | undefined = (r) => r.jenisLauk) {
  return cip.map((j) => {
    const l = RESEPI.filter((r) => jenis(r) === j.id);
    const f = l.filter((r) => r.gambar);
    const p = f.length ? f : l;
    return p[(hari + j.id.length) % p.length];
  }).filter(Boolean).map((_, i, a) => a[(hari + i) % a.length]);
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
  const [jurnal] = useJurnal();
  const stJurnal = statistik(jurnal);
  const [mahir] = useTeknikMahir();
  const menuHariIni = WAKTU_SEMUA.flatMap((w) => (menu[kunci(new Date())]?.[w.id] ?? []).map((id) => ({ w, r: resepiById(id) }))).filter((x) => x.r);
  const [q, setQ] = useState('');
  const [sendiri] = useResepiSendiri();
  const pilihan = pilihanHariIni();
  // Satu resepi untuk setiap peringkat umur, bertukar setiap hari
  const hari = Math.floor(Date.now() / 86400000);
  const kecil = PERINGKAT.map((p) => resepiByKategori('bayi-anak').filter((r) => p.padan(r.umurMin ?? 0)))
    .filter((l) => l.length)
    .map((l) => l[hari % l.length]);
  const pantang = resepiByKategori('berpantang').map((_, i, l) => l[(hari + i) % l.length]).slice(0, 4);
  // Fasa 22: lauk harian — 4 resepi bergilir dari semua cip lauk
  const melayu = giliranLauk(hari).filter((r) => r.id !== pilihan.id).slice(0, 4);
  // Empat kuih / pencuci mulut, bertukar setiap hari
  // Baris laman utama: utamakan resepi yang ada foto (jika cukup), digilir ikut hari.
  const giliran = <T extends { gambar?: unknown },>(semua: T[], n: number) => {
    const berFoto = semua.filter((r) => r.gambar);
    const l = berFoto.length >= n ? berFoto : semua;
    return l.map((_, i) => l[(hari + i) % l.length]).slice(0, n);
  };
  // Fasa 23: satu kuih dari setiap cip (kukus, goreng, bakar…), bergilir
  const kuih = giliranLauk(hari, JENIS_KUIH, (r) => r.jenisKuih).slice(0, 4);
  const manis = giliran(resepiByKategori('pencuci-mulut'), 4);
  const mamak = giliran(resepiByKategori('mamak-india'), 4);
  const cina = giliran(resepiByKategori('cina-halal'), 4);
  const negeri = giliran(resepiByKategori('negeri'), 4);
  const thai = giliran(resepiByKategori('thai'), 4);
  const jepun = giliran(resepiByKategori('jepun'), 4);
  const korea = giliran(resepiByKategori('korea'), 4);
  const arab = giliran(resepiByKategori('arab'), 4);
  const indonesia = giliran(resepiByKategori('indonesia'), 4);
  const barat = giliran(resepiByKategori('barat'), 4);
  const antarabangsa = [
    { id: 'vietnam', tajuk: 'Vietnam', l: giliran(resepiByKategori('vietnam'), 4) },
    { id: 'india-utara', tajuk: 'India Utara', l: giliran(resepiByKategori('india-utara'), 4) },
    { id: 'eropah', tajuk: 'Eropah', l: giliran(resepiByKategori('eropah'), 4) },
    { id: 'anime', tajuk: 'Hidangan anime', l: giliran(resepiByKategori('anime'), 4) },
    { id: 'mexico', tajuk: 'Mexico', l: giliran(resepiByKategori('mexico'), 4) },
    { id: 'greek-turki', tajuk: 'Greek & Turki', l: giliran(resepiByKategori('greek-turki'), 4) },
    { id: 'telur', tajuk: 'Telur, pelbagai cara', l: giliran(resepiByKategori('telur'), 4) },
    { id: 'puas-hati', tajuk: 'Guilty pleasure', l: giliran(resepiByKategori('puas-hati'), 4) },
    { id: 'fine-dining', tajuk: 'Fine dining di rumah', l: giliran(resepiByKategori('fine-dining'), 4) },
    { id: 'laut', tajuk: 'Makanan laut', l: giliran(resepiByKategori('laut'), 4) },
    { id: 'negeri', tajuk: 'Sabah & Sarawak', l: giliran(resepiByKategori('negeri').filter((r) => r.negeri === 'Sabah' || r.negeri === 'Sarawak'), 4) },
    { id: 'bakeri', tajuk: 'Bakeri', l: giliran(resepiByKategori('bakeri'), 4) },
    { id: 'sihat', tajuk: 'Sihat & ringan', l: giliran(resepiByKategori('sihat'), 4) },
    { id: 'aiskrim', tajuk: 'Aiskrim & sorbet', l: giliran(resepiByKategori('aiskrim'), 4) }
  ].filter((x) => x.l.length);
  // Minuman ikut waktu: pagi kopi/teh/smoothie, siang jus & air bazar, malam susu panas
  const jam = new Date().getHours();
  const waktuMinum = jam < 11 ? { tajuk: 'Minuman pagi', jenis: ['kopi', 'teh', 'smoothie'] }
    : jam < 19 ? { tajuk: 'Minuman petang', jenis: ['jus', 'tradisional', 'teh', 'smoothie'] }
    : { tajuk: 'Minuman malam', jenis: ['susu-panas', 'tradisional', 'smoothie'] };
  // Selang-seli jenis (jus, air bazar, teh…) supaya tak semuanya teh
  const ikutJenis = waktuMinum.jenis.map((j) => giliran(resepiByKategori('minuman').filter((r) => r.minuman === j), 4));
  const minuman = [0, 1, 2, 3].flatMap((i) => ikutJenis.map((l) => l[i])).filter(Boolean).slice(0, 4);

  // Cepat & Mudah: untuk malam yang penat, dan apa yang ada dalam peti beku
  const CEPAT_HARIAN = ['20-minit', 'satu-periuk', 'periuk-nasi', 'air-fryer'];
  const cepat = giliran(resepiByKategori('cepat').filter((r) => r.cara?.some((c) => CEPAT_HARIAN.includes(c))), 4);
  const [peti] = usePeti();
  const stokBeku = peti.filter((x) => statusItem(x).jenis !== 'lewat').sort(ikutTamat);
  const jumlahBekas = stokBeku.reduce((n, x) => n + x.bekas, 0);
  const [dapur] = useDapur();
  const storKurang = hampirHabis(dapur);

  // Musim Ramadan & Raya: kad di atas dan seksyen resepi ikut fasa
  const [tarikhMusim] = useMusim();
  const fasa = fasaMusim(new Date(), tarikhMusim);
  const musimNak: Musim[] =
    fasa.jenis === 'sebelum-ramadan'
      ? ['sahur', 'berbuka']
      : fasa.jenis === 'ramadan'
        ? fasa.lagiRaya <= 14
          ? ['kuih-raya', 'raya']
          : ['berbuka', 'sahur']
        : fasa.jenis === 'syawal'
          ? ['raya', 'kuih-raya']
          : fasa.jenis === 'sebelum-aidiladha' && fasa.lagi > 14
            ? []
            : fasa.jenis === 'luar'
              ? []
              : ['aidiladha'];
  const resepiMusim = giliran(
    resepiByKategori('ramadan').filter((r) => musimNak.includes(r.musim!)),
    4
  );
  const tunjukMusim = fasa.jenis !== 'luar' && !(fasa.jenis === 'sebelum-aidiladha' && fasa.lagi > 14);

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
          <Link key={k.id} to={pautanKategori(k.id)} className="cip cip-lencana">
            <Lencana kategori={k.id} kecil tinggi={13} ikonSaiz={15} />
            {k.nama}
          </Link>
        ))}
      </div>

      <IngatSandar />

      {tunjukMusim && (
        <Link to={fasa.jenis === 'ramadan' && fasa.lagiRaya <= 14 ? '/raya' : '/ramadan'} className="kad-musim">
          <StatusMusim kecil />
          {fasa.jenis === 'ramadan' && <WaktuHariIni ringkas />}
        </Link>
      )}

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

      <div className="aksi-kita aksi-jurnal-teknik">
        <Link to="/jurnal" className="aksi-besar pandan">
          <Ikon n="buku" size={26} />
          <strong>Jurnal Masak</strong>
          <small>{stJurnal.bulanIni ? `${stJurnal.bulanIni} kali masak bulan ini` : 'Catat apa dimasak & siapa suka'}</small>
        </Link>
        <Link to="/teknik" className="aksi-besar kunyit">
          <Ikon n="topi" size={26} />
          <strong>Teknik Asas</strong>
          <small>{mahir.length ? `${mahir.length} / ${TEKNIK.length} teknik dikuasai` : `${TEKNIK.length} kemahiran dapur, langkah demi langkah`}</small>
        </Link>
      </div>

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
          <h2>Penat hari ni?</h2>
          <Link to="/kategori/cepat">Semua</Link>
        </div>
        {stokBeku.length > 0 && (
          <Link to="/peti-beku" className="kad-peti">
            <span className="kad-panduan-ikon">
              <Ikon n="salji" size={24} />
            </span>
            <span>
              <strong>Dalam peti: {jumlahBekas} bekas siap dipanaskan</strong>
              <small>
                Guna dulu: {stokBeku[0].nama} ({teksLagi(statusItem(stokBeku[0]), stokBeku[0].tempat).toLowerCase()})
              </small>
            </span>
            <Ikon n="kanan" size={20} />
          </Link>
        )}
        <KadPanduan {...PANDUAN_APA_ADA} />
        {storKurang.length > 0 && (
          <Link to="/stor-dapur" className="kad-stor">
            <Ikon n="amaran" size={20} />
            <span>
              <strong>{storKurang.length} barang dapur hampir habis</strong>
              <small>{storKurang.map((b) => b.nama.split(' (')[0]).join(', ')}</small>
            </span>
            <Ikon n="kanan" size={18} />
          </Link>
        )}
        <div className="grid-kad">
          {cepat.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
        {stokBeku.length === 0 && <KadPanduan {...PANDUAN_BORONG} teks="Masak hujung minggu, bekukan — malam bekerja tinggal panaskan" />}
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>{waktuMinum.tajuk}</h2>
          <Link to="/kategori/minuman">Semua</Link>
        </div>
        <div className="grid-kad">
          {minuman.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      </section>

      {tunjukMusim && resepiMusim.length > 0 && (
        <section className="seksyen">
          <div className="seksyen-kepala">
            <h2>{fasa.jenis === 'aidiladha' || fasa.jenis === 'sebelum-aidiladha' ? 'Aidiladha' : musimNak[0] === 'kuih-raya' || musimNak[0] === 'raya' ? 'Siap untuk raya' : 'Ramadan'}</h2>
            <Link to="/kategori/ramadan">Semua</Link>
          </div>
          <div className="grid-kad">
            {resepiMusim.map((r) => (
              <KadResepi key={r.id} r={r} />
            ))}
          </div>
        </section>
      )}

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
        <KadPanduan {...PANDUAN_MAKANAN_PERTAMA} />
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
          <h2>Korea halal</h2>
          <Link to="/kategori/korea">Semua</Link>
        </div>
        <div className="grid-kad">
          {korea.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Arab & Timur Tengah</h2>
          <Link to="/kategori/arab">Semua</Link>
        </div>
        <div className="grid-kad">
          {arab.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      </section>

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Indonesia</h2>
          <Link to="/kategori/indonesia">Semua</Link>
        </div>
        <div className="grid-kad">
          {indonesia.map((r) => (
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

      {antarabangsa.map((x) => (
        <section className="seksyen" key={x.tajuk}>
          <div className="seksyen-kepala">
            <h2 className="tajuk-berlencana">
              <Lencana kategori={x.id} kecil tinggi={16} ikonSaiz={20} /> {x.tajuk}
            </h2>
            <Link to={`/kategori/${x.id}`}>Semua</Link>
          </div>
          <div className="grid-kad">
            {x.l.map((r) => (
              <KadResepi key={r.id} r={r} />
            ))}
          </div>
        </section>
      ))}

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Kuih minum petang</h2>
          <Link to="/kategori/kuih">Semua</Link>
        </div>
        <div className="cip-baris" role="group" aria-label="Kuih ikut jenis">
          {JENIS_KUIH.map((j) => (
            <Link key={j.id} to={`/kategori/kuih?jenis=${j.id}`} className="cip">
              {j.nama}
            </Link>
          ))}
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
          <h2>Lauk harian</h2>
          <Link to="/kategori/melayu">Semua</Link>
        </div>
        <div className="cip-baris" role="group" aria-label="Lauk ikut bahan utama">
          {JENIS_LAUK.map((j) => (
            <Link key={j.id} to={`/kategori/melayu?lauk=${j.id}`} className="cip">
              {j.nama}
            </Link>
          ))}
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
