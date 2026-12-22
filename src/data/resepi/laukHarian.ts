import type { Resepi } from '../types';
import { LAUK_DARAT_IKAN } from './laukDaratIkan';
import { LAUK_LAUT_SUP } from './laukLautSup';
import { LAUK_SAYUR_TELUR } from './laukSayurTelur';

/** Fasa 22A: Lauk Harian Melayu — disusun ikut cip (ayam, daging, ikan, udang, sotong, ketam, sup, sayur, telur). */
export const LAUK_HARIAN: Resepi[] = [...LAUK_DARAT_IKAN, ...LAUK_LAUT_SUP, ...LAUK_SAYUR_TELUR];
