import { useEffect, useState } from 'react';
import { Lembaran } from './Lembaran';
import { Ikon } from './Ikon';
import { kongsiFail, kongsiTeks, mesejHasil, pautanPakej, salinTeks, type Pakej } from '../lib/kongsi';

/**
 * Lembaran "Kongsi": teks WhatsApp untuk sesiapa sahaja, dan (jika ada pakej)
 * pautan atau fail yang boleh di-import terus ke Dapur Kita di telefon lain.
 */
export function LembaranKongsi({
  tajuk,
  nama,
  teks,
  pakej,
  tutup
}: {
  tajuk: string;
  nama: string;
  teks: () => string;
  /** untukPautan: pakej mesti kecil (tanpa foto). */
  pakej?: (untukPautan: boolean) => Promise<Pakej> | Pakej;
  tutup: () => void;
}) {
  const [mesej, setMesej] = useState('');
  const [sibuk, setSibuk] = useState(false);
  // Sediakan pautan & fail sebaik lembaran dibuka: menu kongsi telefon (terutama iPhone)
  // hanya boleh dibuka terus dari tekanan butang, bukan selepas lama menunggu.
  const [pautan, setPautan] = useState<string | null | undefined>(undefined);
  const [fail, setFail] = useState<Pakej | undefined>(undefined);
  useEffect(() => {
    if (!pakej) return;
    let hidup = true;
    void (async () => {
      try {
        const kecil = await pakej(true);
        const url = await pautanPakej(kecil);
        if (hidup) setPautan(url);
        const besar = await pakej(false);
        if (hidup) setFail(besar);
      } catch {
        if (hidup) setPautan(null);
      }
    })();
    return () => {
      hidup = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const jalan = async (fn: () => Promise<string>) => {
    setSibuk(true);
    try {
      setMesej(await fn());
    } catch {
      setMesej('Tak berjaya. Cuba sekali lagi.');
    } finally {
      setSibuk(false);
    }
  };

  return (
    <Lembaran tajuk={tajuk} tutup={tutup}>
      <div className="pilihan-kongsi">
        <button className="pilihan" disabled={sibuk} onClick={() => jalan(async () => mesejHasil[await kongsiTeks(teks(), nama)])}>
          <span className="pilihan-ikon">
            <Ikon n="mesej" />
          </span>
          <span>
            <strong>Hantar sebagai mesej</strong>
            <small>Teks biasa untuk WhatsApp — sesiapa boleh baca, termasuk mak.</small>
          </span>
        </button>

        {pakej && (
          <>
            <button
              className="pilihan"
              disabled={sibuk || pautan === undefined}
              onClick={() =>
                jalan(async () => {
                  if (!pautan) return 'Terlalu besar untuk pautan — guna "Hantar fail" di bawah.';
                  return mesejHasil[await kongsiTeks(`${nama} — tekan pautan ini untuk simpan dalam Dapur Kita:\n${pautan}`, nama)];
                })
              }
            >
              <span className="pilihan-ikon kunyit">
                <Ikon n="pautan" />
              </span>
              <span>
                <strong>Hantar pautan Dapur Kita{pautan === undefined ? ' …' : ''}</strong>
                <small>Pasangan tekan pautan, dan Dapur Kita di telefonnya terus tanya nak simpan.</small>
              </span>
            </button>
            <button
              className="pilihan"
              disabled={sibuk || !fail}
              onClick={() => fail && jalan(async () => mesejHasil[await kongsiFail(fail, nama, nama)])}
            >
              <span className="pilihan-ikon">
                <Ikon n="fail" />
              </span>
              <span>
                <strong>Hantar fail{!fail ? ' …' : ''}</strong>
                <small>Termasuk foto. Di telefon pasangan: Resepi Kita → Terima fail.</small>
              </span>
            </button>
          </>
        )}

        <button className="pautan-butang" disabled={sibuk} onClick={() => jalan(async () => mesejHasil[await salinTeks(teks())] || 'Tak dapat salin.')}>
          Salin teks sahaja
        </button>
      </div>
      {mesej && (
        <p className="toast" role="status">
          {mesej}
        </p>
      )}
      {pakej && <p className="nota-kecil">Pautan hanya berfungsi jika kedua-dua telefon buka Dapur Kita dari alamat web yang sama.</p>}
    </Lembaran>
  );
}
