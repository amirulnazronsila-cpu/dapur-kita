// Cari calon foto sebenar di Wikimedia Commons (halaman carian HTML) dan buat helaian kenalan.
// Guna: NODE_USE_ENV_PROXY=1 node scripts/cari-foto.mjs <folder-output> [id...]
import sharp from 'sharp';
import { writeFileSync, existsSync, readFileSync } from 'node:fs';

const OUT = process.argv[2];
const HANYA = process.argv.slice(3);
const UA = 'DapurKitaFamilyRecipeApp/0.1 (private, non-commercial)';
export const CARIAN = {
  'nasi-lemak': ['nasi lemak'],
  'ayam-masak-merah': ['ayam masak merah'],
  'rendang-daging': ['rendang daging', 'beef rendang'],
  'asam-pedas-ikan': ['asam pedas ikan', 'asam pedas'],
  'sayur-lemak-labu': ['sayur lemak labu', 'gulai labu', 'masak lemak labu'],
  'nasi-goreng-kampung': ['nasi goreng kampung', 'nasi goreng ikan bilis'],
  'ikan-goreng-kunyit': ['ikan goreng', 'ikan kembung goreng', 'fried fish turmeric'],
  'sup-ayam': ['sup ayam'],
  'sup-ikan-haruan': ['sup ikan', 'clear fish soup', 'sup ikan haruan'],
  'ayam-masak-halia': ['ayam masak halia', 'ginger chicken'],
  'puri-labu': ['pumpkin puree', 'mashed pumpkin', 'baby food puree'],
  'bubur-nasi-ayam-labu': ['bubur ayam', 'chicken porridge'],
  'nuget-ayam': ['homemade chicken nuggets', 'chicken nuggets'],
  'puri-ubi-keledek': ['sweet potato puree', 'mashed sweet potato'],
  'puri-epal': ['apple puree', 'applesauce'],
  'puri-avokado-pisang': ['mashed avocado', 'avocado banana'],
  'bubur-nasi-pertama': ['plain rice porridge', 'congee plain', 'bubur nasi'],
  'bubur-ikan-bayam': ['fish porridge', 'fish congee'],
  'lenyek-kentang-ayam': ['mashed potatoes carrots', 'mashed potato'],
  'pancake-pisang': ['banana pancakes', 'banana oat pancakes'],
  'telur-dadar-sayur': ['telur dadar', 'vegetable omelette'],
  'mi-sup-ayam': ['mee sup ayam', 'chicken noodle soup'],
  'sup-bebola-ayam': ['chicken meatball soup', 'meatball soup'],
  'muffin-pisang': ['banana muffins', 'banana muffin'],
  'sandwich-telur': ['egg mayonnaise sandwich', 'egg salad sandwich'],
  'bihun-goreng-anak': ['bihun goreng', 'fried rice vermicelli'],
  'ayam-goreng-madu': ['honey chicken', 'honey garlic chicken', 'ayam goreng madu'],
  'seri-muka': ['kuih seri muka', 'seri muka', 'kuih salat'],
  'kuih-lapis': ['kuih lapis', 'kue lapis'],
  'onde-onde': ['onde-onde', 'klepon'],
  'kuih-ketayap': ['kuih ketayap', 'kuih dadar', 'dadar gulung'],
  'cucur-udang': ['cucur udang', 'prawn fritters'],
  'bingka-ubi-kayu': ['bingka ubi', 'kuih bingka', 'cassava cake'],
  'karipap-kentang': ['karipap', 'curry puff'],
  'apam-balik': ['apam balik', 'martabak manis', 'terang bulan'],
  'bubur-kacang-hijau': ['bubur kacang hijau', 'mung bean porridge'],
  'pengat-pisang': ['pengat pisang', 'kolak pisang'],
  'sago-gula-melaka': ['sagu gula melaka', 'gula melaka sago', 'sago pudding gula melaka', 'sago pudding'],
  'bubur-cha-cha': ['bubur cha cha', 'bubur caca'],
  'puding-roti': ['bread pudding', 'bread and butter pudding'],
  'kek-batik': ['kek batik', 'chocolate biscuit cake'],
  'ikan-kukus-halia': ['steamed fish ginger', 'ikan kukus', 'steamed fish'],
  'ikan-bakar-kunyit': ['ikan bakar', 'grilled fish turmeric', 'grilled fish'],
  'ikan-masak-kicap-halia': ['ikan masak kicap', 'fish in soy sauce', 'braised fish ginger'],
  'sup-daging-lada-hitam': ['sup daging', 'sup tulang', 'beef soup'],
  'hati-ayam-kicap': ['chicken livers onions', 'sauteed chicken livers', 'hati ayam kecap'],
  'bayam-masak-air': ['sayur bening bayam', 'sayur bening', 'spinach soup'],
  'sawi-tumis-halia': ['sawi tumis', 'stir fried choy sum', 'stir fried greens garlic'],
  'telur-dadar-halia': ['omelette spring onion', 'telur dadar', 'scallion omelette'],
  'bubur-nasi-ikan-halia': ['fish porridge', 'fish congee ginger', 'sliced fish congee'],
  'air-halia-kurma': ['ginger tea', 'air halia', 'ginger drink'],
  'sup-sayur-campur': ['sayur sop', 'sop sayur', 'vegetable soup', 'cabbage carrot soup'],
  'roti-canai': ['roti canai', 'roti prata', 'roti canai dhal'],
  'kuah-dal': ['dal fry', 'yellow dal', 'parippu curry', 'dhal'],
  'kari-ayam-mamak': ['kari ayam', 'malaysian chicken curry', 'chicken curry potato'],
  'kurma-ayam': ['kurma ayam', 'chicken korma', 'korma'],
  'mi-goreng-mamak': ['mee goreng mamak', 'mee goreng', 'mi goreng'],
  'nasi-briyani-ayam': ['nasi briyani', 'chicken biryani', 'biryani'],
  'murtabak-ayam': ['murtabak', 'martabak telur', 'mutabbaq'],
  'thosai': ['thosai', 'dosa chutney', 'plain dosa'],
  'capati': ['chapati', 'chapatti', 'roti chapati'],
  'kari-kepala-ikan': ['fish head curry', 'kari kepala ikan', 'fish curry'],
  'rojak-mamak': ['rojak mamak', 'pasembur', 'mamak rojak'],
  'teh-tarik': ['teh tarik', 'pulled tea'],
  'nasi-ayam-hainan': ['hainanese chicken rice', 'nasi ayam hainan', 'chicken rice'],
  'char-kuey-teow': ['char kuey teow halal', 'char kway teow prawns', 'char kway teow'],
  'kuey-teow-sup-ayam': ['ipoh hor fun', 'chicken hor fun', 'hor fun'],
  'siu-mai-ayam': ['chicken siu mai', 'chicken shumai', 'halal dim sum', 'siu mai'],
  'pau-ayam': ['steamed chicken bun', 'chinese steamed buns', 'baozi'],
  'ayam-kung-pao': ['kung pao chicken', 'gong bao chicken'],
  'sup-wantan': ['chicken wonton soup', 'wonton soup'],
  'nasi-goreng-cina': ['egg fried rice', 'yangzhou fried rice', 'chinese fried rice'],
  'ayam-masam-manis': ['sweet and sour chicken', 'ayam asam manis'],
  'yong-tau-foo': ['yong tau foo', 'yong tau fu'],
  'sayur-campur-sos-tiram': ['stir fried mixed vegetables', 'chop suey vegetables', 'stir-fried broccoli'],
  'telur-tomato': ['tomato egg stir fry', 'stir-fried tomato and scrambled eggs', 'tomato and egg'],
  'cendol': ['cendol', 'chendol'],
  'agar-agar-santan': ['agar-agar gula melaka', 'coconut agar agar', 'agar-agar dessert', 'kuih agar-agar', 'jelly dessert coconut'],
  'tomyam-campur': ['tom yum seafood', 'tom yam', 'tom yum goong'],
  'nasi-goreng-tomyam': ['tom yum fried rice', 'nasi goreng tom yam', 'thai fried rice'],
  'nasi-goreng-pattaya': ['nasi goreng pattaya', 'omelette fried rice', 'omurice'],
  'ayam-paprik': ['ayam paprik', 'chicken paprik', 'thai stir fried chicken vegetables'],
  'kailan-ikan-masin': ['kailan salted fish', 'stir fried kailan', 'gai lan stir fry'],
  'nasi-daging-merah': ['thai red beef rice', 'nasi daging merah', 'khao moo daeng'],
  'telur-bistik': ['telur masak kicap bawang', 'fried eggs soy sauce onion', 'eggs in sweet soy sauce', 'telur mata kerbau kicap', 'egg steak'],
  'ayam-kra-pao': ['pad kra pao', 'phat kaphrao', 'holy basil chicken rice egg'],
  'somtam': ['som tam', 'green papaya salad', 'papaya salad thai'],
  'siakap-stim-limau': ['pla kapong neung manao', 'steamed fish lime', 'steamed sea bass lime thai'],
  'pad-thai-ayam': ['pad thai', 'phat thai', 'pad thai chicken'],
  'pulut-mangga': ['mango sticky rice', 'khao niao mamuang'],
  'laksa-perlis': ['laksa utara', 'laksa kedah', 'laksa perlis'],
  'nasi-daging-kedah': ['nasi daging', 'nasi daging air asam', 'beef rice malaysia'],
  'asam-laksa-penang': ['penang asam laksa', 'assam laksa', 'penang laksa'],
  'rendang-tok': ['rendang tok', 'rendang perak', 'beef rendang dry'],
  'satay-ayam': ['satay kajang', 'chicken satay', 'satay malaysia'],
  'masak-lemak-cili-api': ['masak lemak cili api', 'gulai cili api', 'masak lemak'],
  'ayam-pongteh': ['ayam pongteh', 'pongteh', 'nyonya chicken potato stew'],
  'laksa-johor': ['laksa johor', 'laksa johor spaghetti'],
  'mee-rebus': ['mee rebus', 'mie rebus', 'mee rebus johor'],
  'gulai-tempoyak-patin': ['ikan patin tempoyak', 'gulai tempoyak', 'tempoyak ikan patin'],
  'nasi-dagang': ['nasi dagang', 'nasi dagang terengganu'],
  'nasi-kerabu': ['nasi kerabu', 'nasi kerabu kelantan', 'blue rice'],
  'ayam-percik': ['ayam percik', 'ayam golek', 'grilled chicken coconut sauce'],
  'hinava': ['hinava', 'hinava sabah', 'kinilaw'],
  'laksa-sarawak': ['sarawak laksa', 'laksa sarawak'],
  'ayam-pansuh': ['ayam pansuh', 'pansuh', 'chicken cooked in bamboo'],
  'kentang-goreng': ['french fries', 'chips potato fried', 'pommes frites'],
  'chicken-chop': ['chicken chop', 'chicken chop black pepper sauce', 'grilled chicken chop malaysia'],
  'fish-and-chips': ['fish and chips', 'fish & chips'],
  'spaghetti-bolognese': ['spaghetti bolognese', 'spaghetti alla bolognese'],
  'aglio-olio-udang': ['aglio olio prawn', 'spaghetti aglio e olio', 'spaghetti aglio olio'],
  'carbonara-ayam': ['carbonara chicken creamy', 'spaghetti carbonara chicken', 'fettuccine alfredo chicken'],
  'burger-daging': ['homemade beef burger', 'hamburger homemade', 'cheeseburger'],
  'sup-cendawan': ['cream of mushroom soup', 'mushroom soup'],
  'mac-and-cheese': ['macaroni and cheese', 'mac and cheese baked'],
  'lamb-chop': ['lamb chops', 'grilled lamb chops', 'lamb chop'],
  'ayam-teriyaki': ['chicken teriyaki', 'teriyaki chicken'],
  'ayam-katsu-kari': ['katsu curry', 'chicken katsu curry', 'katsukare'],
  'oyakodon': ['oyakodon', 'oyako-don'],
  'gyudon': ['gyudon', 'gyūdon', 'beef bowl japanese'],
  'ramen-ayam': ['chicken ramen', 'shoyu ramen', 'tori paitan ramen'],
  'tamagoyaki': ['tamagoyaki', 'dashimaki tamago'],
  'onigiri-tuna': ['onigiri', 'tuna mayo onigiri', 'rice ball nori'],
  'sup-miso': ['miso soup', 'misoshiru'],
  'ebi-tempura': ['ebi tempura', 'shrimp tempura', 'prawn tempura'],
  'yakisoba-ayam': ['yakisoba', 'yaki soba'],
  'chawanmushi': ['chawanmushi', 'chawan mushi'],
  // Fasa 11: Ramadan & Raya
  'oat-kurma-semalaman': ['overnight oats dates', 'overnight oats', 'oatmeal with dates'],
  'telur-masak-kicap': ['telur kicap', 'semur telur', 'telur pindang', 'boiled eggs in sweet soy sauce'],
  'daging-masak-kicap': ['daging masak kicap', 'semur daging', 'beef in sweet soy sauce'],
  'milkshake-kurma': ['date shake', 'susu kurma', 'banana smoothie', 'date smoothie'],
  'bubur-lambuk': ['bubur lambuk'],
  'popia-goreng': ['popiah goreng', 'fried spring rolls', 'lumpia goreng'],
  'roti-john': ['roti john'],
  'tepung-pelita': ['tepung pelita', 'kuih tepung pelita'],
  'kuih-koci': ['kuih koci', 'kue koci'],
  'sirap-bandung': ['air bandung', 'sirap bandung', 'bandung drink'],
  'air-mata-kucing': ['air mata kucing drink', 'longan tea', 'cheng tng', 'longan iced drink'],
  'nasi-impit': ['nasi impit', 'lontong rice cake', 'ketupat nasi'],
  'kuah-kacang': ['kuah kacang', 'peanut sauce ketupat', 'satay peanut sauce'],
  'lontong': ['lontong', 'lontong sayur', 'lontong lodeh'],
  'rendang-ayam': ['rendang ayam', 'chicken rendang'],
  'serunding-daging': ['serunding daging', 'serundeng', 'serunding'],
  'nasi-minyak': ['nasi minyak', 'nasi tomato', 'ghee rice'],
  'sambal-goreng-jawa': ['sambal goreng', 'kering tempe', 'tempe goreng sambal', 'sambal goreng ati kentang'],
  'tart-nenas': ['pineapple tart', 'tart nenas', 'nastar'],
  'biskut-semperit': ['kue semprit', 'semprit cookies', 'butter cookies piped', 'spritz cookies'],
  'cornflakes-madu': ['honey cornflake', 'cornflake crunch', 'cornflakes madu', 'kuih raya cornflakes'],
  'almond-london': ['almond london', 'almond london cookies'],
  'biskut-makmur': ['biskut makmur', 'kuih makmur', 'ghee cookies'],
  'gulai-kawah': ['gulai kawah', 'gulai daging', 'kari daging kenduri'],
  'sup-tulang': ['sup tulang', 'sup tulang merah', 'beef bone soup'],
  'daging-bakar-air-asam': ['daging bakar', 'grilled beef air asam', 'beef barbecue malaysia'],
  // Fasa 12: Cepat & Mudah
  'kangkung-goreng-belacan': ['kangkung belacan', 'stir fried water spinach', 'kangkung goreng'],
  'sardin-tumis-bawang': ['sardine sambal', 'sardines tomato sauce onion', 'canned sardines dish'],
  'tauhu-goreng-kicap': ['tahu kecap', 'fried tofu soy sauce', 'tauhu goreng'],
  'mi-kuah-telur': ['noodle soup egg', 'mie kuah telur', 'egg noodle soup vegetables'],
  'ayam-kicap-cepat': ['ayam masak kicap', 'ayam kecap', 'chicken in sweet soy sauce'],
  'makaroni-sup-ayam': ['macaroni soup', 'sop makaroni', 'chicken macaroni soup'],
  'spageti-satu-periuk': ['one pot spaghetti', 'spaghetti tomato chicken', 'spaghetti with tomato sauce'],
  'ayam-kentang-kicap': ['semur ayam kentang', 'chicken potato soy sauce', 'ayam semur'],
  'nasi-ayam-periuk-nasi': ['chicken rice', 'nasi ayam', 'hainanese chicken rice home'],
  'nasi-tomato-periuk-nasi': ['nasi tomato', 'tomato rice', 'nasi tomato ayam masak merah'],
  'bubur-ayam-periuk-nasi': ['bubur ayam', 'chicken congee', 'chicken porridge'],
  'kek-pisang-periuk-nasi': ['banana cake', 'banana bread', 'bolu pisang'],
  'ayam-goreng-berempah-af': ['ayam goreng berempah', 'ayam goreng', 'fried chicken malaysia'],
  'kepak-ayam-madu': ['honey chicken wings', 'glazed chicken wings', 'chicken wings'],
  'kentang-wedges-af': ['potato wedges', 'baked potato wedges'],
  'ayam-popcorn-af': ['popcorn chicken', 'chicken bites breaded'],
  'jejari-ikan-af': ['fish fingers', 'fish sticks', 'breaded fish'],
  'rempah-asas-beku': ['shallot paste', 'blended shallots garlic', 'bumbu dasar', 'shallots garlic ginger'],
  'sambal-tumis-balang': ['sambal tumis', 'sambal chili paste', 'sambal jar'],
  'bebola-daging-beku': ['meatballs', 'beef meatballs', 'bakso daging'],
  'ayam-perap-beku': ['marinated chicken', 'raw marinated chicken', 'chicken marinade'],
  'stok-ayam-asas': ['chicken stock', 'chicken broth pot', 'bone broth'],
  'roti-pizza-mini': ['bread pizza', 'pizza toast', 'toast pizza'],
  'wrap-ayam': ['chicken wrap', 'tortilla wrap chicken', 'pinwheel sandwich'],
  'cekodok-pisang': ['cekodok pisang', 'jemput-jemput', 'banana fritters', 'kuih kodok'],
  // Fasa 14: Makanan Pertama bayi
  'puri-labu-telur': ['pumpkin puree baby', 'pumpkin puree', 'hard boiled egg mashed'],
  'bubur-oat-kacang': ['oatmeal peanut butter banana', 'peanut butter oatmeal', 'oatmeal banana'],
  'lenyek-ikan-kentang': ['salmon mashed potato', 'fish mashed potato', 'fish pie mash'],
  'yogurt-pisang': ['yogurt banana', 'banana yogurt bowl', 'plain yogurt bowl'],
  'tauhu-bayam-lenyek': ['silken tofu', 'steamed silken tofu', 'tofu spinach'],
  'bubur-daging-lobak': ['beef congee', 'beef rice porridge', 'congee carrot'],
  'bubur-udang-labu': ['shrimp congee', 'prawn porridge', 'pumpkin congee'],
  'jejari-sayur-kukus': ['steamed vegetables broccoli carrot', 'steamed carrot sticks', 'baby led weaning vegetables'],
  'roti-telur-jari': ['french toast sticks', 'french toast fingers', 'eggy bread'],
  // Fasa 15: Arab, Indonesia, Korea
  'nasi-mandy-ayam': ['chicken mandi', 'mandi rice chicken', 'nasi arab ayam'],
  'kabsah-daging': ['kabsa', 'kabsa meat', 'kabsa rice'],
  'shawarma-ayam': ['chicken shawarma wrap', 'chicken shawarma', 'shawarma sandwich'],
  'hummus': ['hummus', 'hummus olive oil', 'hummus plate'],
  'falafel': ['falafel', 'falafel plate', 'falafel balls'],
  'shorbat-adas': ['lentil soup', 'red lentil soup', 'shorbat adas'],
  'rendang-padang': ['rendang padang', 'beef rendang', 'rendang'],
  'ayam-penyet': ['ayam penyet', 'ayam penyet sambal', 'ayam goreng penyet'],
  'soto-ayam': ['soto ayam', 'soto ayam lamongan', 'soto'],
  'bakso-daging': ['bakso', 'bakso sapi', 'bakso soup'],
  'gado-gado': ['gado-gado', 'gado gado', 'gado-gado peanut sauce'],
  'telur-balado': ['telur balado', 'balado egg', 'egg balado'],
  'ayam-goreng-korea': ['yangnyeom chicken', 'korean fried chicken', 'yangnyeom-tongdak'],
  'bulgogi-daging': ['bulgogi', 'beef bulgogi', 'bulgogi korean'],
  'bibimbap': ['bibimbap', 'dolsot bibimbap', 'bibimbap egg'],
  'japchae': ['japchae', 'japchae noodles', 'jabchae'],
  'tteokbokki': ['tteokbokki', 'tteok-bokki', 'topokki'],
  'kimchi-jjigae-daging': ['kimchi jjigae', 'kimchi stew', 'kimchi-jjigae'],
  // Fasa 18: Minuman
  'kopi-o-kopitiam': ['kopi o', 'black coffee malaysia kopitiam', 'kopitiam coffee'],
  'kopi-susu-kopitiam': ['kopi susu', 'kopitiam coffee condensed milk', 'white coffee ipoh'],
  'kopi-ais': ['kopi ais', 'iced coffee malaysia', 'iced coffee milk'],
  'cham-kopi-teh': ['yuenyang', 'yuanyang coffee tea', 'kopi cham'],
  'kopi-dalgona': ['dalgona coffee', 'whipped coffee'],
  'latte-ais-rumah': ['iced latte', 'iced coffee latte glass'],
  'teh-o-ais-limau': ['teh o ais limau', 'iced lemon tea', 'lemon iced tea glass'],
  'teh-halia': ['teh halia', 'ginger milk tea', 'masala chai cup'],
  'teh-c-special': ['teh c peng special', 'three layer tea', 'teh c special sarawak'],
  'teh-susu-thai': ['thai iced tea', 'cha yen', 'thai tea'],
  'teh-hijau-madu-limau': ['iced green tea lemon', 'iced green tea', 'green tea glass ice'],
  'jus-tembikai': ['watermelon juice', 'watermelon drink glass'],
  'jus-oren-segar': ['fresh orange juice', 'orange juice glass'],
  'jus-epal-hijau': ['green apple juice', 'apple cucumber juice', 'green juice glass'],
  'jus-mangga': ['mango juice', 'mango juice glass'],
  'jus-jambu-batu': ['guava juice', 'pink guava juice'],
  'jus-lobak-susu': ['carrot milk', 'carrot juice milk', 'carrot juice glass'],
  'jus-nanas-pudina': ['pineapple juice', 'pineapple mint juice', 'pineapple juice glass'],
  'smoothie-pisang-oat': ['banana oat smoothie', 'banana smoothie', 'banana milkshake'],
  'lassi-mangga': ['mango lassi', 'lassi'],
  'jus-avokado-coklat': ['es alpukat', 'jus alpukat', 'avocado juice chocolate', 'avocado shake'],
  'milkshake-strawberi': ['strawberry milkshake', 'strawberry milk shake glass'],
  'smoothie-betik-pisang': ['papaya smoothie', 'papaya juice', 'papaya milkshake'],
  'air-limau-asam-boi': ['calamansi juice', 'limau ais', 'lime juice sour plum', 'calamansi drink'],
  'air-barli-limau': ['lemon barley water', 'barley tea glass', 'chinese barley drink', 'barley water'],
  'air-soya-pandan': ['soy milk glass', 'soybean milk', 'soy milk drink'],
  'air-jagung': ['corn juice', 'corn milk', 'sweet corn drink'],
  'cincau-susu-soya': ['grass jelly soy milk', 'soya cincau', 'grass jelly drink'],
  'air-kelapa-selasih': ['coconut water glass', 'young coconut drink', 'coconut juice'],
  'sirap-selasih-ais': ['basil seed drink', 'sabja drink', 'falooda seeds drink', 'air sirap'],
  'milo-ais-dinosaur': ['milo dinosaur', 'milo ais', 'iced milo'],
  'coklat-panas': ['hot chocolate', 'hot cocoa mug'],
  'susu-kunyit-madu': ['turmeric milk glass', 'haldi doodh', 'golden milk drink', 'turmeric latte'],
  // Fasa 19: Teknik Asas
  'teknik-pisau': ['chopping vegetables cutting board', 'knife cutting board vegetables', 'diced vegetables cutting board'],
  'teknik-bawang': ['sliced shallots', 'sliced onions cutting board', 'chopped onion knife'],
  'teknik-kisar-rempah': ['chili paste', 'spice paste blender', 'sambal paste', 'mortar pestle chili'],
  'teknik-pecah-minyak': ['sambal tumis', 'cooking sambal wok', 'rendang paste cooking', 'chili paste wok'],
  'teknik-santan': ['coconut milk curry pot', 'pouring coconut milk', 'coconut milk bowl'],
  'teknik-nasi': ['washing rice', 'cooked rice pot', 'rice cooker rice'],
  'teknik-siang-ikan': ['cleaning fish knife', 'scaling fish', 'gutting fish'],
  'teknik-potong-ayam': ['raw chicken cutting board', 'raw chicken drumsticks', 'raw chicken thighs'],
  'teknik-goreng': ['deep frying wok', 'deep frying chicken oil', 'frying wok oil'],
  'teknik-perap': ['marinated chicken', 'marinating chicken', 'marinated chicken turmeric'],
  'teknik-rebus-telur': ['boiled eggs halved', 'soft boiled egg', 'boiled eggs'],
  'teknik-kukus': ['bamboo steamer', 'steaming fish', 'steamer pot food'],
  'teknik-stok': ['chicken stock pot', 'making chicken stock', 'bone broth pot'],
  'teknik-uli-doh': ['kneading dough', 'kneading dough hands', 'bread dough kneading'],
  'teknik-sukat': ['measuring cups spoons', 'measuring spoons', 'kitchen scale flour'],
  'teknik-simpan': ['food storage containers refrigerator', 'refrigerator food', 'leftovers containers fridge'],
};
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
async function ambil(url) {
  for (let cuba = 0; cuba < 5; cuba++) {
    await tidur(1200 + cuba * 8000);
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.ok) return r;
    console.error('cuba lagi', r.status, String(url).slice(0, 90));
  }
  throw new Error('gagal ' + url);
}

