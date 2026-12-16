/**
 * nutriG — Indian-Focused Food Composition Database
 *
 * SCHEMA (every entry in FOODS):
 * {
 *   id: string,                  // Unique kebab-case identifier (referenced by recipes & meal builder)
 *   name: string,                // Human-friendly name including raw/dry/cooked state where helpful
 *   category: string,            // One of FOOD_CATEGORIES
 *   basis: "raw" | "dry" | "cooked",
 *   per100g: {
 *     protein: number | null,    // grams per 100 g (or 100 ml for liquids)
 *     calories: number | null,   // kcal per 100 g
 *     carbs: number | null,      // available carbohydrate in g per 100 g
 *     fat: number | null,        // total fat in g per 100 g
 *     fibre: number | null       // dietary fibre in g per 100 g (null if not reliably determined)
 *   },
 *   servings?: Array<{ label: string, grams: number }>,
 *   keyMicronutrients: string[],
 *   source: string,              // Reference basis: IFCT 2017 (NIN), USDA FoodData Central, or estimate
 *   approx: boolean              // true -> UI displays "Approximate estimate"
 * }
 *
 * Values are rounded averages for educational planning and should not be treated as lab-exact.
 */

export const FOOD_CATEGORIES = [
  'Eggs',
  'Chicken',
  'Fish and seafood',
  'Paneer and cheese',
  'Milk and dairy',
  'Greek yogurt and curd',
  'Tofu and soy products',
  'Lentils and dals',
  'Beans and legumes',
  'Nuts and seeds',
  'Grains and cereals',
  'Vegetables',
  'Fruits',
  'Pantry and cooking fats'
];

