import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RESEPI } from '../data';
import { ALAHAN, KUMPULAN_MAKANAN, MAKANAN, makananById, peringkatIkutUmur } from '../data/makananPertama';
import { Batik } from '../components/Batik';
import { Ikon } from '../components/Ikon';
import { BarisResepi } from '../components/KadResepi';
import { KadPanduan, PANDUAN_ALAHAN } from '../components/KadPanduan';
import { LembaranCatat } from '../components/CatatMakanan';
import {
  LANGKAH_ALAHAN,
  RASA,
  REAKSI,
  alahanBaruTerkini,
  alahanPerluUlang,
  enamBulan,
  kiraUmur,
  langkahAlahan,
  lahirSah,
  makananBerreaksi,
  statusMakanan,
  tarikhCatatan,
  tarikhPanjang,
  teksBilaLepas,
  teksUmur,
  useCatatan,
  useTarikhLahir,
  type StatusMakanan
} from '../lib/makananPertama';

const SEDIA = [
  'Kerusi tinggi atau kerusi makan yang bayi boleh duduk tegak',
  'Sudu bayi lembut (silikon) dan mangkuk kecil',
  'Acuan ais bertutup untuk bekukan puri dalam bahagian kecil',
  'Bib dan kain lap — makan pertama memang bersepah!',
  'Mentega kacang licin, yogurt asli & telur — untuk kenalkan alahan nanti (semak logo halal)'
];

const TANDA_SEDIA = [
  'Boleh duduk dengan sokongan, kepala tegak stabil',
  'Berminat melihat dan mencapai makanan',
  'Tidak lagi menolak sudu keluar dengan lidah',
  'Boleh bawa tangan atau barang ke mulut'
];

