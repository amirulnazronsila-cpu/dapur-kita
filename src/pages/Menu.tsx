import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { resepiById } from '../data';
import { Batik } from '../components/Batik';
import { Foto } from '../components/Foto';
import { Ikon } from '../components/Ikon';
import { PemilihResepi } from '../components/Lembaran';
import { LembaranKongsi } from '../components/Kongsi';
import { bungkus, teksMenu } from '../lib/kongsi';
import { bacaResepiSendiri, useResepiSendiri } from '../lib/resepiSendiri';
import { useSenarai, useStored } from '../lib/storage';
import { ringkasResepi, rm, useHargaSendiri } from '../lib/zat';
import type { Resepi } from '../data/types';
import { hariRamadan, useMusim } from '../lib/musim';
import {
  namaWaktu,
  waktuHari,
  bilanganHidangan,
  dariKunci,
  hariMinggu,
  hariPantang,
  isiAutomatik,
  isninMinggu,
  kunci,
  labelMinggu,
  namaHari,
  senaraiDariMenu,
  tambahHari,
  tarikhPendek,
  useMenu,
  type Waktu
} from '../lib/menu';

export default function Menu() {
  const nav = useNavigate();
  const [menu, setMenu] = useMenu();
  const [, setSenarai] = useSenarai();
  const [lahir] = useStored<string>('tarikhLahirBayi', '');
  const [params] = useSearchParams();
  // ?minggu=YYYY-MM-DD → buka minggu yang mengandungi tarikh itu (cth. dari halaman Ramadan)
  const [anjakan, setAnjakan] = useState(() => {
    const t = params.get('minggu');
    if (!t || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return 0;
    return Math.round((isninMinggu(dariKunci(t)).getTime() - isninMinggu(new Date()).getTime()) / (7 * 86400000));
  });
  const [pilih, setPilih] = useState<{ tarikh: string; waktu: Waktu } | null>(null);
  const [mesej, setMesej] = useState('');
  const [kongsi, setKongsi] = useState(false);
  useResepiSendiri();

  const hariIni = new Date();
  const isnin = tambahHari(isninMinggu(hariIni), anjakan * 7);
  const hari = hariMinggu(isnin);
  const kunciHariIni = kunci(hariIni);
  const pantang = hariPantang(lahir, isnin) ?? hariPantang(lahir, tambahHari(isnin, 6)) ?? hariPantang(lahir);
  const [modPantang, setModPantang] = useState(pantang != null);
  const [denganSarapan, setDenganSarapan] = useState(false);
  const jumlah = bilanganHidangan(menu, hari);
  useHargaSendiri();
  const resepiHari = (k: string) =>
    Object.values(menu[k] ?? {})
      .flat()
      .map((id) => resepiById(id as string))
      .filter((x): x is Resepi => !!x);
  const ringkasMinggu = ringkasResepi(hari.flatMap((d) => resepiHari(kunci(d))));
  const hariBerisi = hari.filter((d) => resepiHari(kunci(d)).length).length;
  useMusim();
  const adaRamadan = hari.some((d) => hariRamadan(kunci(d)) != null);

  const ubah = (tarikh: string, waktu: Waktu, fn: (l: string[]) => string[]) =>
    setMenu((m) => ({ ...m, [tarikh]: { ...(m[tarikh] ?? {}), [waktu]: fn(m[tarikh]?.[waktu] ?? []) } }));

  const papar = (t: string) => {
    setMesej(t);
    window.setTimeout(() => setMesej(''), 3500);
  };

  const isi = () => {
    // Hanya isi hari ini dan seterusnya — jangan ubah hari yang sudah lepas
    const akanDatang = hari.filter((d) => kunci(d) >= kunciHariIni);
    if (!akanDatang.length) return papar('Minggu ini sudah berlalu — pilih minggu ini atau minggu depan.');
    setMenu((m) => isiAutomatik(m, akanDatang, { pantang: modPantang, sarapan: denganSarapan }));
    papar('Menu diisi. Tekan × untuk tukar mana-mana hidangan.');
  };

  const kosongkan = () => {
    if (!window.confirm(`Kosongkan semua menu untuk ${labelMinggu(isnin)}?`)) return;
    setMenu((m) => {
      const baru = { ...m };
      hari.forEach((d) => delete baru[kunci(d)]);
      return baru;
    });
  };

  const jana = () => {
    const nama = `Menu ${labelMinggu(isnin)}`;
    const items = senaraiDariMenu(menu, hari, nama);
    setSenarai((s) => [...s.filter((x) => x.resepi !== nama && x.resepi !== 'Semak stok dapur'), ...items]);
    nav('/senarai');
  };

  return (
    <main className="halaman menu">
      <Batik tinggi={160} />
      <h1 className="tajuk-halaman">Menu Mingguan</h1>

      <div className="minggu-nav">
        <button className="btn-bulat" onClick={() => setAnjakan((a) => a - 1)} aria-label="Minggu sebelum">
          <Ikon n="kiri" />
        </button>
        <div className="minggu-label" aria-live="polite">
          <strong>{labelMinggu(isnin)}</strong>
          <small>{anjakan === 0 ? 'Minggu ini' : anjakan === 1 ? 'Minggu depan' : anjakan === -1 ? 'Minggu lepas' : `${anjakan > 0 ? '+' : ''}${anjakan} minggu`}</small>
        </div>
        <button className="btn-bulat" onClick={() => setAnjakan((a) => a + 1)} aria-label="Minggu seterusnya">
          <Ikon n="kanan" />
        </button>
      </div>

      <section className="kotak-isi" aria-label="Isi menu automatik">
        <div>
          <strong>Tak tahu nak masak apa?</strong>
          <p>
            {adaRamadan
              ? 'Hari Ramadan: isi sahur dan berbuka (lauk, sayur, satu juadah & minuman). Hari lain: tengah hari & malam.'
              : 'Isi tengah hari & malam yang kosong dengan resepi berlainan setiap hari.'}
          </p>
        </div>
        <label className="suis">
          <input type="checkbox" checked={modPantang} onChange={(e) => setModPantang(e.target.checked)} />
          <span>
            Utamakan menu berpantang
            {pantang != null && <small> — ibu sedang hari ke-{pantang}</small>}
          </span>
        </label>
        <label className="suis">
          <input type="checkbox" checked={denganSarapan} onChange={(e) => setDenganSarapan(e.target.checked)} />
          <span>Isi sarapan juga</span>
        </label>
        <button className="btn btn-kunyit penuh" onClick={isi}>
          <Ikon n="ulang" size={18} /> Isi menu automatik
        </button>
      </section>

      {mesej && (
        <p className="toast" role="status">
          {mesej}
        </p>
      )}

      <div className="minggu">
        {hari.map((d) => {
          const k = kunci(d);
          const lepas = k < kunciHariIni;
          return (
            <section key={k} className={`hari ${k === kunciHariIni ? 'hari-ini' : ''} ${lepas ? 'lepas' : ''}`} aria-label={`${namaHari(d)} ${tarikhPendek(d)}`}>
              <header className="hari-kepala">
                <span className="hari-nama">{namaHari(d)}</span>
                <span className="hari-tarikh">{tarikhPendek(d)}</span>
                {k === kunciHariIni && <span className="lencana-kini">Hari ini</span>}
                {(() => {
                  const rh = ringkasResepi(resepiHari(k));
                  return rh.n > 0 ? (
                    <span className="hari-ringkas" title="Tenaga seorang (sehidang setiap resepi) · kos bahan seluruh resepi">
                      {rh.semua ? '' : '≥ '}
                      {Math.round(rh.kcal).toLocaleString('ms-MY')} kcal · {rm(rh.kos)}
                    </span>
                  ) : null;
                })()}
              </header>
              {hariRamadan(k) != null && <div className="lencana-ramadan">Ramadan hari ke-{hariRamadan(k)}</div>}
              {waktuHari(k, menu).map((w) => {
                const ids = menu[k]?.[w.id] ?? [];
                return (
                  <div key={w.id} className="slot">
                    <div className="slot-nama">{w.nama}</div>
                    <div className="slot-isi">
                      {ids.map((id, i) => {
                        const r = resepiById(id);
                        if (!r) return null;
                        return (
                          <div key={id + i} className="hidangan">
                            <Link to={`/resepi/${id}`} className="hidangan-pautan">
                              <Foto resepi={r} className="hidangan-foto" />
                              <span>{r.nama}</span>
                            </Link>
                            <button
                              className="hidangan-buang"
                              onClick={() => ubah(k, w.id, (l) => l.filter((_, j) => j !== i))}
                              aria-label={`Buang ${r.nama} dari ${w.nama} ${namaHari(d)}`}
                            >
                              <Ikon n="tutup" size={16} />
                            </button>
                          </div>
                        );
                      })}
                      <button className="slot-tambah" onClick={() => setPilih({ tarikh: k, waktu: w.id })} aria-label={`Tambah untuk ${w.nama} ${namaHari(d)}`}>
                        <Ikon n="tambah" size={16} /> {ids.length ? '' : 'Tambah'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
          );
        })}
      </div>

      <section className="kotak-jana">
        <p>
          <strong>{jumlah} hidangan</strong> dirancang untuk minggu ini.
          {jumlah > 0 && ' Bahan yang sama dicampur dan dijumlahkan; garam, gula, kicap dan sos diasingkan untuk semak stok.'}
        </p>
        {ringkasMinggu.n > 0 && (
          <div className="ringkas-minggu">
            <div>
              <small>Anggaran kos bahan</small>
              <strong>{rm(ringkasMinggu.kos)}</strong>
              <small>seminggu, ikut resepi penuh</small>
            </div>
            <div>
              <small>Purata tenaga seorang</small>
              <strong>{Math.round(ringkasMinggu.kcal / Math.max(1, hariBerisi)).toLocaleString('ms-MY')} kcal</strong>
              <small>sehari ({hariBerisi} hari dirancang)</small>
            </div>
          </div>
        )}
        <button className="btn btn-pandan penuh" onClick={jana} disabled={!jumlah}>
          <Ikon n="beg" size={18} /> Jana senarai barang
        </button>
        {jumlah > 0 && (
          <button className="btn btn-garis penuh" onClick={() => setKongsi(true)}>
            <Ikon n="kongsi" size={18} /> Kongsi menu minggu ini
          </button>
        )}
        {jumlah > 0 && (
          <button className="pautan-butang" onClick={kosongkan}>
            Kosongkan minggu ini
          </button>
        )}
      </section>

      {kongsi && (
        <LembaranKongsi
          tajuk="Kongsi menu"
          nama={`Menu ${labelMinggu(isnin)}`}
          teks={() => teksMenu(menu, hari, labelMinggu(isnin), (id) => resepiById(id)?.nama)}
          pakej={() => {
            const minggu: typeof menu = {};
            for (const d of hari) if (menu[kunci(d)]) minggu[kunci(d)] = menu[kunci(d)];
            const ids = new Set(Object.values(minggu).flatMap((h) => Object.values(h).flat() as string[]));
            return bungkus({
              jenis: 'menu',
              label: `Menu ${labelMinggu(isnin)}`,
              menu: minggu,
              // Resepi kita yang ada dalam menu dihantar sekali supaya pasangan boleh buka
              resepi: bacaResepiSendiri().filter((r) => ids.has(r.id))
            });
          }}
          tutup={() => setKongsi(false)}
        />
      )}

      {pilih && (
        <PemilihResepi
          waktu={pilih.waktu}
          tajuk={`${namaWaktu(pilih.waktu)} · ${namaHari(dariKunci(pilih.tarikh))}`}
          tutup={() => setPilih(null)}
          pilih={(id) => {
            ubah(pilih.tarikh, pilih.waktu, (l) => [...l, id]);
            setPilih(null);
          }}
        />
      )}
    </main>
  );
}
