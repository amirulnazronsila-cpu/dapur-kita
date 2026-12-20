import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { resepiById } from '../data';
import { Batik } from '../components/Batik';
import { Ikon } from '../components/Ikon';
import { bacaFail, bukaKod, type Pakej } from '../lib/kongsi';
import { gabungFoto, gabungMenu, gabungResepi, gabungSemua, gabungSenarai, statusResepi, type PilihanSemua } from '../lib/gabung';
import { dariKunci, labelMinggu, isninMinggu, namaHari, tarikhPendek, WAKTU_SEMUA } from '../lib/menu';
import { paparMasa } from '../lib/format';
import { namaAsal } from '../lib/resepiSendiri';
import { buatTitik, gabungSandaran, gantiSemua, ringkas, teksRingkas } from '../lib/sandaran';
import { terimaSegerak, type DataSegerak } from '../lib/segerak';

// Pakej dari fail yang dipilih di halaman lain (terlalu besar untuk URL).
let sementara: Pakej | null = null;
export const simpanPakejSementara = (p: Pakej) => {
  sementara = p;
};

const LABEL_STATUS = { baru: 'Baru', 'lebih-baru': 'Versi lebih baru', sama: 'Sudah ada' } as const;

export default function Terima() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const kod = params.get('d');
  const [p, setP] = useState<Pakej | null | undefined>(sementara ?? undefined);
  const [hasil, setHasil] = useState<string[] | null>(null);
  const [sibuk, setSibuk] = useState(false);
  const [caraMenu, setCaraMenu] = useState<'gabung' | 'ganti'>('gabung');
  const [caraPulih, setCaraPulih] = useState<'gabung' | 'ganti'>('gabung');
  const [pilih, setPilih] = useState<PilihanSemua>({ resepi: true, simpanan: true, menu: true, senarai: true, nota: true, foto: true });
  const failRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    sementara = null;
    if (kod) void bukaKod(kod).then(setP);
    else if (p === undefined) setP(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kod]);

  const pilihFail = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (f) setP(await bacaFail(f));
  };

  const terima = async () => {
    if (!p) return;
    setSibuk(true);
    try {
      // Titik pulih dahulu supaya boleh undur jika tersilap terima.
      await buatTitik(p.jenis === 'sandaran' ? 'Sebelum pulih sandaran' : 'Sebelum terima fail', true);
      if (p.jenis === 'segerak') {
        const h = terimaSegerak(p as unknown as DataSegerak);
        setHasil(h.jumlah ? Object.entries(h.ubah).map(([k, n]) => `${n} perubahan · ${k}`) : ['Tiada perubahan baru — telefon ini sudah sama.']);
      } else if (p.jenis === 'sandaran') {
        if (caraPulih === 'ganti') {
          if (!window.confirm('Ganti SEMUA data telefon ini dengan sandaran? (Titik pulih sudah disimpan.)')) return;
          const f = await gantiSemua(p.stor, p.foto);
          setHasil([`Data dipulihkan: ${teksRingkas(ringkas(p.stor))}`, ...(f ? [`${f} foto`] : [])]);
        } else {
          const h = gabungSandaran(p.stor, p.dari);
          const f = await gabungFoto(p.foto, undefined);
          setHasil([
            ...(h.jumlah ? Object.entries(h.ubah).map(([k, n]) => `${n} ditambah / dikemas kini · ${k}`) : ['Tiada data baru dalam sandaran.']),
            ...(f ? [`${f} foto`] : [])
          ]);
        }
      } else if (p.jenis === 'resepi') {
        const n = gabungResepi(p.resepi);
        const f = await gabungFoto(p.foto, p.fotoUtama);
        setHasil([`${n} resepi disimpan`, ...(f ? [`${f} foto`] : [])]);
        if (p.resepi.length === 1) {
          nav(`/resepi/${p.resepi[0].id}`, { replace: true });
          return;
        }
      } else if (p.jenis === 'menu') {
        if (p.resepi?.length) gabungResepi(p.resepi);
        setHasil([`${gabungMenu(p.menu, caraMenu)} hidangan masuk ke menu`]);
      } else if (p.jenis === 'senarai') {
        setHasil([`${gabungSenarai(p.senarai)} barang ditambah ke senarai`]);
      } else if (p.jenis === 'semua') {
        setHasil(await gabungSemua(p, pilih));
      }
    } finally {
      setSibuk(false);
    }
  };

  const kepala = (
    <>
      <Batik tinggi={140} />
      <h1 className="tajuk-halaman">Terima dari pasangan</h1>
    </>
  );

  if (p === undefined) {
    return (
      <main className="halaman">
        {kepala}
        <p className="sub-halaman">Membuka…</p>
      </main>
    );
  }

  if (!p) {
    return (
      <main className="halaman">
        {kepala}
        <p className="sub-halaman">
          {kod ? 'Pautan ini tidak lengkap atau rosak. Minta pasangan hantar sekali lagi, atau hantar sebagai fail.' : 'Pilih fail Dapur Kita yang diterima melalui WhatsApp.'}
        </p>
        <button className="btn btn-pandan penuh" onClick={() => failRef.current?.click()}>
          <Ikon n="terima" size={18} /> Pilih fail
        </button>
        <input ref={failRef} type="file" accept=".json,application/json" className="input-tersorok" onChange={pilihFail} aria-label="Pilih fail Dapur Kita" />
      </main>
    );
  }

  if (hasil) {
    return (
      <main className="halaman">
        {kepala}
        <div className="kotak-berjaya" role="status">
          <Ikon n="tick" size={28} />
          <div>
            <strong>Siap disimpan dalam telefon ini</strong>
            <ul>
              {hasil.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="aksi-baris">
          {p.jenis === 'menu' && (
            <Link to="/menu" className="btn btn-pandan">
              Buka menu
            </Link>
          )}
          {p.jenis === 'senarai' && (
            <Link to="/senarai" className="btn btn-pandan">
              Buka senarai barang
            </Link>
          )}
          {(p.jenis === 'resepi' || p.jenis === 'semua' || p.jenis === 'sandaran') && (
            <Link to="/resepi-kita" className="btn btn-pandan">
              Buka Resepi Kita
            </Link>
          )}
          <Link to="/" className="btn btn-garis">
            Laman utama
          </Link>
        </div>
      </main>
    );
  }

  const dihantar = new Date(p.dibuat);
  return (
    <main className="halaman">
      {kepala}
      <p className="sub-halaman">
        {p.jenis === 'segerak'
          ? `Perubahan dari ${p.dari.nama}, ${tarikhPendek(dihantar)} ${dihantar.getFullYear()}. Yang lebih baru menang — termasuk barang yang dipadam atau ditanda.`
          : p.jenis === 'sandaran'
            ? `Sandaran dari ${p.dari}, ${tarikhPendek(dihantar)} ${dihantar.getFullYear()}.`
            : `Dihantar ${tarikhPendek(dihantar)} ${dihantar.getFullYear()}. Tiada apa-apa di telefon ini akan dipadam — yang baru sahaja ditambah.`}
      </p>

      {p.jenis === 'sandaran' && (
        <>
          <div className="senarai-terima">
            <div className="baris-terima">
              <div>
                <strong>Isi sandaran</strong>
                <small>
                  {teksRingkas(ringkas(p.stor))}
                  {p.foto?.length ? ` · ${p.foto.length} foto` : ''}
                </small>
              </div>
            </div>
          </div>
          <fieldset className="pilih-semua">
            <legend>Cara pulih</legend>
            <label className="suis gelap">
              <input type="radio" name="cara" checked={caraPulih === 'gabung'} onChange={() => setCaraPulih('gabung')} />
              <span>
                Gabung <small>— tambah yang tiada, kekalkan yang lebih baru di telefon ini</small>
              </span>
            </label>
            <label className="suis gelap">
              <input type="radio" name="cara" checked={caraPulih === 'ganti'} onChange={() => setCaraPulih('ganti')} />
              <span>
                Ganti semua <small>— telefon ini jadi sama seperti sandaran</small>
              </span>
            </label>
          </fieldset>
          <p className="nota-kecil">Titik pulih disimpan dahulu, jadi boleh undur di Data Kita.</p>
        </>
      )}

      {p.jenis === 'segerak' && (
        <p className="nota-kecil">Lain kali, lebih mudah: Data Kita → Segerak Telefon → imbas kod QR.</p>
      )}

      {p.jenis === 'resepi' && (
        <div className="senarai-terima">
          {p.resepi.map((r) => {
            const st = statusResepi(r);
            return (
              <div key={r.id} className="baris-terima">
                <div>
                  <strong>{r.nama}</strong>
                  <small>
                    {namaAsal(r.asal)}
                    {r.dariSiapa ? ` · ${r.dariSiapa}` : ''}
                    {r.draf ? ' · pautan video' : ` · ${r.bahan.reduce((n, k) => n + k.bahan.length, 0)} bahan · ${r.langkah.length} langkah`}
                    {r.masa ? ` · ${paparMasa(r.masa)}` : ''}
                  </small>
                </div>
                <span className={`lencana-status ${st}`}>{LABEL_STATUS[st]}</span>
              </div>
            );
          })}
          {p.foto?.length ? <p className="nota-kecil">Termasuk {p.foto.length} foto.</p> : null}
        </div>
      )}

      {p.jenis === 'menu' && (
        <>
          <h2 className="tajuk-kecil">{p.label}</h2>
          <div className="senarai-terima">
            {Object.keys(p.menu)
              .sort()
              .map((k) => {
                const d = dariKunci(k);
                const isi = WAKTU_SEMUA.flatMap((w) => (p.menu[k]?.[w.id] ?? []).map((id) => resepiById(id)?.nama ?? p.resepi?.find((r) => r.id === id)?.nama ?? id));
                if (!isi.length) return null;
                return (
                  <div key={k} className="baris-terima">
                    <div>
                      <strong>
                        {namaHari(d)} {tarikhPendek(d)}
                      </strong>
                      <small>{isi.join(', ')}</small>
                    </div>
                  </div>
                );
              })}
          </div>
          <div className="cip-baris balut" role="group" aria-label="Cara masukkan menu">
            <button className={`cip ${caraMenu === 'gabung' ? 'cip-aktif' : ''}`} aria-pressed={caraMenu === 'gabung'} onClick={() => setCaraMenu('gabung')}>
              Tambah pada menu saya
            </button>
            <button className={`cip ${caraMenu === 'ganti' ? 'cip-aktif' : ''}`} aria-pressed={caraMenu === 'ganti'} onClick={() => setCaraMenu('ganti')}>
              Ganti hari-hari ini
            </button>
          </div>
          <p className="nota-kecil">Minggu {labelMinggu(isninMinggu(dariKunci(Object.keys(p.menu).sort()[0] ?? '2026-01-01')))}</p>
        </>
      )}

      {p.jenis === 'senarai' && (
        <ul className="senarai-terima ringkas">
          {p.senarai.map((x) => (
            <li key={x.id}>{x.teks}</li>
          ))}
        </ul>
      )}

      {p.jenis === 'semua' && (
        <fieldset className="pilih-semua">
          <legend>Pilih apa yang nak dimasukkan</legend>
          {(
            [
              ['resepi', `Resepi kita (${p.resepi.length})`],
              ['simpanan', `Simpanan & sudah cuba (${p.kegemaran.length + p.sudahCuba.length})`],
              ['menu', `Menu (${Object.keys(p.menu).length} hari)`],
              ['senarai', `Senarai barang (${p.senarai.length})`],
              ['nota', `Nota resepi (${Object.keys(p.nota).length})`],
              ['foto', `Foto masakan (${p.foto?.length ?? 0})`]
            ] as [keyof PilihanSemua, string][]
          ).map(([k, label]) => (
            <label key={k} className="suis gelap">
              <input type="checkbox" checked={pilih[k]} onChange={(e) => setPilih((s) => ({ ...s, [k]: e.target.checked }))} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      )}

      <button className="btn btn-pandan btn-besar penuh" onClick={terima} disabled={sibuk}>
        <Ikon n="terima" size={18} /> {sibuk ? 'Menyimpan…' : p.jenis === 'sandaran' ? 'Pulihkan sandaran' : p.jenis === 'segerak' ? 'Segerak telefon ini' : 'Simpan dalam telefon ini'}
      </button>
      <Link to="/" className="btn btn-garis penuh">
        Tak jadi
      </Link>
    </main>
  );
}