const FAIL = `${OUT}/calon.json`;
const semua = existsSync(FAIL) ? JSON.parse(readFileSync(FAIL, 'utf8')) : {};
for (const [id, qs] of Object.entries(CARIAN)) {
  if (HANYA.length ? !HANYA.includes(id) : semua[id]?.length) continue;
  const calon = [];
  for (const q of qs) {
    if (calon.length >= 8) break;
    const u = `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(q)}&title=Special:Search&ns6=1&fulltext=1&limit=40`;
    let html = '';
    for (let k = 0; k < 5; k++) {
      html = await (await ambil(u)).text();
      if (!html.includes('too busy')) break;
      console.error('carian sibuk, tunggu', q);
      await tidur(20000);
    }
    const m = html.matchAll(/thumb\.wikimedia\.org\/wikipedia\/commons\/thumb\/([0-9a-f])\/([0-9a-f]{2})\/([^/"?]+)\//g);
    for (const [, a, ab, nama] of m) {
      if (!/\.(jpe?g)$/i.test(nama) || calon.some((c) => c.nama === nama)) continue;
      calon.push({ nama, thumb: `https://thumb.wikimedia.org/wikipedia/commons/thumb/${a}/${ab}/${nama}/330px-${nama}`, asal: `https://upload.wikimedia.org/wikipedia/commons/${a}/${ab}/${nama}`, fail: 'File:' + decodeURIComponent(nama).replace(/_/g, ' ') });
      if (calon.length >= 8) break;
    }
  }
  const tiles = [];
  for (const [i, c] of calon.entries()) {
    try {
      const buf = Buffer.from(await (await ambil(c.thumb)).arrayBuffer());
      const meta = await sharp(buf).metadata();
      c.w = meta.width; c.h = meta.height;
      const img = await sharp(buf).rotate().resize(300, 225, { fit: 'cover' }).toBuffer();
      const label = Buffer.from(`<svg width="300" height="225"><rect width="44" height="34" fill="#000"/><text x="10" y="25" font-size="22" fill="#fff" font-family="sans-serif">${i}</text></svg>`);
      tiles.push({ input: await sharp(img).composite([{ input: label }]).toBuffer(), left: (i % 4) * 304, top: Math.floor(i / 4) * 229 });
    } catch (e) { console.error(id, i, e.message); }
  }
  semua[id] = calon;
  if (tiles.length) await sharp({ create: { width: 1212, height: 454, channels: 3, background: '#fff' } }).composite(tiles).jpeg({ quality: 72 }).toFile(`${OUT}/${id}.jpg`);
  console.log(id, calon.length, calon.map((c) => c.nama.slice(0, 50)).join(' | '));
  writeFileSync(FAIL, JSON.stringify(semua, null, 2));
}
