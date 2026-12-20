import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RESEPI } from '../data';
import { Batik } from '../components/Batik';
import { Ikon } from '../components/Ikon';
import { BarisResepi } from '../components/KadResepi';
import { KadPanduan, PANDUAN_RAYA } from '../components/KadPanduan';
import { kunci, sesuaiUntuk } from '../lib/menu';
import {
  TARIKH_ANGGARAN,
  ZON,
  bakiMasa,
  bilanganHariRamadan,
  fasaMusim,
  jam12,
  sudahUbah,
  tarikhPanjang,
  tarikhSederhana,
  useMusim,
  useZon,
  waktuSolat,
  zonById,
  type TarikhMusim
} from '../lib/musim';

/** Kemas kini setiap 30 saat untuk kiraan berbuka. */
function useSekarang() {
  const [t, setT] = useState(() => new Date());
  useEffect(() => {
    const i = window.setInterval(() => setT(new Date()), 30000);
    return () => window.clearInterval(i);
  }, []);
  return t;
}

export function StatusMusim({ kecil = false }: { kecil?: boolean }) {
  const [m] = useMusim();
  const f = fasaMusim(new Date(), m);
  let tajuk = '';
  let teks = '';
  let peratus: number | null = null;
  switch (f.jenis) {
    case 'sebelum-ramadan':
      tajuk = `Ramadan ${m.hijrah}H dalam ${f.lagi} hari`;
      teks = `1 Ramadan dijangka ${tarikhPanjang(m.ramadan)}${sudahUbah(m) ? '' : ' (anggaran)'}.`;
      break;
    case 'ramadan':
      tajuk = `Ramadan hari ke-${f.hari}`;
      teks = f.lagiRaya <= 10 ? `Hari Raya dalam ${f.lagiRaya} hari — masa siapkan kuih raya!` : `Daripada ${f.jumlah} hari. Hari Raya dalam ${f.lagiRaya} hari.`;
      peratus = (f.hari / f.jumlah) * 100;
      break;
    case 'syawal':
      tajuk = f.hari <= 3 ? 'Selamat Hari Raya Aidilfitri' : `Syawal hari ke-${f.hari}`;
      teks = f.hari <= 3 ? 'Maaf zahir & batin. Masa untuk rumah terbuka.' : 'Jangan lupa puasa enam Syawal — sahur ringkas ada di bawah.';
      break;
    case 'sebelum-aidiladha':
      tajuk = `Aidiladha dalam ${f.lagi} hari`;
      teks = `10 Zulhijjah dijangka ${tarikhPanjang(m.aidiladha)}.`;
      break;
    case 'aidiladha':
      tajuk = 'Selamat Hari Raya Aidiladha';
      teks = 'Resepi daging korban: gulai kawah, sup tulang & daging bakar.';
      break;
    default:
      tajuk = 'Ramadan & Raya';
      teks = 'Resepi sahur, juadah berbuka, hidangan raya dan Aidiladha.';
  }
  return (
    <div className={`status-musim ${kecil ? 'kecil' : ''}`}>
      <span className="status-musim-ikon" aria-hidden="true">
        <Ikon n="bulan" size={kecil ? 24 : 30} />
      </span>
      <div>
        <strong>{tajuk}</strong>
        <p>{teks}</p>
        {peratus != null && (
          <div className="bar-hari" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(peratus)}>
            <span style={{ width: `${peratus}%` }} />
          </div>
        )}
      </div>
    </div>
  );
}

/** Waktu imsak & berbuka hari ini, dengan kiraan masa. */
export function WaktuHariIni({ ringkas = false }: { ringkas?: boolean }) {
  const [zonId, setZonId] = useZon();
  const [m] = useMusim();
  const sekarang = useSekarang();
  const zon = zonById(zonId);
  const w = waktuSolat(sekarang, zon);
  const esok = waktuSolat(new Date(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate() + 1), zon);
  const ramadan = fasaMusim(sekarang, m).jenis === 'ramadan';

  // Peristiwa seterusnya: imsak → berbuka → imsak esok
  const seterusnya =
    sekarang < w.imsak
      ? { nama: 'Imsak', masa: w.imsak }
      : sekarang < w.maghrib
        ? { nama: 'Berbuka', masa: w.maghrib }
        : { nama: 'Imsak esok', masa: esok.imsak };

  if (ringkas)
    return (
      <p className="waktu-ringkas">
        <Ikon n="jam" size={16} /> {seterusnya.nama} {jam12(seterusnya.masa)} · lagi <strong>{bakiMasa(seterusnya.masa.getTime() - sekarang.getTime())}</strong>
        <small> ({zon.nama})</small>
      </p>
    );

  const baris = [
    { nama: 'Imsak', masa: w.imsak, utama: true },
    { nama: 'Subuh', masa: w.subuh },
    { nama: 'Syuruk', masa: w.syuruk },
    { nama: 'Zohor', masa: w.zohor },
    { nama: 'Maghrib · berbuka', masa: w.maghrib, utama: true },
    { nama: 'Isyak', masa: w.isyak }
  ];

  return (
    <section className="kad-waktu" aria-labelledby="waktu-tajuk">
      <div className="kad-waktu-kepala">
        <h2 id="waktu-tajuk">Waktu hari ini</h2>
        <label className="pilih-zon">
          <span className="sr">Zon</span>
          <select value={zonId} onChange={(e) => setZonId(e.target.value)}>
            {ZON.map((z) => (
              <option key={z.id} value={z.id}>
                {z.nama}, {z.negeri}
              </option>
            ))}
          </select>
        </label>
      </div>
      {ramadan && (
        <p className="waktu-kira" aria-live="polite">
          {seterusnya.nama} dalam <strong>{bakiMasa(seterusnya.masa.getTime() - sekarang.getTime())}</strong>
        </p>
      )}
      <dl className="jadual-waktu">
        {baris.map((b) => (
          <div key={b.nama} className={b.utama ? 'utama' : ''}>
            <dt>{b.nama}</dt>
            <dd>{jam12(b.masa)}</dd>
          </div>
        ))}
      </dl>
      <p className="nota-kecil">
        Anggaran dikira dalam telefon (kaedah JAKIM, tanpa internet), biasanya dalam 1–2 minit. Sentiasa ikut azan masjid atau e-Solat JAKIM untuk
        waktu rasmi.
      </p>
    </section>
  );
}

