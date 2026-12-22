import type { Resepi } from '../types';
import { KUIH_KUKUS_GORENG } from './kuihKukusGoreng';
import { KUIH_BAKAR_PULUT } from './kuihBakarPulut';
import { KUIH_BERLAUK } from './kuihBerlauk';

/** Fasa 23: Kuih-muih — 32 kuih baharu bercip (kukus, goreng, bakar, pulut, berlauk). */
export const KUIH_23: Resepi[] = [...KUIH_KUKUS_GORENG, ...KUIH_BAKAR_PULUT, ...KUIH_BERLAUK];
