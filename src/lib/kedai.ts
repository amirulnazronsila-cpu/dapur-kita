// Susun senarai barang ikut bahagian kedai / pasar supaya senang beli sekali jalan.
import type { ItemSenarai } from './storage';

export const BAHAGIAN = [
  'Ayam, daging & ikan',
  'Sayur, rempah segar & buah',
  'Telur, susu & sejuk beku',
  'Barang kering & dapur',
  'Lain-lain'
] as const;
export type Bahagian = (typeof BAHAGIAN)[number];

// Disemak mengikut susunan: pengecualian dahulu (cth. "ikan bilis" ialah barang kering).
const PERATURAN: [RegExp, Bahagian][] = [
  [/\b(serbuk|sos|tepung|santan|kicap|minyak|gula|garam|pes|perencah|cuka)\b|ikan bilis|udang kering|cili kering|ikan masin|kacang (tanah|hijau|merah|dal)|\bdhal\b|\bdal\b|kelapa kering|kerisik|sardin|tuna (tin|dalam tin)|dalam tin|\btin\b|kiub|stok/, 'Barang kering & dapur'],
  [/\b(ayam|daging|lembu|kambing|biri|ikan|udang|sotong|ketam|kerang|lala|siput|hati|tulang|isi paha|dada ayam|kepak|patin|siakap|kembung|tenggiri|salmon|haruan|keli|bebola ikan|fishball|nugget|sosej)\b/, 'Ayam, daging & ikan'],
  [/\b(telur|susu|keju|mentega|butter|marjerin|krim|yogurt|yoghurt|tauhu|tempe|fucuk|kacang soya|pastri|kulit popia|kulit karipap|roti canai beku|sejuk beku|frozen)\b/, 'Telur, susu & sejuk beku'],
  [
    /\b(bawang|halia|lengkuas|serai|kunyit hidup|cili|lada benggala|daun|kentang|lobak|tomato|timun|kubis|sawi|bayam|kangkung|kacang panjang|kacang buncis|buncis|bendi|terung|labu|brokoli|kobis|kailan|salad|cendawan|taugeh|tauge|limau|lemon|pisang|mangga|epal|betik|nanas|tembikai|kelapa|ubi|keledek|jagung|avokado|pucuk|petai|jering|ulam|pegaga|selom|ketumbar daun|daun sup|daun bawang|pandan|asam keping|buah|bunga kantan|kantan|kesum|celery|saderi|zukini|kailan)\b/,
    'Sayur, rempah segar & buah'
  ],
  [
    /\b(beras|pulut|tepung|gula|garam|minyak|kicap|sos|santan|rempah|serbuk|lada|jintan|kayu manis|bunga lawang|pelaga|cengkih|cengkeh|belacan|asam jawa|mi\b|mee|bihun|kuey ?teow|spaghetti|pasta|makaroni|macaroni|roti|cuka|madu|vanila|coklat|koko|agar|sagu|kacang|kismis|kurma|badam|bijan|teh|kopi|marmite|planta|yis|soda|penaik|perisa|pewarna|oat|bijirin|cornflakes|serbuk perasa|stok|mayonis|mayonnaise|kari|perencah|nori|miso|panko|tepung roti)\b/,
    'Barang kering & dapur'
  ]
];

/** Bahagian kedai untuk satu barang ("2 cawan tepung gandum · Nasi lemak" → Barang kering). */
export function bahagianBarang(teks: string): Bahagian {
  const t = teks.toLowerCase().split('·')[0];
  for (const [re, b] of PERATURAN) if (re.test(t)) return b;
  return 'Lain-lain';
}

export function kumpulIkutKedai(items: ItemSenarai[]): [Bahagian, ItemSenarai[]][] {
  const m = new Map<Bahagian, ItemSenarai[]>();
  for (const it of items) {
    const b = bahagianBarang(it.teks);
    m.set(b, [...(m.get(b) ?? []), it]);
  }
  return BAHAGIAN.filter((b) => m.has(b)).map((b) => [b, m.get(b)!]);
}
