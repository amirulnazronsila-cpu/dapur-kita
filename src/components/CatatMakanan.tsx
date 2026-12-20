import { useState } from 'react';
import { Link } from 'react-router-dom';
import { makananById } from '../data/makananPertama';
import {
  RASA,
  REAKSI,
  kunciTarikh,
  langkahAlahan,
  statusMakanan,
  useCatatan,
  type Rasa,
  type Reaksi
} from '../lib/makananPertama';
import { Ikon } from './Ikon';
import { Lembaran } from './Lembaran';

/** Kotak kecemasan — dipapar bila reaksi teruk dipilih, dan di halaman alahan. */
export function KotakKecemasan() {
  return (
    <div className="kotak-kecemasan" role="alert">
      <Ikon n="amaran" size={22} />
      <div>
        <strong>Kecemasan — telefon 999 sekarang</strong>
        <span>Sukar bernafas, bernafas berbunyi, batuk berterusan, bengkak lidah, suara/tangisan serak, pucat & lembik.</span>
        <span>Baringkan bayi atau dukung secara mendatar — jangan dukung tegak. Jika doktor pernah beri pen adrenalina, guna sekarang.</span>
        <a className="btn btn-putih kecil" href="tel:999">
          Telefon 999
        </a>
      </div>
    </div>
  );
}

export function LembaranCatat({ pilihan, awal, tutup }: { pilihan: string[]; awal?: string[]; tutup: () => void }) {
  const [log, setLog] = useCatatan();
  const [dipilih, setDipilih] = useState<string[]>(awal ?? (pilihan.length === 1 ? pilihan : []));
  const [tarikh, setTarikh] = useState(kunciTarikh(new Date()));
  const [rasa, setRasa] = useState<Rasa>('suka');
  const [reaksi, setReaksi] = useState<Reaksi>('tiada');
  const [nota, setNota] = useState('');
  const [siap, setSiap] = useState(false);

  const makanan = pilihan.map((id) => makananById(id)!).filter(Boolean);
  const alahanDipilih = dipilih.map((id) => statusMakanan(id, log)).filter((s) => s.m.alahan);
  const tajuk = pilihan.length === 1 ? `Catat: ${makanan[0]?.nama}` : 'Catat makanan';

  return (
    <Lembaran tajuk={tajuk} tutup={tutup}>
      {siap ? (
        <div className="kosong">
          <Ikon n="tick" size={40} />
          <p>
            Dicatat: {dipilih.map((id) => makananById(id)?.nama).join(', ')}.
            {reaksi !== 'tiada' && ' Jangan beri makanan ini lagi sehingga berjumpa doktor.'}
          </p>
          <div className="aksi-baris">
            <Link to="/makanan-pertama" className="btn btn-pandan">
              Lihat Makanan Pertama
            </Link>
            <button className="btn btn-garis" onClick={tutup}>
              Tutup
            </button>
          </div>
        </div>
      ) : (
        <form
          className="borang-catat"
          onSubmit={(e) => {
            e.preventDefault();
            if (!dipilih.length) return;
            setLog((l) => [
              ...l,
              ...dipilih.map((makanan) => ({ id: crypto.randomUUID(), makanan, tarikh, rasa, reaksi, nota: nota.trim() || undefined }))
            ]);
            setSiap(true);
          }}
        >
          {pilihan.length > 1 && (
            <div className="medan">
              Makanan apa?
              <div className="cip-baris balut">
                {makanan.map((m) => {
                  const on = dipilih.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      className={`cip ${on ? 'cip-aktif' : ''}`}
                      aria-pressed={on}
                      onClick={() => setDipilih((d) => (on ? d.filter((x) => x !== m.id) : [...d, m.id]))}
                    >
                      {m.nama}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {alahanDipilih.length > 0 && (
            <p className="nota-alahan">
              <Ikon n="mentol" size={16} />
              {alahanDipilih
                .map((s) => `${s.m.nama}: ${s.reaksi ? 'pernah ada reaksi — tanya doktor dahulu' : langkahAlahan(s) === 0 ? 'kali pertama, ¼ sudu teh sahaja' : langkahAlahan(s) === 1 ? 'kali kedua, boleh ½ sudu teh' : 'sudah kenal, teruskan 2× seminggu'}`)
                .join(' · ')}
            </p>
          )}

          <label className="medan">
            Tarikh
            <input type="date" value={tarikh} max={kunciTarikh(new Date())} onChange={(e) => e.target.value && setTarikh(e.target.value)} />
          </label>

          <div className="medan">
            Suka tak?
            <div className="cip-baris balut" role="group" aria-label="Rasa">
              {RASA.map((r) => (
                <button key={r.id} type="button" className={`cip ${rasa === r.id ? 'cip-aktif' : ''}`} aria-pressed={rasa === r.id} onClick={() => setRasa(r.id)}>
                  {r.nama}
                </button>
              ))}
            </div>
          </div>

          <div className="medan">
            Ada reaksi alahan?
            <div className="pilihan-reaksi" role="radiogroup" aria-label="Reaksi">
              {REAKSI.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  role="radio"
                  aria-checked={reaksi === r.id}
                  className={`reaksi-${r.id} ${reaksi === r.id ? 'aktif' : ''}`}
                  onClick={() => setReaksi(r.id)}
                >
                  <strong>{r.nama}</strong>
                  <small>{r.ket}</small>
                </button>
              ))}
            </div>
          </div>

          {reaksi === 'teruk' && <KotakKecemasan />}
          {reaksi === 'ringan' && (
            <div className="kotak-amaran" role="note">
              <Ikon n="amaran" />
              <p>
                Berhenti beri makanan ini. Ambil gambar ruam atau bengkak, dan hubungi doktor atau klinik kesihatan. Jika tanda
                bertambah teruk — sukar bernafas, lembik — telefon 999.
              </p>
            </div>
          )}

          <label className="medan">
            Nota (pilihan)
            <textarea rows={2} value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Cth. makan 3 sudu, campur dengan labu" />
          </label>

          <button type="submit" className="btn btn-kunyit btn-besar penuh" disabled={!dipilih.length}>
            <Ikon n="tick" size={20} /> Simpan catatan
          </button>
        </form>
      )}
    </Lembaran>
  );
}
