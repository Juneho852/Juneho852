/* Dinner Helper — recipe content.
 * Prototype data: 9 original recipes in English, Bahasa Indonesia and Filipino.
 * Translations are a first draft and must be reviewed by native speakers (PRD §7).
 * "Photos" are emoji placeholders until real ingredient photography exists (PRD §6.6).
 */

// Ingredient forms (how the ingredient is cut or prepared).
const FORMS = {
  beaten:   { en: 'Beaten', id: 'Dikocok', tl: 'Binati' },
  wedges:   { en: 'Cut in wedges', id: 'Potong juring', tl: 'Hiniwa nang pa-wedge' },
  chopped:  { en: 'Chopped', id: 'Diiris kecil', tl: 'Tinadtad' },
  minced:   { en: 'Minced', id: 'Dicincang halus', tl: 'Tinadtad nang pino' },
  sliced:   { en: 'Sliced', id: 'Diiris tipis', tl: 'Hiniwa nang manipis' },
  crushed:  { en: 'Crushed', id: 'Dimemarkan', tl: 'Pinitpit' },
  strips:   { en: 'Thin strips', id: 'Potong tipis memanjang', tl: 'Manipis at pahaba' },
  cubes:    { en: 'Cubes, 2 cm', id: 'Potong dadu 2 cm', tl: 'Kuwadrado, 2 cm' },
  smallcubes: { en: 'Small cubes', id: 'Potong dadu kecil', tl: 'Maliliit na kuwadrado' },
  whole:    { en: 'Whole, cleaned', id: 'Utuh, sudah dibersihkan', tl: 'Buo, nilinis na' },
  florets:  { en: 'Small florets', id: 'Potong kuntum kecil', tl: 'Maliliit na piraso' },
  pieces:   { en: 'Cut in pieces', id: 'Potong-potong', tl: 'Hiniwa-hiwa' },
  dayold:   { en: 'Cooked, 1 day old, cold', id: 'Nasi kemarin, dingin', tl: 'Bahaw, malamig' },
  leaves:   { en: 'Leaves only', id: 'Daunnya saja', tl: 'Dahon lang' },
  thinslices: { en: 'Thin slices', id: 'Iris tipis', tl: 'Manipis na hiwa' },
  bitesize: { en: 'Bite-size pieces', id: 'Potong sesuai suapan', tl: 'Kasinlaki ng isang subo' }
};

/* Ingredient catalogue.
 * e: placeholder "photo" (emoji)  n: name  m: local market name where it differs
 * s: market section  pcg: grams per piece/clove (for metric display)
 * flags: allergen / dietary flags  noList: leave off the shopping list
 */
const ING = {
  egg:        { e: '🥚', n: { en: 'Egg', id: 'Telur', tl: 'Itlog' }, s: 'dairy', pcg: 55, flags: ['egg'] },
  tomato:     { e: '🍅', n: { en: 'Tomato', id: 'Tomat', tl: 'Kamatis' }, s: 'veg', pcg: 120 },
  springonion:{ e: '🌱', n: { en: 'Spring onion', id: 'Daun bawang', tl: 'Dahon ng sibuyas' }, m: { en: 'Scallion', tl: 'Sibuyas dahon' }, s: 'veg' },
  garlic:     { e: '🧄', n: { en: 'Garlic', id: 'Bawang putih', tl: 'Bawang' }, s: 'veg', pcg: 5 },
  ginger:     { e: '🫚', n: { en: 'Ginger', id: 'Jahe', tl: 'Luya' }, s: 'veg' },
  onion:      { e: '🧅', n: { en: 'Onion', id: 'Bawang bombay', tl: 'Sibuyas' }, s: 'veg', pcg: 150 },
  shallot:    { e: '🧅', n: { en: 'Shallot', id: 'Bawang merah', tl: 'Sibuyas Tagalog' }, m: { en: 'Small red onion' }, s: 'veg', pcg: 10 },
  chickenpieces: { e: '🍗', n: { en: 'Chicken pieces', id: 'Ayam potong', tl: 'Manok (hiniwa)' }, m: { en: 'Thigh and drumstick, with bone', id: 'Paha ayam dengan tulang', tl: 'Hita at pakpak, may buto' }, s: 'meat' },
  chickenthigh:  { e: '🍗', n: { en: 'Chicken thigh fillet', id: 'Fillet paha ayam', tl: 'Hita ng manok (walang buto)' }, s: 'meat' },
  fish:       { e: '🐟', n: { en: 'Whole white fish', id: 'Ikan utuh', tl: 'Buong isda' }, m: { en: 'Grouper, sea bass or tilapia', id: 'Ikan kakap atau nila', tl: 'Lapu-lapu o tilapia' }, s: 'seafood', flags: ['seafood'] },
  tofu:       { e: '⬜', n: { en: 'Soft tofu', id: 'Tahu sutra', tl: 'Malambot na tokwa' }, m: { en: 'Silken or soft tofu', tl: 'Tofu (malambot)' }, s: 'dairy' },
  mincedpork: { e: '🥩', n: { en: 'Minced pork', id: 'Daging babi cincang', tl: 'Giniling na baboy' }, s: 'meat', flags: ['pork'] },
  beef:       { e: '🥩', n: { en: 'Beef for stir-fry', id: 'Daging sapi untuk tumis', tl: 'Karne ng baka (pang-gisa)' }, m: { en: 'Flank steak' }, s: 'meat', flags: ['beef'] },
  broccoli:   { e: '🥦', n: { en: 'Broccoli', id: 'Brokoli', tl: 'Brokoli' }, s: 'veg' },
  carrot:     { e: '🥕', n: { en: 'Carrot', id: 'Wortel', tl: 'Karot' }, s: 'veg', pcg: 100 },
  potato:     { e: '🥔', n: { en: 'Potato', id: 'Kentang', tl: 'Patatas' }, s: 'veg', pcg: 150 },
  cabbage:    { e: '🥬', n: { en: 'Cabbage', id: 'Kol', tl: 'Repolyo' }, m: { id: 'Kubis' }, s: 'veg' },
  papaya:     { e: '🍈', n: { en: 'Green papaya', id: 'Pepaya muda', tl: 'Hilaw na papaya' }, s: 'veg' },
  malunggay:  { e: '🌿', n: { en: 'Moringa leaves', id: 'Daun kelor', tl: 'Dahon ng malunggay' }, s: 'veg' },
  celery:     { e: '🌿', n: { en: 'Chinese celery', id: 'Daun seledri', tl: 'Kintsay' }, s: 'veg' },
  soysauce:   { e: '🫙', n: { en: 'Light soy sauce', id: 'Kecap asin', tl: 'Toyo' }, s: 'dry', flags: ['gluten'] },
  sweetsoy:   { e: '🫙', n: { en: 'Sweet soy sauce', id: 'Kecap manis', tl: 'Matamis na toyo' }, m: { en: 'Kecap manis' }, s: 'dry', flags: ['gluten'] },
  oystersauce:{ e: '🦪', n: { en: 'Oyster sauce', id: 'Saus tiram', tl: 'Oyster sauce' }, s: 'dry', flags: ['shellfish', 'seafood', 'gluten'] },
  fishsauce:  { e: '🫙', n: { en: 'Fish sauce', id: 'Kecap ikan', tl: 'Patis' }, s: 'dry', flags: ['seafood'] },
  beanpaste:  { e: '🌶️', n: { en: 'Chili bean paste', id: 'Saus cabai kacang', tl: 'Chili bean paste' }, m: { en: 'Doubanjiang', id: 'Doubanjiang' }, s: 'dry', flags: ['gluten', 'spicy'] },
  vinegar:    { e: '🍶', n: { en: 'Vinegar', id: 'Cuka', tl: 'Suka' }, m: { en: 'Cane or white vinegar', tl: 'Sukang Iloko o sukang puti' }, s: 'dry' },
  bayleaf:    { e: '🍃', n: { en: 'Dried bay leaves', id: 'Daun laurel kering', tl: 'Dahon ng laurel' }, s: 'dry', pcg: 0.2 },
  peppercorn: { e: '⚫', n: { en: 'Black peppercorns', id: 'Merica hitam butiran', tl: 'Pamintang buo' }, s: 'dry' },
  pepper:     { e: '⚫', n: { en: 'Ground white pepper', id: 'Merica bubuk', tl: 'Durog na paminta' }, s: 'dry' },
  salt:       { e: '🧂', n: { en: 'Salt', id: 'Garam', tl: 'Asin' }, s: 'dry' },
  sugar:      { e: '🍬', n: { en: 'Sugar', id: 'Gula pasir', tl: 'Asukal' }, s: 'dry' },
  oil:        { e: '🛢️', n: { en: 'Cooking oil', id: 'Minyak goreng', tl: 'Mantika' }, s: 'dry' },
  sesameoil:  { e: '🫙', n: { en: 'Sesame oil', id: 'Minyak wijen', tl: 'Sesame oil' }, s: 'dry' },
  cornstarch: { e: '🌽', n: { en: 'Cornstarch', id: 'Tepung maizena', tl: 'Gawgaw' }, s: 'dry' },
  rice:       { e: '🍚', n: { en: 'Cooked rice', id: 'Nasi putih', tl: 'Kanin' }, s: 'dry' },
  corn:       { e: '🌽', n: { en: 'Sweet corn', id: 'Jagung manis', tl: 'Matamis na mais' }, s: 'veg', pcg: 200 },
  spinach:    { e: '🥬', n: { en: 'Spinach', id: 'Bayam', tl: 'Spinach' }, m: { tl: 'Alugbati o spinach' }, s: 'veg' },
  mushroom:   { e: '🍄', n: { en: 'Button mushrooms', id: 'Jamur kancing', tl: 'Kabute' }, s: 'veg' },
  rawrice:    { e: '🍚', n: { en: 'Uncooked rice', id: 'Beras', tl: 'Bigas' }, s: 'dry' },
  mincedchicken: { e: '🍗', n: { en: 'Minced chicken', id: 'Ayam cincang', tl: 'Giniling na manok' }, s: 'meat' },
  pasta:      { e: '🍝', n: { en: 'Short pasta', id: 'Pasta pendek', tl: 'Pasta' }, m: { en: 'Penne or macaroni', id: 'Makaroni', tl: 'Macaroni' }, s: 'dry', flags: ['gluten'] },
  wings:      { e: '🍗', n: { en: 'Chicken wings', id: 'Sayap ayam', tl: 'Pakpak ng manok' }, s: 'meat' },
  honey:      { e: '🍯', n: { en: 'Honey', id: 'Madu', tl: 'Pulot' }, s: 'dry' },
  lemon:      { e: '🍋', n: { en: 'Lemon', id: 'Lemon', tl: 'Lemon' }, m: { tl: 'Dayap o lemon', id: 'Jeruk lemon' }, s: 'veg', pcg: 80 },
  chestnut:   { e: '🌰', n: { en: 'Peeled chestnuts', id: 'Kastanye kupas', tl: 'Kastanyas (binalatan)' }, s: 'dry' },
  pumpkin:    { e: '🎃', n: { en: 'Pumpkin', id: 'Labu kuning', tl: 'Kalabasa' }, s: 'veg' },
  ribs:       { e: '🥩', n: { en: 'Pork ribs', id: 'Iga babi', tl: 'Tadyang ng baboy' }, m: { en: 'Cut in 4 cm pieces' }, s: 'meat', flags: ['pork'] },
  sesame:     { e: '⚪', n: { en: 'White sesame seeds', id: 'Wijen putih', tl: 'Puting linga' }, s: 'dry' },
  milk:       { e: '🥛', n: { en: 'Milk', id: 'Susu cair', tl: 'Gatas' }, s: 'dairy', flags: ['dairy'] },
  noodles:    { e: '🍜', n: { en: 'Rice vermicelli', id: 'Bihun', tl: 'Bihon' }, s: 'dry' },
  udon:       { e: '🍜', n: { en: 'Udon noodles', id: 'Mi udon', tl: 'Udon' }, s: 'dry', flags: ['gluten'] },
  fuzzymelon: { e: '🥒', n: { en: 'Fuzzy melon', id: 'Beligo kecil', tl: 'Fuzzy melon' }, m: { en: 'Jit gua, hairy gourd', id: 'Labu siam jepang', tl: 'Upo (similar)' }, s: 'veg' },
  leanpork:   { e: '🥩', n: { en: 'Lean pork', id: 'Daging babi tanpa lemak', tl: 'Lean na baboy' }, s: 'meat', flags: ['pork'] },
  snowfungus: { e: '🤍', n: { en: 'Snow fungus', id: 'Jamur salju', tl: 'Snow fungus' }, m: { en: 'Dried, soaked 30 minutes' }, s: 'dry' },
  apple:      { e: '🍎', n: { en: 'Apple', id: 'Apel', tl: 'Mansanas' }, s: 'veg', pcg: 180 },
  reddate:    { e: '🔴', n: { en: 'Red dates', id: 'Angco merah', tl: 'Pulang jujube' }, m: { en: 'Jujube' }, s: 'dry' },
  soymilk:    { e: '🥛', n: { en: 'Unsweetened soy milk', id: 'Susu kedelai tawar', tl: 'Gatas ng soya (walang asukal)' }, s: 'dairy' },
  coconutwater:{ e: '🥥', n: { en: 'Coconut water', id: 'Air kelapa', tl: 'Buko juice' }, s: 'dry' },
  lemonjuice: { e: '🍋', n: { en: 'Lemon', id: 'Lemon', tl: 'Lemon' }, s: 'veg', pcg: 80 },
  water:      { e: '💧', n: { en: 'Water', id: 'Air', tl: 'Tubig' }, s: 'dry', noList: true }
};

/* Recipes.
 * base: servings the quantities are written for.
 * ing: { k: catalogue key, q: quantity, u: g | ml | tbsp | tsp | pc | clove, f: form key, opt: optional, sub: substitute }
 * steps: { t: text, timer: seconds }  — one action per step, max 8 steps.
 */
