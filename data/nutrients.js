/**
 * nutriG — Macronutrients & Micronutrients Educational Guide Data
 *
 * SCHEMA:
 * NUTRIENTS: Array<{
 *   id: string,
 *   name: string,
 *   group: 'macro' | 'micro',
 *   emoji: string,
 *   tagline: string,
 *   roleInBody: string,
 *   whyItMatters: string,
 *   indianSources: string[],
 *   approxServingAmounts: string[],
 *   rdaIndia: {
 *     men: string,
 *     women: string,
 *     note: string,
 *     source: string
 *   },
 *   absorptionBoosters: string[],
 *   absorptionInhibitors: string[],
 *   deficiencySigns: string[],
 *   deficiencyNote: string
 * }>
 *
 * Educational only; ICMR-NIN 2020/2024 RDA ranges for healthy Indian adults are cited for reference.
 */

const DEFICIENCY_DISCLAIMER =
  'Symptoms alone cannot diagnose a deficiency — see a doctor and get tested.';

export const NUTRIENTS = [
  // ======================== MACRONUTRIENTS ========================
  {
    id: 'protein',
    name: 'Protein',
    group: 'macro',
    emoji: '🫘',
    tagline: 'Builds and repairs tissues, enzymes, hormones, and keeps meals satisfying.',
    roleInBody:
      'Supplies essential amino acids needed to repair muscle and skin, build immune antibodies, carry oxygen, and support steady energy.',
    whyItMatters:
      'Many everyday Indian student meals lean heavy on rice or rotis with a small katori of dal. Intentionally adding a protein anchor at each meal improves fullness, focus, and recovery.',
    indianSources: [
      'Moong dal, toor dal, chana dal, rajma, kala chana, roasted chana',
      'Paneer, curd/dahi, Greek yogurt, milk, buttermilk',
      'Eggs, chicken, rohu/pomfret fish, prawns',
      'Tofu, soya chunks, soy milk, peanuts, pumpkin seeds'
    ],
    approxServingAmounts: [
      '1 large boiled egg: ~6.3 g protein (approx.)',
      '100 g paneer: ~18 g protein (approx.)',
      '1 katori cooked dal (150 g): ~10–11 g protein (approx.)',
      '30 g dry soya chunks: ~15.6 g protein (approx.)',
      '100 g cooked chicken breast: ~31 g protein (approx.)'
    ],
    rdaIndia: {
      men: '~54 g/day (0.83 g/kg body weight for a 65 kg reference adult)',
      women: '~46 g/day (0.83 g/kg body weight for a 55 kg reference adult)',
      note: 'Needs scale with body weight and activity level; many active students aim for roughly 0.8–1.2 g/kg via balanced meals.',
      source: 'ICMR-NIN Recommended Dietary Allowances (2020/2024)'
    },
    absorptionBoosters: [
      'Pairing cereals and dals together (e.g., dal-rice, khichdi, roti-chana) gives a complete amino acid profile over the day.',
      'Thorough soaking and cooking of pulses improves protein digestibility.'
    ],
    absorptionInhibitors: [
      'Undercooked legumes retain trypsin inhibitors that reduce digestibility — pressure cooking solves this.'
    ],
    deficiencySigns: [
      'Persistent fatigue or slow recovery after exercise',
      'Brittle hair or nails, frequent cravings shortly after meals',
      'Loss of muscle strength over time'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'carbohydrates',
    name: 'Carbohydrates',
    group: 'macro',
    emoji: '🌾',
    tagline: 'Primary fuel for your brain during lectures, studying, and daily movement.',
    roleInBody:
      'Breaks down into glucose, which powers the brain, red blood cells, and working muscles, while sparing protein for tissue repair.',
    whyItMatters:
      'Complex carbs paired with fibre and protein release energy steadily instead of causing mid-afternoon sleepy crashes.',
    indianSources: [
      'Whole wheat roti, brown or white rice, poha, dalia',
      'Millets (ragi, jowar, bajra), oats, quinoa',
      'Dals, rajma, chole, sweet potato, potato, fruits'
    ],
    approxServingAmounts: [
      '2 medium whole wheat rotis (70 g): ~33 g carbs (approx.)',
      '1 medium katori cooked rice (150 g): ~42 g carbs (approx.)',
      '1 medium banana (110 g): ~25 g carbs (approx.)'
    ],
    rdaIndia: {
      men: 'Minimum 100–130 g/day (typically 45–60% of daily energy from whole grains, pulses, fruits, and vegetables)',
      women: 'Minimum 100–130 g/day (typically 45–60% of daily energy)',
      note: 'Focus on unrefined sources with fibre rather than cutting carbs.',
      source: 'ICMR-NIN / Dietary Guidelines for Indians'
    },
    absorptionBoosters: [
      'Combining carbs with dal, curd, veggies, or nuts slows glucose absorption for gentler energy.'
    ],
    absorptionInhibitors: [
      'Very low-carb diets are not required for students and can trigger fatigue and sluggish concentration.'
    ],
    deficiencySigns: [
      'Low energy, brain fog, irritability during classes',
      'Lightheadedness when skipping meals'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'healthy-fats',
    name: 'Healthy Fats',
    group: 'macro',
    emoji: '🥜',
    tagline: 'Essential for hormone balance, brain health, and absorbing vitamins A, D, E, and K.',
    roleInBody:
      'Provides concentrated energy, forms cell membranes, supports brain and hormone function, and carries fat-soluble vitamins.',
    whyItMatters:
      'Cooking tadka or salads with modest amounts of healthy oils, nuts, and seeds helps your body actually absorb the vitamins in your vegetables.',
    indianSources: [
      'Mustard oil, groundnut oil, sesame oil, modest ghee',
      'Walnuts, almonds, peanuts, flax seeds, chia seeds, pumpkin seeds',
      'Fatty fish (salmon, rohu/pomfret), whole eggs'
    ],
    approxServingAmounts: [
      '1 tsp cooking oil or ghee (5 g): ~5 g fat (approx.)',
      '10 almonds (12 g): ~6 g fat (approx.)',
      '1 tbsp peanut butter (16 g): ~8 g fat (approx.)'
    ],
    rdaIndia: {
      men: '25–30 g/day visible fats/oils (total fat ~20–30% of daily energy)',
      women: '20–25 g/day visible fats/oils (total fat ~20–30% of daily energy)',
      note: 'Rotating cooking oils (e.g., mustard + groundnut) balances fatty acid types.',
      source: 'ICMR-NIN Dietary Guidelines for Indians (2024)'
    },
    absorptionBoosters: [
      'Add a little oil/ghee or seeds when eating leafy greens or carrots to absorb fat-soluble vitamins A, E, and K.'
    ],
    absorptionInhibitors: [
      'Repeatedly reheated deep-frying oils degrade fat quality and can feel heavy on digestion.'
    ],
    deficiencySigns: [
      'Very dry skin or dull hair',
      'Feeling hungry soon after fat-free meals',
      'Poor absorption of fat-soluble vitamins'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'fibre',
    name: 'Dietary Fibre',
    group: 'macro',
    emoji: '🥦',
    tagline: 'Supports regular digestion, gut microbes, and steady blood sugar.',
    roleInBody:
      'Soluble fibre feeds beneficial gut bacteria and softens stool; insoluble fibre adds gentle bulk and keeps bowel movements regular.',
    whyItMatters:
      'Hostel and canteen food can sometimes lack vegetables and whole pulses. Building fibre gradually keeps digestion comfortable without sudden bloating.',
    indianSources: [
      'Guava, apple with skin, papaya, pomegranate',
      'Oats, whole wheat atta, ragi, jowar, bajra',
      'Kala chana, rajma, whole green moong, chana dal, bhindi, carrots, chia & flax seeds'
    ],
    approxServingAmounts: [
      '1 medium guava (110 g): ~5.9 g fibre (approx.)',
      '1 cup boiled rajma (170 g): ~10.9 g fibre (approx.)',
      '2 medium whole wheat rotis (70 g): ~5.8 g fibre (approx.)'
    ],
    rdaIndia: {
      men: '~30–40 g/day (approx. 15 g per 1000 kcal)',
      women: '~25–32 g/day (approx. 15 g per 1000 kcal)',
      note: 'Increase fibre slowly over 2–3 weeks and pair with water so your gut adjusts comfortably.',
      source: 'ICMR-NIN Nutrient Requirements (2020)'
    },
    absorptionBoosters: [
      'Drinking enough water helps soluble and insoluble fibre move smoothly through the gut.'
    ],
    absorptionInhibitors: [
      'Jumping from very low fibre to huge amounts overnight without water can cause gas and cramping.'
    ],
    deficiencySigns: [
      'Irregular bowel movements or constipation',
      'Feeling hungry again soon after refined meals'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'water',
    name: 'Water & Hydration',
    group: 'macro',
    emoji: '💧',
    tagline: 'Essential for temperature regulation, digestion, nutrient transport, and alertness.',
    roleInBody:
      'Makes up ~60% of body weight; carries nutrients, lubricates joints, supports kidney filtration, and helps fibre work properly.',
    whyItMatters:
      'Even mild dehydration in Indian summers or air-conditioned classrooms can feel like fatigue, headache, or sluggish digestion.',
    indianSources: [
      'Plain water, jeera water, unsweetened nimbu pani',
      'Chaas (buttermilk), coconut water, watery dal/rasam',
      'Cucumber, watermelon, oranges, lauki'
    ],
    approxServingAmounts: [
      '1 standard glass: ~250 ml',
      '1 hostel bottle: ~750–1000 ml'
    ],
    rdaIndia: {
      men: '~2.5–3.2 litres/day total fluid (more in hot weather or exercise)',
      women: '~2.0–2.7 litres/day total fluid (more in hot weather or exercise)',
      note: 'Let pale straw-coloured urine and thirst guide your intake.',
      source: 'ICMR-NIN / Hydration guidelines'
    },
    absorptionBoosters: [
      'Sipping steadily throughout the day is gentler on digestion than chugging large volumes during meals.'
    ],
    absorptionInhibitors: [
      'Relying only on caffeinated drinks or sugary sodas when tired instead of plain water.'
    ],
    deficiencySigns: [
      'Dark yellow urine, dry lips, afternoon headache',
      'Hard stools or sluggishness during lectures'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },

  // ======================== MICRONUTRIENTS ========================
  {
    id: 'iron',
    name: 'Iron',
    group: 'micro',
    emoji: '🥬',
    tagline: 'Carries oxygen in haemoglobin and fuels mental and physical stamina.',
    roleInBody:
      'Core part of haemoglobin and myoglobin that delivers oxygen to brain and muscle cells, and supports energy metabolism.',
    whyItMatters:
      'Iron deficiency is very common among Indian students, especially young women. Vegetarian iron (non-heme) needs a Vitamin C partner to absorb well.',
    indianSources: [
      'Masoor dal, rajma, kala chana, soya chunks, besan',
      'Palak, methi, bajra, ragi, poha, pumpkin seeds, sesame seeds',
      'Eggs (yolk), chicken thigh, fish (higher bioavailability)'
    ],
    approxServingAmounts: [
      '1 cup cooked rajma (170 g): ~3.5–4 mg iron (approx.)',
      '2 tbsp pumpkin seeds (24 g): ~2.1 mg iron (approx.)',
      '100 g raw spinach: ~2.7 mg non-heme iron (approx.)'
    ],
    rdaIndia: {
      men: '19 mg/day',
      women: '29 mg/day (non-pregnant adult women)',
      note: 'ICMR-NIN sets higher RDAs for Indian diets because plant-based non-heme iron absorbs at a lower rate.',
      source: 'ICMR-NIN RDA (2020/2024)'
    },
    absorptionBoosters: [
      'Squeeze fresh lemon (nimbu), eat amla, tomato, or capsicum alongside dal, poha, or palak.',
      'Soaking, sprouting, and fermenting reduce phytates in grains and pulses.'
    ],
    absorptionInhibitors: [
      'Drinking chai or coffee right with or immediately after an iron-rich meal (tannins reduce non-heme iron absorption — wait 45–60 minutes).',
      'High-calcium dairy taken at the exact same moment can compete with iron absorption.'
    ],
    deficiencySigns: [
      'Unusual tiredness, shortness of breath on stairs',
      'Pale inner eyelids, dizziness, trouble concentrating'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'vitamin-b12',
    name: 'Vitamin B12',
    group: 'micro',
    emoji: '🥛',
    tagline: 'Protects nerve function, red blood cell formation, and DNA synthesis.',
    roleInBody:
      'Keeps nerve sheaths healthy, works with folate to make red blood cells, and supports mood and memory.',
    whyItMatters:
      'B12 is naturally found almost exclusively in animal-origin foods. Indian vegetarians—and even occasional meat-eaters—frequently have low B12.',
    indianSources: [
      'Milk, curd/dahi, paneer, buttermilk, cheese',
      'Eggs, fish (rohu, salmon, tuna), prawns, chicken',
      'B12-fortified soy milk or fortified breakfast cereals (check label)'
    ],
    approxServingAmounts: [
      '1 cup milk (250 ml): ~1.1 mcg B12 (approx.)',
      '2 boiled eggs (100 g): ~1.1 mcg B12 (approx.)',
      '100 g cooked rohu/salmon: ~2.5–3.2 mcg B12 (approx.)'
    ],
    rdaIndia: {
      men: '2.2 mcg/day',
      women: '2.2 mcg/day',
      note: 'Strict vegans have no reliable unfortified plant source of B12 and should discuss fortified foods or testing with a doctor.',
      source: 'ICMR-NIN RDA (2020)'
    },
    absorptionBoosters: [
      'Spreading dairy or egg servings across meals supports steady absorption.'
    ],
    absorptionInhibitors: [
      'Long-term antacids or gut absorption issues can lower B12 uptake.'
    ],
    deficiencySigns: [
      'Tingling or numbness in hands/feet, persistent fatigue',
      'Brain fog, sore tongue, low mood'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'vitamin-d',
    name: 'Vitamin D',
    group: 'micro',
    emoji: '☀️',
    tagline: 'Helps absorb calcium for strong bones and supports immune health.',
    roleInBody:
      'Acts like a hormone to regulate calcium and phosphorus absorption, bone mineralization, muscle function, and immunity.',
    whyItMatters:
      'Despite living in sunny India, students spending long hours indoors or studying at night commonly test low in Vitamin D.',
    indianSources: [
      'Safe morning/mid-day sunlight exposure on arms and face (primary source)',
      'Fatty fish (salmon), egg yolks',
      'Vitamin D-fortified milk or soy milk (check label)'
    ],
    approxServingAmounts: [
      '100 g cooked salmon: ~11–14 mcg / 440–560 IU (approx.)',
      '2 whole eggs: ~2 mcg / 80 IU (approx.)'
    ],
    rdaIndia: {
      men: '600 IU (15 mcg)/day when sunlight is minimal',
      women: '600 IU (15 mcg)/day when sunlight is minimal',
      note: 'Food alone rarely meets Vitamin D needs if sunlight exposure is low; check blood 25(OH)D with a doctor before supplementing.',
      source: 'ICMR-NIN RDA (2020)'
    },
    absorptionBoosters: [
      'Vitamin D is fat-soluble — food sources absorb better alongside dietary fat.'
    ],
    absorptionInhibitors: [
      'Indoor-only routines, heavy smog, or glass windows blocking UVB rays.'
    ],
    deficiencySigns: [
      'Bone or lower-back aches, muscle weakness',
      'Low energy or frequent colds'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'calcium',
    name: 'Calcium',
    group: 'micro',
    emoji: '🦴',
    tagline: 'Builds peak bone density in your teens and twenties and supports muscle contraction.',
    roleInBody:
      '99% of body calcium resides in bones and teeth; the rest enables nerve signalling, heartbeat, and muscle movement.',
    whyItMatters:
      'Your early twenties are the last key window to build peak bone strength for life.',
    indianSources: [
      'Milk, curd/dahi, paneer, buttermilk, Greek yogurt',
      'Ragi (finger millet), sesame seeds (til), chia seeds',
      'Calcium-set tofu, almonds, leafy greens (note: palak has oxalates so methi/broccoli absorb better)'
    ],
    approxServingAmounts: [
      '1 cup milk or curd (200 ml/g): ~240 mg calcium (approx.)',
      '100 g paneer: ~200–480 mg (varies by coagulant, approx.)',
      '30 g ragi flour: ~105 mg calcium (approx.)',
      '1 tbsp sesame seeds (9 g): ~88 mg calcium (approx.)'
    ],
    rdaIndia: {
      men: '1000 mg/day',
      women: '1000 mg/day',
      note: 'Includes dairy and non-dairy whole foods spread across the day.',
      source: 'ICMR-NIN RDA (2020)'
    },
    absorptionBoosters: [
      'Adequate Vitamin D is essential for calcium absorption.',
      'Splitting calcium sources across meals absorbs better than all at once.'
    ],
    absorptionInhibitors: [
      'High oxalates in spinach bind calcium strongly (other greens like broccoli, methi, and amaranth absorb better).',
      'Very salty diets increase urinary calcium loss.'
    ],
    deficiencySigns: [
      'Long-term low intake often has no immediate symptoms',
      'Muscle cramps or reduced bone mineral density over years'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'magnesium',
    name: 'Magnesium',
    group: 'micro',
    emoji: '🌰',
    tagline: 'Supports calm nerves, sleep quality, muscle relaxation, and 300+ enzyme reactions.',
    roleInBody:
      'Helps convert food into energy, relaxes muscles after contraction, activates Vitamin D, and supports steady heart rhythm.',
    whyItMatters:
      'Refined snacks and stress can leave student diets short on magnesium, even though Indian nuts, seeds, and millets are rich in it.',
    indianSources: [
      'Pumpkin seeds, almonds, cashews, peanuts, chia & flax seeds',
      'Oats, bajra, jowar, brown rice, whole wheat',
      'Rajma, black chana, moong, spinach'
    ],
    approxServingAmounts: [
      '2 tbsp pumpkin seeds (24 g): ~140 mg magnesium (approx.)',
      '10 almonds (12 g): ~32 mg magnesium (approx.)',
      '1 cup cooked rajma (170 g): ~70 mg magnesium (approx.)'
    ],
    rdaIndia: {
      men: '440 mg/day',
      women: '370 mg/day',
      note: 'Whole grains, dals, and a handful of seeds cover a large share naturally.',
      source: 'ICMR-NIN RDA (2020)'
    },
    absorptionBoosters: [
      'Soaking dals and nuts reduces phytates and frees up minerals.'
    ],
    absorptionInhibitors: [
      'Heavily refined flours (maida) strip away ~80% of grain magnesium.'
    ],
    deficiencySigns: [
      'Muscle twitches or cramps, fatigue',
      'Restlessness or poor recovery'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'zinc',
    name: 'Zinc',
    group: 'micro',
    emoji: '🌻',
    tagline: 'Powers immune defence, skin healing, taste, and protein synthesis.',
    roleInBody:
      'Needed for white blood cell function, wound healing, hormone metabolism, and cell growth.',
    whyItMatters:
      'Like iron, plant zinc is partially bound by phytates unless pulses and seeds are soaked, sprouted, or roasted.',
    indianSources: [
      'Pumpkin seeds, sesame seeds, cashews, peanuts',
      'Chana dal, masoor dal, kabuli chana, bajra, oats',
      'Chicken thigh, eggs, paneer, curd, prawns'
    ],
    approxServingAmounts: [
      '2 tbsp pumpkin seeds (24 g): ~1.9 mg zinc (approx.)',
      '100 g cooked kabuli chana: ~1.5 mg zinc (approx.)',
      '100 g paneer: ~2.7 mg zinc (approx.)'
    ],
    rdaIndia: {
      men: '17 mg/day',
      women: '13.2 mg/day',
      note: 'Pairing dals with dairy, eggs, or sprouted grains helps meet needs.',
      source: 'ICMR-NIN RDA (2020)'
    },
    absorptionBoosters: [
      'Sprouting moong/chana and fermenting batter (idli/dosa) noticeably improves zinc bioavailability.'
    ],
    absorptionInhibitors: [
      'Unsoaked whole grains/pulses have higher phytic acid.'
    ],
    deficiencySigns: [
      'Slow wound healing, frequent minor infections',
      'Hair shedding or dulled taste'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'vitamin-c',
    name: 'Vitamin C',
    group: 'micro',
    emoji: '🍋',
    tagline: 'Boosts iron absorption from Indian vegetarian meals and supports skin & immunity.',
    roleInBody:
      'Protects cells as an antioxidant, builds collagen for skin and gums, and converts plant iron into an absorbable form.',
    whyItMatters:
      'It is heat-sensitive! Eating at least one fresh, uncooked fruit or squeeze of lemon daily protects your Vitamin C intake.',
    indianSources: [
      'Amla, guava, orange, papaya, lemon (nimbu)',
      'Capsicum (bell pepper), tomato, broccoli, cauliflower, coriander'
    ],
    approxServingAmounts: [
      '1 medium guava (110 g): ~250 mg Vitamin C (approx.)',
      '1 medium orange (130 g): ~69 mg Vitamin C (approx.)',
      '1 tbsp lemon juice (15 g): ~6 mg Vitamin C (approx.)'
    ],
    rdaIndia: {
      men: '80 mg/day',
      women: '65 mg/day',
      note: 'One guava or orange easily meets an entire day’s requirement.',
      source: 'ICMR-NIN RDA (2020)'
    },
    absorptionBoosters: [
      'Add raw lemon juice or chopped tomato/coriander after cooking so heat doesn’t destroy Vitamin C.'
    ],
    absorptionInhibitors: [
      'Long boiling or reheating sabzis repeatedly destroys most Vitamin C.'
    ],
    deficiencySigns: [
      'Bleeding gums when brushing, easy bruising',
      'Dry rough skin or slow wound healing'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'vitamin-a',
    name: 'Vitamin A',
    group: 'micro',
    emoji: '🥕',
    tagline: 'Supports clear vision, healthy skin lining, and immune barriers.',
    roleInBody:
      'Maintains night vision, keeps gut and respiratory linings healthy, and supports immune cell responses.',
    whyItMatters:
      'Orange and dark-green Indian produce supply beta-carotene, which converts to Vitamin A when eaten with a little fat.',
    indianSources: [
      'Carrots, sweet potato, spinach (palak), methi, coriander',
      'Mango, papaya, tomato',
      'Whole eggs, milk, paneer, ghee'
    ],
    approxServingAmounts: [
      '1 medium carrot (75 g): ~625 mcg RAE (approx.)',
      '100 g raw spinach: ~469 mcg RAE (approx.)'
    ],
    rdaIndia: {
      men: '1000 mcg RAE/day',
      women: '840 mcg RAE/day',
      note: 'Avoid mega-dose Vitamin A supplements without a doctor; food sources of beta-carotene are naturally regulated.',
      source: 'ICMR-NIN RDA (2020)'
    },
    absorptionBoosters: [
      'Lightly cooking carrots or palak with a tsp of oil or ghee dramatically boosts beta-carotene absorption.'
    ],
    absorptionInhibitors: [
      'Eating fat-free raw carrot salads without any dressing or nuts reduces uptake.'
    ],
    deficiencySigns: [
      'Trouble seeing in dim light, dry eyes',
      'Dry skin or lower resistance to infections'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'vitamin-e',
    name: 'Vitamin E',
    group: 'micro',
    emoji: '🌻',
    tagline: 'Fat-soluble antioxidant that protects cell membranes and skin.',
    roleInBody:
      'Defends fats in cell membranes from oxidative stress and supports immune signalling.',
    whyItMatters:
      'Nuts, seeds, and unrefined cold-pressed Indian cooking oils make it easy to get without capsules.',
    indianSources: [
      'Almonds, sunflower seeds, peanuts, peanut butter',
      'Groundnut oil, sunflower oil, mustard oil, spinach'
    ],
    approxServingAmounts: [
      '10 almonds (12 g): ~3.1 mg Vitamin E (approx.)',
      '1 tbsp sunflower seeds (10 g): ~3.5 mg Vitamin E (approx.)'
    ],
    rdaIndia: {
      men: '~7.5–10 mg/day (ICMR-NIN notes ~0.8 mg/g PUFA)',
      women: '~7.5–10 mg/day',
      note: 'A small handful of almonds or seeds covers a large portion naturally.',
      source: 'ICMR-NIN Guidelines (2020)'
    },
    absorptionBoosters: [
      'Naturally comes packaged with healthy fats in nuts, seeds, and oils.'
    ],
    absorptionInhibitors: [
      'Very low-fat diets or stale, oxidized cooking oils.'
    ],
    deficiencySigns: [
      'Rare in healthy adults eating nuts/oils',
      'Muscle weakness or nerve issues in malabsorption conditions'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'folate',
    name: 'Folate (Vitamin B9)',
    group: 'micro',
    emoji: '🌿',
    tagline: 'Essential for red blood cell creation, DNA repair, and energy.',
    roleInBody:
      'Partners closely with Vitamin B12 to build healthy red blood cells and rapidly dividing tissues.',
    whyItMatters:
      'Indian dals and leafy greens are powerhouse folate sources, making home-cooked dal-sabzi a great ally.',
    indianSources: [
      'Moong dal, toor dal, chana dal, rajma, kabuli chana',
      'Spinach (palak), methi, broccoli, bhindi, beetroot, oranges'
    ],
    approxServingAmounts: [
      '1 cup cooked kabuli chana (164 g): ~280 mcg folate (approx.)',
      '100 g raw spinach: ~194 mcg folate (approx.)'
    ],
    rdaIndia: {
      men: '300 mcg DFE/day',
      women: '220 mcg DFE/day (higher during pregnancy under medical care)',
      note: 'Daily dal plus greens comfortably supports adult folate needs.',
      source: 'ICMR-NIN RDA (2020)'
    },
    absorptionBoosters: [
      'Keep cooking times moderate for greens so folate isn’t lost in discarded cooking water.'
    ],
    absorptionInhibitors: [
      'Discarding boiling water from greens or over-boiling vegetables.'
    ],
    deficiencySigns: [
      'Fatigue, weakness, pale skin, mouth ulcers',
      'Often overlaps with B12 deficiency symptoms'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'omega-3',
    name: 'Omega-3 Fatty Acids',
    group: 'micro',
    emoji: '🐟',
    tagline: 'Anti-inflammatory fats supporting brain, eyes, and heart health.',
    roleInBody:
      'ALA (plant form) and EPA/DHA (marine form) form flexible cell membranes in the brain and retina and calm excess inflammation.',
    whyItMatters:
      'Many Indian diets are high in omega-6 oils (sunflower/soybean) and low in omega-3s. Adding ground flax, chia, walnuts, or fish restores balance.',
    indianSources: [
      'Salmon, mackerel, sardines, rohu/pomfret (EPA & DHA)',
      'Ground flax seeds (alsi), chia seeds, walnuts, mustard oil (ALA)'
    ],
    approxServingAmounts: [
      '1 tbsp flax seeds (10 g): ~2.3 g ALA omega-3 (approx.)',
      '1 tbsp chia seeds (12 g): ~2.1 g ALA omega-3 (approx.)',
      '100 g cooked salmon: ~1.8–2.2 g EPA+DHA (approx.)'
    ],
    rdaIndia: {
      men: '~250 mg EPA+DHA/day (or ~0.5–2% energy from ALA)',
      women: '~250 mg EPA+DHA/day (or ~0.5–2% energy from ALA)',
      note: 'Grind flax seeds fresh or buy roasted ground alsi, as whole flax passes through mostly undigested.',
      source: 'ICMR-NIN / FAO-WHO Fat Guidelines'
    },
    absorptionBoosters: [
      'Using mustard or groundnut oil instead of solely high-omega-6 oils helps ALA conversion.'
    ],
    absorptionInhibitors: [
      'Whole unchewed flax seeds pass through intact without releasing omega-3s.'
    ],
    deficiencySigns: [
      'Dry skin, dry eyes, sluggish recovery',
      'Often subtle with no single obvious symptom'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  },
  {
    id: 'potassium',
    name: 'Potassium',
    group: 'micro',
    emoji: '🍌',
    tagline: 'Balances sodium, supports healthy blood pressure, and prevents muscle cramps.',
    roleInBody:
      'Works opposite sodium to maintain fluid balance inside cells, nerve signals, and smooth muscle contraction.',
    whyItMatters:
      'Packaged hostel snacks (instant noodles, chips) are high in sodium and very low in potassium. Fruits, dals, and potatoes restore balance.',
    indianSources: [
      'Banana, guava, papaya, orange, coconut water',
      'Potato, sweet potato, spinach, tomato, lauki',
      'Rajma, chana, moong dal, curd'
    ],
    approxServingAmounts: [
      '1 medium banana (110 g): ~390 mg potassium (approx.)',
      '1 medium boiled potato (130 g): ~425 mg potassium (approx.)',
      '1 cup cooked rajma (170 g): ~680 mg potassium (approx.)'
    ],
    rdaIndia: {
      men: '3500 mg/day',
      women: '3500 mg/day',
      note: 'People with kidney conditions should follow doctor-specific potassium advice.',
      source: 'ICMR-NIN / WHO Adult Guidance (2020)'
    },
    absorptionBoosters: [
      'Use dal cooking water in the dish rather than draining it away.'
    ],
    absorptionInhibitors: [
      'Boiling cut veggies in excess water and throwing out the broth.'
    ],
    deficiencySigns: [
      'Muscle cramps or weakness, fatigue, constipation'
    ],
    deficiencyNote: DEFICIENCY_DISCLAIMER
  }
];

export const FOODS_TO_INCLUDE_REGULARLY = [
  {
    group: 'Everyday Plant Proteins',
    items: 'Moong dal, toor dal, masoor dal, rajma, kala chana, kabuli chana, soya chunks, tofu',
    why: 'Affordable, shelf-stable for hostel/PG kitchens, rich in protein, fibre, iron, and folate.'
  },
  {
    group: 'Dairy & Animal Proteins (as preferred)',
    items: 'Curd/dahi, Greek yogurt, paneer, milk, eggs, chicken, rohu/pomfret/salmon',
    why: 'High-bioavailability protein plus Vitamin B12, calcium, and zinc.'
  },
  {
    group: 'Nuts & Seeds (1–2 tbsp daily)',
    items: 'Peanuts, almonds, walnuts, ground flax (alsi), chia seeds, pumpkin seeds, sesame (til)',
    why: 'Concentrated magnesium, zinc, Vitamin E, healthy fats, and plant omega-3.'
  },
  {
    group: 'Vitamin C + Greens Pairings',
    items: 'Nimbu on dal/poha, guava, amla, orange, tomato, palak, methi, capsicum, broccoli',
    why: 'Directly boosts non-heme iron absorption and prevents heat loss of delicate vitamins.'
  },
  {
    group: 'Whole Grains & Millets',
    items: 'Whole wheat atta, oats, ragi, jowar, bajra, poha, brown or white rice paired with dal',
    why: 'Steady brain fuel, B vitamins, and gentle gut-friendly fibre.'
  }
];