function KadUmurBayi() {
  const [lahir, setLahir] = useTarikhLahir();
  const d = lahirSah(lahir);
  const umur = d ? kiraUmur(d) : null;
  const mula = d ? enamBulan(d) : null;
  const lagi = mula ? Math.ceil((mula.getTime() - Date.now()) / 86400000) : 0;
  const peringkat = umur && umur.bulan >= 6 ? peringkatIkutUmur(umur.bulan) : null;
  const sesuai = peringkat ? RESEPI.filter((r) => r.tekstur === peringkat.id && (r.umurMin ?? 0) <= umur!.bulan).slice(0, 3) : [];

  return (
    <section className="kad-umur" aria-labelledby="umur-tajuk">
      <h2 id="umur-tajuk">Si kecil</h2>
      <label className="medan">
        <span>Tarikh lahir</span>
        <input type="date" value={lahir} max={new Date().toISOString().slice(0, 10)} onChange={(e) => setLahir(e.target.value)} />
      </label>
      {umur && (
        <div className="umur-hasil">
          <p className="umur-besar">{teksUmur(umur)}</p>
          {umur.bulan < 6 ? (
            <>
              <p>
                Susu ibu atau formula <strong>sahaja</strong> buat masa ini. Makanan pertama sekitar{' '}
                <strong>{tarikhPanjang(mula!)}</strong> — lagi {lagi} hari — bila doktor atau klinik setuju bayi sudah sedia.
              </p>
              <details className="kotak-butiran">
                <summary>Tanda bayi sudah sedia & barang untuk disediakan</summary>
                <div className="panduan-isi">
                  <h3 className="sub-tajuk">Tanda sudah sedia (biasanya semua sekali)</h3>
                  <ul className="senarai-tanda">
                    {TANDA_SEDIA.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <h3 className="sub-tajuk">Sediakan awal</h3>
                  <ul className="senarai-tanda">
                    {SEDIA.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </details>
            </>
          ) : (
            <>
              <p>
                Peringkat tekstur: <strong>{peringkat!.nama}</strong> ({peringkat!.umur}). {peringkat!.teks}
              </p>
              {sesuai.length > 0 && (
                <div className="senarai-baris">
                  {sesuai.map((r) => (
                    <BarisResepi key={r.id} r={r} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
      {!umur && <p className="nota-kecil">Masukkan tarikh lahir untuk kiraan umur dan peringkat tekstur.</p>}
    </section>
  );
}

function teksStatus(s: StatusMakanan) {
  if (s.reaksi) return s.reaksi === 'teruk' ? 'Reaksi teruk — jangan beri' : 'Ada tanda alahan';
  if (!s.kali) return 'Belum';
  const rasa = RASA.find((r) => r.id === s.rasa)?.nama.toLowerCase();
  return `${s.kali}× · ${rasa}`;
}

function BarisMakanan({ s, catat }: { s: StatusMakanan; catat: () => void }) {
  const langkah = s.m.alahan ? langkahAlahan(s) : -1;
  return (
    <li className={`baris-makanan ${s.reaksi ? 'reaksi' : s.kali ? 'dicuba' : ''}`}>
      <span className="makanan-tanda" aria-hidden="true">
        {s.reaksi ? <Ikon n="amaran" size={16} /> : s.kali ? <Ikon n="tick" size={16} strokeWidth={3} /> : null}
      </span>
      <div className="makanan-isi">
        <strong>{s.m.nama}</strong>
        <small>
          {teksStatus(s)}
          {s.terakhir && !s.reaksi ? ` · ${teksBilaLepas(s.terakhir)}` : ''}
          {!s.kali && s.m.umurMin > 6 ? ` · dari ${s.m.umurMin} bulan` : ''}
        </small>
        {langkah >= 0 && !s.reaksi && (
          <span className="titik-langkah" aria-label={LANGKAH_ALAHAN[langkah]}>
            {[1, 2, 3].map((n) => (
              <i key={n} className={n <= langkah ? 'on' : ''} />
            ))}
            <em>{LANGKAH_ALAHAN[langkah]}</em>
          </span>
        )}
      </div>
      <button type="button" className="btn btn-garis kecil" onClick={catat} aria-label={`Catat ${s.m.nama}`}>
        Catat
      </button>
    </li>
  );
}

export default function MakananPertamaHalaman() {
  const [log, setLog] = useCatatan();
  const [catat, setCatat] = useState<string | null>(null);
  const [paparan, setPaparan] = useState<'makanan' | 'catatan'>('makanan');
  const [cari, setCari] = useState('');

  const status = MAKANAN.map((m) => statusMakanan(m.id, log));
  const dicuba = status.filter((s) => s.kali > 0).length;
  const alahanKenal = ALAHAN.filter((m) => langkahAlahan(statusMakanan(m.id, log)) >= 1).length;
  const berreaksi = makananBerreaksi(log);
  const ulang = alahanPerluUlang(log);
  const baru = alahanBaruTerkini(log);
  const q = cari.trim().toLowerCase();
  const susunCatatan = [...log].sort((a, b) => b.tarikh.localeCompare(a.tarikh));

  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <Link to="/kategori/bayi-anak" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Bayi & Anak
      </Link>
      <h1 className="tajuk-halaman">Makanan Pertama</h1>
      <p className="sub-halaman">Catat setiap makanan baru si kecil — tarikh, suka atau tidak, dan sebarang reaksi. Disimpan dalam telefon ini sahaja.</p>

      <KadUmurBayi />

      <div className="ringkasan-peti" role="status">
        <div>
          <Ikon n="tick" size={22} />
          <strong>{dicuba}</strong>
          <span>daripada {MAKANAN.length} makanan sudah dicuba</span>
        </div>
        <Link to="/alahan-bayi" className="ringkasan-pautan">
          <Ikon n="amaran" size={22} />
          <strong>
            {alahanKenal}/{ALAHAN.length}
          </strong>
          <span>alahan utama dikenalkan ›</span>
        </Link>
      </div>

      {berreaksi.length > 0 && (
        <div className="kotak-amaran" role="note">
          <Ikon n="amaran" />
          <div>
            <p>
              <strong>Ada tanda alahan:</strong> {berreaksi.map((s) => s.m.nama).join(', ')}.
            </p>
            <p>Jangan beri lagi sehingga berjumpa doktor. Tunjukkan catatan di bawah kepada doktor.</p>
          </div>
        </div>
      )}
      {ulang.length > 0 && (
        <div className="kotak-ingat" role="note">
          <Ikon n="jam" size={20} />
          <div>
            <strong>Beri lagi minggu ini</strong>
            <span>
              {ulang.map((s) => `${s.m.nama} (${teksBilaLepas(s.terakhir!)})`).join(', ')} — alahan yang sudah dikenalkan perlu diberi selalu (kira-kira 2×
              seminggu) supaya badan kekal biasa.
            </span>
          </div>
        </div>
      )}
      {baru.length > 0 && (
        <p className="medan-nota">
          Alahan baru terkini: {baru.map((x) => `${x.m.nama} (${teksBilaLepas(x.pertama!)})`).join(', ')}. Tunggu sehari dua sebelum mula alahan baru yang lain, supaya senang tahu punca jika ada reaksi.
        </p>
      )}

      <KadPanduan {...PANDUAN_ALAHAN} />

      <div className="baris-alat">
        <div className="togol" role="group" aria-label="Paparan">
          <button className={paparan === 'makanan' ? 'aktif' : ''} aria-pressed={paparan === 'makanan'} onClick={() => setPaparan('makanan')}>
            Senarai makanan
          </button>
          <button className={paparan === 'catatan' ? 'aktif' : ''} aria-pressed={paparan === 'catatan'} onClick={() => setPaparan('catatan')}>
            Catatan ({log.length})
          </button>
        </div>
      </div>

      {paparan === 'makanan' ? (
        <>
          <div className="kotak-cari kecil">
            <Ikon n="cari" size={20} />
            <input value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari makanan, cth. pisang" aria-label="Cari makanan" />
          </div>
          {KUMPULAN_MAKANAN.map((k) => {
            const list = status.filter((s) => s.m.kumpulan === k && (!q || s.m.nama.toLowerCase().includes(q)));
            if (!list.length) return null;
            return (
              <section key={k} className="seksyen" aria-labelledby={`k-${k}`}>
                <div className="seksyen-kepala">
                  <h2 id={`k-${k}`}>{k}</h2>
                  <span className="cip-n">
                    {list.filter((s) => s.kali).length}/{list.length}
                  </span>
                </div>
                <ul className="senarai-makanan">
                  {list.map((s) => (
                    <BarisMakanan key={s.m.id} s={s} catat={() => setCatat(s.m.id)} />
                  ))}
                </ul>
              </section>
            );
          })}
        </>
      ) : susunCatatan.length === 0 ? (
        <div className="kosong">
          <Ikon n="pensel" size={40} />
          <p>Belum ada catatan. Tekan "Catat" pada mana-mana makanan selepas si kecil mencubanya.</p>
        </div>
      ) : (
        <ul className="senarai-catatan">
          {susunCatatan.map((c) => {
            const m = makananById(c.makanan);
            return (
              <li key={c.id} className={c.reaksi !== 'tiada' ? `reaksi-${c.reaksi}` : ''}>
                <span className="catatan-tarikh">{tarikhCatatan(c.tarikh)}</span>
                <div>
                  <strong>{m?.nama ?? c.makanan}</strong>
                  <small>
                    {RASA.find((r) => r.id === c.rasa)?.nama} · {REAKSI.find((r) => r.id === c.reaksi)?.nama}
                  </small>
                  {c.nota && <p>{c.nota}</p>}
                </div>
                <button
                  type="button"
                  className="btn-bulat kecil-bulat"
                  aria-label={`Padam catatan ${m?.nama}`}
                  onClick={() => confirm('Padam catatan ini?') && setLog((l) => l.filter((x) => x.id !== c.id))}
                >
                  <Ikon n="sampah" size={16} />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {catat && <LembaranCatat pilihan={[catat]} tutup={() => setCatat(null)} />}
      <p className="nota-kecil">
        Rujukan: WHO (2023) dan KKM — makanan pejal bermula pada 6 bulan; ASCIA (2024) — alahan utama dikenalkan sebelum 12
        bulan dan diberi berterusan. Bukan pengganti nasihat doktor, terutamanya untuk bayi pramatang, ekzema teruk atau alahan.
      </p>
    </main>
  );
}
