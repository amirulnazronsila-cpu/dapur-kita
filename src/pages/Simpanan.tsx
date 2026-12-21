import { Link } from 'react-router-dom';
import { semuaResepi } from '../data';
import { useResepiSendiri } from '../lib/resepiSendiri';
import { KadPanduan } from '../components/KadPanduan';
import { useKegemaran, useSudahCuba } from '../lib/storage';
import { KadResepi } from '../components/KadResepi';
import { Ikon } from '../components/Ikon';
import { Batik } from '../components/Batik';
import { GaleriKita } from '../components/FotoKita';

export default function Simpanan() {
  const [fav] = useKegemaran();
  const [cuba] = useSudahCuba();
  const [sendiri] = useResepiSendiri();
  const semua = semuaResepi();
  const disimpan = semua.filter((r) => fav.includes(r.id));
  const dicuba = semua.filter((r) => cuba.includes(r.id));
  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <h1 className="tajuk-halaman">Simpanan</h1>
      <KadPanduan
        ke="/resepi-kita"
        tajuk="Resepi Kita"
        teks={sendiri.length ? `${sendiri.length} resepi mak, TikTok & ciptaan sendiri` : 'Tulis resepi mak atau simpan pautan TikTok'}
        ikon="pensel"
      />
      <KadPanduan ke="/jurnal" tajuk="Jurnal Masak" teks="Sejarah masakan, bintang & reaksi anak-anak" ikon="buku" />
      {disimpan.length ? (
        <div className="grid-kad">
          {disimpan.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      ) : (
        <div className="kosong">
          <Ikon n="hati" size={40} />
          <p>Belum ada resepi disimpan. Tekan ikon hati pada mana-mana resepi untuk simpan di sini.</p>
          <Link to="/kategori" className="btn btn-pandan">
            Lihat resepi
          </Link>
        </div>
      )}
      <GaleriKita />
      {dicuba.length > 0 && (
        <section className="seksyen">
          <div className="seksyen-kepala">
            <h2>Sudah kita cuba ({dicuba.length})</h2>
          </div>
          <div className="grid-kad">
            {dicuba.map((r) => (
              <KadResepi key={r.id} r={r} />
            ))}
          </div>
        </section>
      )}
      <KadPanduan ke="/data-kita" tajuk="Pindah & sandar data" teks="Salin semua ke telefon pasangan atau telefon baru" ikon="kongsi" />
    </main>
  );
}
