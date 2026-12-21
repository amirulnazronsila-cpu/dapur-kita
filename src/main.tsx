import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import '@fontsource-variable/fraunces/wght.css';
import '@fontsource-variable/fraunces/wght-italic.css';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import './styles.css';
import Utama from './pages/Utama';
import { SemuaKategori, SatuKategori } from './pages/Kategori';
import Resepi from './pages/Resepi';
import MasakMode from './pages/MasakMode';
import Simpanan from './pages/Simpanan';
import Senarai from './pages/Senarai';
import Cari from './pages/Cari';
import PanduanBayi from './pages/PanduanBayi';
import PanduanBerpantang from './pages/PanduanBerpantang';
import Menu from './pages/Menu';
import ResepiKita from './pages/ResepiKita';
import TulisResepi from './pages/TulisResepi';
import Terima from './pages/Terima';
import DataKita from './pages/DataKita';
import Ramadan from './pages/Ramadan';
import Raya from './pages/Raya';
import MasakBorong from './pages/MasakBorong';
import PetiBeku from './pages/PetiBeku';
import Bekal from './pages/Bekal';
import ApaAda from './pages/ApaAda';
import StorDapur from './pages/StorDapur';
import MakananPertama from './pages/MakananPertama';
import AlahanBayi from './pages/AlahanBayi';
import Harga from './pages/Harga';
import Segerak from './pages/Segerak';
import { SemuaTeknik, SatuTeknik } from './pages/Teknik';
import Jurnal from './pages/Jurnal';
import './lib/segerak'; // mula jejak perubahan seawal mungkin
import { titikHarian } from './lib/sandaran';
import { NavBawah } from './components/NavBawah';
import { PemasaLatar } from './components/Pemasa';

// Dikongsi dari app lain (cth. TikTok → Kongsi → Dapur Kita, Android sahaja).
// Pelayar buka "./?tajuk=…&teks=…&url=…"; alih ke borang simpan pautan.
{
  const q = new URLSearchParams(window.location.search);
  if (q.has('teks') || q.has('url') || q.has('tajuk')) {
    const p = new URLSearchParams({ jenis: 'pautan' });
    for (const k of ['tajuk', 'teks', 'url']) if (q.get(k)) p.set(k, q.get(k)!);
    window.history.replaceState(null, '', `${window.location.pathname}#/resepi-kita/baru?${p}`);
  }
}

function Aplikasi() {
  const loc = useLocation();
  const modMasak = loc.pathname.endsWith('/masak');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc.pathname]);
  return (
    <>
      <Routes>
        <Route path="/" element={<Utama />} />
        <Route path="/kategori" element={<SemuaKategori />} />
        <Route path="/kategori/:id" element={<SatuKategori />} />
        <Route path="/resepi/:id" element={<Resepi />} />
        <Route path="/resepi/:id/masak" element={<MasakMode />} />
        <Route path="/simpanan" element={<Simpanan />} />
        <Route path="/senarai" element={<Senarai />} />
        <Route path="/cari" element={<Cari />} />
        <Route path="/panduan-bayi" element={<PanduanBayi />} />
        <Route path="/panduan-berpantang" element={<PanduanBerpantang />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/resepi-kita" element={<ResepiKita />} />
        <Route path="/resepi-kita/baru" element={<TulisResepi />} />
        <Route path="/resepi-kita/:id/sunting" element={<TulisResepi />} />
        <Route path="/terima" element={<Terima />} />
        <Route path="/data-kita" element={<DataKita />} />
        <Route path="/ramadan" element={<Ramadan />} />
        <Route path="/raya" element={<Raya />} />
        <Route path="/masak-borong" element={<MasakBorong />} />
        <Route path="/peti-beku" element={<PetiBeku />} />
        <Route path="/bekal" element={<Bekal />} />
        <Route path="/apa-ada" element={<ApaAda />} />
        <Route path="/stor-dapur" element={<StorDapur />} />
        <Route path="/makanan-pertama" element={<MakananPertama />} />
        <Route path="/alahan-bayi" element={<AlahanBayi />} />
        <Route path="/harga" element={<Harga />} />
        <Route path="/segerak" element={<Segerak />} />
        <Route path="/teknik" element={<SemuaTeknik />} />
        <Route path="/teknik/:id" element={<SatuTeknik />} />
        <Route path="/jurnal" element={<Jurnal />} />
      </Routes>
      <PemasaLatar />
      {!modMasak && <NavBawah />}
    </>
  );
}

// Titik pulih harian, selepas aplikasi siap dibuka.
window.setTimeout(() => void titikHarian(), 4000);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Aplikasi />
    </HashRouter>
  </StrictMode>
);
