import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RESEPI, resepiById } from '../data';
import { Batik } from '../components/Batik';
import { Foto } from '../components/Foto';
import { Ikon } from '../components/Ikon';
import { dariKunci, kunci, tarikhPendek, tarikhPenuh } from '../lib/menu';
import {
  ambilSatu,
  cairkanSatu,
  ikutTamat,
  statusItem,
  tahanHari,
  tambahStok,
  teksLagi,
  usePeti,
  type ItemPeti,
  type Tempat
} from '../lib/peti';

function BarisPeti({ x, ubah }: { x: ItemPeti; ubah: (f: (l: ItemPeti[]) => ItemPeti[]) => void }) {
  const r = x.resepi ? resepiById(x.resepi) : undefined;
  const s = statusItem(x);
  return (
    <li className={`baris-peti ${s.jenis}`}>
      {r ? (
        <Link to={`/resepi/${r.id}`} className="peti-foto" aria-label={`Buka resepi ${r.nama}`}>
          <Foto resepi={r} className="baris-foto" />
        </Link>
      ) : (
        <span className="peti-foto peti-foto-kosong" aria-hidden="true">
          <Ikon n={x.tempat === 'beku' ? 'salji' : 'periuk'} size={22} />
        </span>
      )}
      <div className="peti-isi">
        <strong>{x.nama}</strong>
        <small>
          {x.bekas} bekas · {x.dicair ? 'dicairkan' : `masak ${tarikhPendek(dariKunci(x.dibuat))}`} · guna sebelum {tarikhPendek(dariKunci(x.tamat))}
        </small>
        <span className={`pil-status ${s.jenis}`}>{teksLagi(s, x.tempat)}</span>
      </div>
      <div className="peti-aksi">
        <button type="button" className="btn btn-garis kecil" onClick={() => ubah((l) => ambilSatu(l, x.id))} aria-label={`Ambil 1 bekas ${x.nama}`}>
          Ambil 1
        </button>
        {x.tempat === 'beku' && (
          <button type="button" className="btn btn-garis kecil" onClick={() => ubah((l) => cairkanSatu(l, x.id))} aria-label={`Cairkan 1 bekas ${x.nama} dalam peti sejuk`}>
            Cairkan
          </button>
        )}
        <button
          type="button"
          className="btn-bulat kecil-bulat"
          onClick={() => {
            if (confirm(`Buang semua ${x.nama} dari senarai?`)) ubah((l) => l.filter((i) => i.id !== x.id));
          }}
          aria-label={`Buang ${x.nama}`}
        >
          <Ikon n="sampah" size={18} />
        </button>
      </div>
    </li>
  );
}

function TambahManual({ simpan }: { simpan: (b: { nama: string; resepi?: string; bekas: number; tempat: Tempat; dibuat: string; hari: number }) => void }) {
  const [nama, setNama] = useState('');
  const [tempat, setTempat] = useState<Tempat>('beku');
  const [bekas, setBekas] = useState(1);
  const [dibuat, setDibuat] = useState(kunci(new Date()));
  const r = RESEPI.find((x) => x.nama.toLowerCase() === nama.trim().toLowerCase());
  const hari = tahanHari(r, tempat) ?? 3;
  return (
    <form
      className="kotak-tambah-peti"
      onSubmit={(e) => {
        e.preventDefault();
        if (!nama.trim()) return;
        simpan({ nama: r?.nama ?? nama.trim(), resepi: r?.id, bekas, tempat, dibuat, hari });
        setNama('');
        setBekas(1);
      }}
    >
      <label className="medan">
        Apa yang disimpan?
        <input list="senarai-resepi" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Cth. Rendang Daging, nasi lebih, isi ayam…" required />
        <datalist id="senarai-resepi">
          {RESEPI.map((x) => (
            <option key={x.id} value={x.nama} />
          ))}
        </datalist>
      </label>
      <div className="medan-baris">
        <div className="medan">
          Di mana?
          <div className="cip-baris balut">
            {(['beku', 'peti'] as Tempat[]).map((t) => (
              <button key={t} type="button" className={`cip ${tempat === t ? 'cip-aktif' : ''}`} aria-pressed={tempat === t} onClick={() => setTempat(t)}>
                {t === 'beku' ? 'Peti beku' : 'Peti sejuk'}
              </button>
            ))}
          </div>
        </div>
        <div className="medan">
          Bekas
          <div className="stepper kecil">
            <button type="button" className="btn-bulat" onClick={() => setBekas((b) => Math.max(1, b - 1))} aria-label="Kurangkan bekas">
              <Ikon n="tolak" size={16} />
            </button>
            <strong>{bekas}</strong>
            <button type="button" className="btn-bulat" onClick={() => setBekas((b) => Math.min(30, b + 1))} aria-label="Tambah bekas">
              <Ikon n="tambah" size={16} />
            </button>
          </div>
        </div>
      </div>
      <label className="medan">
        Tarikh dimasak
        <input type="date" value={dibuat} max={kunci(new Date())} onChange={(e) => e.target.value && setDibuat(e.target.value)} />
      </label>
      <p className="medan-nota">
        {r ? `Ikut resepi: tahan ${tempat === 'beku' ? `${Math.round(hari / 7)} minggu` : `${hari} hari`}.` : `Anggaran: ${tempat === 'beku' ? '8 minggu' : '3 hari'}.`}
      </p>
      <button type="submit" className="btn btn-kunyit penuh">
        <Ikon n="tambah" size={18} /> Tambah
      </button>
    </form>
  );
}

