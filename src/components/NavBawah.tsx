import { NavLink } from 'react-router-dom';
import { useSenarai } from '../lib/storage';
import { Ikon, type NamaIkon } from './Ikon';

const ITEM: { to: string; label: string; ikon: NamaIkon }[] = [
  { to: '/', label: 'Utama', ikon: 'rumah' },
  { to: '/kategori', label: 'Kategori', ikon: 'senarai' },
  { to: '/menu', label: 'Menu', ikon: 'kalendar' },
  { to: '/simpanan', label: 'Simpanan', ikon: 'simpan' },
  { to: '/senarai', label: 'Barang', ikon: 'beg' }
];

export function NavBawah() {
  const [senarai] = useSenarai();
  const baki = senarai.filter((s) => !s.siap).length;
  return (
    <nav className="nav-bawah" aria-label="Navigasi utama">
      <div className="nav-dalam">
        {ITEM.map((i) => (
          <NavLink key={i.to} to={i.to} end={i.to === '/'} className="nav-item">
            <span className="nav-ikon">
              <Ikon n={i.ikon} />
              {i.to === '/senarai' && baki > 0 && <span className="nav-bilangan">{baki}</span>}
            </span>
            {i.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