export const FOODS = [
  // ======================== EGGS ========================
  {
    id: 'egg-whole-raw',
    name: 'Whole egg – raw',
    category: 'Eggs',
    basis: 'raw',
    per100g: { protein: 12.6, calories: 143, carbs: 0.7, fat: 9.5, fibre: 0 },
    servings: [
      { label: '1 large egg (edible)', grams: 50 },
      { label: '2 large eggs', grams: 100 }
    ],
    keyMicronutrients: ['Vitamin B12', 'Choline', 'Vitamin D', 'Selenium', 'Vitamin A'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'egg-whole-boiled',
    name: 'Whole egg – hard boiled',
    category: 'Eggs',
    basis: 'cooked',
    per100g: { protein: 12.6, calories: 155, carbs: 1.1, fat: 10.6, fibre: 0 },
    servings: [
      { label: '1 boiled egg', grams: 50 },
      { label: '2 boiled eggs', grams: 100 }
    ],
    keyMicronutrients: ['Vitamin B12', 'Choline', 'Vitamin D', 'Iron'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'egg-white-raw',
    name: 'Egg white – raw',
    category: 'Eggs',
    basis: 'raw',
    per100g: { protein: 10.9, calories: 52, carbs: 0.7, fat: 0.2, fibre: 0 },
    servings: [
      { label: '1 egg white', grams: 33 },
      { label: '3 egg whites', grams: 100 }
    ],
    keyMicronutrients: ['Riboflavin (B2)', 'Potassium', 'Selenium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'egg-white-cooked',
    name: 'Egg white – boiled',
    category: 'Eggs',
    basis: 'cooked',
    per100g: { protein: 10.9, calories: 52, carbs: 0.7, fat: 0.2, fibre: 0 },
    servings: [{ label: '2 boiled egg whites', grams: 66 }],
    keyMicronutrients: ['Riboflavin (B2)', 'Selenium'],
    source: 'Estimate based on USDA FoodData Central',
    approx: true
  },

  // ======================== CHICKEN ========================
  {
    id: 'chicken-breast-raw',
    name: 'Chicken breast (skinless) – raw',
    category: 'Chicken',
    basis: 'raw',
    per100g: { protein: 22.5, calories: 120, carbs: 0, fat: 2.6, fibre: 0 },
    servings: [
      { label: '1 small fillet', grams: 120 },
      { label: '1 medium fillet', grams: 150 }
    ],
    keyMicronutrients: ['Niacin (B3)', 'Vitamin B6', 'Phosphorus', 'Selenium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'chicken-breast-cooked',
    name: 'Chicken breast (grilled/boiled) – cooked',
    category: 'Chicken',
    basis: 'cooked',
    per100g: { protein: 31.0, calories: 165, carbs: 0, fat: 3.6, fibre: 0 },
    servings: [{ label: '1 cooked portion', grams: 100 }],
    keyMicronutrients: ['Niacin (B3)', 'Vitamin B6', 'Selenium', 'Zinc'],
    source: 'USDA FoodData Central (values vary by cooking loss)',
    approx: true
  },
  {
    id: 'chicken-thigh-raw',
    name: 'Chicken thigh (skinless, boneless) – raw',
    category: 'Chicken',
    basis: 'raw',
    per100g: { protein: 19.6, calories: 121, carbs: 0, fat: 4.1, fibre: 0 },
    servings: [{ label: '1 boneless thigh', grams: 85 }],
    keyMicronutrients: ['Zinc', 'Iron', 'Vitamin B6', 'Niacin (B3)'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'chicken-thigh-cooked',
    name: 'Chicken thigh (pan-cooked) – cooked',
    category: 'Chicken',
    basis: 'cooked',
    per100g: { protein: 24.8, calories: 179, carbs: 0, fat: 8.2, fibre: 0 },
    servings: [{ label: '1 cooked thigh', grams: 75 }],
    keyMicronutrients: ['Zinc', 'Iron', 'Vitamin B12'],
    source: 'Estimate based on USDA FoodData Central',
    approx: true
  },
  {
    id: 'chicken-keema-raw',
    name: 'Chicken mince (keema, lean) – raw',
    category: 'Chicken',
    basis: 'raw',
    per100g: { protein: 19.5, calories: 143, carbs: 0, fat: 6.5, fibre: 0 },
    servings: [{ label: '1 serving raw', grams: 120 }],
    keyMicronutrients: ['Niacin (B3)', 'Zinc', 'Phosphorus'],
    source: 'Estimate based on USDA / IFCT 2017',
    approx: true
  },

  // ======================== FISH AND SEAFOOD ========================
  {
    id: 'rohu-fish-raw',
    name: 'Rohu fish (fillet) – raw',
    category: 'Fish and seafood',
    basis: 'raw',
    per100g: { protein: 19.5, calories: 98, carbs: 0, fat: 2.0, fibre: 0 },
    servings: [{ label: '2 medium pieces', grams: 120 }],
    keyMicronutrients: ['Vitamin B12', 'Potassium', 'Omega-3 (modest)', 'Calcium'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'rohu-fish-cooked',
    name: 'Rohu fish (steamed/pan-seared) – cooked',
    category: 'Fish and seafood',
    basis: 'cooked',
    per100g: { protein: 23.0, calories: 122, carbs: 0, fat: 2.8, fibre: 0 },
    servings: [{ label: '2 cooked pieces', grams: 100 }],
    keyMicronutrients: ['Vitamin B12', 'Phosphorus', 'Selenium'],
    source: 'Estimate based on IFCT 2017',
    approx: true
  },
  {
    id: 'pomfret-raw',
    name: 'Pomfret (white/silver) – raw',
    category: 'Fish and seafood',
    basis: 'raw',
    per100g: { protein: 18.8, calories: 105, carbs: 0, fat: 3.1, fibre: 0 },
    servings: [{ label: '1 small fillet', grams: 120 }],
    keyMicronutrients: ['Vitamin B12', 'Iodine', 'Selenium', 'Omega-3'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'salmon-raw',
    name: 'Salmon (Atlantic) – raw',
    category: 'Fish and seafood',
    basis: 'raw',
    per100g: { protein: 20.4, calories: 208, carbs: 0, fat: 13.4, fibre: 0 },
    servings: [{ label: '1 fillet', grams: 125 }],
    keyMicronutrients: ['Omega-3 (EPA/DHA)', 'Vitamin D', 'Vitamin B12', 'Selenium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'salmon-cooked',
    name: 'Salmon (baked/grilled) – cooked',
    category: 'Fish and seafood',
    basis: 'cooked',
    per100g: { protein: 25.4, calories: 206, carbs: 0, fat: 12.3, fibre: 0 },
    servings: [{ label: '1 cooked fillet', grams: 100 }],
    keyMicronutrients: ['Omega-3 (EPA/DHA)', 'Vitamin D', 'Vitamin B12'],
    source: 'USDA FoodData Central',
    approx: true
  },
  {
    id: 'tuna-canned-water',
    name: 'Tuna (canned in water, drained) – cooked',
    category: 'Fish and seafood',
    basis: 'cooked',
    per100g: { protein: 23.6, calories: 109, carbs: 0, fat: 0.9, fibre: 0 },
    servings: [{ label: '1 drained small tin', grams: 110 }],
    keyMicronutrients: ['Vitamin B12', 'Niacin (B3)', 'Selenium', 'Vitamin D'],
    source: 'USDA FoodData Central',
    approx: true
  },
  {
    id: 'prawns-raw',
    name: 'Prawns / Shrimp (peeled) – raw',
    category: 'Fish and seafood',
    basis: 'raw',
    per100g: { protein: 19.1, calories: 85, carbs: 0.2, fat: 0.5, fibre: 0 },
    servings: [{ label: '1 cup peeled', grams: 120 }],
    keyMicronutrients: ['Vitamin B12', 'Selenium', 'Iodine', 'Zinc'],
    source: 'IFCT 2017 / USDA',
    approx: true
  },
  {
    id: 'prawns-cooked',
    name: 'Prawns / Shrimp (steamed/sautéed) – cooked',
    category: 'Fish and seafood',
    basis: 'cooked',
    per100g: { protein: 24.0, calories: 99, carbs: 0.2, fat: 0.3, fibre: 0 },
    servings: [{ label: '1 cooked serving', grams: 100 }],
    keyMicronutrients: ['Vitamin B12', 'Selenium', 'Zinc'],
    source: 'USDA FoodData Central',
    approx: true
  },

  // ======================== PANEER AND CHEESE ========================
  {
    id: 'paneer-commercial',
    name: 'Paneer (cottage cheese, standard) – raw',
    category: 'Paneer and cheese',
    basis: 'raw',
    per100g: { protein: 18.3, calories: 296, carbs: 4.5, fat: 22.8, fibre: 0 },
    servings: [
      { label: '1 small portion (cubes)', grams: 50 },
      { label: '1 standard serving', grams: 100 }
    ],
    keyMicronutrients: ['Calcium', 'Phosphorus', 'Vitamin B12', 'Vitamin A'],
    source: 'IFCT 2017 / Indian dairy label average',
    approx: true
  },
  {
    id: 'paneer-low-fat',
    name: 'Paneer (low-fat / toned milk) – raw',
    category: 'Paneer and cheese',
    basis: 'raw',
    per100g: { protein: 20.0, calories: 195, carbs: 5.0, fat: 10.5, fibre: 0 },
    servings: [{ label: '1 portion', grams: 100 }],
    keyMicronutrients: ['Calcium', 'Phosphorus', 'Vitamin B12'],
    source: 'Estimate based on commercial Indian low-fat paneer labels',
    approx: true
  },
  {
    id: 'cheddar-cheese',
    name: 'Cheddar cheese – raw',
    category: 'Paneer and cheese',
    basis: 'raw',
    per100g: { protein: 22.9, calories: 403, carbs: 3.1, fat: 33.3, fibre: 0 },
    servings: [{ label: '1 slice / 2 tbsp grated', grams: 20 }],
    keyMicronutrients: ['Calcium', 'Vitamin A', 'Vitamin B12', 'Zinc'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'mozzarella-cheese',
    name: 'Mozzarella cheese (part-skim) – raw',
    category: 'Paneer and cheese',
    basis: 'raw',
    per100g: { protein: 24.3, calories: 254, carbs: 2.8, fat: 15.9, fibre: 0 },
    servings: [{ label: '2 tbsp shredded', grams: 25 }],
    keyMicronutrients: ['Calcium', 'Phosphorus', 'Vitamin B12'],
    source: 'USDA FoodData Central',
    approx: true
  },
  {
    id: 'processed-cheese-cube',
    name: 'Processed cheese (cube/slice) – raw',
    category: 'Paneer and cheese',
    basis: 'raw',
    per100g: { protein: 20.0, calories: 320, carbs: 2.0, fat: 25.0, fibre: 0 },
    servings: [{ label: '1 cheese cube', grams: 25 }],
    keyMicronutrients: ['Calcium', 'Vitamin A', 'Sodium'],
    source: 'Estimate based on Indian dairy labels',
    approx: true
  },

  // ======================== MILK AND DAIRY ========================
  {
    id: 'milk-toned',
    name: 'Cow/toned milk (3% fat) – raw/pasteurised',
    category: 'Milk and dairy',
    basis: 'raw',
    per100g: { protein: 3.1, calories: 59, carbs: 4.8, fat: 3.0, fibre: 0 },
    servings: [
      { label: '1 small glass (200 ml)', grams: 200 },
      { label: '1 cup (250 ml)', grams: 250 }
    ],
    keyMicronutrients: ['Calcium', 'Vitamin B12', 'Riboflavin (B2)', 'Phosphorus'],
    source: 'IFCT 2017 / Indian dairy standard',
    approx: true
  },
  {
    id: 'milk-full-cream',
    name: 'Full-cream milk (6% fat) – raw/pasteurised',
    category: 'Milk and dairy',
    basis: 'raw',
    per100g: { protein: 3.3, calories: 87, carbs: 4.8, fat: 6.0, fibre: 0 },
    servings: [{ label: '1 cup (200 ml)', grams: 200 }],
    keyMicronutrients: ['Calcium', 'Vitamin A', 'Vitamin B12'],
    source: 'Estimate based on Indian dairy standard',
    approx: true
  },
  {
    id: 'milk-skimmed',
    name: 'Skimmed milk – raw/pasteurised',
    category: 'Milk and dairy',
    basis: 'raw',
    per100g: { protein: 3.4, calories: 34, carbs: 5.0, fat: 0.2, fibre: 0 },
    servings: [{ label: '1 glass (250 ml)', grams: 250 }],
    keyMicronutrients: ['Calcium', 'Vitamin B12', 'Riboflavin (B2)'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'buttermilk-chaas',
    name: 'Plain chaas / buttermilk (homemade thin) – raw',
    category: 'Milk and dairy',
    basis: 'raw',
    per100g: { protein: 1.5, calories: 25, carbs: 2.2, fat: 1.1, fibre: 0 },
    servings: [{ label: '1 tall glass (250 ml)', grams: 250 }],
    keyMicronutrients: ['Calcium', 'Riboflavin (B2)', 'Probiotics'],
    source: 'Estimate (depends on curd-to-water ratio)',
    approx: true
  },

  // ======================== GREEK YOGURT AND CURD ========================
  {
    id: 'curd-dahi-plain',
    name: 'Plain curd / dahi (whole milk) – cooked/fermented',
    category: 'Greek yogurt and curd',
    basis: 'cooked',
    per100g: { protein: 3.5, calories: 60, carbs: 4.7, fat: 3.3, fibre: 0 },
    servings: [
      { label: '1 katori', grams: 100 },
      { label: '1 large bowl', grams: 150 }
    ],
    keyMicronutrients: ['Calcium', 'Vitamin B12', 'Probiotics', 'Riboflavin'],
    source: 'IFCT 2017 / USDA yogurt average',
    approx: true
  },
  {
    id: 'hung-curd',
    name: 'Hung curd (chakka, strained dahi) – cooked/fermented',
    category: 'Greek yogurt and curd',
    basis: 'cooked',
    per100g: { protein: 7.5, calories: 118, carbs: 5.0, fat: 7.5, fibre: 0 },
    servings: [{ label: '1/2 cup', grams: 100 }],
    keyMicronutrients: ['Calcium', 'Vitamin B12', 'Phosphorus'],
    source: 'Estimate (varies by straining time and milk fat)',
    approx: true
  },
  {
    id: 'greek-yogurt-plain',
    name: 'Greek yogurt (plain, unsweetened low-fat) – cooked/fermented',
    category: 'Greek yogurt and curd',
    basis: 'cooked',
    per100g: { protein: 9.8, calories: 64, carbs: 3.8, fat: 0.7, fibre: 0 },
    servings: [
      { label: '1 small cup', grams: 100 },
      { label: '1 bowl', grams: 150 }
    ],
    keyMicronutrients: ['Calcium', 'Vitamin B12', 'Selenium', 'Probiotics'],
    source: 'USDA FoodData Central / brand estimate',
    approx: true
  },

  // ======================== TOFU AND SOY PRODUCTS ========================
  {
    id: 'tofu-firm',
    name: 'Tofu (firm, plain) – raw',
    category: 'Tofu and soy products',
    basis: 'raw',
    per100g: { protein: 14.0, calories: 125, carbs: 2.5, fat: 7.0, fibre: 1.0 },
    servings: [
      { label: '1 serving cubes', grams: 100 },
      { label: '1/2 standard block', grams: 100 }
    ],
    keyMicronutrients: ['Calcium (when calcium-set)', 'Iron', 'Magnesium', 'Manganese'],
    source: 'USDA FoodData Central / brand estimate',
    approx: true
  },
  {
    id: 'soya-chunks-dry',
    name: 'Soya chunks / granules – dry',
    category: 'Tofu and soy products',
    basis: 'dry',
    per100g: { protein: 52.0, calories: 345, carbs: 33.0, fat: 0.5, fibre: 13.0 },
    servings: [
      { label: '1 small dry cup (meal portion)', grams: 30 },
      { label: '1/2 cup dry', grams: 45 }
    ],
    keyMicronutrients: ['Iron', 'Calcium', 'Folate', 'Magnesium'],
    source: 'Indian food label / soy TVP estimate',
    approx: true
  },
  {
    id: 'soya-chunks-boiled',
    name: 'Soya chunks (boiled & squeezed) – cooked',
    category: 'Tofu and soy products',
    basis: 'cooked',
    per100g: { protein: 16.5, calories: 110, carbs: 10.5, fat: 0.2, fibre: 4.1 },
    servings: [{ label: '1 cup boiled & squeezed', grams: 100 }],
    keyMicronutrients: ['Iron', 'Calcium', 'Folate'],
    source: 'Estimate (depends on water squeezed out)',
    approx: true
  },
  {
    id: 'soy-milk-unsweetened',
    name: 'Soy milk (unsweetened) – raw/carton',
    category: 'Tofu and soy products',
    basis: 'raw',
    per100g: { protein: 3.3, calories: 40, carbs: 1.8, fat: 1.9, fibre: 0.5 },
    servings: [{ label: '1 cup (240 ml)', grams: 240 }],
    keyMicronutrients: ['Calcium (if fortified)', 'Vitamin B12 (if fortified)', 'Potassium'],
    source: 'USDA FoodData Central',
    approx: true
  },
  {
    id: 'tempeh-raw',
    name: 'Tempeh (plain) – raw',
    category: 'Tofu and soy products',
    basis: 'raw',
    per100g: { protein: 19.9, calories: 192, carbs: 7.6, fat: 10.8, fibre: null },
    servings: [{ label: '1 serving', grams: 85 }],
    keyMicronutrients: ['Iron', 'Magnesium', 'Phosphorus', 'Manganese'],
    source: 'USDA FoodData Central (fibre varies by preparation)',
    approx: true
  },

  // ======================== LENTILS AND DALS ========================
  {
    id: 'toor-dal-dry',
    name: 'Toor dal (arhar / pigeon pea, split) – dry',
    category: 'Lentils and dals',
    basis: 'dry',
    per100g: { protein: 21.7, calories: 331, carbs: 55.2, fat: 1.6, fibre: 9.1 },
    servings: [{ label: '1 small katori dry (1 portion)', grams: 40 }],
    keyMicronutrients: ['Folate', 'Iron', 'Potassium', 'Magnesium'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'toor-dal-cooked',
    name: 'Toor dal (plain boiled, medium consistency) – cooked',
    category: 'Lentils and dals',
    basis: 'cooked',
    per100g: { protein: 6.8, calories: 105, carbs: 17.5, fat: 0.5, fibre: 2.9 },
    servings: [{ label: '1 medium katori cooked dal', grams: 150 }],
    keyMicronutrients: ['Folate', 'Iron', 'Potassium'],
    source: 'Estimate based on IFCT 2017 (~3.2x cooked yield)',
    approx: true
  },
  {
    id: 'moong-dal-dry',
    name: 'Moong dal (yellow split) – dry',
    category: 'Lentils and dals',
    basis: 'dry',
    per100g: { protein: 23.9, calories: 348, carbs: 52.6, fat: 1.3, fibre: 8.2 },
    servings: [
      { label: '1 small katori dry', grams: 40 },
      { label: '1/2 cup dry', grams: 95 }
    ],
    keyMicronutrients: ['Folate', 'Iron', 'Magnesium', 'Vitamin B1'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'moong-dal-cooked',
    name: 'Moong dal (plain boiled) – cooked',
    category: 'Lentils and dals',
    basis: 'cooked',
    per100g: { protein: 7.5, calories: 108, carbs: 16.5, fat: 0.4, fibre: 2.6 },
    servings: [{ label: '1 medium katori cooked', grams: 150 }],
    keyMicronutrients: ['Folate', 'Iron', 'Potassium'],
    source: 'Estimate based on IFCT 2017 (~3.2x cooked yield)',
    approx: true
  },
  {
    id: 'whole-green-moong-dry',
    name: 'Whole green moong – dry',
    category: 'Lentils and dals',
    basis: 'dry',
    per100g: { protein: 22.5, calories: 326, carbs: 46.1, fat: 1.1, fibre: 17.0 },
    servings: [{ label: '1/4 cup dry', grams: 50 }],
    keyMicronutrients: ['Folate', 'Iron', 'Magnesium', 'Potassium'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'moong-sprouts-raw',
    name: 'Green moong sprouts – raw',
    category: 'Lentils and dals',
    basis: 'raw',
    per100g: { protein: 6.5, calories: 68, carbs: 9.8, fat: 0.3, fibre: 3.5 },
    servings: [{ label: '1 cup sprouts', grams: 100 }],
    keyMicronutrients: ['Vitamin C (increases on sprouting)', 'Folate', 'Iron'],
    source: 'Estimate based on sprouted green gram hydration',
    approx: true
  },
  {
    id: 'masoor-dal-dry',
    name: 'Masoor dal (red lentils, split) – dry',
    category: 'Lentils and dals',
    basis: 'dry',
    per100g: { protein: 24.3, calories: 322, carbs: 52.5, fat: 0.7, fibre: 10.4 },
    servings: [{ label: '1 small katori dry', grams: 40 }],
    keyMicronutrients: ['Iron', 'Folate', 'Zinc', 'Potassium'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'masoor-dal-cooked',
    name: 'Masoor dal (boiled) – cooked',
    category: 'Lentils and dals',
    basis: 'cooked',
    per100g: { protein: 8.1, calories: 108, carbs: 17.5, fat: 0.3, fibre: 3.5 },
    servings: [{ label: '1 medium katori cooked', grams: 150 }],
    keyMicronutrients: ['Iron', 'Folate', 'Potassium'],
    source: 'Estimate based on IFCT 2017 / USDA',
    approx: true
  },
  {
    id: 'chana-dal-dry',
    name: 'Chana dal (split Bengal gram) – dry',
    category: 'Lentils and dals',
    basis: 'dry',
    per100g: { protein: 21.5, calories: 329, carbs: 46.7, fat: 5.3, fibre: 15.1 },
    servings: [{ label: '1 small katori dry', grams: 40 }],
    keyMicronutrients: ['Folate', 'Iron', 'Zinc', 'Magnesium'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'chana-dal-cooked',
    name: 'Chana dal (boiled) – cooked',
    category: 'Lentils and dals',
    basis: 'cooked',
    per100g: { protein: 7.2, calories: 112, carbs: 15.8, fat: 1.8, fibre: 5.0 },
    servings: [{ label: '1 medium katori cooked', grams: 150 }],
    keyMicronutrients: ['Folate', 'Iron', 'Magnesium'],
    source: 'Estimate based on IFCT 2017 (~3x yield)',
    approx: true
  },
  {
    id: 'urad-dal-dry',
    name: 'Urad dal (black gram, split/washed) – dry',
    category: 'Lentils and dals',
    basis: 'dry',
    per100g: { protein: 23.0, calories: 324, carbs: 51.0, fat: 1.6, fibre: 11.9 },
    servings: [{ label: '1/4 cup dry', grams: 45 }],
    keyMicronutrients: ['Iron', 'Calcium', 'Folate', 'Magnesium'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },

  // ======================== BEANS AND LEGUMES ========================
  {
    id: 'rajma-dry',
    name: 'Rajma (red kidney beans) – dry',
    category: 'Beans and legumes',
    basis: 'dry',
    per100g: { protein: 19.9, calories: 299, carbs: 48.6, fat: 1.7, fibre: 16.5 },
    servings: [{ label: '1/4 cup dry (1 serving)', grams: 45 }],
    keyMicronutrients: ['Iron', 'Folate', 'Potassium', 'Magnesium'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'rajma-cooked',
    name: 'Rajma (soaked & boiled, drained) – cooked',
    category: 'Beans and legumes',
    basis: 'cooked',
    per100g: { protein: 8.7, calories: 127, carbs: 22.8, fat: 0.5, fibre: 6.4 },
    servings: [{ label: '1 cup boiled rajma', grams: 170 }],
    keyMicronutrients: ['Iron', 'Folate', 'Potassium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'kabuli-chana-dry',
    name: 'Kabuli chana (white chickpeas) – dry',
    category: 'Beans and legumes',
    basis: 'dry',
    per100g: { protein: 18.8, calories: 321, carbs: 44.0, fat: 5.1, fibre: 17.4 },
    servings: [{ label: '1/4 cup dry', grams: 45 }],
    keyMicronutrients: ['Folate', 'Iron', 'Magnesium', 'Zinc'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'kabuli-chana-cooked',
    name: 'Kabuli chana (boiled, drained) – cooked',
    category: 'Beans and legumes',
    basis: 'cooked',
    per100g: { protein: 8.9, calories: 164, carbs: 27.4, fat: 2.6, fibre: 7.6 },
    servings: [{ label: '1 cup boiled chole', grams: 164 }],
    keyMicronutrients: ['Folate', 'Iron', 'Manganese', 'Zinc'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'black-chana-dry',
    name: 'Kala chana (brown chickpeas) – dry',
    category: 'Beans and legumes',
    basis: 'dry',
    per100g: { protein: 18.8, calories: 287, carbs: 39.6, fat: 5.1, fibre: 25.2 },
    servings: [{ label: '1/4 cup dry', grams: 45 }],
    keyMicronutrients: ['Iron', 'Folate', 'Magnesium', 'Zinc'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'black-chana-cooked',
    name: 'Kala chana (soaked & boiled) – cooked',
    category: 'Beans and legumes',
    basis: 'cooked',
    per100g: { protein: 8.2, calories: 126, carbs: 17.4, fat: 2.2, fibre: 11.0 },
    servings: [{ label: '1 cup boiled kala chana', grams: 150 }],
    keyMicronutrients: ['Iron', 'Folate', 'Magnesium'],
    source: 'Estimate based on IFCT 2017 (~2.3x yield)',
    approx: true
  },
  {
    id: 'roasted-chana-dry',
    name: 'Roasted chana (bhuna chana, unsalted) – cooked',
    category: 'Beans and legumes',
    basis: 'cooked',
    per100g: { protein: 20.5, calories: 369, carbs: 58.0, fat: 5.3, fibre: 15.0 },
    servings: [{ label: '1 handful / 1/4 cup', grams: 30 }],
    keyMicronutrients: ['Iron', 'Folate', 'Potassium', 'Zinc'],
    source: 'Estimate based on IFCT 2017 Bengal gram',
    approx: true
  },
  {
    id: 'lobia-cooked',
    name: 'Lobia / Black-eyed peas (boiled) – cooked',
    category: 'Beans and legumes',
    basis: 'cooked',
    per100g: { protein: 7.7, calories: 116, carbs: 20.8, fat: 0.5, fibre: 6.5 },
    servings: [{ label: '1 cup boiled', grams: 165 }],
    keyMicronutrients: ['Folate', 'Iron', 'Magnesium'],
    source: 'USDA FoodData Central',
    approx: false
  },

  // ======================== NUTS AND SEEDS ========================
  {
    id: 'peanuts-raw',
    name: 'Peanuts (moongphali) – raw',
    category: 'Nuts and seeds',
    basis: 'raw',
    per100g: { protein: 25.8, calories: 567, carbs: 16.1, fat: 49.2, fibre: 8.5 },
    servings: [{ label: '1 small handful', grams: 25 }],
    keyMicronutrients: ['Niacin (B3)', 'Vitamin E', 'Magnesium', 'Folate'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'peanuts-roasted',
    name: 'Peanuts (dry roasted) – cooked',
    category: 'Nuts and seeds',
    basis: 'cooked',
    per100g: { protein: 24.4, calories: 587, carbs: 21.3, fat: 49.7, fibre: 8.4 },
    servings: [{ label: '2 tbsp / small handful', grams: 25 }],
    keyMicronutrients: ['Niacin (B3)', 'Vitamin E', 'Magnesium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'peanut-butter-natural',
    name: 'Peanut butter (unsweetened) – cooked',
    category: 'Nuts and seeds',
    basis: 'cooked',
    per100g: { protein: 25.0, calories: 588, carbs: 20.0, fat: 50.0, fibre: 8.0 },
    servings: [{ label: '1 tbsp', grams: 16 }],
    keyMicronutrients: ['Vitamin E', 'Niacin (B3)', 'Magnesium'],
    source: 'USDA FoodData Central / label estimate',
    approx: true
  },
  {
    id: 'almonds-raw',
    name: 'Almonds (badam) – raw',
    category: 'Nuts and seeds',
    basis: 'raw',
    per100g: { protein: 21.2, calories: 579, carbs: 21.6, fat: 49.9, fibre: 12.5 },
    servings: [
      { label: '10 almonds', grams: 12 },
      { label: '1 small handful', grams: 28 }
    ],
    keyMicronutrients: ['Vitamin E', 'Magnesium', 'Calcium', 'Riboflavin'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'walnuts-raw',
    name: 'Walnuts (akhrot) – raw',
    category: 'Nuts and seeds',
    basis: 'raw',
    per100g: { protein: 15.2, calories: 654, carbs: 13.7, fat: 65.2, fibre: 6.7 },
    servings: [{ label: '4–5 walnut halves', grams: 15 }],
    keyMicronutrients: ['Omega-3 (ALA)', 'Magnesium', 'Copper'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'cashews-raw',
    name: 'Cashews (kaju) – raw',
    category: 'Nuts and seeds',
    basis: 'raw',
    per100g: { protein: 18.2, calories: 553, carbs: 30.2, fat: 43.9, fibre: 3.3 },
    servings: [{ label: '10 cashews', grams: 15 }],
    keyMicronutrients: ['Copper', 'Magnesium', 'Zinc', 'Iron'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'chia-seeds-dry',
    name: 'Chia seeds – dry',
    category: 'Nuts and seeds',
    basis: 'dry',
    per100g: { protein: 16.5, calories: 486, carbs: 42.1, fat: 30.7, fibre: 34.4 },
    servings: [{ label: '1 tbsp', grams: 12 }],
    keyMicronutrients: ['Omega-3 (ALA)', 'Calcium', 'Magnesium', 'Iron'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'flax-seeds-dry',
    name: 'Flax seeds (alsi) – dry',
    category: 'Nuts and seeds',
    basis: 'dry',
    per100g: { protein: 18.3, calories: 534, carbs: 28.9, fat: 42.2, fibre: 27.3 },
    servings: [{ label: '1 tbsp', grams: 10 }],
    keyMicronutrients: ['Omega-3 (ALA)', 'Magnesium', 'Thiamine (B1)'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'pumpkin-seeds-dry',
    name: 'Pumpkin seeds (kaddu ke beej, hulled) – dry',
    category: 'Nuts and seeds',
    basis: 'dry',
    per100g: { protein: 30.2, calories: 559, carbs: 10.7, fat: 49.1, fibre: 6.0 },
    servings: [{ label: '1 tbsp', grams: 12 }, { label: '2 tbsp', grams: 24 }],
    keyMicronutrients: ['Magnesium', 'Zinc', 'Iron', 'Potassium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'sunflower-seeds-dry',
    name: 'Sunflower seeds (hulled) – dry',
    category: 'Nuts and seeds',
    basis: 'dry',
    per100g: { protein: 20.8, calories: 584, carbs: 20.0, fat: 51.5, fibre: 8.6 },
    servings: [{ label: '1 tbsp', grams: 10 }],
    keyMicronutrients: ['Vitamin E', 'Selenium', 'Magnesium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'sesame-seeds-dry',
    name: 'Sesame seeds (til) – dry',
    category: 'Nuts and seeds',
    basis: 'dry',
    per100g: { protein: 17.7, calories: 573, carbs: 23.4, fat: 49.7, fibre: 11.8 },
    servings: [{ label: '1 tbsp', grams: 9 }],
    keyMicronutrients: ['Calcium', 'Iron', 'Zinc', 'Copper'],
    source: 'USDA FoodData Central',
    approx: false
  },

  // ======================== GRAINS AND CEREALS ========================
  {
    id: 'rolled-oats-dry',
    name: 'Rolled / quick oats – dry',
    category: 'Grains and cereals',
    basis: 'dry',
    per100g: { protein: 13.2, calories: 379, carbs: 67.7, fat: 6.5, fibre: 10.1 },
    servings: [
      { label: '1/2 cup dry oats', grams: 40 },
      { label: '1 cup dry oats', grams: 80 }
    ],
    keyMicronutrients: ['Magnesium', 'Iron', 'Zinc', 'Beta-glucan fibre'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'white-rice-raw',
    name: 'White rice (raw, milled) – dry',
    category: 'Grains and cereals',
    basis: 'dry',
    per100g: { protein: 7.9, calories: 356, carbs: 78.2, fat: 0.5, fibre: 2.8 },
    servings: [{ label: '1/4 cup dry (1 small bowl cooked)', grams: 50 }],
    keyMicronutrients: ['Thiamine (B1)', 'Niacin (B3)', 'Magnesium'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'white-rice-cooked',
    name: 'White rice (steamed/boiled) – cooked',
    category: 'Grains and cereals',
    basis: 'cooked',
    per100g: { protein: 2.7, calories: 130, carbs: 28.2, fat: 0.3, fibre: 0.4 },
    servings: [{ label: '1 medium katori cooked rice', grams: 150 }],
    keyMicronutrients: ['Manganese', 'B vitamins (modest)'],
    source: 'USDA FoodData Central',
    approx: true
  },
  {
    id: 'brown-rice-raw',
    name: 'Brown rice – dry',
    category: 'Grains and cereals',
    basis: 'dry',
    per100g: { protein: 7.5, calories: 362, carbs: 76.2, fat: 2.7, fibre: 3.6 },
    servings: [{ label: '1/4 cup dry', grams: 50 }],
    keyMicronutrients: ['Magnesium', 'Phosphorus', 'Vitamin B6'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'brown-rice-cooked',
    name: 'Brown rice (boiled) – cooked',
    category: 'Grains and cereals',
    basis: 'cooked',
    per100g: { protein: 2.6, calories: 112, carbs: 23.5, fat: 0.9, fibre: 1.8 },
    servings: [{ label: '1 medium katori cooked', grams: 150 }],
    keyMicronutrients: ['Magnesium', 'Manganese'],
    source: 'USDA FoodData Central',
    approx: true
  },
  {
    id: 'whole-wheat-atta-dry',
    name: 'Whole wheat flour (atta) – dry',
    category: 'Grains and cereals',
    basis: 'dry',
    per100g: { protein: 10.6, calories: 320, carbs: 64.2, fat: 1.5, fibre: 11.4 },
    servings: [{ label: 'Flour for 2 medium rotis', grams: 60 }],
    keyMicronutrients: ['Iron', 'Magnesium', 'Zinc', 'B vitamins'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'roti-whole-wheat-cooked',
    name: 'Whole wheat roti / phulka (no ghee) – cooked',
    category: 'Grains and cereals',
    basis: 'cooked',
    per100g: { protein: 7.8, calories: 235, carbs: 47.0, fat: 1.1, fibre: 8.3 },
    servings: [
      { label: '1 medium roti', grams: 35 },
      { label: '2 medium rotis', grams: 70 }
    ],
    keyMicronutrients: ['Iron', 'Magnesium', 'Fibre'],
    source: 'Estimate from IFCT 2017 whole wheat atta',
    approx: true
  },
  {
    id: 'quinoa-dry',
    name: 'Quinoa – dry',
    category: 'Grains and cereals',
    basis: 'dry',
    per100g: { protein: 14.1, calories: 368, carbs: 64.2, fat: 6.1, fibre: 7.0 },
    servings: [{ label: '1/4 cup dry', grams: 45 }],
    keyMicronutrients: ['Iron', 'Magnesium', 'Folate', 'Zinc'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'quinoa-cooked',
    name: 'Quinoa (boiled) – cooked',
    category: 'Grains and cereals',
    basis: 'cooked',
    per100g: { protein: 4.4, calories: 120, carbs: 21.3, fat: 1.9, fibre: 2.8 },
    servings: [{ label: '1 cup cooked', grams: 185 }],
    keyMicronutrients: ['Magnesium', 'Iron', 'Folate'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'ragi-flour-dry',
    name: 'Ragi / Finger millet flour – dry',
    category: 'Grains and cereals',
    basis: 'dry',
    per100g: { protein: 7.2, calories: 320, carbs: 66.8, fat: 1.9, fibre: 11.2 },
    servings: [{ label: '2 tbsp flour', grams: 30 }],
    keyMicronutrients: ['Calcium (notably high)', 'Iron', 'Magnesium'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'jowar-flour-dry',
    name: 'Jowar / Sorghum flour – dry',
    category: 'Grains and cereals',
    basis: 'dry',
    per100g: { protein: 9.9, calories: 334, carbs: 67.7, fat: 1.7, fibre: 10.2 },
    servings: [{ label: 'Flour for 1 bhakri/roti', grams: 40 }],
    keyMicronutrients: ['Iron', 'Magnesium', 'Potassium'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'bajra-flour-dry',
    name: 'Bajra / Pearl millet flour – dry',
    category: 'Grains and cereals',
    basis: 'dry',
    per100g: { protein: 10.9, calories: 348, carbs: 61.8, fat: 5.4, fibre: 11.5 },
    servings: [{ label: 'Flour for 1 bajra roti', grams: 40 }],
    keyMicronutrients: ['Iron', 'Zinc', 'Magnesium'],
    source: 'IFCT 2017 (NIN)',
    approx: true
  },
  {
    id: 'poha-dry',
    name: 'Poha (flattened rice, medium/thick) – dry',
    category: 'Grains and cereals',
    basis: 'dry',
    per100g: { protein: 6.6, calories: 346, carbs: 77.3, fat: 1.2, fibre: 2.0 },
    servings: [{ label: '1 cup dry poha', grams: 60 }],
    keyMicronutrients: ['Iron (often higher in traditional processing)', 'B vitamins'],
    source: 'IFCT 2017 / Indian cereal estimate',
    approx: true
  },
  {
    id: 'dalia-dry',
    name: 'Dalia (broken wheat) – dry',
    category: 'Grains and cereals',
    basis: 'dry',
    per100g: { protein: 11.8, calories: 342, carbs: 69.0, fat: 1.7, fibre: 11.0 },
    servings: [{ label: '1/3 cup dry', grams: 50 }],
    keyMicronutrients: ['Iron', 'Magnesium', 'B vitamins'],
    source: 'Estimate based on IFCT 2017 wheat',
    approx: true
  },
  {
    id: 'besan-dry',
    name: 'Besan (chickpea / Bengal gram flour) – dry',
    category: 'Grains and cereals',
    basis: 'dry',
    per100g: { protein: 22.4, calories: 387, carbs: 57.8, fat: 6.7, fibre: 10.8 },
    servings: [
      { label: '2 tbsp', grams: 20 },
      { label: '1/2 cup (for 2 chillas)', grams: 60 }
    ],
    keyMicronutrients: ['Folate', 'Iron', 'Magnesium', 'Potassium'],
    source: 'USDA FoodData Central / IFCT 2017',
    approx: true
  },
  {
    id: 'whole-wheat-bread',
    name: 'Whole wheat bread / roti-wrap base – cooked',
    category: 'Grains and cereals',
    basis: 'cooked',
    per100g: { protein: 9.5, calories: 252, carbs: 43.0, fat: 3.4, fibre: 6.0 },
    servings: [{ label: '2 slices', grams: 60 }],
    keyMicronutrients: ['Iron', 'Niacin (B3)', 'Folate'],
    source: 'USDA / Indian bakery label estimate',
    approx: true
  },
  {
    id: 'makhana-dry',
    name: 'Makhana (fox nuts, plain) – dry',
    category: 'Grains and cereals',
    basis: 'dry',
    per100g: { protein: 9.7, calories: 347, carbs: 76.9, fat: 0.1, fibre: null },
    servings: [{ label: '1 large bowl (30 g)', grams: 30 }],
    keyMicronutrients: ['Potassium', 'Magnesium', 'Phosphorus'],
    source: 'IFCT / regional composition estimate (fibre varies)',
    approx: true
  },

  // ======================== VEGETABLES ========================
  {
    id: 'spinach-palak-raw',
    name: 'Spinach (palak) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 2.9, calories: 23, carbs: 3.6, fat: 0.4, fibre: 2.2 },
    servings: [{ label: '1 large handful / 2 cups leaves', grams: 60 }],
    keyMicronutrients: ['Folate', 'Vitamin A', 'Vitamin C', 'Iron (non-heme)', 'Potassium'],
    source: 'USDA FoodData Central / IFCT 2017',
    approx: false
  },
  {
    id: 'broccoli-raw',
    name: 'Broccoli – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 2.8, calories: 34, carbs: 6.6, fat: 0.4, fibre: 2.6 },
    servings: [{ label: '1 cup florets', grams: 90 }],
    keyMicronutrients: ['Vitamin C', 'Folate', 'Vitamin K', 'Potassium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'cauliflower-raw',
    name: 'Cauliflower (gobhi) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 1.9, calories: 25, carbs: 5.0, fat: 0.3, fibre: 2.0 },
    servings: [{ label: '1 cup florets', grams: 100 }],
    keyMicronutrients: ['Vitamin C', 'Folate', 'Vitamin B6'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'bhindi-okra-raw',
    name: 'Bhindi (okra / lady’s finger) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 1.9, calories: 33, carbs: 7.5, fat: 0.2, fibre: 3.2 },
    servings: [{ label: '1 cup chopped', grams: 100 }],
    keyMicronutrients: ['Vitamin C', 'Folate', 'Magnesium', 'Soluble fibre'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'tomato-raw',
    name: 'Tomato – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 0.9, calories: 18, carbs: 3.9, fat: 0.2, fibre: 1.2 },
    servings: [{ label: '1 medium tomato', grams: 80 }],
    keyMicronutrients: ['Vitamin C', 'Potassium', 'Lycopene', 'Vitamin A'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'onion-raw',
    name: 'Onion (pyaz) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 1.1, calories: 40, carbs: 9.3, fat: 0.1, fibre: 1.7 },
    servings: [{ label: '1 medium onion', grams: 80 }],
    keyMicronutrients: ['Vitamin C', 'Vitamin B6', 'Potassium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'carrot-raw',
    name: 'Carrot (gajar) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 0.9, calories: 41, carbs: 9.6, fat: 0.2, fibre: 2.8 },
    servings: [{ label: '1 medium carrot', grams: 75 }],
    keyMicronutrients: ['Vitamin A (beta-carotene)', 'Potassium', 'Vitamin K'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'cucumber-raw',
    name: 'Cucumber (kheera) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 0.7, calories: 15, carbs: 3.6, fat: 0.1, fibre: 0.5 },
    servings: [{ label: '1/2 cucumber sliced', grams: 100 }],
    keyMicronutrients: ['Hydration', 'Vitamin K', 'Potassium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'capsicum-raw',
    name: 'Capsicum / Bell pepper (green/coloured) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 0.9, calories: 20, carbs: 4.6, fat: 0.2, fibre: 1.7 },
    servings: [{ label: '1/2 medium capsicum', grams: 65 }],
    keyMicronutrients: ['Vitamin C', 'Vitamin B6', 'Vitamin A'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'cabbage-raw',
    name: 'Cabbage (patta gobhi) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 1.3, calories: 25, carbs: 5.8, fat: 0.1, fibre: 2.5 },
    servings: [{ label: '1 cup shredded', grams: 75 }],
    keyMicronutrients: ['Vitamin C', 'Vitamin K', 'Folate'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'french-beans-raw',
    name: 'French beans – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 1.8, calories: 31, carbs: 7.0, fat: 0.2, fibre: 2.7 },
    servings: [{ label: '1 cup chopped', grams: 100 }],
    keyMicronutrients: ['Vitamin C', 'Folate', 'Vitamin K'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'green-peas-raw',
    name: 'Green peas (matar) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 5.4, calories: 81, carbs: 14.5, fat: 0.4, fibre: 5.7 },
    servings: [{ label: '1/2 cup matar', grams: 70 }],
    keyMicronutrients: ['Vitamin C', 'Folate', 'Thiamine (B1)', 'Iron'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'sweet-potato-boiled',
    name: 'Sweet potato (shakarkandi, boiled) – cooked',
    category: 'Vegetables',
    basis: 'cooked',
    per100g: { protein: 1.4, calories: 76, carbs: 17.7, fat: 0.1, fibre: 2.5 },
    servings: [{ label: '1 medium sweet potato', grams: 130 }],
    keyMicronutrients: ['Vitamin A (beta-carotene)', 'Potassium', 'Vitamin C'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'potato-boiled',
    name: 'Potato (aloo, boiled) – cooked',
    category: 'Vegetables',
    basis: 'cooked',
    per100g: { protein: 1.9, calories: 87, carbs: 20.1, fat: 0.1, fibre: 1.8 },
    servings: [{ label: '1 medium potato', grams: 130 }],
    keyMicronutrients: ['Potassium', 'Vitamin C', 'Vitamin B6'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'lauki-raw',
    name: 'Bottle gourd (lauki / doodhi) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 0.6, calories: 14, carbs: 3.4, fat: 0.0, fibre: 0.5 },
    servings: [{ label: '1 cup cubed', grams: 120 }],
    keyMicronutrients: ['Hydration', 'Potassium', 'Vitamin C'],
    source: 'USDA / IFCT 2017',
    approx: true
  },
  {
    id: 'beetroot-raw',
    name: 'Beetroot (chukandar) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 1.6, calories: 43, carbs: 9.6, fat: 0.2, fibre: 2.8 },
    servings: [{ label: '1/2 medium beet', grams: 60 }],
    keyMicronutrients: ['Folate', 'Potassium', 'Manganese'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'mushrooms-raw',
    name: 'Button mushrooms – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 3.1, calories: 22, carbs: 3.3, fat: 0.3, fibre: 1.0 },
    servings: [{ label: '1 cup sliced', grams: 75 }],
    keyMicronutrients: ['Riboflavin (B2)', 'Niacin (B3)', 'Selenium', 'Potassium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'ginger-raw',
    name: 'Ginger root (adrak) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 1.8, calories: 80, carbs: 17.8, fat: 0.8, fibre: 2.0 },
    servings: [{ label: '1 inch piece (grated)', grams: 10 }],
    keyMicronutrients: ['Potassium', 'Magnesium', 'Bioactive gingerols'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'garlic-raw',
    name: 'Garlic (lehsun) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 6.4, calories: 149, carbs: 33.1, fat: 0.5, fibre: 2.1 },
    servings: [{ label: '3 cloves', grams: 9 }],
    keyMicronutrients: ['Vitamin B6', 'Manganese', 'Vitamin C'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'coriander-leaves-raw',
    name: 'Fresh coriander leaves (dhaniya) – raw',
    category: 'Vegetables',
    basis: 'raw',
    per100g: { protein: 2.1, calories: 23, carbs: 3.7, fat: 0.5, fibre: 2.8 },
    servings: [{ label: '2 tbsp chopped', grams: 10 }],
    keyMicronutrients: ['Vitamin A', 'Vitamin C', 'Vitamin K'],
    source: 'USDA FoodData Central',
    approx: false
  },

  // ======================== FRUITS ========================
  {
    id: 'banana-raw',
    name: 'Banana (ripe) – raw',
    category: 'Fruits',
    basis: 'raw',
    per100g: { protein: 1.1, calories: 89, carbs: 22.8, fat: 0.3, fibre: 2.6 },
    servings: [{ label: '1 medium banana (peeled)', grams: 110 }],
    keyMicronutrients: ['Potassium', 'Vitamin B6', 'Vitamin C'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'guava-raw',
    name: 'Guava (amrood) – raw',
    category: 'Fruits',
    basis: 'raw',
    per100g: { protein: 2.6, calories: 68, carbs: 14.3, fat: 1.0, fibre: 5.4 },
    servings: [{ label: '1 medium guava', grams: 110 }],
    keyMicronutrients: ['Vitamin C (very high)', 'Fibre', 'Potassium', 'Folate'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'apple-raw',
    name: 'Apple (with peel) – raw',
    category: 'Fruits',
    basis: 'raw',
    per100g: { protein: 0.3, calories: 52, carbs: 13.8, fat: 0.2, fibre: 2.4 },
    servings: [{ label: '1 medium apple', grams: 150 }],
    keyMicronutrients: ['Soluble pectin fibre', 'Vitamin C', 'Potassium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'papaya-raw',
    name: 'Papaya (ripe) – raw',
    category: 'Fruits',
    basis: 'raw',
    per100g: { protein: 0.5, calories: 43, carbs: 10.8, fat: 0.3, fibre: 1.7 },
    servings: [{ label: '1 bowl cubed', grams: 150 }],
    keyMicronutrients: ['Vitamin C', 'Vitamin A', 'Folate', 'Potassium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'orange-raw',
    name: 'Orange / Malta – raw',
    category: 'Fruits',
    basis: 'raw',
    per100g: { protein: 0.9, calories: 47, carbs: 11.8, fat: 0.1, fibre: 2.4 },
    servings: [{ label: '1 medium orange (peeled)', grams: 130 }],
    keyMicronutrients: ['Vitamin C', 'Folate', 'Potassium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'pomegranate-raw',
    name: 'Pomegranate seeds (anaar) – raw',
    category: 'Fruits',
    basis: 'raw',
    per100g: { protein: 1.7, calories: 83, carbs: 18.7, fat: 1.2, fibre: 4.0 },
    servings: [{ label: '1/2 cup arils', grams: 85 }],
    keyMicronutrients: ['Vitamin C', 'Vitamin K', 'Folate', 'Potassium'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'mango-raw',
    name: 'Mango (ripe) – raw',
    category: 'Fruits',
    basis: 'raw',
    per100g: { protein: 0.8, calories: 60, carbs: 15.0, fat: 0.4, fibre: 1.6 },
    servings: [{ label: '1 cup diced', grams: 150 }],
    keyMicronutrients: ['Vitamin C', 'Vitamin A', 'Folate'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'watermelon-raw',
    name: 'Watermelon (tarbooz) – raw',
    category: 'Fruits',
    basis: 'raw',
    per100g: { protein: 0.6, calories: 30, carbs: 7.6, fat: 0.2, fibre: 0.4 },
    servings: [{ label: '1 bowl cubed', grams: 200 }],
    keyMicronutrients: ['Hydration', 'Lycopene', 'Vitamin C'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'lemon-juice-raw',
    name: 'Lemon / Nimbu juice – raw',
    category: 'Fruits',
    basis: 'raw',
    per100g: { protein: 0.4, calories: 22, carbs: 6.9, fat: 0.2, fibre: 0.3 },
    servings: [{ label: '1 tbsp juice', grams: 15 }],
    keyMicronutrients: ['Vitamin C (iron absorption booster)'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'dates-dry',
    name: 'Dates (khajoor, pitted) – dry',
    category: 'Fruits',
    basis: 'dry',
    per100g: { protein: 1.8, calories: 277, carbs: 75.0, fat: 0.2, fibre: 6.7 },
    servings: [{ label: '2 dates', grams: 16 }],
    keyMicronutrients: ['Potassium', 'Magnesium', 'Copper', 'Iron'],
    source: 'USDA FoodData Central',
    approx: false
  },

  // ======================== PANTRY AND COOKING FATS ========================
  {
    id: 'cooking-oil',
    name: 'Vegetable / groundnut / mustard cooking oil – raw',
    category: 'Pantry and cooking fats',
    basis: 'raw',
    per100g: { protein: 0, calories: 884, carbs: 0, fat: 100, fibre: 0 },
    servings: [
      { label: '1 tsp', grams: 5 },
      { label: '1 tbsp', grams: 14 }
    ],
    keyMicronutrients: ['Vitamin E', 'Unsaturated fatty acids'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'ghee-clarified',
    name: 'Ghee (clarified butter) – raw',
    category: 'Pantry and cooking fats',
    basis: 'raw',
    per100g: { protein: 0, calories: 876, carbs: 0, fat: 99.5, fibre: 0 },
    servings: [
      { label: '1 tsp', grams: 5 },
      { label: '1 tbsp', grams: 14 }
    ],
    keyMicronutrients: ['Vitamin A', 'Vitamin E (small amounts)'],
    source: 'USDA FoodData Central',
    approx: true
  },
  {
    id: 'honey-raw',
    name: 'Honey – raw',
    category: 'Pantry and cooking fats',
    basis: 'raw',
    per100g: { protein: 0.3, calories: 304, carbs: 82.4, fat: 0, fibre: 0.2 },
    servings: [{ label: '1 tsp', grams: 7 }],
    keyMicronutrients: ['Trace minerals'],
    source: 'USDA FoodData Central',
    approx: false
  },
  {
    id: 'jaggery-dry',
    name: 'Jaggery (gud) – dry',
    category: 'Pantry and cooking fats',
    basis: 'dry',
    per100g: { protein: 0.4, calories: 383, carbs: 95.0, fat: 0.1, fibre: null },
    servings: [{ label: '1 tbsp grated', grams: 12 }],
    keyMicronutrients: ['Trace iron & potassium (varies widely by batch)'],
    source: 'IFCT / regional estimate',
    approx: true
  },
  {
    id: 'coconut-grated-raw',
    name: 'Fresh coconut (grated) – raw',
    category: 'Pantry and cooking fats',
    basis: 'raw',
    per100g: { protein: 3.3, calories: 354, carbs: 15.2, fat: 33.5, fibre: 9.0 },
    servings: [{ label: '2 tbsp grated', grams: 20 }],
    keyMicronutrients: ['Manganese', 'Copper', 'Iron'],
    source: 'USDA FoodData Central',
    approx: false
  }
];
