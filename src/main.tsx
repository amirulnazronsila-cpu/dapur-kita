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
import { NavBawah } from './components/NavBawah';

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
      </Routes>
      {!modMasak && <NavBawah />}
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Aplikasi />
    </HashRouter>
  </StrictMode>
);