function TetapanTarikh() {
  const [m, setM] = useMusim();
  const ubah = (k: keyof TarikhMusim, v: string) => v && setM({ ...m, [k]: v });
  const n = bilanganHariRamadan(m);
  return (
    <details className="kotak-butiran">
      <summary>
        <Ikon n="kalendar" size={18} /> Tarikh musim {sudahUbah(m) ? '(dikemas kini)' : '(anggaran)'}
      </summary>
      <p className="nota-kecil">
        Tarikh rasmi diumumkan oleh Penyimpan Mohor Besar Raja-Raja selepas rukyah hilal. Bila diumumkan, kemas kini di sini — menu Ramadan, kiraan hari
        dan jadual raya ikut tarikh ini.
      </p>
      <div className="medan-baris">
        <label className="medan">
          <span>1 Ramadan</span>
          <input type="date" value={m.ramadan} onChange={(e) => ubah('ramadan', e.target.value)} />
        </label>
        <label className="medan">
          <span>1 Syawal (Hari Raya)</span>
          <input type="date" value={m.syawal} min={m.ramadan} onChange={(e) => ubah('syawal', e.target.value)} />
        </label>
      </div>
      <label className="medan">
        <span>Hari Raya Aidiladha</span>
        <input type="date" value={m.aidiladha} min={m.syawal} onChange={(e) => ubah('aidiladha', e.target.value)} />
      </label>
      <p className="nota-kecil">
        Ramadan {n} hari: {tarikhSederhana(m.ramadan)} – {tarikhSederhana(kunci(new Date(new Date(m.syawal + 'T00:00').getTime() - 86400000)))}.
      </p>
      {sudahUbah(m) && (
        <button className="pautan-butang" onClick={() => setM(TARIKH_ANGGARAN)}>
          Kembali kepada tarikh anggaran
        </button>
      )}
    </details>
  );
}

const giliran = <T,>(l: T[], n: number, mula: number) => l.map((_, i) => l[(mula + i) % l.length]).slice(0, n);