export default function PetiBeku() {
  const [peti, setPeti] = usePeti();
  const [tambah, setTambah] = useState(false);
  const beku = peti.filter((x) => x.tempat === 'beku').sort(ikutTamat);
  const sejuk = peti.filter((x) => x.tempat === 'peti').sort(ikutTamat);
  const jumlah = (l: ItemPeti[]) => l.reduce((n, x) => n + x.bekas, 0);
  const segera = [...sejuk, ...beku].filter((x) => statusItem(x).jenis !== 'ok');

  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <Link to="/kategori/cepat" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Cepat & Mudah
      </Link>
      <h1 className="tajuk-halaman">Peti Beku Kita</h1>
      <p className="sub-halaman">Apa yang sudah dimasak, berapa bekas, dan bila perlu dimakan. Disimpan dalam telefon ini sahaja.</p>

      <div className="ringkasan-peti" role="status">
        <div>
          <Ikon n="salji" size={22} />
          <strong>{jumlah(beku)}</strong>
          <span>bekas dalam peti beku</span>
        </div>
        <div>
          <Ikon n="periuk" size={22} />
          <strong>{jumlah(sejuk)}</strong>
          <span>bekas dalam peti sejuk</span>
        </div>
      </div>

      {segera.length > 0 && (
        <div className="kotak-amaran" role="note">
          <Ikon n="amaran" />
          <ul>
            {segera.map((x) => (
              <li key={x.id}>
                <strong>{x.nama}</strong> — {teksLagi(statusItem(x), x.tempat).toLowerCase()}
              </li>
            ))}
          </ul>
        </div>
      )}

      {peti.length === 0 && !tambah && (
        <div className="kosong">
          <Ikon n="salji" size={40} />
          <p>Peti beku masih kosong. Masak borong hujung minggu, atau simpan baki lauk dari halaman resepi.</p>
          <Link to="/masak-borong" className="btn btn-pandan">
            Rancang masak borong
          </Link>
        </div>
      )}

      {beku.length > 0 && (
        <section className="seksyen" aria-labelledby="t-beku">
          <div className="seksyen-kepala">
            <h2 id="t-beku">Peti beku</h2>
          </div>
          <ul className="senarai-peti">
            {beku.map((x) => (
              <BarisPeti key={x.id} x={x} ubah={setPeti} />
            ))}
          </ul>
        </section>
      )}
      {sejuk.length > 0 && (
        <section className="seksyen" aria-labelledby="t-sejuk">
          <div className="seksyen-kepala">
            <h2 id="t-sejuk">Peti sejuk</h2>
          </div>
          <ul className="senarai-peti">
            {sejuk.map((x) => (
              <BarisPeti key={x.id} x={x} ubah={setPeti} />
            ))}
          </ul>
        </section>
      )}

      <section className="seksyen">
        {tambah ? (
          <TambahManual simpan={(b) => setPeti((l) => tambahStok(l, b))} />
        ) : (
          <button type="button" className="btn btn-garis penuh" onClick={() => setTambah(true)}>
            <Ikon n="tambah" size={18} /> Tambah barang sendiri
          </button>
        )}
      </section>

      <section className="seksyen">
        <details className="kotak-butiran">
          <summary>Peraturan selamat peti beku</summary>
          <div className="panduan-isi">
            <ul>
              <li><strong>Sejukkan cepat.</strong> Masukkan ke peti dalam 2 jam selepas masak. Bahagi ke bekas cetek supaya cepat sejuk. Nasi: dalam 1 jam.</li>
              <li><strong>Label setiap bekas</strong> dengan nama dan tarikh — semua lauk beku nampak sama selepas sebulan.</li>
              <li><strong>Cairkan dalam peti sejuk</strong> semalaman, bukan atas meja dapur. Tekan "Cairkan" di sini supaya tarikh baharu dikira (guna dalam 2 hari).</li>
              <li><strong>Panaskan sampai mendidih</strong> atau berasap panas di tengah. Panaskan sekali sahaja — cedok sekadar untuk dimakan.</li>
              <li><strong>Jangan bekukan semula</strong> makanan yang sudah dicairkan, kecuali selepas dimasak semula menjadi hidangan lain.</li>
              <li><strong>Suhu:</strong> peti beku −18°C, peti sejuk 4°C atau kurang. Jangan sumbat peti terlalu penuh — udara sejuk perlu bergerak.</li>
              <li><strong>Tarikh peti beku</strong> ialah untuk rasa terbaik; selepas itu tekstur & rasa menurun. Tarikh peti sejuk mesti diikut dengan ketat.</li>
              <li><strong>Untuk anak-anak:</strong> jika berbau masam, berlendir atau berubah warna — buang, walaupun belum tamat tarikh.</li>
            </ul>
            <p className="medan-nota">
              Berdasarkan panduan keselamatan makanan USDA (FoodKeeper). Tempoh adalah anggaran — ikut keadaan peti sendiri.
            </p>
          </div>
        </details>
      </section>
      <p className="medan-nota tengah">Hari ini {tarikhPenuh(new Date())}</p>
    </main>
  );
}