const RECIPES = [
  {
    id: 'tomato-egg',
    name: { en: 'Tomato and egg stir-fry', id: 'Tumis telur tomat', tl: 'Ginisang kamatis at itlog' },
    cuisine: 'chinese', main: 'egg', time: 15, level: 'easy', base: 4,
    tags: ['quick', 'lunchbox'], equipment: ['wok'], hero: ['🍅', '🥚'], color: '#FDE2D0',
    ing: [
      { k: 'egg', q: 4, u: 'pc', f: 'beaten' },
      { k: 'tomato', q: 3, u: 'pc', f: 'wedges' },
      { k: 'garlic', q: 2, u: 'clove', f: 'minced' },
      { k: 'springonion', q: 20, u: 'g', f: 'chopped', opt: true },
      { k: 'oil', q: 2, u: 'tbsp' },
      { k: 'water', q: 60, u: 'ml' },
      { k: 'sugar', q: 1, u: 'tsp' },
      { k: 'salt', q: 0.5, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Beat the eggs with half of the salt.', id: 'Kocok telur dengan setengah garam.', tl: 'Batihin ang itlog kasama ang kalahati ng asin.' } },
      { t: { en: 'Heat half of the oil in the wok on high heat.', id: 'Panaskan setengah minyak di wajan dengan api besar.', tl: 'Painitin ang kalahati ng mantika sa kawali sa malakas na apoy.' } },
      { t: { en: 'Pour in the eggs. Stir slowly for 1 minute. Take them out.', id: 'Masukkan telur. Aduk pelan 1 menit. Angkat.', tl: 'Ibuhos ang itlog. Haluin nang dahan-dahan nang 1 minuto. Hanguin.' }, timer: 60 },
      { t: { en: 'Add the rest of the oil. Fry the garlic for 30 seconds.', id: 'Tambahkan sisa minyak. Tumis bawang putih 30 detik.', tl: 'Idagdag ang natitirang mantika. Igisa ang bawang nang 30 segundo.' }, timer: 30 },
      { t: { en: 'Add the tomato and water. Cook for 3 minutes until soft.', id: 'Masukkan tomat dan air. Masak 3 menit sampai lembut.', tl: 'Ilagay ang kamatis at tubig. Lutuin nang 3 minuto hanggang lumambot.' }, timer: 180 },
      { t: { en: 'Add the sugar and the rest of the salt.', id: 'Tambahkan gula dan sisa garam.', tl: 'Idagdag ang asukal at natitirang asin.' } },
      { t: { en: 'Put the eggs back in. Stir gently for 30 seconds.', id: 'Masukkan lagi telur. Aduk pelan 30 detik.', tl: 'Ibalik ang itlog. Haluin nang marahan nang 30 segundo.' }, timer: 30 },
      { t: { en: 'Sprinkle the spring onion. Serve with rice.', id: 'Taburi daun bawang. Sajikan dengan nasi.', tl: 'Budburan ng dahon ng sibuyas. Ihain kasama ng kanin.' } }
    ]
  },
  {
    id: 'chicken-adobo',
    name: { en: 'Chicken adobo', id: 'Ayam adobo', tl: 'Adobong manok' },
    cuisine: 'filipino', main: 'chicken', time: 50, level: 'easy', base: 4,
    tags: ['onepot'], equipment: ['pot'], hero: ['🍗', '🧄'], color: '#E9D8C4',
    ing: [
      { k: 'chickenpieces', q: 1000, u: 'g', f: 'pieces' },
      { k: 'garlic', q: 8, u: 'clove', f: 'crushed' },
      { k: 'soysauce', q: 80, u: 'ml' },
      { k: 'vinegar', q: 80, u: 'ml' },
      { k: 'water', q: 250, u: 'ml' },
      { k: 'bayleaf', q: 3, u: 'pc' },
      { k: 'peppercorn', q: 1, u: 'tsp' },
      { k: 'sugar', q: 1, u: 'tbsp', opt: true }
    ],
    steps: [
      { t: { en: 'Put the chicken, soy sauce and garlic in a pot. Leave for 15 minutes.', id: 'Masukkan ayam, kecap asin, dan bawang putih ke panci. Diamkan 15 menit.', tl: 'Ilagay ang manok, toyo at bawang sa kaldero. Hayaan nang 15 minuto.' }, timer: 900 },
      { t: { en: 'Add the water, bay leaves and peppercorns.', id: 'Tambahkan air, daun laurel, dan merica butiran.', tl: 'Idagdag ang tubig, dahon ng laurel at pamintang buo.' } },
      { t: { en: 'Boil, then lower the heat. Cover and cook for 20 minutes.', id: 'Didihkan, lalu kecilkan api. Tutup dan masak 20 menit.', tl: 'Pakuluan, saka hinaan ang apoy. Takpan at lutuin nang 20 minuto.' }, timer: 1200 },
      { t: { en: 'Add the vinegar. Do not stir. Cook for 5 minutes.', id: 'Tambahkan cuka. Jangan diaduk. Masak 5 menit.', tl: 'Idagdag ang suka. Huwag haluin. Lutuin nang 5 minuto.' }, timer: 300 },
      { t: { en: 'Stir. Cook without the lid for 10 minutes until the sauce is thick.', id: 'Aduk. Masak tanpa tutup 10 menit sampai kuah kental.', tl: 'Haluin. Lutuin nang walang takip nang 10 minuto hanggang lumapot ang sarsa.' }, timer: 600 },
      { t: { en: 'Taste. Add the sugar if it is too sour.', id: 'Cicipi. Tambahkan gula jika terlalu asam.', tl: 'Tikman. Idagdag ang asukal kung masyadong maasim.' } },
      { t: { en: 'Serve hot with rice.', id: 'Sajikan hangat dengan nasi.', tl: 'Ihain nang mainit kasama ng kanin.' } }
    ]
  },
  {
    id: 'sayur-sop',
    name: { en: 'Chicken vegetable soup', id: 'Sayur sop ayam', tl: 'Sopas na manok at gulay' },
    cuisine: 'indonesian', main: 'chicken', time: 35, level: 'easy', base: 4,
    tags: ['soup', 'onepot'], equipment: ['pot'], hero: ['🥕', '🍲'], color: '#FCEFC7',
    ing: [
      { k: 'chickenthigh', q: 300, u: 'g', f: 'bitesize' },
      { k: 'carrot', q: 2, u: 'pc', f: 'sliced' },
      { k: 'potato', q: 2, u: 'pc', f: 'cubes' },
      { k: 'cabbage', q: 200, u: 'g', f: 'pieces' },
      { k: 'garlic', q: 3, u: 'clove', f: 'minced' },
      { k: 'shallot', q: 4, u: 'pc', f: 'sliced' },
      { k: 'celery', q: 10, u: 'g', f: 'chopped', opt: true },
      { k: 'springonion', q: 20, u: 'g', f: 'chopped' },
      { k: 'water', q: 1500, u: 'ml' },
      { k: 'oil', q: 1, u: 'tbsp' },
      { k: 'salt', q: 1.5, u: 'tsp' },
      { k: 'pepper', q: 0.5, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Fry the garlic and shallot in the oil for 1 minute.', id: 'Tumis bawang putih dan bawang merah dengan minyak selama 1 menit.', tl: 'Igisa ang bawang at sibuyas Tagalog sa mantika nang 1 minuto.' }, timer: 60 },
      { t: { en: 'Add the water and chicken. Boil for 10 minutes.', id: 'Masukkan air dan ayam. Rebus 10 menit.', tl: 'Idagdag ang tubig at manok. Pakuluan nang 10 minuto.' }, timer: 600 },
      { t: { en: 'Take off the foam from the top with a spoon.', id: 'Buang busa di atas kuah dengan sendok.', tl: 'Alisin ang bula sa ibabaw gamit ang kutsara.' } },
      { t: { en: 'Add the carrot and potato. Cook for 8 minutes.', id: 'Masukkan wortel dan kentang. Masak 8 menit.', tl: 'Idagdag ang karot at patatas. Lutuin nang 8 minuto.' }, timer: 480 },
      { t: { en: 'Add the cabbage. Cook for 3 minutes.', id: 'Masukkan kol. Masak 3 menit.', tl: 'Idagdag ang repolyo. Lutuin nang 3 minuto.' }, timer: 180 },
      { t: { en: 'Add the salt and pepper. Taste.', id: 'Tambahkan garam dan merica. Cicipi.', tl: 'Idagdag ang asin at paminta. Tikman.' } },
      { t: { en: 'Add the celery and spring onion. Turn off the heat.', id: 'Masukkan seledri dan daun bawang. Matikan api.', tl: 'Ilagay ang kintsay at dahon ng sibuyas. Patayin ang apoy.' } },
      { t: { en: 'Serve hot with rice.', id: 'Sajikan hangat dengan nasi.', tl: 'Ihain nang mainit kasama ng kanin.' } }
    ]
  },
  {
    id: 'steamed-fish',
    name: { en: 'Steamed fish with ginger', id: 'Ikan kukus jahe', tl: 'Steamed na isda na may luya' },
    cuisine: 'chinese', main: 'fish', time: 25, level: 'easy', base: 4,
    tags: ['quick'], equipment: ['wok', 'steamer'], hero: ['🐟', '🫚'], color: '#D6EAF2',
    ing: [
      { k: 'fish', q: 600, u: 'g', f: 'whole' },
      { k: 'ginger', q: 30, u: 'g', f: 'strips' },
      { k: 'springonion', q: 30, u: 'g', f: 'strips' },
      { k: 'soysauce', q: 3, u: 'tbsp' },
      { k: 'sugar', q: 1, u: 'tsp' },
      { k: 'water', q: 2, u: 'tbsp' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Put half of the ginger on a plate. Put the fish on top.', id: 'Taruh setengah jahe di piring. Letakkan ikan di atasnya.', tl: 'Ilagay ang kalahati ng luya sa plato. Ipatong ang isda.' } },
      { t: { en: 'Boil water in the wok under a steaming rack.', id: 'Didihkan air di wajan dengan rak kukusan.', tl: 'Pakuluan ang tubig sa kawali na may patungan ng pang-steam.' } },
      { t: { en: 'Steam the fish with the lid on for 10 minutes.', id: 'Kukus ikan dengan tutup selama 10 menit.', tl: 'I-steam ang isda nang nakatakip nang 10 minuto.' }, timer: 600 },
      { t: { en: 'Pour away the water on the plate.', id: 'Buang air yang ada di piring.', tl: 'Itapon ang tubig sa plato.' } },
      { t: { en: 'Put the rest of the ginger and the spring onion on the fish.', id: 'Taruh sisa jahe dan daun bawang di atas ikan.', tl: 'Ilagay ang natitirang luya at dahon ng sibuyas sa isda.' } },
      { t: { en: 'Heat the oil until very hot. Pour it on the fish carefully.', id: 'Panaskan minyak sampai sangat panas. Siram ke ikan dengan hati-hati.', tl: 'Painitin ang mantika hanggang napakainit. Ibuhos nang maingat sa isda.' } },
      { t: { en: 'Mix the soy sauce, sugar and water. Pour it over the fish.', id: 'Campur kecap asin, gula, dan air. Siram ke ikan.', tl: 'Paghaluin ang toyo, asukal at tubig. Ibuhos sa isda.' } },
      { t: { en: 'Serve right away with rice.', id: 'Sajikan segera dengan nasi.', tl: 'Ihain agad kasama ng kanin.' } }
    ]
  },
  {
    id: 'tinola',
    name: { en: 'Chicken ginger soup', id: 'Sup ayam jahe (tinola)', tl: 'Tinolang manok' },
    cuisine: 'filipino', main: 'chicken', time: 45, level: 'easy', base: 4,
    tags: ['soup', 'onepot'], equipment: ['pot'], hero: ['🍗', '🌿'], color: '#E3F0D3',
    ing: [
      { k: 'chickenpieces', q: 800, u: 'g', f: 'pieces' },
      { k: 'ginger', q: 40, u: 'g', f: 'strips' },
      { k: 'onion', q: 1, u: 'pc', f: 'sliced' },
      { k: 'garlic', q: 4, u: 'clove', f: 'crushed' },
      { k: 'papaya', q: 400, u: 'g', f: 'wedges', sub: { en: 'Chayote', id: 'Labu siam', tl: 'Sayote' } },
      { k: 'malunggay', q: 30, u: 'g', f: 'leaves', opt: true, sub: { en: 'Spinach', id: 'Bayam', tl: 'Spinach o dahon ng sili' } },
      { k: 'fishsauce', q: 2, u: 'tbsp', sub: { en: 'Salt, 1 teaspoon', id: 'Garam, 1 sdt', tl: 'Asin, 1 kutsarita' } },
      { k: 'water', q: 1500, u: 'ml' },
      { k: 'oil', q: 1, u: 'tbsp' },
      { k: 'pepper', q: 0.5, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Heat the oil. Fry the garlic, onion and ginger for 2 minutes.', id: 'Panaskan minyak. Tumis bawang putih, bawang bombay, dan jahe 2 menit.', tl: 'Painitin ang mantika. Igisa ang bawang, sibuyas at luya nang 2 minuto.' }, timer: 120 },
      { t: { en: 'Add the chicken. Cook for 5 minutes until white outside.', id: 'Masukkan ayam. Masak 5 menit sampai bagian luar putih.', tl: 'Idagdag ang manok. Lutuin nang 5 minuto hanggang pumuti ang labas.' }, timer: 300 },
      { t: { en: 'Add the fish sauce. Stir for 1 minute.', id: 'Tambahkan kecap ikan. Aduk 1 menit.', tl: 'Idagdag ang patis. Haluin nang 1 minuto.' }, timer: 60 },
      { t: { en: 'Add the water. Boil, then cover and cook on low heat for 20 minutes.', id: 'Tuang air. Didihkan, lalu tutup dan masak api kecil 20 menit.', tl: 'Ibuhos ang tubig. Pakuluan, saka takpan at lutuin sa mahinang apoy nang 20 minuto.' }, timer: 1200 },
      { t: { en: 'Add the papaya. Cook for 7 minutes until soft.', id: 'Masukkan pepaya muda. Masak 7 menit sampai lembut.', tl: 'Idagdag ang papaya. Lutuin nang 7 minuto hanggang lumambot.' }, timer: 420 },
      { t: { en: 'Add the pepper. Taste.', id: 'Tambahkan merica. Cicipi.', tl: 'Idagdag ang paminta. Tikman.' } },
      { t: { en: 'Add the moringa leaves. Turn off the heat after 1 minute.', id: 'Masukkan daun kelor. Matikan api setelah 1 menit.', tl: 'Ilagay ang dahon ng malunggay. Patayin ang apoy pagkalipas ng 1 minuto.' }, timer: 60 },
      { t: { en: 'Serve hot with rice.', id: 'Sajikan hangat dengan nasi.', tl: 'Ihain nang mainit kasama ng kanin.' } }
    ]
  },
  {
    id: 'nasi-goreng',
    name: { en: 'Chicken fried rice', id: 'Nasi goreng ayam', tl: 'Sinangag na may manok' },
    cuisine: 'indonesian', main: 'chicken', time: 20, level: 'easy', base: 4,
    tags: ['quick', 'lunchbox', 'onepot'], equipment: ['wok'], hero: ['🍚', '🍳'], color: '#F7DDB0',
    ing: [
      { k: 'rice', q: 800, u: 'g', f: 'dayold' },
      { k: 'egg', q: 2, u: 'pc', f: 'beaten' },
      { k: 'chickenthigh', q: 150, u: 'g', f: 'smallcubes' },
      { k: 'shallot', q: 4, u: 'pc', f: 'sliced' },
      { k: 'garlic', q: 3, u: 'clove', f: 'minced' },
      { k: 'sweetsoy', q: 2, u: 'tbsp' },
      { k: 'soysauce', q: 1, u: 'tsp' },
      { k: 'salt', q: 0.5, u: 'tsp' },
      { k: 'oil', q: 2, u: 'tbsp' },
      { k: 'springonion', q: 20, u: 'g', f: 'chopped' }
    ],
    steps: [
      { t: { en: 'Heat the oil. Fry the shallot and garlic for 1 minute.', id: 'Panaskan minyak. Tumis bawang merah dan bawang putih 1 menit.', tl: 'Painitin ang mantika. Igisa ang sibuyas Tagalog at bawang nang 1 minuto.' }, timer: 60 },
      { t: { en: 'Add the chicken. Fry for 4 minutes until cooked.', id: 'Masukkan ayam. Tumis 4 menit sampai matang.', tl: 'Idagdag ang manok. Igisa nang 4 minuto hanggang maluto.' }, timer: 240 },
      { t: { en: 'Push everything to the side. Scramble the eggs in the empty space.', id: 'Geser semua ke pinggir. Orak-arik telur di tempat kosong.', tl: 'Itulak lahat sa gilid. Lutuin ang binating itlog sa bakanteng puwesto.' } },
      { t: { en: 'Add the rice. Break up any lumps.', id: 'Masukkan nasi. Hancurkan nasi yang menggumpal.', tl: 'Idagdag ang kanin. Durugin ang mga buo-buong kanin.' } },
      { t: { en: 'Add the sweet soy sauce, soy sauce and salt.', id: 'Tambahkan kecap manis, kecap asin, dan garam.', tl: 'Idagdag ang matamis na toyo, toyo at asin.' } },
      { t: { en: 'Stir-fry on high heat for 3 minutes.', id: 'Aduk di api besar selama 3 menit.', tl: 'Haluin sa malakas na apoy nang 3 minuto.' }, timer: 180 },
      { t: { en: 'Add the spring onion. Mix well.', id: 'Masukkan daun bawang. Aduk rata.', tl: 'Idagdag ang dahon ng sibuyas. Haluing mabuti.' } },
      { t: { en: 'For a lunchbox, let it cool for 10 minutes before closing the box.', id: 'Untuk bekal, dinginkan 10 menit sebelum kotak ditutup.', tl: 'Para sa baon, palamigin nang 10 minuto bago isara ang lalagyan.' }, timer: 600 }
    ]
  },
  {
    id: 'beef-broccoli',
    name: { en: 'Beef and broccoli', id: 'Tumis sapi brokoli', tl: 'Baka at brokoli' },
    cuisine: 'chinese', main: 'beef', time: 25, level: 'medium', base: 4,
    tags: ['quick'], equipment: ['wok', 'pot'], hero: ['🥩', '🥦'], color: '#DCE8D5',
    ing: [
      { k: 'beef', q: 400, u: 'g', f: 'thinslices' },
      { k: 'broccoli', q: 400, u: 'g', f: 'florets' },
      { k: 'garlic', q: 3, u: 'clove', f: 'minced' },
      { k: 'oystersauce', q: 2, u: 'tbsp', sub: { en: 'Vegetarian mushroom stir-fry sauce', id: 'Saus jamur vegetarian', tl: 'Vegetarian mushroom sauce' } },
      { k: 'soysauce', q: 1, u: 'tbsp' },
      { k: 'cornstarch', q: 1, u: 'tbsp' },
      { k: 'water', q: 100, u: 'ml' },
      { k: 'oil', q: 2, u: 'tbsp' },
      { k: 'sesameoil', q: 1, u: 'tsp', opt: true }
    ],
    steps: [
      { t: { en: 'Mix the beef with the cornstarch and soy sauce. Leave for 10 minutes.', id: 'Campur daging dengan maizena dan kecap asin. Diamkan 10 menit.', tl: 'Haluin ang baka sa gawgaw at toyo. Hayaan nang 10 minuto.' }, timer: 600 },
      { t: { en: 'Boil the broccoli in a pot of water for 2 minutes. Drain.', id: 'Rebus brokoli dalam panci berisi air 2 menit. Tiriskan.', tl: 'Pakuluan ang brokoli sa isang kaldero ng tubig nang 2 minuto. Salain.' }, timer: 120 },
      { t: { en: 'Heat the oil on high heat. Fry the beef for 2 minutes. Take it out.', id: 'Panaskan minyak di api besar. Tumis daging 2 menit. Angkat.', tl: 'Painitin ang mantika sa malakas na apoy. Igisa ang baka nang 2 minuto. Hanguin.' }, timer: 120 },
      { t: { en: 'Fry the garlic for 30 seconds.', id: 'Tumis bawang putih 30 detik.', tl: 'Igisa ang bawang nang 30 segundo.' }, timer: 30 },
      { t: { en: 'Add the broccoli, oyster sauce and water. Stir for 1 minute.', id: 'Masukkan brokoli, saus tiram, dan air. Aduk 1 menit.', tl: 'Idagdag ang brokoli, oyster sauce at tubig. Haluin nang 1 minuto.' }, timer: 60 },
      { t: { en: 'Put the beef back in. Stir for 1 minute.', id: 'Masukkan lagi daging. Aduk 1 menit.', tl: 'Ibalik ang baka. Haluin nang 1 minuto.' }, timer: 60 },
      { t: { en: 'Add the sesame oil. Serve with rice.', id: 'Tambahkan minyak wijen. Sajikan dengan nasi.', tl: 'Idagdag ang sesame oil. Ihain kasama ng kanin.' } }
    ]
  },
  {
    id: 'garlic-cabbage',
    name: { en: 'Garlic cabbage stir-fry', id: 'Tumis kol bawang putih', tl: 'Ginisang repolyo' },
    cuisine: 'chinese', main: 'vegetables', time: 10, level: 'easy', base: 4,
    tags: ['quick', 'lunchbox'], equipment: ['wok'], hero: ['🥬', '🧄'], color: '#E4F1D8',
    ing: [
      { k: 'cabbage', q: 500, u: 'g', f: 'pieces' },
      { k: 'garlic', q: 4, u: 'clove', f: 'minced' },
      { k: 'oil', q: 1, u: 'tbsp' },
      { k: 'water', q: 2, u: 'tbsp' },
      { k: 'salt', q: 0.5, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Heat the oil. Fry the garlic for 30 seconds.', id: 'Panaskan minyak. Tumis bawang putih 30 detik.', tl: 'Painitin ang mantika. Igisa ang bawang nang 30 segundo.' }, timer: 30 },
      { t: { en: 'Add the cabbage. Stir on high heat for 2 minutes.', id: 'Masukkan kol. Aduk di api besar 2 menit.', tl: 'Idagdag ang repolyo. Haluin sa malakas na apoy nang 2 minuto.' }, timer: 120 },
      { t: { en: 'Add the water and salt. Cook for 2 minutes.', id: 'Tambahkan air dan garam. Masak 2 menit.', tl: 'Idagdag ang tubig at asin. Lutuin nang 2 minuto.' }, timer: 120 },
      { t: { en: 'Serve with rice.', id: 'Sajikan dengan nasi.', tl: 'Ihain kasama ng kanin.' } }
    ]
  },
  {
    id: 'steamed-egg',
    name: { en: 'Steamed egg with spring onion', id: 'Telur kukus daun bawang', tl: 'Steamed na itlog' },
    cuisine: 'chinese', main: 'egg', time: 15, level: 'easy', base: 4,
    tags: ['quick','lunchbox'], equipment: ['steamer','pot'], hero: ['🥚','🌱'], color: '#FFF1C2',
    ing: [
      { k: 'egg', q: 4, u: 'pc', f: 'beaten' },
      { k: 'water', q: 300, u: 'ml' },
      { k: 'soysauce', q: 1, u: 'tbsp' },
      { k: 'springonion', q: 15, u: 'g', f: 'chopped' },
      { k: 'salt', q: 0.5, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Beat the eggs with the salt.', id: 'Kocok telur dengan garam.', tl: 'Batihin ang itlog kasama ang asin.' } },
      { t: { en: 'Add the water. Stir gently.', id: 'Tambahkan air. Aduk pelan.', tl: 'Idagdag ang tubig. Haluin nang marahan.' } },
      { t: { en: 'Pour into a bowl through a sieve.', id: 'Tuang ke mangkuk lewat saringan.', tl: 'Ibuhos sa mangkok sa pamamagitan ng salaan.' } },
      { t: { en: 'Cover the bowl with a plate or foil.', id: 'Tutup mangkuk dengan piring atau foil.', tl: 'Takpan ang mangkok ng plato o foil.' } },
      { t: { en: 'Steam on low heat for 12 minutes.', id: 'Kukus api kecil selama 12 menit.', tl: 'I-steam sa mahinang apoy nang 12 minuto.' }, timer: 720 },
      { t: { en: 'Pour the soy sauce on top. Add the spring onion.', id: 'Tuang kecap asin di atas. Taburi daun bawang.', tl: 'Ibuhos ang toyo sa ibabaw. Budburan ng dahon ng sibuyas.' } }
    ]
  },
  {
    id: 'chicken-corn-soup',
    name: { en: 'Chicken and corn soup', id: 'Sup ayam jagung', tl: 'Sopas na manok at mais' },
    cuisine: 'chinese', main: 'chicken', time: 30, level: 'easy', base: 4,
    tags: ['soup','onepot'], equipment: ['pot'], hero: ['🌽','🍗'], color: '#FDF3C8',
    ing: [
      { k: 'chickenthigh', q: 250, u: 'g', f: 'smallcubes' },
      { k: 'corn', q: 2, u: 'pc', f: 'pieces' },
      { k: 'ginger', q: 15, u: 'g', f: 'sliced' },
      { k: 'egg', q: 1, u: 'pc', f: 'beaten' },
      { k: 'springonion', q: 15, u: 'g', f: 'chopped' },
      { k: 'water', q: 1200, u: 'ml' },
      { k: 'salt', q: 1, u: 'tsp' },
      { k: 'pepper', q: 0.5, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Put the water, chicken and ginger in a pot. Boil.', id: 'Masukkan air, ayam, dan jahe ke panci. Didihkan.', tl: 'Ilagay ang tubig, manok at luya sa kaldero. Pakuluan.' } },
      { t: { en: 'Take off the foam with a spoon.', id: 'Buang busa dengan sendok.', tl: 'Alisin ang bula gamit ang kutsara.' } },
      { t: { en: 'Add the corn. Cook on low heat for 15 minutes.', id: 'Masukkan jagung. Masak api kecil 15 menit.', tl: 'Idagdag ang mais. Lutuin sa mahinang apoy nang 15 minuto.' }, timer: 900 },
      { t: { en: 'Add the salt and pepper.', id: 'Tambahkan garam dan merica.', tl: 'Idagdag ang asin at paminta.' } },
      { t: { en: 'Pour in the egg slowly. Stir once.', id: 'Tuang telur pelan-pelan. Aduk sekali.', tl: 'Ibuhos nang dahan-dahan ang itlog. Haluin nang isang beses.' } },
      { t: { en: 'Add the spring onion. Serve hot.', id: 'Taburi daun bawang. Sajikan hangat.', tl: 'Budburan ng dahon ng sibuyas. Ihain nang mainit.' } }
    ]
  },
  {
    id: 'bening-bayam',
    name: { en: 'Clear spinach and corn soup', id: 'Sayur bening bayam', tl: 'Sabaw na spinach at mais' },
    cuisine: 'indonesian', main: 'vegetables', time: 20, level: 'easy', base: 4,
    tags: ['soup','quick'], equipment: ['pot'], hero: ['🥬','🌽'], color: '#DDF0CF',
    ing: [
      { k: 'spinach', q: 250, u: 'g', f: 'pieces' },
      { k: 'corn', q: 1, u: 'pc', f: 'pieces' },
      { k: 'shallot', q: 4, u: 'pc', f: 'sliced' },
      { k: 'garlic', q: 2, u: 'clove', f: 'crushed' },
      { k: 'water', q: 1000, u: 'ml' },
      { k: 'salt', q: 1, u: 'tsp' },
      { k: 'sugar', q: 0.5, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Boil the water with the shallot and garlic.', id: 'Didihkan air dengan bawang merah dan bawang putih.', tl: 'Pakuluan ang tubig kasama ang sibuyas at bawang.' } },
      { t: { en: 'Add the corn. Cook for 10 minutes.', id: 'Masukkan jagung. Masak 10 menit.', tl: 'Idagdag ang mais. Lutuin nang 10 minuto.' }, timer: 600 },
      { t: { en: 'Add the salt and sugar.', id: 'Tambahkan garam dan gula.', tl: 'Idagdag ang asin at asukal.' } },
      { t: { en: 'Add the spinach. Cook for 2 minutes.', id: 'Masukkan bayam. Masak 2 menit.', tl: 'Idagdag ang spinach. Lutuin nang 2 minuto.' }, timer: 120 },
      { t: { en: 'Serve hot with rice.', id: 'Sajikan hangat dengan nasi.', tl: 'Ihain nang mainit kasama ng kanin.' } }
    ]
  },
  {
    id: 'steamed-chicken-mushroom',
    name: { en: 'Steamed chicken with mushrooms', id: 'Ayam kukus jamur', tl: 'Steamed na manok at kabute' },
    cuisine: 'chinese', main: 'chicken', time: 30, level: 'easy', base: 4,
    tags: ['lunchbox'], equipment: ['steamer','wok'], hero: ['🍗','🍄'], color: '#EEE3D3',
    ing: [
      { k: 'chickenthigh', q: 400, u: 'g', f: 'bitesize' },
      { k: 'mushroom', q: 150, u: 'g', f: 'sliced' },
      { k: 'ginger', q: 15, u: 'g', f: 'strips' },
      { k: 'soysauce', q: 2, u: 'tbsp' },
      { k: 'cornstarch', q: 1, u: 'tbsp' },
      { k: 'sugar', q: 0.5, u: 'tsp' },
      { k: 'springonion', q: 15, u: 'g', f: 'chopped' }
    ],
    steps: [
      { t: { en: 'Mix the chicken with the soy sauce, sugar and cornstarch.', id: 'Campur ayam dengan kecap asin, gula, dan maizena.', tl: 'Paghaluin ang manok, toyo, asukal at gawgaw.' } },
      { t: { en: 'Leave for 10 minutes.', id: 'Diamkan 10 menit.', tl: 'Hayaan nang 10 minuto.' }, timer: 600 },
      { t: { en: 'Add the mushrooms and ginger. Mix.', id: 'Masukkan jamur dan jahe. Aduk.', tl: 'Idagdag ang kabute at luya. Haluin.' } },
      { t: { en: 'Put everything on a plate.', id: 'Taruh semuanya di piring.', tl: 'Ilagay ang lahat sa plato.' } },
      { t: { en: 'Steam with the lid on for 15 minutes.', id: 'Kukus dengan tutup selama 15 menit.', tl: 'I-steam nang nakatakip nang 15 minuto.' }, timer: 900 },
      { t: { en: 'Sprinkle the spring onion. Serve with rice.', id: 'Taburi daun bawang. Sajikan dengan nasi.', tl: 'Budburan ng dahon ng sibuyas. Ihain kasama ng kanin.' } }
    ]
  },
  {
    id: 'braised-tofu-veg',
    name: { en: 'Braised tofu with carrot and mushroom', id: 'Tahu rebus wortel jamur', tl: 'Nilagang tokwa, karot at kabute' },
    cuisine: 'chinese', main: 'tofu', time: 25, level: 'easy', base: 4,
    tags: ['onepot'], equipment: ['pot'], hero: ['⬜','🥕'], color: '#F4E6D2',
    ing: [
      { k: 'tofu', q: 400, u: 'g', f: 'cubes' },
      { k: 'carrot', q: 1, u: 'pc', f: 'sliced' },
      { k: 'mushroom', q: 150, u: 'g', f: 'sliced' },
      { k: 'garlic', q: 2, u: 'clove', f: 'minced' },
      { k: 'soysauce', q: 2, u: 'tbsp' },
      { k: 'cornstarch', q: 1, u: 'tbsp' },
      { k: 'water', q: 300, u: 'ml' },
      { k: 'sugar', q: 1, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Put the water, soy sauce, sugar and garlic in a pot. Boil.', id: 'Masukkan air, kecap asin, gula, dan bawang putih ke panci. Didihkan.', tl: 'Ilagay ang tubig, toyo, asukal at bawang sa kaldero. Pakuluan.' } },
      { t: { en: 'Add the carrot. Cook for 5 minutes.', id: 'Masukkan wortel. Masak 5 menit.', tl: 'Idagdag ang karot. Lutuin nang 5 minuto.' }, timer: 300 },
      { t: { en: 'Add the mushrooms and tofu. Cook for 8 minutes.', id: 'Masukkan jamur dan tahu. Masak 8 menit.', tl: 'Idagdag ang kabute at tokwa. Lutuin nang 8 minuto.' }, timer: 480 },
      { t: { en: 'Mix the cornstarch with 2 tablespoons of cold water.', id: 'Campur maizena dengan 2 sdm air dingin.', tl: 'Paghaluin ang gawgaw at 2 kutsarang malamig na tubig.' } },
      { t: { en: 'Pour it in. Stir gently until thick.', id: 'Tuang ke dalam. Aduk pelan sampai kental.', tl: 'Ibuhos. Haluin nang marahan hanggang lumapot.' } },
      { t: { en: 'Serve with rice.', id: 'Sajikan dengan nasi.', tl: 'Ihain kasama ng kanin.' } }
    ]
  },
  {
    id: 'semur-ayam',
    name: { en: 'Chicken and potato in sweet soy', id: 'Semur ayam kentang', tl: 'Manok at patatas sa matamis na toyo' },
    cuisine: 'indonesian', main: 'chicken', time: 45, level: 'easy', base: 4,
    tags: ['onepot','lunchbox'], equipment: ['pot'], hero: ['🍗','🥔'], color: '#EAD5BD',
    ing: [
      { k: 'chickenpieces', q: 700, u: 'g', f: 'pieces' },
      { k: 'potato', q: 3, u: 'pc', f: 'cubes' },
      { k: 'shallot', q: 5, u: 'pc', f: 'sliced' },
      { k: 'garlic', q: 4, u: 'clove', f: 'minced' },
      { k: 'sweetsoy', q: 4, u: 'tbsp' },
      { k: 'water', q: 500, u: 'ml' },
      { k: 'salt', q: 0.5, u: 'tsp' },
      { k: 'pepper', q: 0.5, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Put the chicken, shallot, garlic and water in a pot. Boil.', id: 'Masukkan ayam, bawang merah, bawang putih, dan air ke panci. Didihkan.', tl: 'Ilagay ang manok, sibuyas, bawang at tubig sa kaldero. Pakuluan.' } },
      { t: { en: 'Cover and cook on low heat for 15 minutes.', id: 'Tutup dan masak api kecil 15 menit.', tl: 'Takpan at lutuin sa mahinang apoy nang 15 minuto.' }, timer: 900 },
      { t: { en: 'Add the potato. Cook for 10 minutes.', id: 'Masukkan kentang. Masak 10 menit.', tl: 'Idagdag ang patatas. Lutuin nang 10 minuto.' }, timer: 600 },
      { t: { en: 'Add the sweet soy sauce, salt and pepper.', id: 'Tambahkan kecap manis, garam, dan merica.', tl: 'Idagdag ang matamis na toyo, asin at paminta.' } },
      { t: { en: 'Cook without the lid for 10 minutes until the sauce is thick.', id: 'Masak tanpa tutup 10 menit sampai kuah kental.', tl: 'Lutuin nang walang takip nang 10 minuto hanggang lumapot ang sarsa.' }, timer: 600 },
      { t: { en: 'Serve hot with rice.', id: 'Sajikan hangat dengan nasi.', tl: 'Ihain nang mainit kasama ng kanin.' } }
    ]
  },
  {
    id: 'egg-tomato-soup',
    name: { en: 'Tomato and egg drop soup', id: 'Sup telur tomat', tl: 'Sabaw na kamatis at itlog' },
    cuisine: 'chinese', main: 'egg', time: 15, level: 'easy', base: 4,
    tags: ['soup','quick'], equipment: ['pot'], hero: ['🍅','🥚'], color: '#FBDDD0',
    ing: [
      { k: 'tomato', q: 3, u: 'pc', f: 'wedges' },
      { k: 'egg', q: 2, u: 'pc', f: 'beaten' },
      { k: 'springonion', q: 15, u: 'g', f: 'chopped' },
      { k: 'water', q: 1000, u: 'ml' },
      { k: 'salt', q: 1, u: 'tsp' },
      { k: 'pepper', q: 0.25, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Boil the water with the tomato for 8 minutes.', id: 'Didihkan air dengan tomat selama 8 menit.', tl: 'Pakuluan ang tubig kasama ang kamatis nang 8 minuto.' }, timer: 480 },
      { t: { en: 'Add the salt and pepper.', id: 'Tambahkan garam dan merica.', tl: 'Idagdag ang asin at paminta.' } },
      { t: { en: 'Pour in the egg slowly. Do not stir for 20 seconds.', id: 'Tuang telur pelan-pelan. Jangan diaduk 20 detik.', tl: 'Ibuhos nang dahan-dahan ang itlog. Huwag haluin nang 20 segundo.' }, timer: 20 },
      { t: { en: 'Stir once. Add the spring onion.', id: 'Aduk sekali. Taburi daun bawang.', tl: 'Haluin nang isang beses. Budburan ng dahon ng sibuyas.' } }
    ]
  },
  {
    id: 'fish-tofu-soup',
    name: { en: 'Fish and tofu soup', id: 'Sup ikan tahu', tl: 'Sabaw na isda at tokwa' },
    cuisine: 'chinese', main: 'fish', time: 25, level: 'easy', base: 4,
    tags: ['soup'], equipment: ['pot'], hero: ['🐟','⬜'], color: '#DCEBF2',
    ing: [
      { k: 'fish', q: 500, u: 'g', f: 'pieces' },
      { k: 'tofu', q: 300, u: 'g', f: 'cubes' },
      { k: 'ginger', q: 20, u: 'g', f: 'sliced' },
      { k: 'celery', q: 10, u: 'g', f: 'chopped' },
      { k: 'springonion', q: 15, u: 'g', f: 'chopped' },
      { k: 'water', q: 1000, u: 'ml' },
      { k: 'salt', q: 1, u: 'tsp' },
      { k: 'pepper', q: 0.5, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Boil the water with the ginger for 5 minutes.', id: 'Didihkan air dengan jahe selama 5 menit.', tl: 'Pakuluan ang tubig kasama ang luya nang 5 minuto.' }, timer: 300 },
      { t: { en: 'Add the fish. Cook for 6 minutes.', id: 'Masukkan ikan. Masak 6 menit.', tl: 'Idagdag ang isda. Lutuin nang 6 minuto.' }, timer: 360 },
      { t: { en: 'Add the tofu gently. Cook for 4 minutes.', id: 'Masukkan tahu pelan-pelan. Masak 4 menit.', tl: 'Ilagay nang dahan-dahan ang tokwa. Lutuin nang 4 minuto.' }, timer: 240 },
      { t: { en: 'Add the salt and pepper.', id: 'Tambahkan garam dan merica.', tl: 'Idagdag ang asin at paminta.' } },
      { t: { en: 'Add the celery and spring onion. Serve hot.', id: 'Masukkan seledri dan daun bawang. Sajikan hangat.', tl: 'Ilagay ang kintsay at dahon ng sibuyas. Ihain nang mainit.' } }
    ]
  },
  {
    id: 'lugaw-manok',
    name: { en: 'Chicken rice porridge', id: 'Bubur ayam jahe', tl: 'Lugaw na manok' },
    cuisine: 'filipino', main: 'chicken', time: 50, level: 'easy', base: 4,
    tags: ['soup','onepot'], equipment: ['pot'], hero: ['🍚','🍗'], color: '#F6EBD3',
    ing: [
      { k: 'rawrice', q: 150, u: 'g' },
      { k: 'chickenthigh', q: 300, u: 'g', f: 'bitesize' },
      { k: 'ginger', q: 30, u: 'g', f: 'strips' },
      { k: 'garlic', q: 3, u: 'clove', f: 'minced' },
      { k: 'fishsauce', q: 1, u: 'tbsp', sub: { en: 'Salt, 1 teaspoon', id: 'Garam, 1 sdt', tl: 'Asin, 1 kutsarita' } },
      { k: 'water', q: 1600, u: 'ml' },
      { k: 'springonion', q: 15, u: 'g', f: 'chopped' },
      { k: 'egg', q: 2, u: 'pc', opt: true }
    ],
    steps: [
      { t: { en: 'Wash the rice. Drain.', id: 'Cuci beras. Tiriskan.', tl: 'Hugasan ang bigas. Salain.' } },
      { t: { en: 'Put the water, rice, chicken, ginger and garlic in a pot.', id: 'Masukkan air, beras, ayam, jahe, dan bawang putih ke panci.', tl: 'Ilagay ang tubig, bigas, manok, luya at bawang sa kaldero.' } },
      { t: { en: 'Boil, then cook on low heat for 35 minutes. Stir sometimes.', id: 'Didihkan, lalu masak api kecil 35 menit. Aduk sesekali.', tl: 'Pakuluan, saka lutuin sa mahinang apoy nang 35 minuto. Haluin paminsan-minsan.' }, timer: 2100 },
      { t: { en: 'Add the fish sauce. Taste.', id: 'Tambahkan kecap ikan. Cicipi.', tl: 'Idagdag ang patis. Tikman.' } },
      { t: { en: 'Boil the eggs separately for 8 minutes. Peel them. Optional.', id: 'Rebus telur terpisah 8 menit. Kupas. Opsional.', tl: 'Pakuluin nang hiwalay ang itlog nang 8 minuto. Balatan. Opsyonal.' }, timer: 480 },
      { t: { en: 'Serve hot with spring onion on top.', id: 'Sajikan hangat dengan daun bawang di atas.', tl: 'Ihain nang mainit na may dahon ng sibuyas sa ibabaw.' } }
    ]
  },
  {
    id: 'chicken-meatballs',
    name: { en: 'Steamed chicken meatballs with carrot', id: 'Bola ayam kukus wortel', tl: 'Steamed na bola-bola ng manok' },
    cuisine: 'chinese', main: 'chicken', time: 25, level: 'easy', base: 4,
    tags: ['lunchbox'], equipment: ['steamer','pot'], hero: ['🍗','🥕'], color: '#F3DFC8',
    ing: [
      { k: 'mincedchicken', q: 400, u: 'g' },
      { k: 'carrot', q: 1, u: 'pc', f: 'minced' },
      { k: 'springonion', q: 15, u: 'g', f: 'chopped' },
      { k: 'ginger', q: 10, u: 'g', f: 'minced' },
      { k: 'egg', q: 1, u: 'pc', f: 'beaten' },
      { k: 'soysauce', q: 1, u: 'tbsp' },
      { k: 'cornstarch', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Put all the ingredients in a bowl.', id: 'Masukkan semua bahan ke mangkuk.', tl: 'Ilagay ang lahat ng sangkap sa mangkok.' } },
      { t: { en: 'Mix in one direction for 2 minutes until sticky.', id: 'Aduk satu arah 2 menit sampai lengket.', tl: 'Haluin sa isang direksyon nang 2 minuto hanggang dumikit.' }, timer: 120 },
      { t: { en: 'Roll into balls, about 3 cm wide.', id: 'Bentuk bulat, lebar sekitar 3 cm.', tl: 'Hubugin nang bilog, mga 3 cm ang lapad.' } },
      { t: { en: 'Put the balls on a plate.', id: 'Taruh bola-bola di piring.', tl: 'Ilagay ang mga bola sa plato.' } },
      { t: { en: 'Steam with the lid on for 12 minutes.', id: 'Kukus dengan tutup 12 menit.', tl: 'I-steam nang nakatakip nang 12 minuto.' }, timer: 720 },
      { t: { en: 'Let cool before packing in a lunchbox.', id: 'Dinginkan sebelum dimasukkan ke kotak bekal.', tl: 'Palamigin bago ilagay sa baunan.' } }
    ]
  },
  {
    id: 'soy-chicken-broccoli',
    name: { en: 'Soy chicken with broccoli', id: 'Ayam kecap brokoli', tl: 'Manok na toyo at brokoli' },
    cuisine: 'chinese', main: 'chicken', time: 25, level: 'easy', base: 4,
    tags: ['lunchbox','quick'], equipment: ['wok'], hero: ['🍗','🥦'], color: '#E2EBD3',
    ing: [
      { k: 'chickenthigh', q: 400, u: 'g', f: 'bitesize' },
      { k: 'broccoli', q: 300, u: 'g', f: 'florets' },
      { k: 'garlic', q: 3, u: 'clove', f: 'minced' },
      { k: 'soysauce', q: 2, u: 'tbsp' },
      { k: 'sugar', q: 1, u: 'tsp' },
      { k: 'water', q: 100, u: 'ml' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Heat the oil. Fry the chicken for 5 minutes until golden.', id: 'Panaskan minyak. Tumis ayam 5 menit sampai kecokelatan.', tl: 'Painitin ang mantika. Igisa ang manok nang 5 minuto hanggang mag-golden.' }, timer: 300 },
      { t: { en: 'Add the garlic. Fry for 30 seconds.', id: 'Masukkan bawang putih. Tumis 30 detik.', tl: 'Idagdag ang bawang. Igisa nang 30 segundo.' }, timer: 30 },
      { t: { en: 'Add the soy sauce, sugar and water.', id: 'Tambahkan kecap asin, gula, dan air.', tl: 'Idagdag ang toyo, asukal at tubig.' } },
      { t: { en: 'Add the broccoli. Cover and cook for 5 minutes.', id: 'Masukkan brokoli. Tutup dan masak 5 menit.', tl: 'Idagdag ang brokoli. Takpan at lutuin nang 5 minuto.' }, timer: 300 },
      { t: { en: 'Cook without the lid for 2 minutes until the sauce is thick.', id: 'Masak tanpa tutup 2 menit sampai kuah kental.', tl: 'Lutuin nang walang takip nang 2 minuto hanggang lumapot.' }, timer: 120 }
    ]
  },
  {
    id: 'tomato-chicken-pasta',
    name: { en: 'Tomato chicken pasta', id: 'Pasta ayam tomat', tl: 'Pasta na may manok at kamatis' },
    cuisine: 'mixed', main: 'chicken', time: 30, level: 'easy', base: 4,
    tags: ['lunchbox','onepot'], equipment: ['pot','wok'], hero: ['🍝','🍅'], color: '#F8D9C9',
    ing: [
      { k: 'pasta', q: 300, u: 'g' },
      { k: 'chickenthigh', q: 250, u: 'g', f: 'smallcubes' },
      { k: 'tomato', q: 4, u: 'pc', f: 'chopped' },
      { k: 'onion', q: 1, u: 'pc', f: 'chopped' },
      { k: 'garlic', q: 3, u: 'clove', f: 'minced' },
      { k: 'oil', q: 1, u: 'tbsp' },
      { k: 'salt', q: 1, u: 'tsp' },
      { k: 'pepper', q: 0.5, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Boil the pasta for 10 minutes. Drain.', id: 'Rebus pasta 10 menit. Tiriskan.', tl: 'Pakuluan ang pasta nang 10 minuto. Salain.' }, timer: 600 },
      { t: { en: 'Heat the oil. Fry the onion and garlic for 2 minutes.', id: 'Panaskan minyak. Tumis bawang bombay dan bawang putih 2 menit.', tl: 'Painitin ang mantika. Igisa ang sibuyas at bawang nang 2 minuto.' }, timer: 120 },
      { t: { en: 'Add the chicken. Cook for 5 minutes.', id: 'Masukkan ayam. Masak 5 menit.', tl: 'Idagdag ang manok. Lutuin nang 5 minuto.' }, timer: 300 },
      { t: { en: 'Add the tomato, salt and pepper. Cook for 8 minutes until soft.', id: 'Masukkan tomat, garam, dan merica. Masak 8 menit sampai lembut.', tl: 'Idagdag ang kamatis, asin at paminta. Lutuin nang 8 minuto hanggang lumambot.' }, timer: 480 },
      { t: { en: 'Add the pasta. Mix well.', id: 'Masukkan pasta. Aduk rata.', tl: 'Idagdag ang pasta. Haluing mabuti.' } }
    ]
  },
  {
    id: 'carrot-omelette',
    name: { en: 'Carrot and spring onion omelette', id: 'Dadar telur wortel', tl: 'Omelette na karot at dahon ng sibuyas' },
    cuisine: 'mixed', main: 'egg', time: 15, level: 'easy', base: 4,
    tags: ['lunchbox','quick'], equipment: ['wok'], hero: ['🥚','🥕'], color: '#FFE7B0',
    ing: [
      { k: 'egg', q: 4, u: 'pc', f: 'beaten' },
      { k: 'carrot', q: 1, u: 'pc', f: 'minced' },
      { k: 'springonion', q: 15, u: 'g', f: 'chopped' },
      { k: 'soysauce', q: 1, u: 'tsp' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Beat the eggs with the soy sauce.', id: 'Kocok telur dengan kecap asin.', tl: 'Batihin ang itlog kasama ang toyo.' } },
      { t: { en: 'Mix in the carrot and spring onion.', id: 'Campur wortel dan daun bawang.', tl: 'Ihalo ang karot at dahon ng sibuyas.' } },
      { t: { en: 'Heat the oil on low heat. Pour in half of the egg.', id: 'Panaskan minyak api kecil. Tuang setengah telur.', tl: 'Painitin ang mantika sa mahinang apoy. Ibuhos ang kalahati ng itlog.' } },
      { t: { en: 'Cook for 2 minutes. Roll it up.', id: 'Masak 2 menit. Gulung.', tl: 'Lutuin nang 2 minuto. Irolyo.' }, timer: 120 },
      { t: { en: 'Repeat with the rest. Slice. Let cool for the lunchbox.', id: 'Ulangi dengan sisanya. Iris. Dinginkan untuk bekal.', tl: 'Ulitin sa natitira. Hiwain. Palamigin para sa baon.' } }
    ]
  },
  {
    id: 'tomato-beef',
    name: { en: 'Tomato and beef stir-fry', id: 'Tumis sapi tomat', tl: 'Ginisang baka at kamatis' },
    cuisine: 'chinese', main: 'beef', time: 20, level: 'easy', base: 4,
    tags: ['quick'], equipment: ['wok'], hero: ['🥩','🍅'], color: '#F5D5C6',
    ing: [
      { k: 'beef', q: 300, u: 'g', f: 'thinslices' },
      { k: 'tomato', q: 3, u: 'pc', f: 'wedges' },
      { k: 'onion', q: 1, u: 'pc', f: 'sliced' },
      { k: 'soysauce', q: 1.5, u: 'tbsp' },
      { k: 'cornstarch', q: 1, u: 'tsp' },
      { k: 'sugar', q: 1, u: 'tsp' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Mix the beef with the cornstarch and half of the soy sauce.', id: 'Campur daging dengan maizena dan setengah kecap asin.', tl: 'Paghaluin ang baka, gawgaw at kalahati ng toyo.' } },
      { t: { en: 'Heat the oil on high heat. Fry the beef for 2 minutes. Take it out.', id: 'Panaskan minyak api besar. Tumis daging 2 menit. Angkat.', tl: 'Painitin ang mantika sa malakas na apoy. Igisa ang baka nang 2 minuto. Hanguin.' }, timer: 120 },
      { t: { en: 'Fry the onion for 2 minutes.', id: 'Tumis bawang bombay 2 menit.', tl: 'Igisa ang sibuyas nang 2 minuto.' }, timer: 120 },
      { t: { en: 'Add the tomato, sugar and the rest of the soy sauce. Cook for 4 minutes.', id: 'Masukkan tomat, gula, dan sisa kecap asin. Masak 4 menit.', tl: 'Idagdag ang kamatis, asukal at natitirang toyo. Lutuin nang 4 minuto.' }, timer: 240 },
      { t: { en: 'Put the beef back in. Stir for 1 minute. Serve with rice.', id: 'Masukkan lagi daging. Aduk 1 menit. Sajikan dengan nasi.', tl: 'Ibalik ang baka. Haluin nang 1 minuto. Ihain kasama ng kanin.' }, timer: 60 }
    ]
  },
  {
    id: 'chicken-patty-mushroom',
    name: { en: 'Steamed chicken patty with mushroom', id: 'Pepes ayam cincang jamur', tl: 'Steamed na giniling na manok at kabute' },
    cuisine: 'chinese', main: 'chicken', time: 25, level: 'easy', base: 4,
    tags: ['quick'], equipment: ['steamer','pot'], hero: ['🍗','🍄'], color: '#EDE0CE',
    ing: [
      { k: 'mincedchicken', q: 300, u: 'g' },
      { k: 'mushroom', q: 100, u: 'g', f: 'chopped' },
      { k: 'ginger', q: 10, u: 'g', f: 'minced' },
      { k: 'soysauce', q: 1.5, u: 'tbsp' },
      { k: 'cornstarch', q: 1, u: 'tbsp' },
      { k: 'water', q: 3, u: 'tbsp' },
      { k: 'springonion', q: 15, u: 'g', f: 'chopped' }
    ],
    steps: [
      { t: { en: 'Mix the chicken, mushroom, ginger, soy sauce and cornstarch.', id: 'Campur ayam, jamur, jahe, kecap asin, dan maizena.', tl: 'Paghaluin ang manok, kabute, luya, toyo at gawgaw.' } },
      { t: { en: 'Add the water. Stir in one direction until sticky.', id: 'Tambahkan air. Aduk satu arah sampai lengket.', tl: 'Idagdag ang tubig. Haluin sa isang direksyon hanggang dumikit.' } },
      { t: { en: 'Spread flat on a plate, 2 cm thick.', id: 'Ratakan di piring, tebal 2 cm.', tl: 'Ilatag sa plato, 2 cm ang kapal.' } },
      { t: { en: 'Steam with the lid on for 15 minutes.', id: 'Kukus dengan tutup 15 menit.', tl: 'I-steam nang nakatakip nang 15 minuto.' }, timer: 900 },
      { t: { en: 'Sprinkle the spring onion. Serve with rice.', id: 'Taburi daun bawang. Sajikan dengan nasi.', tl: 'Budburan ng dahon ng sibuyas. Ihain kasama ng kanin.' } }
    ]
  },
  {
    id: 'braised-chicken-carrot',
    name: { en: 'Braised chicken with carrot and ginger', id: 'Ayam rebus wortel jahe', tl: 'Nilagang manok na may karot at luya' },
    cuisine: 'chinese', main: 'chicken', time: 40, level: 'easy', base: 4,
    tags: ['onepot'], equipment: ['pot'], hero: ['🍗','🥕'], color: '#F1DDC3',
    ing: [
      { k: 'chickenpieces', q: 700, u: 'g', f: 'pieces' },
      { k: 'carrot', q: 2, u: 'pc', f: 'pieces' },
      { k: 'ginger', q: 25, u: 'g', f: 'sliced' },
      { k: 'soysauce', q: 3, u: 'tbsp' },
      { k: 'sugar', q: 1, u: 'tsp' },
      { k: 'water', q: 400, u: 'ml' }
    ],
    steps: [
      { t: { en: 'Put the chicken, ginger, soy sauce, sugar and water in a pot. Boil.', id: 'Masukkan ayam, jahe, kecap asin, gula, dan air ke panci. Didihkan.', tl: 'Ilagay ang manok, luya, toyo, asukal at tubig sa kaldero. Pakuluan.' } },
      { t: { en: 'Cover and cook on low heat for 15 minutes.', id: 'Tutup dan masak api kecil 15 menit.', tl: 'Takpan at lutuin sa mahinang apoy nang 15 minuto.' }, timer: 900 },
      { t: { en: 'Add the carrot. Cook for 15 minutes.', id: 'Masukkan wortel. Masak 15 menit.', tl: 'Idagdag ang karot. Lutuin nang 15 minuto.' }, timer: 900 },
      { t: { en: 'Cook without the lid for 5 minutes until the sauce is thick.', id: 'Masak tanpa tutup 5 menit sampai kuah kental.', tl: 'Lutuin nang walang takip nang 5 minuto hanggang lumapot.' }, timer: 300 },
      { t: { en: 'Serve hot with rice.', id: 'Sajikan hangat dengan nasi.', tl: 'Ihain nang mainit kasama ng kanin.' } }
    ]
  },
  {
    id: 'sesame-honey-wings',
    name: { en: 'Honey sesame chicken wings', id: 'Sayap ayam madu wijen', tl: 'Pakpak ng manok na pulot at linga' },
    cuisine: 'chinese', main: 'chicken', time: 40, level: 'easy', base: 4,
    tags: ['lunchbox'], equipment: ['wok'], hero: ['🍗','🍯'], color: '#F2DDB8',
    ing: [
      { k: 'wings', q: 800, u: 'g', f: 'pieces' },
      { k: 'soysauce', q: 2, u: 'tbsp' },
      { k: 'honey', q: 2, u: 'tbsp', sub: { en: 'Sugar, 1 tablespoon', id: 'Gula, 1 sdm', tl: 'Asukal, 1 kutsara' } },
      { k: 'ginger', q: 10, u: 'g', f: 'sliced' },
      { k: 'sesame', q: 1, u: 'tbsp' },
      { k: 'water', q: 150, u: 'ml' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Heat the oil on medium heat. Put in the wings.', id: 'Panaskan minyak api sedang. Masukkan sayap.', tl: 'Painitin ang mantika sa katamtamang apoy. Ilagay ang pakpak.' } },
      { t: { en: 'Cook for 4 minutes on each side until golden.', id: 'Masak 4 menit tiap sisi sampai kecokelatan.', tl: 'Lutuin nang 4 minuto sa bawat panig hanggang mag-golden.' }, timer: 480 },
      { t: { en: 'Add the ginger, soy sauce and water. Cover and cook for 12 minutes.', id: 'Masukkan jahe, kecap asin, dan air. Tutup dan masak 12 menit.', tl: 'Idagdag ang luya, toyo at tubig. Takpan at lutuin nang 12 minuto.' }, timer: 720 },
      { t: { en: 'Open the lid. Add the honey. Cook until the sauce is sticky.', id: 'Buka tutup. Tambahkan madu. Masak sampai kuah lengket.', tl: 'Buksan ang takip. Idagdag ang pulot. Lutuin hanggang lumagkit ang sarsa.' } },
      { t: { en: 'Sprinkle the sesame seeds. Mix well.', id: 'Taburi wijen. Aduk rata.', tl: 'Budburan ng linga. Haluing mabuti.' } }
    ]
  },
  {
    id: 'chestnut-chicken-pot',
    name: { en: 'Chestnut chicken pot', id: 'Ayam kastanye', tl: 'Kaldero ng manok at kastanyas' },
    cuisine: 'chinese', main: 'chicken', time: 45, level: 'easy', base: 4,
    tags: ['onepot'], equipment: ['pot'], hero: ['🍗','🌰'], color: '#E8D3B5',
    ing: [
      { k: 'chickenpieces', q: 700, u: 'g', f: 'pieces' },
      { k: 'chestnut', q: 200, u: 'g' },
      { k: 'mushroom', q: 100, u: 'g', f: 'sliced' },
      { k: 'ginger', q: 20, u: 'g', f: 'sliced' },
      { k: 'soysauce', q: 2, u: 'tbsp' },
      { k: 'sugar', q: 1, u: 'tsp' },
      { k: 'water', q: 300, u: 'ml' },
      { k: 'cornstarch', q: 1, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Mix the chicken with the soy sauce, sugar and cornstarch.', id: 'Campur ayam dengan kecap asin, gula, dan maizena.', tl: 'Paghaluin ang manok, toyo, asukal at gawgaw.' } },
      { t: { en: 'Put the ginger and water in a pot. Boil.', id: 'Masukkan jahe dan air ke panci. Didihkan.', tl: 'Ilagay ang luya at tubig sa kaldero. Pakuluan.' } },
      { t: { en: 'Add the chicken and chestnuts. Cover and cook for 20 minutes.', id: 'Masukkan ayam dan kastanye. Tutup dan masak 20 menit.', tl: 'Idagdag ang manok at kastanyas. Takpan at lutuin nang 20 minuto.' }, timer: 1200 },
      { t: { en: 'Add the mushrooms. Cook for 8 minutes.', id: 'Masukkan jamur. Masak 8 menit.', tl: 'Idagdag ang kabute. Lutuin nang 8 minuto.' }, timer: 480 },
      { t: { en: 'Serve hot with rice.', id: 'Sajikan hangat dengan nasi.', tl: 'Ihain nang mainit kasama ng kanin.' } }
    ]
  },
  {
    id: 'lemon-honey-chicken',
    name: { en: 'Lemon honey chicken', id: 'Ayam madu lemon', tl: 'Manok na lemon at pulot' },
    cuisine: 'chinese', main: 'chicken', time: 30, level: 'easy', base: 4,
    tags: ['quick','lunchbox'], equipment: ['wok'], hero: ['🍗','🍋'], color: '#FBF0B8',
    ing: [
      { k: 'chickenthigh', q: 500, u: 'g', f: 'bitesize' },
      { k: 'lemon', q: 1, u: 'pc' },
      { k: 'honey', q: 2, u: 'tbsp', sub: { en: 'Sugar, 1 tablespoon', id: 'Gula, 1 sdm', tl: 'Asukal, 1 kutsara' } },
      { k: 'soysauce', q: 1, u: 'tbsp' },
      { k: 'cornstarch', q: 1, u: 'tbsp' },
      { k: 'salt', q: 0.5, u: 'tsp' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Mix the chicken with the salt, soy sauce and cornstarch.', id: 'Campur ayam dengan garam, kecap asin, dan maizena.', tl: 'Paghaluin ang manok, asin, toyo at gawgaw.' } },
      { t: { en: 'Squeeze the lemon. Mix the juice with the honey.', id: 'Peras lemon. Campur airnya dengan madu.', tl: 'Pigaan ang lemon. Ihalo ang katas sa pulot.' } },
      { t: { en: 'Heat the oil in a non-stick pan. Cook the chicken for 8 minutes. Turn sometimes.', id: 'Panaskan minyak di wajan anti lengket. Masak ayam 8 menit. Balik sesekali.', tl: 'Painitin ang mantika sa non-stick na kawali. Lutuin ang manok nang 8 minuto. Baligtarin paminsan-minsan.' }, timer: 480 },
      { t: { en: 'Pour in the lemon honey. Cook for 2 minutes until sticky.', id: 'Tuang madu lemon. Masak 2 menit sampai lengket.', tl: 'Ibuhos ang lemon at pulot. Lutuin nang 2 minuto hanggang lumagkit.' }, timer: 120 },
      { t: { en: 'Serve with rice.', id: 'Sajikan dengan nasi.', tl: 'Ihain kasama ng kanin.' } }
    ]
  },
  {
    id: 'pumpkin-ribs-pot',
    name: { en: 'Pumpkin and pork rib pot', id: 'Iga babi labu kuning', tl: 'Kaldero ng tadyang at kalabasa' },
    cuisine: 'chinese', main: 'pork', time: 60, level: 'easy', base: 4,
    tags: ['onepot'], equipment: ['pot'], hero: ['🎃','🥩'], color: '#F9DFB0',
    ing: [
      { k: 'ribs', q: 600, u: 'g' },
      { k: 'pumpkin', q: 500, u: 'g', f: 'cubes' },
      { k: 'ginger', q: 20, u: 'g', f: 'sliced' },
      { k: 'soysauce', q: 1.5, u: 'tbsp' },
      { k: 'salt', q: 0.5, u: 'tsp' },
      { k: 'water', q: 200, u: 'ml' }
    ],
    steps: [
      { t: { en: 'Boil the ribs in water for 5 minutes. Drain and rinse.', id: 'Rebus iga 5 menit. Tiriskan dan bilas.', tl: 'Pakuluan ang tadyang nang 5 minuto. Salain at banlawan.' }, timer: 300 },
      { t: { en: 'Put the ribs, ginger, soy sauce and water in a pot.', id: 'Masukkan iga, jahe, kecap asin, dan air ke panci.', tl: 'Ilagay ang tadyang, luya, toyo at tubig sa kaldero.' } },
      { t: { en: 'Cover and cook on low heat for 30 minutes.', id: 'Tutup dan masak api kecil 30 menit.', tl: 'Takpan at lutuin sa mahinang apoy nang 30 minuto.' }, timer: 1800 },
      { t: { en: 'Add the pumpkin on top. Do not stir.', id: 'Taruh labu di atas. Jangan diaduk.', tl: 'Ilagay ang kalabasa sa ibabaw. Huwag haluin.' } },
      { t: { en: 'Cover and cook for 15 minutes until soft.', id: 'Tutup dan masak 15 menit sampai lembut.', tl: 'Takpan at lutuin nang 15 minuto hanggang lumambot.' }, timer: 900 },
      { t: { en: 'Add the salt. Stir gently. Serve hot.', id: 'Tambahkan garam. Aduk pelan. Sajikan hangat.', tl: 'Idagdag ang asin. Haluin nang marahan. Ihain nang mainit.' } }
    ]
  },
  {
    id: 'oyster-sauce-wings',
    name: { en: 'Oyster sauce chicken wings', id: 'Sayap ayam saus tiram', tl: 'Pakpak ng manok sa oyster sauce' },
    cuisine: 'chinese', main: 'chicken', time: 35, level: 'easy', base: 4,
    tags: ['lunchbox'], equipment: ['wok'], hero: ['🍗','🦪'], color: '#EBD2B5',
    ing: [
      { k: 'wings', q: 800, u: 'g', f: 'pieces' },
      { k: 'oystersauce', q: 3, u: 'tbsp' },
      { k: 'soysauce', q: 1, u: 'tbsp' },
      { k: 'sugar', q: 1, u: 'tsp' },
      { k: 'ginger', q: 10, u: 'g', f: 'sliced' },
      { k: 'water', q: 150, u: 'ml' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Heat the oil. Cook the wings for 4 minutes on each side.', id: 'Panaskan minyak. Masak sayap 4 menit tiap sisi.', tl: 'Painitin ang mantika. Lutuin ang pakpak nang 4 minuto sa bawat panig.' }, timer: 480 },
      { t: { en: 'Add the ginger, oyster sauce, soy sauce, sugar and water.', id: 'Masukkan jahe, saus tiram, kecap asin, gula, dan air.', tl: 'Idagdag ang luya, oyster sauce, toyo, asukal at tubig.' } },
      { t: { en: 'Cover and cook for 12 minutes.', id: 'Tutup dan masak 12 menit.', tl: 'Takpan at lutuin nang 12 minuto.' }, timer: 720 },
      { t: { en: 'Open the lid. Cook until the sauce is thick. Turn the wings.', id: 'Buka tutup. Masak sampai kuah kental. Balik sayap.', tl: 'Buksan ang takip. Lutuin hanggang lumapot ang sarsa. Baligtarin ang pakpak.' } },
      { t: { en: 'Serve hot with rice.', id: 'Sajikan hangat dengan nasi.', tl: 'Ihain nang mainit kasama ng kanin.' } }
    ]
  },
  {
    id: 'ginger-wings-pot',
    name: { en: 'Ginger and spring onion chicken wing pot', id: 'Sayap ayam jahe daun bawang', tl: 'Kaldero ng pakpak na luya at dahon ng sibuyas' },
    cuisine: 'chinese', main: 'chicken', time: 35, level: 'easy', base: 4,
    tags: ['onepot'], equipment: ['pot'], hero: ['🍗','🫚'], color: '#E9E0C6',
    ing: [
      { k: 'wings', q: 800, u: 'g', f: 'pieces' },
      { k: 'ginger', q: 40, u: 'g', f: 'sliced' },
      { k: 'springonion', q: 40, u: 'g', f: 'pieces' },
      { k: 'garlic', q: 3, u: 'clove', f: 'crushed' },
      { k: 'soysauce', q: 2, u: 'tbsp' },
      { k: 'sugar', q: 1, u: 'tsp' },
      { k: 'water', q: 100, u: 'ml' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Heat the oil in a pot. Fry the ginger and garlic for 1 minute.', id: 'Panaskan minyak di panci. Tumis jahe dan bawang putih 1 menit.', tl: 'Painitin ang mantika sa kaldero. Igisa ang luya at bawang nang 1 minuto.' }, timer: 60 },
      { t: { en: 'Add the wings. Cook for 5 minutes.', id: 'Masukkan sayap. Masak 5 menit.', tl: 'Idagdag ang pakpak. Lutuin nang 5 minuto.' }, timer: 300 },
      { t: { en: 'Add the soy sauce, sugar and water. Cover and cook for 15 minutes.', id: 'Masukkan kecap asin, gula, dan air. Tutup dan masak 15 menit.', tl: 'Idagdag ang toyo, asukal at tubig. Takpan at lutuin nang 15 minuto.' }, timer: 900 },
      { t: { en: 'Add the spring onion. Cook for 2 minutes.', id: 'Masukkan daun bawang. Masak 2 menit.', tl: 'Idagdag ang dahon ng sibuyas. Lutuin nang 2 minuto.' }, timer: 120 },
      { t: { en: 'Serve hot with rice.', id: 'Sajikan hangat dengan nasi.', tl: 'Ihain nang mainit kasama ng kanin.' } }
    ]
  },
  {
    id: 'beef-mushroom-rice',
    name: { en: 'Rice cooker beef and mushroom rice', id: 'Nasi rice cooker sapi jamur', tl: 'Kanin sa rice cooker na baka at kabute' },
    cuisine: 'chinese', main: 'beef', time: 45, level: 'easy', base: 4,
    tags: ['onepot','lunchbox'], equipment: ['ricecooker'], hero: ['🍚','🥩'], color: '#EFE0C8',
    ing: [
      { k: 'rawrice', q: 300, u: 'g' },
      { k: 'beef', q: 250, u: 'g', f: 'strips' },
      { k: 'mushroom', q: 100, u: 'g', f: 'sliced' },
      { k: 'soysauce', q: 2, u: 'tbsp' },
      { k: 'cornstarch', q: 1, u: 'tsp' },
      { k: 'ginger', q: 10, u: 'g', f: 'minced' },
      { k: 'water', q: 400, u: 'ml' },
      { k: 'springonion', q: 15, u: 'g', f: 'chopped' }
    ],
    steps: [
      { t: { en: 'Wash the rice. Put it in the rice cooker with the water.', id: 'Cuci beras. Masukkan ke rice cooker dengan air.', tl: 'Hugasan ang bigas. Ilagay sa rice cooker kasama ang tubig.' } },
      { t: { en: 'Mix the beef with 1 tablespoon of soy sauce, the cornstarch and the ginger.', id: 'Campur daging dengan 1 sdm kecap asin, maizena, dan jahe.', tl: 'Paghaluin ang baka, 1 kutsarang toyo, gawgaw at luya.' } },
      { t: { en: 'Put the beef and mushrooms on top of the rice. Do not stir.', id: 'Taruh daging dan jamur di atas nasi. Jangan diaduk.', tl: 'Ilagay ang baka at kabute sa ibabaw ng bigas. Huwag haluin.' } },
      { t: { en: 'Press the cook button. Wait until it clicks.', id: 'Tekan tombol masak. Tunggu sampai klik.', tl: 'Pindutin ang cook. Hintayin hanggang mag-click.' } },
      { t: { en: 'Rest for 10 minutes with the lid closed.', id: 'Diamkan 10 menit dengan tutup tertutup.', tl: 'Hayaan nang 10 minuto na nakasara ang takip.' }, timer: 600 },
      { t: { en: 'Add the rest of the soy sauce and the spring onion. Mix.', id: 'Tambahkan sisa kecap asin dan daun bawang. Aduk.', tl: 'Idagdag ang natitirang toyo at dahon ng sibuyas. Haluin.' } }
    ]
  },
  {
    id: 'tomato-beef-egg-rice',
    name: { en: 'Tomato beef rice with soft egg', id: 'Nasi sapi tomat telur', tl: 'Kanin na baka, kamatis at itlog' },
    cuisine: 'chinese', main: 'beef', time: 25, level: 'easy', base: 4,
    tags: ['quick'], equipment: ['wok'], hero: ['🥩','🍅'], color: '#F8D8C4',
    ing: [
      { k: 'rice', q: 600, u: 'g' },
      { k: 'beef', q: 250, u: 'g', f: 'thinslices' },
      { k: 'tomato', q: 3, u: 'pc', f: 'wedges' },
      { k: 'egg', q: 3, u: 'pc', f: 'beaten' },
      { k: 'soysauce', q: 1.5, u: 'tbsp' },
      { k: 'sugar', q: 1, u: 'tsp' },
      { k: 'cornstarch', q: 1, u: 'tsp' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Mix the beef with the cornstarch and half of the soy sauce.', id: 'Campur daging dengan maizena dan setengah kecap asin.', tl: 'Paghaluin ang baka, gawgaw at kalahati ng toyo.' } },
      { t: { en: 'Heat the oil. Fry the beef for 2 minutes. Take it out.', id: 'Panaskan minyak. Tumis daging 2 menit. Angkat.', tl: 'Painitin ang mantika. Igisa ang baka nang 2 minuto. Hanguin.' }, timer: 120 },
      { t: { en: 'Add the tomato and sugar. Cook for 6 minutes until soft.', id: 'Masukkan tomat dan gula. Masak 6 menit sampai lembut.', tl: 'Idagdag ang kamatis at asukal. Lutuin nang 6 minuto hanggang lumambot.' }, timer: 360 },
      { t: { en: 'Put the beef back in with the rest of the soy sauce.', id: 'Masukkan lagi daging dengan sisa kecap asin.', tl: 'Ibalik ang baka kasama ang natitirang toyo.' } },
      { t: { en: 'Pour in the eggs. Stir gently for 30 seconds.', id: 'Tuang telur. Aduk pelan 30 detik.', tl: 'Ibuhos ang itlog. Haluin nang marahan nang 30 segundo.' }, timer: 30 },
      { t: { en: 'Pour over hot rice.', id: 'Tuang di atas nasi hangat.', tl: 'Ibuhos sa mainit na kanin.' } }
    ]
  },
  {
    id: 'tomato-beef-tofu-pot',
    name: { en: 'Tomato beef and tofu pot', id: 'Panci sapi tomat tahu', tl: 'Kaldero ng baka, kamatis at tokwa' },
    cuisine: 'chinese', main: 'beef', time: 30, level: 'easy', base: 4,
    tags: ['onepot'], equipment: ['pot'], hero: ['🥩','⬜'], color: '#F6D9CB',
    ing: [
      { k: 'beef', q: 250, u: 'g', f: 'thinslices' },
      { k: 'tofu', q: 400, u: 'g', f: 'cubes' },
      { k: 'tomato', q: 3, u: 'pc', f: 'wedges' },
      { k: 'onion', q: 1, u: 'pc', f: 'sliced' },
      { k: 'soysauce', q: 1.5, u: 'tbsp' },
      { k: 'sugar', q: 1, u: 'tsp' },
      { k: 'water', q: 300, u: 'ml' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Heat the oil in a pot. Fry the onion for 2 minutes.', id: 'Panaskan minyak di panci. Tumis bawang bombay 2 menit.', tl: 'Painitin ang mantika sa kaldero. Igisa ang sibuyas nang 2 minuto.' }, timer: 120 },
      { t: { en: 'Add the tomato. Cook for 5 minutes until soft.', id: 'Masukkan tomat. Masak 5 menit sampai lembut.', tl: 'Idagdag ang kamatis. Lutuin nang 5 minuto hanggang lumambot.' }, timer: 300 },
      { t: { en: 'Add the water, soy sauce and sugar. Boil.', id: 'Tambahkan air, kecap asin, dan gula. Didihkan.', tl: 'Idagdag ang tubig, toyo at asukal. Pakuluan.' } },
      { t: { en: 'Add the tofu. Cook for 8 minutes.', id: 'Masukkan tahu. Masak 8 menit.', tl: 'Idagdag ang tokwa. Lutuin nang 8 minuto.' }, timer: 480 },
      { t: { en: 'Add the beef. Cook for 2 minutes. Serve with rice.', id: 'Masukkan daging. Masak 2 menit. Sajikan dengan nasi.', tl: 'Idagdag ang baka. Lutuin nang 2 minuto. Ihain kasama ng kanin.' }, timer: 120 }
    ]
  },
  {
    id: 'milky-beef-pasta',
    name: { en: 'Milky beef pasta', id: 'Pasta sapi saus susu', tl: 'Pasta na baka sa gatas' },
    cuisine: 'chinese', main: 'beef', time: 30, level: 'easy', base: 4,
    tags: ['onepot'], equipment: ['pot','wok'], hero: ['🍝','🥩'], color: '#F5ECD9',
    ing: [
      { k: 'pasta', q: 300, u: 'g' },
      { k: 'beef', q: 250, u: 'g', f: 'strips' },
      { k: 'milk', q: 300, u: 'ml' },
      { k: 'onion', q: 1, u: 'pc', f: 'chopped' },
      { k: 'garlic', q: 3, u: 'clove', f: 'minced' },
      { k: 'cornstarch', q: 1, u: 'tsp' },
      { k: 'salt', q: 1, u: 'tsp' },
      { k: 'pepper', q: 0.5, u: 'tsp' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Boil the pasta for 10 minutes. Drain.', id: 'Rebus pasta 10 menit. Tiriskan.', tl: 'Pakuluan ang pasta nang 10 minuto. Salain.' }, timer: 600 },
      { t: { en: 'Heat the oil. Fry the onion and garlic for 2 minutes.', id: 'Panaskan minyak. Tumis bawang bombay dan bawang putih 2 menit.', tl: 'Painitin ang mantika. Igisa ang sibuyas at bawang nang 2 minuto.' }, timer: 120 },
      { t: { en: 'Add the beef. Cook for 4 minutes.', id: 'Masukkan daging. Masak 4 menit.', tl: 'Idagdag ang baka. Lutuin nang 4 minuto.' }, timer: 240 },
      { t: { en: 'Mix the cornstarch into the cold milk. Pour it in.', id: 'Campur maizena ke susu dingin. Tuang ke dalam.', tl: 'Ihalo ang gawgaw sa malamig na gatas. Ibuhos.' } },
      { t: { en: 'Add the salt and pepper. Cook on low heat for 3 minutes.', id: 'Tambahkan garam dan merica. Masak api kecil 3 menit.', tl: 'Idagdag ang asin at paminta. Lutuin sa mahinang apoy nang 3 minuto.' }, timer: 180 },
      { t: { en: 'Add the pasta. Mix well.', id: 'Masukkan pasta. Aduk rata.', tl: 'Idagdag ang pasta. Haluing mabuti.' } }
    ]
  },
  {
    id: 'honey-pepper-beef',
    name: { en: 'Honey pepper beef cubes with potato', id: 'Daging sapi madu lada kentang', tl: 'Baka at patatas na pulot at paminta' },
    cuisine: 'chinese', main: 'beef', time: 35, level: 'easy', base: 4,
    tags: ['quick'], equipment: ['wok'], hero: ['🥩','🥔'], color: '#EBD8BF',
    ing: [
      { k: 'beef', q: 350, u: 'g', f: 'cubes' },
      { k: 'potato', q: 3, u: 'pc', f: 'cubes' },
      { k: 'garlic', q: 3, u: 'clove', f: 'minced' },
      { k: 'soysauce', q: 1.5, u: 'tbsp' },
      { k: 'honey', q: 1.5, u: 'tbsp', sub: { en: 'Sugar, 1 tablespoon', id: 'Gula, 1 sdm', tl: 'Asukal, 1 kutsara' } },
      { k: 'pepper', q: 1, u: 'tsp' },
      { k: 'water', q: 100, u: 'ml' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Boil the potato for 8 minutes. Drain.', id: 'Rebus kentang 8 menit. Tiriskan.', tl: 'Pakuluan ang patatas nang 8 minuto. Salain.' }, timer: 480 },
      { t: { en: 'Mix the beef with the soy sauce and half of the pepper.', id: 'Campur daging dengan kecap asin dan setengah merica.', tl: 'Paghaluin ang baka, toyo at kalahati ng paminta.' } },
      { t: { en: 'Heat the oil on high heat. Fry the beef for 3 minutes.', id: 'Panaskan minyak api besar. Tumis daging 3 menit.', tl: 'Painitin ang mantika sa malakas na apoy. Igisa ang baka nang 3 minuto.' }, timer: 180 },
      { t: { en: 'Add the garlic and potato. Fry for 3 minutes.', id: 'Masukkan bawang putih dan kentang. Tumis 3 menit.', tl: 'Idagdag ang bawang at patatas. Igisa nang 3 minuto.' }, timer: 180 },
      { t: { en: 'Add the honey, water and the rest of the pepper. Cook until sticky.', id: 'Tambahkan madu, air, dan sisa merica. Masak sampai lengket.', tl: 'Idagdag ang pulot, tubig at natitirang paminta. Lutuin hanggang lumagkit.' } }
    ]
  },
  {
    id: 'pork-patty-egg',
    name: { en: 'Steamed pork patty with egg', id: 'Pepes babi cincang telur', tl: 'Steamed na giniling na baboy at itlog' },
    cuisine: 'chinese', main: 'pork', time: 25, level: 'easy', base: 4,
    tags: ['quick','lunchbox'], equipment: ['steamer','pot'], hero: ['🥩','🥚'], color: '#F2DCC4',
    ing: [
      { k: 'mincedpork', q: 300, u: 'g' },
      { k: 'egg', q: 3, u: 'pc' },
      { k: 'soysauce', q: 1.5, u: 'tbsp' },
      { k: 'cornstarch', q: 1, u: 'tbsp' },
      { k: 'ginger', q: 10, u: 'g', f: 'minced' },
      { k: 'water', q: 3, u: 'tbsp' },
      { k: 'springonion', q: 15, u: 'g', f: 'chopped' }
    ],
    steps: [
      { t: { en: 'Mix the pork, soy sauce, cornstarch, ginger and water. Stir until sticky.', id: 'Campur daging babi, kecap asin, maizena, jahe, dan air. Aduk sampai lengket.', tl: 'Paghaluin ang giniling, toyo, gawgaw, luya at tubig. Haluin hanggang dumikit.' } },
      { t: { en: 'Spread flat on a plate.', id: 'Ratakan di piring.', tl: 'Ilatag sa plato.' } },
      { t: { en: 'Make 3 small holes. Crack an egg into each.', id: 'Buat 3 lubang kecil. Pecahkan telur ke tiap lubang.', tl: 'Gumawa ng 3 maliit na butas. Bitakin ang itlog sa bawat isa.' } },
      { t: { en: 'Steam with the lid on for 15 minutes.', id: 'Kukus dengan tutup 15 menit.', tl: 'I-steam nang nakatakip nang 15 minuto.' }, timer: 900 },
      { t: { en: 'Sprinkle the spring onion. Serve with rice.', id: 'Taburi daun bawang. Sajikan dengan nasi.', tl: 'Budburan ng dahon ng sibuyas. Ihain kasama ng kanin.' } }
    ]
  },
  {
    id: 'spinach-minced-pork',
    name: { en: 'Spinach with minced pork sauce', id: 'Bayam saus daging cincang', tl: 'Spinach na may giniling na baboy' },
    cuisine: 'chinese', main: 'pork', time: 20, level: 'easy', base: 4,
    tags: ['quick'], equipment: ['wok'], hero: ['🥬','🥩'], color: '#DCEBCB',
    ing: [
      { k: 'spinach', q: 400, u: 'g', f: 'pieces' },
      { k: 'mincedpork', q: 150, u: 'g' },
      { k: 'garlic', q: 3, u: 'clove', f: 'minced' },
      { k: 'soysauce', q: 1.5, u: 'tbsp' },
      { k: 'cornstarch', q: 1, u: 'tsp' },
      { k: 'water', q: 150, u: 'ml' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Boil the spinach for 1 minute. Drain. Put on a plate.', id: 'Rebus bayam 1 menit. Tiriskan. Taruh di piring.', tl: 'Pakuluan ang spinach nang 1 minuto. Salain. Ilagay sa plato.' }, timer: 60 },
      { t: { en: 'Heat the oil. Fry the garlic for 30 seconds.', id: 'Panaskan minyak. Tumis bawang putih 30 detik.', tl: 'Painitin ang mantika. Igisa ang bawang nang 30 segundo.' }, timer: 30 },
      { t: { en: 'Add the pork. Fry for 4 minutes.', id: 'Masukkan daging babi. Tumis 4 menit.', tl: 'Idagdag ang giniling. Igisa nang 4 minuto.' }, timer: 240 },
      { t: { en: 'Mix the cornstarch, soy sauce and water. Pour in.', id: 'Campur maizena, kecap asin, dan air. Tuang ke dalam.', tl: 'Paghaluin ang gawgaw, toyo at tubig. Ibuhos.' } },
      { t: { en: 'Stir until thick. Pour over the spinach.', id: 'Aduk sampai kental. Siram ke bayam.', tl: 'Haluin hanggang lumapot. Ibuhos sa spinach.' } }
    ]
  },
  {
    id: 'fried-vermicelli',
    name: { en: 'Home-style fried rice vermicelli', id: 'Bihun goreng rumahan', tl: 'Ginisang bihon' },
    cuisine: 'chinese', main: 'egg', time: 25, level: 'easy', base: 4,
    tags: ['quick','lunchbox'], equipment: ['wok'], hero: ['🍜','🥕'], color: '#F6E6BF',
    ing: [
      { k: 'noodles', q: 200, u: 'g' },
      { k: 'egg', q: 2, u: 'pc', f: 'beaten' },
      { k: 'leanpork', q: 150, u: 'g', f: 'strips' },
      { k: 'carrot', q: 1, u: 'pc', f: 'strips' },
      { k: 'cabbage', q: 200, u: 'g', f: 'strips' },
      { k: 'soysauce', q: 2, u: 'tbsp' },
      { k: 'water', q: 100, u: 'ml' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Soak the noodles in warm water for 10 minutes. Drain.', id: 'Rendam bihun dalam air hangat 10 menit. Tiriskan.', tl: 'Ibabad ang bihon sa maligamgam na tubig nang 10 minuto. Salain.' }, timer: 600 },
      { t: { en: 'Heat the oil. Scramble the eggs. Take them out.', id: 'Panaskan minyak. Orak-arik telur. Angkat.', tl: 'Painitin ang mantika. Lutuin ang binating itlog. Hanguin.' } },
      { t: { en: 'Fry the pork for 3 minutes.', id: 'Tumis daging babi 3 menit.', tl: 'Igisa ang baboy nang 3 minuto.' }, timer: 180 },
      { t: { en: 'Add the carrot and cabbage. Fry for 3 minutes.', id: 'Masukkan wortel dan kol. Tumis 3 menit.', tl: 'Idagdag ang karot at repolyo. Igisa nang 3 minuto.' }, timer: 180 },
      { t: { en: 'Add the water and soy sauce. Boil.', id: 'Tambahkan air dan kecap asin. Didihkan.', tl: 'Idagdag ang tubig at toyo. Pakuluan.' } },
      { t: { en: 'Add the noodles and eggs. Mix for 2 minutes.', id: 'Masukkan bihun dan telur. Aduk 2 menit.', tl: 'Idagdag ang bihon at itlog. Haluin nang 2 minuto.' }, timer: 120 }
    ]
  },
  {
    id: 'fuzzy-melon-soup',
    name: { en: 'Fuzzy melon and pork soup', id: 'Sup beligo daging', tl: 'Sabaw ng fuzzy melon at baboy' },
    cuisine: 'chinese', main: 'vegetables', time: 60, level: 'easy', base: 4,
    tags: ['soup'], equipment: ['pot'], hero: ['🥒','🥩'], color: '#E1EFD2',
    ing: [
      { k: 'fuzzymelon', q: 600, u: 'g', f: 'pieces', sub: { en: 'Chayote or winter melon', id: 'Labu siam', tl: 'Sayote' } },
      { k: 'leanpork', q: 250, u: 'g', f: 'bitesize' },
      { k: 'ginger', q: 15, u: 'g', f: 'sliced' },
      { k: 'reddate', q: 4, u: 'pc', opt: true },
      { k: 'water', q: 1500, u: 'ml' },
      { k: 'salt', q: 1, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Boil the pork in water for 3 minutes. Drain and rinse.', id: 'Rebus daging babi 3 menit. Tiriskan dan bilas.', tl: 'Pakuluan ang baboy nang 3 minuto. Salain at banlawan.' }, timer: 180 },
      { t: { en: 'Put the water, pork, ginger and red dates in a pot. Boil.', id: 'Masukkan air, daging, jahe, dan angco ke panci. Didihkan.', tl: 'Ilagay ang tubig, baboy, luya at pulang jujube sa kaldero. Pakuluan.' } },
      { t: { en: 'Cover and cook on low heat for 30 minutes.', id: 'Tutup dan masak api kecil 30 menit.', tl: 'Takpan at lutuin sa mahinang apoy nang 30 minuto.' }, timer: 1800 },
      { t: { en: 'Add the melon. Cook for 15 minutes.', id: 'Masukkan beligo. Masak 15 menit.', tl: 'Idagdag ang melon. Lutuin nang 15 minuto.' }, timer: 900 },
      { t: { en: 'Add the salt. Serve hot.', id: 'Tambahkan garam. Sajikan hangat.', tl: 'Idagdag ang asin. Ihain nang mainit.' } }
    ]
  },
  {
    id: 'soymilk-cabbage-tofu',
    name: { en: 'Soy milk cabbage and tofu', id: 'Sayur susu kedelai tahu', tl: 'Gulay at tokwa sa gatas ng soya' },
    cuisine: 'chinese', main: 'tofu', time: 20, level: 'easy', base: 4,
    tags: ['soup','quick'], equipment: ['pot'], hero: ['🥬','🥛'], color: '#EFEFE0',
    ing: [
      { k: 'soymilk', q: 500, u: 'ml' },
      { k: 'cabbage', q: 300, u: 'g', f: 'pieces' },
      { k: 'tofu', q: 300, u: 'g', f: 'cubes' },
      { k: 'carrot', q: 1, u: 'pc', f: 'sliced' },
      { k: 'water', q: 300, u: 'ml' },
      { k: 'salt', q: 1, u: 'tsp' },
      { k: 'pepper', q: 0.25, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Boil the water and carrot for 5 minutes.', id: 'Didihkan air dan wortel 5 menit.', tl: 'Pakuluan ang tubig at karot nang 5 minuto.' }, timer: 300 },
      { t: { en: 'Add the cabbage. Cook for 5 minutes.', id: 'Masukkan kol. Masak 5 menit.', tl: 'Idagdag ang repolyo. Lutuin nang 5 minuto.' }, timer: 300 },
      { t: { en: 'Add the tofu and soy milk. Heat gently. Do not boil hard.', id: 'Masukkan tahu dan susu kedelai. Panaskan pelan. Jangan mendidih kuat.', tl: 'Idagdag ang tokwa at gatas ng soya. Painitin nang marahan. Huwag pakuluan nang malakas.' } },
      { t: { en: 'Add the salt and pepper. Serve hot.', id: 'Tambahkan garam dan merica. Sajikan hangat.', tl: 'Idagdag ang asin at paminta. Ihain nang mainit.' } }
    ]
  },
  {
    id: 'coconut-corn-soup',
    name: { en: 'Coconut corn and snow fungus soup', id: 'Sup kelapa jagung jamur salju', tl: 'Sabaw ng buko, mais at snow fungus' },
    cuisine: 'chinese', main: 'vegetables', time: 50, level: 'easy', base: 4,
    tags: ['soup'], equipment: ['pot'], hero: ['🥥','🌽'], color: '#F5F1E0',
    ing: [
      { k: 'coconutwater', q: 500, u: 'ml' },
      { k: 'corn', q: 2, u: 'pc', f: 'pieces' },
      { k: 'snowfungus', q: 20, u: 'g', f: 'pieces' },
      { k: 'leanpork', q: 250, u: 'g', f: 'bitesize' },
      { k: 'reddate', q: 5, u: 'pc' },
      { k: 'water', q: 1000, u: 'ml' },
      { k: 'salt', q: 1, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Soak the snow fungus in water for 30 minutes. Tear it in small pieces.', id: 'Rendam jamur salju dalam air 30 menit. Sobek kecil-kecil.', tl: 'Ibabad ang snow fungus sa tubig nang 30 minuto. Pira-pirasuhin.' }, timer: 1800 },
      { t: { en: 'Boil the pork for 3 minutes. Drain and rinse.', id: 'Rebus daging babi 3 menit. Tiriskan dan bilas.', tl: 'Pakuluan ang baboy nang 3 minuto. Salain at banlawan.' }, timer: 180 },
      { t: { en: 'Put everything except the salt in a pot. Boil.', id: 'Masukkan semua kecuali garam ke panci. Didihkan.', tl: 'Ilagay ang lahat maliban sa asin sa kaldero. Pakuluan.' } },
      { t: { en: 'Cover and cook on low heat for 40 minutes.', id: 'Tutup dan masak api kecil 40 menit.', tl: 'Takpan at lutuin sa mahinang apoy nang 40 minuto.' }, timer: 2400 },
      { t: { en: 'Add the salt. Serve hot.', id: 'Tambahkan garam. Sajikan hangat.', tl: 'Idagdag ang asin. Ihain nang mainit.' } }
    ]
  },
  {
    id: 'lemon-tomato-sea-bass',
    name: { en: 'Steamed sea bass with tomato and lemon', id: 'Ikan kukus tomat lemon', tl: 'Steamed na isda na may kamatis at lemon' },
    cuisine: 'chinese', main: 'fish', time: 25, level: 'easy', base: 4,
    tags: ['quick'], equipment: ['steamer','pot'], hero: ['🐟','🍋'], color: '#FBEFC9',
    ing: [
      { k: 'fish', q: 600, u: 'g', f: 'whole' },
      { k: 'tomato', q: 2, u: 'pc', f: 'chopped' },
      { k: 'lemonjuice', q: 1, u: 'pc' },
      { k: 'garlic', q: 3, u: 'clove', f: 'sliced' },
      { k: 'salt', q: 1, u: 'tsp' },
      { k: 'pepper', q: 0.5, u: 'tsp' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Rub the fish with the salt and pepper.', id: 'Gosok ikan dengan garam dan merica.', tl: 'Kuskusin ang isda ng asin at paminta.' } },
      { t: { en: 'Put the fish on a plate. Cover with the tomato, garlic and lemon slices.', id: 'Taruh ikan di piring. Tutup dengan tomat, bawang putih, dan irisan lemon.', tl: 'Ilagay ang isda sa plato. Takpan ng kamatis, bawang at hiwa ng lemon.' } },
      { t: { en: 'Steam with the lid on for 12 minutes.', id: 'Kukus dengan tutup 12 menit.', tl: 'I-steam nang nakatakip nang 12 minuto.' }, timer: 720 },
      { t: { en: 'Pour the oil over the fish.', id: 'Siram minyak ke ikan.', tl: 'Ibuhos ang mantika sa isda.' } },
      { t: { en: 'Serve with rice.', id: 'Sajikan dengan nasi.', tl: 'Ihain kasama ng kanin.' } }
    ]
  },
  {
    id: 'apple-snow-fungus-soup',
    name: { en: 'Apple and snow fungus soup', id: 'Sup apel jamur salju', tl: 'Sabaw ng mansanas at snow fungus' },
    cuisine: 'chinese', main: 'vegetables', time: 60, level: 'easy', base: 4,
    tags: ['soup'], equipment: ['pot'], hero: ['🍎','🤍'], color: '#FBE3E0',
    ing: [
      { k: 'apple', q: 2, u: 'pc', f: 'pieces' },
      { k: 'snowfungus', q: 20, u: 'g', f: 'pieces' },
      { k: 'leanpork', q: 250, u: 'g', f: 'bitesize' },
      { k: 'reddate', q: 5, u: 'pc' },
      { k: 'ginger', q: 10, u: 'g', f: 'sliced' },
      { k: 'water', q: 1500, u: 'ml' },
      { k: 'salt', q: 1, u: 'tsp' }
    ],
    steps: [
      { t: { en: 'Soak the snow fungus for 30 minutes. Tear it in small pieces.', id: 'Rendam jamur salju 30 menit. Sobek kecil-kecil.', tl: 'Ibabad ang snow fungus nang 30 minuto. Pira-pirasuhin.' }, timer: 1800 },
      { t: { en: 'Boil the pork for 3 minutes. Drain and rinse.', id: 'Rebus daging babi 3 menit. Tiriskan dan bilas.', tl: 'Pakuluan ang baboy nang 3 minuto. Salain at banlawan.' }, timer: 180 },
      { t: { en: 'Put the water, pork, snow fungus, red dates and ginger in a pot. Boil.', id: 'Masukkan air, daging, jamur salju, angco, dan jahe ke panci. Didihkan.', tl: 'Ilagay ang tubig, baboy, snow fungus, jujube at luya sa kaldero. Pakuluan.' } },
      { t: { en: 'Cover and cook on low heat for 40 minutes.', id: 'Tutup dan masak api kecil 40 menit.', tl: 'Takpan at lutuin sa mahinang apoy nang 40 minuto.' }, timer: 2400 },
      { t: { en: 'Add the apple. Cook for 15 minutes.', id: 'Masukkan apel. Masak 15 menit.', tl: 'Idagdag ang mansanas. Lutuin nang 15 minuto.' }, timer: 900 },
      { t: { en: 'Add the salt. Serve hot.', id: 'Tambahkan garam. Sajikan hangat.', tl: 'Idagdag ang asin. Ihain nang mainit.' } }
    ]
  },
  {
    id: 'soy-beef-udon',
    name: { en: 'Soy honey beef udon', id: 'Udon sapi kecap madu', tl: 'Udon na baka sa toyo at pulot' },
    cuisine: 'chinese', main: 'beef', time: 20, level: 'easy', base: 4,
    tags: ['quick','onepot'], equipment: ['wok'], hero: ['🍜','🥩'], color: '#EEDCC3',
    ing: [
      { k: 'udon', q: 400, u: 'g' },
      { k: 'beef', q: 250, u: 'g', f: 'thinslices' },
      { k: 'onion', q: 1, u: 'pc', f: 'sliced' },
      { k: 'cabbage', q: 200, u: 'g', f: 'strips' },
      { k: 'soysauce', q: 2, u: 'tbsp' },
      { k: 'honey', q: 1, u: 'tbsp', sub: { en: 'Sugar, 2 teaspoons', id: 'Gula, 2 sdt', tl: 'Asukal, 2 kutsarita' } },
      { k: 'ginger', q: 5, u: 'g', f: 'minced' },
      { k: 'water', q: 100, u: 'ml' },
      { k: 'oil', q: 1, u: 'tbsp' }
    ],
    steps: [
      { t: { en: 'Mix the soy sauce, honey, ginger and water.', id: 'Campur kecap asin, madu, jahe, dan air.', tl: 'Paghaluin ang toyo, pulot, luya at tubig.' } },
      { t: { en: 'Heat the oil. Fry the onion for 2 minutes.', id: 'Panaskan minyak. Tumis bawang bombay 2 menit.', tl: 'Painitin ang mantika. Igisa ang sibuyas nang 2 minuto.' }, timer: 120 },
      { t: { en: 'Add the beef. Fry for 2 minutes.', id: 'Masukkan daging. Tumis 2 menit.', tl: 'Idagdag ang baka. Igisa nang 2 minuto.' }, timer: 120 },
      { t: { en: 'Add the cabbage and the sauce. Cook for 3 minutes.', id: 'Masukkan kol dan saus. Masak 3 menit.', tl: 'Idagdag ang repolyo at sarsa. Lutuin nang 3 minuto.' }, timer: 180 },
      { t: { en: 'Add the udon. Mix for 2 minutes. Serve hot.', id: 'Masukkan udon. Aduk 2 menit. Sajikan hangat.', tl: 'Idagdag ang udon. Haluin nang 2 minuto. Ihain nang mainit.' }, timer: 120 }
    ]
  },
  {
    id: 'rice-cooker-rice',
    name: { en: 'How to make steamed rice in a rice cooker', id: 'Cara membuat nasi putih dengan rice cooker', tl: 'Paano magsaing sa rice cooker' },
    cuisine: 'mixed', main: 'rice', time: 35, level: 'easy', base: 4,
    tags: ['basic'], equipment: ['ricecooker'], hero: ['🍚','💧'], color: '#F7F3EA',
    ing: [
      { k: 'rawrice', q: 300, u: 'g' },
      { k: 'water', q: 400, u: 'ml' }
    ],
    steps: [
      { t: { en: 'Put the rice in a bowl. Add water and rub gently. Pour the cloudy water away.', id: 'Taruh beras di mangkuk. Tambah air dan gosok pelan. Buang air keruhnya.', tl: 'Ilagay ang bigas sa mangkok. Magdagdag ng tubig at kuskusin nang marahan. Itapon ang malabong tubig.' } },
      { t: { en: 'Wash 2 more times until the water is almost clear.', id: 'Cuci 2 kali lagi sampai air hampir bening.', tl: 'Hugasan ng 2 beses pa hanggang halos malinaw ang tubig.' } },
      { t: { en: 'Put the rice in the rice cooker. Add 400 ml of water.', id: 'Masukkan beras ke rice cooker. Tambah 400 ml air.', tl: 'Ilagay ang bigas sa rice cooker. Magdagdag ng 400 ml na tubig.' } },
      { t: { en: 'Level the rice with your hand. The water should be 1 cm above the rice.', id: 'Ratakan beras dengan tangan. Air harus 1 cm di atas beras.', tl: 'Patagin ang bigas gamit ang kamay. Dapat 1 cm ang taas ng tubig sa bigas.' } },
      { t: { en: 'Close the lid. Press the cook button.', id: 'Tutup. Tekan tombol masak.', tl: 'Isara ang takip. Pindutin ang cook.' } },
      { t: { en: 'When it clicks, wait 10 minutes. Do not open the lid.', id: 'Setelah klik, tunggu 10 menit. Jangan buka tutup.', tl: 'Pag nag-click, maghintay ng 10 minuto. Huwag buksan ang takip.' }, timer: 600 },
      { t: { en: 'Open the lid. Fluff the rice with a spoon.', id: 'Buka tutup. Gemburkan nasi dengan sendok.', tl: 'Buksan ang takip. Haluin ang kanin gamit ang kutsara.' } }
    ]
  },
  {
    id: 'pot-rice',
    name: { en: 'How to make steamed rice in a pot', id: 'Cara membuat nasi putih dengan panci', tl: 'Paano magsaing sa kaldero' },
    cuisine: 'mixed', main: 'rice', time: 40, level: 'easy', base: 4,
    tags: ['basic'], equipment: ['pot'], hero: ['🍚','💧'], color: '#F7F3EA',
    ing: [
      { k: 'rawrice', q: 300, u: 'g' },
      { k: 'water', q: 400, u: 'ml' }
    ],
    steps: [
      { t: { en: 'Put the rice in a bowl. Add water and rub gently. Pour the cloudy water away.', id: 'Taruh beras di mangkuk. Tambah air dan gosok pelan. Buang air keruhnya.', tl: 'Ilagay ang bigas sa mangkok. Magdagdag ng tubig at kuskusin nang marahan. Itapon ang malabong tubig.' } },
      { t: { en: 'Wash 2 more times until the water is almost clear.', id: 'Cuci 2 kali lagi sampai air hampir bening.', tl: 'Hugasan ng 2 beses pa hanggang halos malinaw ang tubig.' } },
      { t: { en: 'Put the rice in a pot. Add 400 ml of water.', id: 'Masukkan beras ke panci. Tambah 400 ml air.', tl: 'Ilagay ang bigas sa kaldero. Magdagdag ng 400 ml na tubig.' } },
      { t: { en: 'Boil on high heat with the lid off.', id: 'Didihkan api besar tanpa tutup.', tl: 'Pakuluan sa malakas na apoy nang walang takip.' } },
      { t: { en: 'When the water is gone from the top, turn to the lowest heat. Cover.', id: 'Saat air di atas habis, kecilkan api sekecil mungkin. Tutup.', tl: 'Pag wala nang tubig sa ibabaw, hinaan ang apoy. Takpan.' } },
      { t: { en: 'Cook for 15 minutes. Do not open the lid.', id: 'Masak 15 menit. Jangan buka tutup.', tl: 'Lutuin nang 15 minuto. Huwag buksan ang takip.' }, timer: 900 },
      { t: { en: 'Turn off the heat. Wait 10 minutes. Fluff the rice.', id: 'Matikan api. Tunggu 10 menit. Gemburkan nasi.', tl: 'Patayin ang apoy. Maghintay ng 10 minuto. Haluin ang kanin.' }, timer: 600 }
    ]
  }
];