export default function Ramadan() {
  const [m] = useMusim();
  const hari = Math.floor(Date.now() / 86400000);
  const sahur = RESEPI.filter((r) => r.musim === 'sahur' || sesuaiUntuk(r, 'sahur'));
  const juadah = RESEPI.filter((r) => r.musim === 'berbuka');
  const lauk = RESEPI.filter((r) => sesuaiUntuk(r, 'malam') && r.kategori !== 'berpantang');

  return (
    <main className="halaman panduan">
      <Batik tinggi={160} />
      <Link to="/kategori/ramadan" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Ramadan & Raya
      </Link>
      <h1 className="tajuk-halaman">Musim Ramadan</h1>
      <p className="sub-halaman">Sahur, berbuka dan persiapan raya — untuk keluarga yang baru menyambut bayi.</p>

      <StatusMusim />
      <WaktuHariIni />

      <section className="seksyen">
        <div className="seksyen-kepala">
          <h2>Cadangan hari ini</h2>
          <Link to={`/menu?minggu=${m.ramadan}`}>Rancang menu Ramadan</Link>
        </div>
        <div className="senarai-baris">
          {giliran(sahur, 1, hari).map((r) => (
            <BarisResepi key={r.id} r={r} label="Sahur" />
          ))}
          {giliran(juadah, 1, hari).map((r) => (
            <BarisResepi key={r.id} r={r} label="Juadah berbuka" />
          ))}
          {giliran(lauk, 1, hari * 7).map((r) => (
            <BarisResepi key={r.id} r={r} label="Lauk berbuka" />
          ))}
        </div>
      </section>

      <KadPanduan {...PANDUAN_RAYA} />

      <section className="seksyen panduan-isi">
        <h2>Panduan ringkas</h2>

        <details className="kotak-butiran" open>
          <summary>Sahur yang tahan sampai petang</summary>
          <ul>
            <li>
              <strong>Lewatkan sahur</strong> — makan dalam sejam sebelum imsak. "Bersahurlah kamu, kerana pada sahur itu ada keberkatan." (Riwayat Bukhari &
              Muslim)
            </li>
            <li>Pilih karbohidrat lambat: nasi, oat, roti gandum penuh. Tambah protein — telur, ayam, daging, ikan.</li>
            <li>Kurangkan masin dan goreng: cepat dahaga. Elak teh/kopi pekat — air keluar lebih banyak.</li>
            <li>Minum 2 gelas air kosong ketika sahur. Buah berair (tembikai, betik, timun) membantu.</li>
            <li>
              <strong>Jimat tenaga:</strong> masak lauk sahur seperiuk pada hujung minggu (Daging Masak Kicap, rendang), bahagi dalam bekas — waktu sahur
              tinggal panaskan.
            </li>
          </ul>
        </details>

        <details className="kotak-butiran">
          <summary>Berbuka cara sunnah, tak berlebihan</summary>
          <ul>
            <li>
              <strong>Segerakan berbuka</strong> sebaik masuk Maghrib. Rasulullah ﷺ berbuka dengan beberapa biji kurma segar; jika tiada, kurma kering;
              jika tiada, beberapa teguk air. (Riwayat Abu Daud & Tirmizi)
            </li>
            <li>Mula dengan kurma dan air, solat Maghrib, kemudian baru makan nasi — perut tidak terkejut.</li>
            <li>Satu juadah bazar cukup. Lauk utama tetap seperti biasa: nasi, lauk, sayur.</li>
            <li>Minum air sedikit demi sedikit dari berbuka hingga sahur — sasaran 8 gelas.</li>
          </ul>
          <p className="doa">
            <span lang="ar" dir="rtl">
              ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللهُ
            </span>
            <small>"Telah hilang dahaga, telah basah urat-urat, dan telah tetap pahala, insya-Allah." (Riwayat Abu Daud)</small>
          </p>
        </details>

        <details className="kotak-butiran">
          <summary>Ibu menyusu & puasa</summary>
          <p>
            Bayi kita akan berumur kira-kira 7 minggu ketika Ramadan bermula, dan ibu masih menyusu. Islam memberi kelonggaran (rukhsah) kepada ibu menyusu
            yang bimbang akan kesihatan dirinya atau bayinya untuk tidak berpuasa.
          </p>
          <ul>
            <li>
              Menurut mazhab Syafie: jika tidak berpuasa kerana bimbang kesihatan diri, puasa itu diganti (qada). Jika kerana bimbang akan bayi sahaja, qada dan
              juga fidyah. Rujuk ustaz atau pejabat agama untuk keadaan sendiri.
            </li>
            <li>Bayi bawah 6 bulan yang menyusu badan sepenuhnya — bincang dengan doktor atau klinik kesihatan dahulu sebelum berpuasa.</li>
            <li>Jika berpuasa: sahur lengkap (nasi + protein + sayur + 2–3 gelas air), dan 10–12 gelas air antara berbuka dan sahur.</li>
            <li>
              <strong>Berhenti puasa dan dapatkan nasihat</strong> jika ibu pening, sangat letih, air kencing pekat/gelap, atau bayi kurang lampin basah
              (kurang 6 sehari), kurang berak atau lebih rengsa daripada biasa.
            </li>
          </ul>
          <Link to="/kategori/berpantang" className="pautan-dalam">
            Lauk berkhasiat untuk ibu → Ibu Berpantang
          </Link>
        </details>

        <details className="kotak-butiran">
          <summary>Anak-anak & puasa</summary>
          <ul>
            <li>Kanak-kanak belum wajib berpuasa sehingga baligh — puasa mereka latihan, bukan kewajipan.</li>
            <li>
              <strong>Si 5 tahun:</strong> ajak bangun sahur jika dia mahu, dan cuba "puasa separuh hari" (sampai Zohor). Puji usahanya, jangan paksa.
              Beri air dan makanan bila dia minta.
            </li>
            <li>
              <strong>Si 2 tahun:</strong> makan dan minum seperti biasa. Libatkan dia waktu berbuka — hulur kurma kepada ayah, susun cawan.
            </li>
            <li>
              <strong>Bayi:</strong> menyusu seperti biasa mengikut permintaan.
            </li>
            <li>Kurma utuh berbiji bahaya tercekik untuk bawah 4 tahun — buang biji dan potong kecil.</li>
          </ul>
        </details>
      </section>

      <TetapanTarikh />
    </main>
  );
}
