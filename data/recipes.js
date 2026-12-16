/**
 * nutriG — Student-Friendly Recipes Database
 *
 * SCHEMA (every entry in RECIPES):
 * {
 *   id: string,
 *   name: string,
 *   emoji: string,
 *   image: string,              // Relative path in assets/images/recipes/ or external URL
 *   description: string,
 *   prepMin: number,
 *   cookMin: number,
 *   servings: number,
 *   categories: Array<'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks'>,
 *   tags: Array<'vegetarian' | 'non-vegetarian' | 'high-protein' | 'under-20' | 'budget' | 'indian' | 'international'>,
 *   ingredients: Array<{
 *     foodId: string | null,    // Matches FOODS[].id (null only for trace spices/water)
 *     name: string,
 *     grams: number,            // Mass in g (or ml ~ g for milk/oil/lemon) used for nutrition math
 *     measure: string,          // Household measure e.g. "1/2 cup (100 g)" or "1 tsp (5 ml)"
 *     trace?: boolean           // true for zero/negligible-calorie spices, salt, water
 *   }>,
 *   steps: string[],
 *   tips: string[],
 *   substitutions: string[],
 *   storage: string
 * }
 *
 * Note: Recipe nutrition is always computed dynamically from ingredients x FOODS per100g.
 */

export const RECIPE_FILTER_CHIPS = [
  { id: 'Breakfast', type: 'category', label: 'Breakfast' },
  { id: 'Lunch', type: 'category', label: 'Lunch' },
  { id: 'Dinner', type: 'category', label: 'Dinner' },
  { id: 'Snacks', type: 'category', label: 'Snacks' },
  { id: 'vegetarian', type: 'tag', label: 'Vegetarian' },
  { id: 'non-vegetarian', type: 'tag', label: 'Non-vegetarian' },
  { id: 'high-protein', type: 'tag', label: 'High protein' },
  { id: 'under-20', type: 'tag', label: 'Under 20 minutes' },
  { id: 'budget', type: 'tag', label: 'Budget-friendly' },
  { id: 'indian', type: 'tag', label: 'Indian' },
  { id: 'international', type: 'tag', label: 'International' }
];

export const RECIPES = [
  // 1. Moong Dal Chilla
  {
    id: 'moong-dal-chilla',
    name: 'Moong Dal & Paneer Chilla',
    emoji: '🥞',
    image: 'assets/images/recipes/moong-dal-chilla.jpg',
    description: 'Crisp savoury yellow moong lentil crepes stuffed with spiced crumbled paneer and coriander.',
    prepMin: 10,
    cookMin: 12,
    servings: 2,
    categories: ['Breakfast', 'Snacks'],
    tags: ['vegetarian', 'high-protein', 'budget', 'indian'],
    ingredients: [
      { foodId: 'moong-dal-dry', name: 'Yellow moong dal (soaked 2 hrs)', grams: 100, measure: '1/2 cup dry (100 g)' },
      { foodId: 'paneer-commercial', name: 'Crumbled paneer', grams: 60, measure: '1/3 cup crumbled (60 g)' },
      { foodId: 'onion-raw', name: 'Finely chopped onion', grams: 40, measure: '1/2 small onion (40 g)' },
      { foodId: 'ginger-raw', name: 'Grated ginger', grams: 5, measure: '1 tsp (5 g)' },
      { foodId: 'coriander-leaves-raw', name: 'Chopped coriander', grams: 10, measure: '2 tbsp (10 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Jeera, turmeric, green chilli & salt', grams: 3, measure: 'to taste', trace: true }
    ],
    steps: [
      'Rinse and soak yellow moong dal for 2 hours (or 45 min in warm water), then drain.',
      'Blend the soaked dal with ginger and just enough water (~80 ml) to form a smooth, pourable batter; stir in salt and turmeric.',
      'Toss crumbled paneer with onion, coriander, jeera, and a pinch of salt.',
      'Spread a ladle of batter onto a lightly oiled non-stick tawa, drizzle a few drops of oil, and cook 2 minutes per side until golden.',
      'Spoon paneer filling onto one half, fold, and serve hot with curd or green chutney.'
    ],
    tips: [
      'A pinch of hing (asafoetida) in the batter makes chillas extra gentle on digestion.',
      'Keep the pan medium-hot before pouring so the chilla doesn’t stick.'
    ],
    substitutions: [
      'Swap paneer for grated tofu or 2 boiled egg whites for a dairy-free filling.',
      'Use whole green moong (soaked overnight) for an extra fibre boost.'
    ],
    storage: 'Batter keeps refrigerated for up to 2 days in an airtight container.'
  },

  // 2. Besan Chilla
  {
    id: 'besan-veg-chilla',
    name: 'Veggie Besan Chilla',
    emoji: '🫓',
    image: 'assets/images/recipes/besan-veg-chilla.jpg',
    description: '15-minute spiced chickpea flour pancakes loaded with tomato, onion, and ajwain.',
    prepMin: 5,
    cookMin: 10,
    servings: 2,
    categories: ['Breakfast', 'Snacks'],
    tags: ['vegetarian', 'high-protein', 'under-20', 'budget', 'indian'],
    ingredients: [
      { foodId: 'besan-dry', name: 'Besan (chickpea flour)', grams: 90, measure: '3/4 cup (90 g)' },
      { foodId: 'onion-raw', name: 'Finely chopped onion', grams: 40, measure: '1/2 small (40 g)' },
      { foodId: 'tomato-raw', name: 'Finely chopped tomato', grams: 50, measure: '1 small (50 g)' },
      { foodId: 'spinach-palak-raw', name: 'Finely shredded palak', grams: 30, measure: '1/2 cup chopped (30 g)' },
      { foodId: 'curd-dahi-plain', name: 'Plain curd (for batter & side)', grams: 80, measure: '1/3 cup (80 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Ajwain, turmeric, red chilli & salt', grams: 3, measure: '1/2 tsp each', trace: true }
    ],
    steps: [
      'Whisk besan, 2 tbsp curd, water (~100 ml), ajwain, turmeric, chilli, and salt into a lump-free batter.',
      'Fold in onion, tomato, and chopped spinach; rest 5 minutes.',
      'Heat a lightly greased tawa, pour half the batter, and spread gently into a thin circle.',
      'Cook 2–3 minutes on medium heat until crisp at the edges, flip, and cook 1–2 minutes more. Serve with remaining curd.'
    ],
    tips: [
      'Crushing ajwain (carom seeds) between your palms before adding improves flavour and digestive comfort.'
    ],
    substitutions: [
      'Swap spinach with grated carrot or finely chopped capsicum.'
    ],
    storage: 'Best eaten fresh; cooked chillas wrap well in foil for lunchboxes up to 6 hours.'
  },

  // 3. Paneer Bhurji
  {
    id: 'paneer-bhurji-toast',
    name: 'Quick Masala Paneer Bhurji',
    emoji: '🧀',
    image: 'assets/images/recipes/paneer-bhurji-toast.jpg',
    description: 'Soft crumbled paneer tossed with onions, tomatoes, peas, and toasted whole-wheat bread.',
    prepMin: 7,
    cookMin: 10,
    servings: 2,
    categories: ['Breakfast', 'Lunch', 'Dinner'],
    tags: ['vegetarian', 'high-protein', 'under-20', 'indian'],
    ingredients: [
      { foodId: 'paneer-commercial', name: 'Fresh paneer (crumbled)', grams: 150, measure: '1 cup crumbled (150 g)' },
      { foodId: 'onion-raw', name: 'Chopped onion', grams: 60, measure: '1 small-medium (60 g)' },
      { foodId: 'tomato-raw', name: 'Chopped tomato', grams: 75, measure: '1 medium (75 g)' },
      { foodId: 'green-peas-raw', name: 'Green peas (matar)', grams: 40, measure: '1/3 cup (40 g)' },
      { foodId: 'whole-wheat-bread', name: 'Whole-wheat bread slices', grams: 120, measure: '4 slices (120 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Jeera, turmeric, pav bhaji or garam masala, salt', grams: 3, measure: 'to taste', trace: true }
    ],
    steps: [
      'Heat oil in a pan, crackle jeera, and sauté chopped onion for 3 minutes until translucent.',
      'Add tomatoes, peas, turmeric, masala, and salt; cook 3–4 minutes until tomatoes soften.',
      'Stir in crumbled paneer and cook gently for 2 minutes (do not overcook so paneer stays soft).',
      'Toast the whole-wheat bread slices and serve topped with warm bhurji.'
    ],
    tips: [
      'Add a splash (1–2 tbsp) of water or milk at the end if your paneer feels dry.'
    ],
    substitutions: [
      'Serve with 2 whole-wheat rotis instead of bread, or use low-fat paneer.'
    ],
    storage: 'Refrigerates well for 2 days; reheat gently on a pan.'
  },

  // 4. Egg-Stuffed Paratha
  {
    id: 'egg-stuffed-paratha',
    name: 'Egg-Stuffed Whole Wheat Paratha',
    emoji: '🥚',
    image: 'assets/images/recipes/egg-stuffed-paratha.jpg',
    description: 'Flaky whole-wheat paratha filled with spiced beaten egg, onion, and coriander.',
    prepMin: 10,
    cookMin: 10,
    servings: 2,
    categories: ['Breakfast', 'Dinner'],
    tags: ['non-vegetarian', 'high-protein', 'under-20', 'budget', 'indian'],
    ingredients: [
      { foodId: 'whole-wheat-atta-dry', name: 'Whole wheat atta', grams: 90, measure: '3/4 cup (90 g)' },
      { foodId: 'egg-whole-raw', name: 'Whole eggs', grams: 100, measure: '2 large eggs (100 g)' },
      { foodId: 'onion-raw', name: 'Finely chopped onion', grams: 30, measure: '2 tbsp (30 g)' },
      { foodId: 'coriander-leaves-raw', name: 'Fresh coriander', grams: 10, measure: '2 tbsp (10 g)' },
      { foodId: 'ghee-clarified', name: 'Ghee or oil for roasting', grams: 10, measure: '2 tsp (10 g)' },
      { foodId: 'curd-dahi-plain', name: 'Plain curd (side)', grams: 100, measure: '1 katori (100 g)' },
      { foodId: null, name: 'Salt, black pepper, chilli', grams: 2, measure: 'to taste', trace: true }
    ],
    steps: [
      'Knead atta with water and a pinch of salt into a soft dough; rest 5 minutes and divide into 2 balls.',
      'Beat eggs with chopped onion, coriander, salt, and pepper.',
      'Roll each dough ball into a paratha, cook one side lightly on a hot tawa, flip, and slit open the puffed pocket (or pour beaten egg over the half-cooked paratha and fold).',
      'Cook with 1 tsp ghee per paratha on medium heat until the egg inside sets completely. Serve with curd.'
    ],
    tips: [
      'Alternatively, make a quick plain roti and pour the egg mixture directly on the tawa under the roti like a Kolkata egg roll!'
    ],
    substitutions: [
      'Use 1 whole egg + 2 egg whites for higher protein.'
    ],
    storage: 'Best eaten hot off the tawa.'
  },

  // 5. Sprouts Poha
  {
    id: 'sprouts-kanda-poha',
    name: 'Moong Sprouts Kanda Poha',
    emoji: '🍋',
    image: 'assets/images/recipes/sprouts-kanda-poha.jpg',
    description: 'Classic Maharashtra-style flattened rice upgraded with steamed green moong sprouts, peanuts, and nimbu.',
    prepMin: 8,
    cookMin: 10,
    servings: 2,
    categories: ['Breakfast', 'Snacks'],
    tags: ['vegetarian', 'under-20', 'budget', 'indian'],
    ingredients: [
      { foodId: 'poha-dry', name: 'Thick poha (rinsed)', grams: 90, measure: '1.5 cups dry (90 g)' },
      { foodId: 'moong-sprouts-raw', name: 'Green moong sprouts', grams: 100, measure: '1 cup sprouts (100 g)' },
      { foodId: 'onion-raw', name: 'Sliced onion', grams: 60, measure: '1 small-medium (60 g)' },
      { foodId: 'peanuts-roasted', name: 'Roasted peanuts', grams: 25, measure: '2 tbsp (25 g)' },
      { foodId: 'lemon-juice-raw', name: 'Fresh lemon juice', grams: 15, measure: '1 tbsp (15 ml)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Mustard seeds, curry leaves, turmeric, salt', grams: 3, measure: 'to taste', trace: true }
    ],
    steps: [
      'Rinse poha in a strainer under running water for 10 seconds and let it drain soft (do not soak).',
      'Heat oil in a kadhai; add mustard seeds and curry leaves, then sauté onion until soft.',
      'Add moong sprouts, turmeric, and salt; cover and steam for 3 minutes until sprouts are tender.',
      'Fold in drained poha and roasted peanuts, warm through for 2 minutes, turn off heat, and finish with fresh lemon juice.'
    ],
    tips: [
      'Lemon juice at the end brightens flavour and boosts iron absorption from poha and sprouts.'
    ],
    substitutions: [
      'Add 50 g boiled green peas or crumbled paneer for extra protein.'
    ],
    storage: 'Best fresh; stays okay in a lunchbox for 4–5 hours.'
  },

  // 6. Masala Omelette
  {
    id: 'masala-omelette-toast',
    name: 'Hostel-Style Masala Omelette',
    emoji: '🍳',
    image: 'assets/images/recipes/masala-omelette-toast.jpg',
    description: 'Fluffy 3-egg Indian omelette with onion, tomato, capsicum, and whole-wheat toast.',
    prepMin: 5,
    cookMin: 6,
    servings: 1,
    categories: ['Breakfast', 'Snacks'],
    tags: ['non-vegetarian', 'high-protein', 'under-20', 'budget', 'indian'],
    ingredients: [
      { foodId: 'egg-whole-raw', name: 'Whole eggs', grams: 150, measure: '3 large eggs (150 g)' },
      { foodId: 'onion-raw', name: 'Finely chopped onion', grams: 30, measure: '2 tbsp (30 g)' },
      { foodId: 'tomato-raw', name: 'Finely chopped tomato', grams: 35, measure: '2 tbsp (35 g)' },
      { foodId: 'capsicum-raw', name: 'Finely chopped capsicum', grams: 25, measure: '2 tbsp (25 g)' },
      { foodId: 'whole-wheat-bread', name: 'Toasted whole-wheat bread', grams: 60, measure: '2 slices (60 g)' },
      { foodId: 'cooking-oil', name: 'Oil or butter', grams: 5, measure: '1 tsp (5 ml)' },
      { foodId: null, name: 'Turmeric, pepper, salt', grams: 2, measure: 'pinch', trace: true }
    ],
    steps: [
      'Whisk eggs thoroughly with 1 tbsp water, salt, turmeric, and pepper until frothy.',
      'Stir in onion, tomato, and capsicum.',
      'Heat oil in a small pan on medium-low, pour egg mix, and cook 2–3 minutes until bottom sets; flip or fold and cook 1 minute more.',
      'Serve alongside toasted whole-wheat bread.'
    ],
    tips: [
      'A tiny splash of milk or water while beating eggs keeps the omelette tender.'
    ],
    substitutions: [
      'Use 2 whole eggs + 2 egg whites if you prefer lower fat and extra protein.'
    ],
    storage: 'Eat fresh.'
  },

  // 7. Egg Bhurji
  {
    id: 'homestyle-egg-bhurji',
    name: 'Spiced Egg Bhurji & Roti',
    emoji: '🥚',
    image: 'assets/images/recipes/homestyle-egg-bhurji.jpg',
    description: 'Soft, fragrant Indian scrambled eggs with ginger, tomato, and warm whole-wheat rotis.',
    prepMin: 6,
    cookMin: 8,
    servings: 1,
    categories: ['Breakfast', 'Lunch', 'Dinner'],
    tags: ['non-vegetarian', 'high-protein', 'under-20', 'budget', 'indian'],
    ingredients: [
      { foodId: 'egg-whole-raw', name: 'Whole eggs', grams: 100, measure: '2 large eggs (100 g)' },
      { foodId: 'egg-white-raw', name: 'Extra egg whites', grams: 66, measure: '2 egg whites (66 g)' },
      { foodId: 'onion-raw', name: 'Chopped onion', grams: 40, measure: '1/2 small (40 g)' },
      { foodId: 'tomato-raw', name: 'Chopped tomato', grams: 50, measure: '1 small (50 g)' },
      { foodId: 'roti-whole-wheat-cooked', name: 'Whole-wheat rotis', grams: 70, measure: '2 medium rotis (70 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 5, measure: '1 tsp (5 ml)' },
      { foodId: null, name: 'Jeera, turmeric, garam masala, salt', grams: 2, measure: 'to taste', trace: true }
    ],
    steps: [
      'Heat oil, add jeera, and sauté onion for 2–3 minutes.',
      'Add tomatoes, turmeric, garam masala, and salt; cook until soft.',
      'Pour beaten eggs and whites into the pan and stir gently over low heat until soft curds form.',
      'Serve hot with 2 warm rotis.'
    ],
    tips: [
      'Remove the pan from heat just before eggs look completely dry—residual heat finishes them softly.'
    ],
    substitutions: [
      'Serve over cooked rice or stuffed inside a whole-wheat wrap.'
    ],
    storage: 'Best fresh; keeps up to 24 hours refrigerated.'
  },

  // 8. Homestyle Egg Curry
  {
    id: 'homestyle-egg-curry',
    name: 'Light Homestyle Egg Curry',
    emoji: '🍛',
    image: 'assets/images/recipes/homestyle-egg-curry.jpg',
    description: 'Hard-boiled eggs simmered in an onion-tomato-ginger gravy paired with steamed rice.',
    prepMin: 10,
    cookMin: 18,
    servings: 2,
    categories: ['Lunch', 'Dinner'],
    tags: ['non-vegetarian', 'high-protein', 'budget', 'indian'],
    ingredients: [
      { foodId: 'egg-whole-boiled', name: 'Hard-boiled eggs (peeled & scored)', grams: 200, measure: '4 boiled eggs (200 g)' },
      { foodId: 'onion-raw', name: 'Finely chopped onion', grams: 80, measure: '1 medium (80 g)' },
      { foodId: 'tomato-raw', name: 'Pureed/chopped tomatoes', grams: 160, measure: '2 medium (160 g)' },
      { foodId: 'ginger-raw', name: 'Ginger', grams: 10, measure: '1 inch piece (10 g)' },
      { foodId: 'garlic-raw', name: 'Garlic cloves', grams: 9, measure: '3 cloves (9 g)' },
      { foodId: 'white-rice-cooked', name: 'Steamed white rice', grams: 300, measure: '2 katoris cooked (300 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 14, measure: '1 tbsp (14 ml)' },
      { foodId: null, name: 'Turmeric, coriander powder, garam masala, salt', grams: 5, measure: 'to taste', trace: true }
    ],
    steps: [
      'Heat oil in a deep pan, sauté onion, ginger, and garlic until golden brown.',
      'Add chopped/pureed tomatoes and spices; cook 6–7 minutes until thick and fragrant.',
      'Add 1 cup warm water and simmer 4 minutes.',
      'Make shallow slits on boiled eggs, gently drop them into the simmering gravy for 3–4 minutes, and serve with steamed rice.'
    ],
    tips: [
      'Shallow slits help eggs soak up the masala without needing deep frying.'
    ],
    substitutions: [
      'Swap white rice for 2 rotis per person or brown rice.'
    ],
    storage: 'Keeps refrigerated up to 2 days.'
  },

  // 9. Quick Egg Fried Rice
  {
    id: 'quick-egg-fried-rice',
    name: '15-Minute Veg & Egg Fried Rice',
    emoji: '🍚',
    image: 'assets/images/recipes/quick-egg-fried-rice.jpg',
    description: 'Leftover cooked rice wok-tossed with eggs, carrots, beans, cabbage, and garlic.',
    prepMin: 8,
    cookMin: 8,
    servings: 2,
    categories: ['Lunch', 'Dinner'],
    tags: ['non-vegetarian', 'under-20', 'budget', 'international'],
    ingredients: [
      { foodId: 'white-rice-cooked', name: 'Day-old cooked rice', grams: 260, measure: '2 cups cooked (260 g)' },
      { foodId: 'egg-whole-raw', name: 'Whole eggs', grams: 150, measure: '3 eggs (150 g)' },
      { foodId: 'carrot-raw', name: 'Finely diced carrot', grams: 60, measure: '1/2 cup (60 g)' },
      { foodId: 'french-beans-raw', name: 'Chopped french beans', grams: 60, measure: '1/2 cup (60 g)' },
      { foodId: 'cabbage-raw', name: 'Shredded cabbage', grams: 60, measure: '3/4 cup (60 g)' },
      { foodId: 'garlic-raw', name: 'Minced garlic', grams: 6, measure: '2 cloves (6 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Soy sauce (1 tsp), black pepper, salt', grams: 5, measure: 'to taste', trace: true }
    ],
    steps: [
      'Heat half the oil in a wok/pan, scramble beaten eggs softly, and set aside.',
      'In the remaining oil, toss garlic, carrot, beans, and cabbage on high heat for 3 minutes so veggies stay crisp-tender.',
      'Add cold cooked rice, soy sauce, pepper, and salt; toss 2–3 minutes.',
      'Fold scrambled eggs back in and serve immediately.'
    ],
    tips: [
      'Chilled leftover rice separates cleanly without turning mushy.'
    ],
    substitutions: [
      'Use firm crumbled tofu instead of eggs for a vegetarian version.'
    ],
    storage: 'Refrigerates up to 24 hours; reheat piping hot.'
  },

  // 10. Grilled Chicken Rice Bowl
  {
    id: 'grilled-chicken-herb-bowl',
    name: 'Tandoori-Spiced Chicken Rice Bowl',
    emoji: '🍗',
    image: 'assets/images/recipes/grilled-chicken-herb-bowl.jpg',
    description: 'Juicy curd-marinated pan-grilled chicken breast over rice with crunchy cucumber-tomato salad.',
    prepMin: 12,
    cookMin: 14,
    servings: 2,
    categories: ['Lunch', 'Dinner'],
    tags: ['non-vegetarian', 'high-protein', 'indian'],
    ingredients: [
      { foodId: 'chicken-breast-raw', name: 'Chicken breast (cubed)', grams: 250, measure: '250 g raw' },
      { foodId: 'curd-dahi-plain', name: 'Plain curd (marinade & mint dip)', grams: 100, measure: '1/2 cup (100 g)' },
      { foodId: 'white-rice-cooked', name: 'Steamed rice', grams: 260, measure: '2 small bowls cooked (260 g)' },
      { foodId: 'cucumber-raw', name: 'Diced cucumber', grams: 80, measure: '1/2 cucumber (80 g)' },
      { foodId: 'tomato-raw', name: 'Diced tomato', grams: 80, measure: '1 medium (80 g)' },
      { foodId: 'lemon-juice-raw', name: 'Lemon juice', grams: 15, measure: '1 tbsp (15 ml)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Tandoori masala, ginger-garlic paste, salt', grams: 5, measure: 'to taste', trace: true }
    ],
    steps: [
      'Marinate chicken cubes in 3 tbsp curd, half the lemon juice, tandoori masala, and salt for 10+ minutes.',
      'Sear chicken in a hot greased pan for 5–6 minutes per side until cooked through and lightly charred.',
      'Toss cucumber and tomato with remaining lemon juice and a pinch of salt.',
      'Assemble bowls with rice, grilled chicken, fresh salad, and remaining curd on the side.'
    ],
    tips: [
      'Cut chicken into even 2 cm cubes so it cooks evenly in under 10 minutes.'
    ],
    substitutions: [
      'Swap rice with quinoa or 2 rotis per bowl.'
    ],
    storage: 'Cooked chicken keeps 3 days in the fridge—great for hostel meal prep.'
  },

  // 11. Chicken Tikka Wrap
  {
    id: 'quick-chicken-wrap',
    name: 'Tawa Chicken & Curd Salad Wrap',
    emoji: '🌯',
    image: 'assets/images/recipes/quick-chicken-wrap.jpg',
    description: 'High-protein whole-wheat roti wrap packed with spiced chicken, crunchy cabbage, and mint dahi.',
    prepMin: 8,
    cookMin: 10,
    servings: 1,
    categories: ['Lunch', 'Dinner'],
    tags: ['non-vegetarian', 'high-protein', 'under-20', 'indian'],
    ingredients: [
      { foodId: 'chicken-breast-raw', name: 'Chicken breast strips', grams: 120, measure: '120 g raw' },
      { foodId: 'roti-whole-wheat-cooked', name: 'Large whole-wheat rotis', grams: 70, measure: '2 medium rotis (70 g)' },
      { foodId: 'curd-dahi-plain', name: 'Thick curd / dahi', grams: 50, measure: '3 tbsp (50 g)' },
      { foodId: 'cabbage-raw', name: 'Shredded cabbage', grams: 40, measure: '1/2 cup (40 g)' },
      { foodId: 'capsicum-raw', name: 'Thinly sliced capsicum', grams: 35, measure: '1/3 cup (35 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 5, measure: '1 tsp (5 ml)' },
      { foodId: null, name: 'Chaat masala, cumin, chilli powder, salt', grams: 3, measure: 'to taste', trace: true }
    ],
    steps: [
      'Season chicken strips with cumin, chilli, and salt; sear in oil on medium-high for 6–7 minutes until cooked.',
      'Warm rotis briefly, spread thick curd, and layer cabbage, capsicum, and hot chicken strips.',
      'Sprinkle chaat masala, roll tightly, and toast seam-side down for 30 seconds.'
    ],
    tips: [
      'Using 2 medium rotis slightly overlapped makes rolling easy without tearing.'
    ],
    substitutions: [
      'Use leftover boiled/shredded chicken to cut cook time to 5 minutes.'
    ],
    storage: 'Best fresh; wrapped tightly in foil keeps 4–5 hours.'
  },

  // 12. Light Homestyle Chicken Curry
  {
    id: 'light-chicken-curry',
    name: 'Light Homestyle Chicken Curry',
    emoji: '🍲',
    image: 'assets/images/recipes/light-chicken-curry.jpg',
    description: 'Comforting pressure-cooked or pot-simmered chicken thigh curry with minimal oil and rich spices.',
    prepMin: 12,
    cookMin: 22,
    servings: 3,
    categories: ['Lunch', 'Dinner'],
    tags: ['non-vegetarian', 'high-protein', 'indian'],
    ingredients: [
      { foodId: 'chicken-thigh-raw', name: 'Boneless skinless chicken thighs', grams: 360, measure: '360 g raw' },
      { foodId: 'onion-raw', name: 'Sliced onions', grams: 120, measure: '1.5 medium (120 g)' },
      { foodId: 'tomato-raw', name: 'Chopped tomatoes', grams: 160, measure: '2 medium (160 g)' },
      { foodId: 'ginger-raw', name: 'Ginger', grams: 10, measure: '1 inch piece (10 g)' },
      { foodId: 'garlic-raw', name: 'Garlic cloves', grams: 12, measure: '4 cloves (12 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 14, measure: '1 tbsp (14 ml)' },
      { foodId: 'coriander-leaves-raw', name: 'Fresh coriander', grams: 10, measure: '2 tbsp (10 g)' },
      { foodId: null, name: 'Whole spices, turmeric, coriander powder, garam masala, salt', grams: 6, measure: 'to taste', trace: true }
    ],
    steps: [
      'Heat oil in a pressure cooker or heavy pot; sauté onions, ginger, and garlic until deep golden.',
      'Add tomatoes and powdered spices; cook until tomatoes break down completely.',
      'Add chicken pieces and sear 3 minutes, then add 3/4 cup water.',
      'Pressure cook for 2 whistles (or simmer covered 15 minutes) until tender. Garnish with coriander.'
    ],
    tips: [
      'Pair with 2 rotis or steamed rice and a cucumber salad for a complete meal.'
    ],
    substitutions: [
      'Use chicken breast instead of thighs for a leaner curry (simmer 10–12 min so it stays tender).'
    ],
    storage: 'Keeps 3 days refrigerated; freezes well up to 3 weeks.'
  },

  // 13. Lemon Herb Chicken & Veg
  {
    id: 'lemon-pepper-chicken-veg',
    name: 'Lemon-Garlic Chicken & Broccoli Skillet',
    emoji: '🥦',
    image: 'assets/images/recipes/lemon-pepper-chicken-veg.jpg',
    description: 'One-pan weeknight skillet with tender chicken, broccoli florets, carrots, and garlic-lemon butter.',
    prepMin: 8,
    cookMin: 12,
    servings: 2,
    categories: ['Lunch', 'Dinner'],
    tags: ['non-vegetarian', 'high-protein', 'under-20', 'international'],
    ingredients: [
      { foodId: 'chicken-breast-raw', name: 'Chicken breast strips', grams: 240, measure: '240 g raw' },
      { foodId: 'broccoli-raw', name: 'Broccoli florets', grams: 150, measure: '1.5 cups (150 g)' },
      { foodId: 'carrot-raw', name: 'Thinly sliced carrot', grams: 80, measure: '1 medium (80 g)' },
      { foodId: 'garlic-raw', name: 'Minced garlic', grams: 9, measure: '3 cloves (9 g)' },
      { foodId: 'lemon-juice-raw', name: 'Fresh lemon juice', grams: 15, measure: '1 tbsp (15 ml)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Black pepper, oregano, salt', grams: 3, measure: 'to taste', trace: true }
    ],
    steps: [
      'Season chicken strips with salt, pepper, and oregano; sear in oil 5–6 minutes until cooked, then transfer to a plate.',
      'In the same pan, toss carrots and broccoli with 2 tbsp water and cover 3 minutes until bright green and tender-crisp.',
      'Add garlic for 30 seconds, return chicken to the pan, and squeeze lemon juice over everything.'
    ],
    tips: [
      'Add a boiled potato or slice of sourdough/toast on the side if you want extra carbs after a long day.'
    ],
    substitutions: [
      'Swap broccoli with French beans and capsicum.'
    ],
    storage: 'Keeps 2–3 days in the refrigerator.'
  },

  // 14. Pan-Seared Fish Tikka
  {
    id: 'tawa-fish-tikka',
    name: 'Tawa Ajwain Fish Tikka',
    emoji: '🐟',
    image: 'assets/images/recipes/tawa-fish-tikka.jpg',
    description: 'Flaky white fish fillets marinated in hung curd, ajwain, turmeric, and pan-seared crisp.',
    prepMin: 10,
    cookMin: 10,
    servings: 2,
    categories: ['Lunch', 'Dinner', 'Snacks'],
    tags: ['non-vegetarian', 'high-protein', 'under-20', 'indian'],
    ingredients: [
      { foodId: 'rohu-fish-raw', name: 'Boneless rohu or white fish cubes', grams: 260, measure: '260 g raw' },
      { foodId: 'hung-curd', name: 'Thick hung curd', grams: 60, measure: '1/4 cup (60 g)' },
      { foodId: 'lemon-juice-raw', name: 'Lemon juice', grams: 15, measure: '1 tbsp (15 ml)' },
      { foodId: 'ginger-raw', name: 'Grated ginger', grams: 8, measure: '1.5 tsp (8 g)' },
      { foodId: 'cooking-oil', name: 'Mustard or cooking oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Ajwain, turmeric, Kashmiri chilli, salt', grams: 4, measure: 'to taste', trace: true }
    ],
    steps: [
      'Pat fish cubes dry and rub with lemon juice and a pinch of salt and turmeric.',
      'Mix hung curd, ginger, ajwain, chilli, and salt; coat fish gently and rest 10 minutes.',
      'Sear on a hot greased non-stick tawa for 3–4 minutes per side until flaky and golden.'
    ],
    tips: [
      'Ajwain pairs wonderfully with fish and keeps the dish light on the stomach.'
    ],
    substitutions: [
      'Works equally well with pomfret or salmon fillets.'
    ],
    storage: 'Best eaten fresh; cooked fish keeps 1–2 days chilled.'
  },

  // 15. Light Fish Curry
  {
    id: 'homestyle-rohu-fish-curry',
    name: 'Light Mustard-Tomato Fish Curry',
    emoji: '🍛',
    image: 'assets/images/recipes/homestyle-rohu-fish-curry.jpg',
    description: 'Delicate homestyle fish curry simmered with tomatoes, turmeric, and steamed rice.',
    prepMin: 10,
    cookMin: 15,
    servings: 2,
    categories: ['Lunch', 'Dinner'],
    tags: ['non-vegetarian', 'high-protein', 'indian'],
    ingredients: [
      { foodId: 'rohu-fish-raw', name: 'Rohu fish steaks/fillets', grams: 240, measure: '240 g raw' },
      { foodId: 'tomato-raw', name: 'Chopped tomatoes', grams: 150, measure: '2 medium (150 g)' },
      { foodId: 'onion-raw', name: 'Finely chopped onion', grams: 60, measure: '1 small (60 g)' },
      { foodId: 'white-rice-cooked', name: 'Steamed rice', grams: 280, measure: '2 katoris cooked (280 g)' },
      { foodId: 'cooking-oil', name: 'Mustard or cooking oil', grams: 12, measure: '2.5 tsp (12 ml)' },
      { foodId: 'coriander-leaves-raw', name: 'Fresh coriander', grams: 10, measure: '2 tbsp (10 g)' },
      { foodId: null, name: 'Mustard seeds/kalonji, turmeric, chilli, salt', grams: 4, measure: 'to taste', trace: true }
    ],
    steps: [
      'Rub fish lightly with turmeric and salt and pan-sear 2 minutes per side in half the oil; remove carefully.',
      'In remaining oil, temper mustard seeds, sauté onion until soft, then cook tomatoes and spices until saucy.',
      'Add 1 cup warm water, bring to a gentle boil, slide fish back in, and simmer 4–5 minutes. Serve over rice.'
    ],
    tips: [
      'Simmer gently instead of stirring vigorously so the fish steaks stay whole.'
    ],
    substitutions: [
      'Use pomfret or prawns in place of rohu.'
    ],
    storage: 'Best within 24–36 hours refrigerated.'
  },

  // 16. Curd Tuna Sandwich
  {
    id: 'curd-tuna-crunch-sandwich',
    name: 'Creamy Curd Tuna Crunch Sandwich',
    emoji: '🥪',
    image: 'assets/images/recipes/curd-tuna-crunch-sandwich.jpg',
    description: 'No-mayo high-protein tuna salad made with thick curd, cucumber, onion, and nimbu on whole-wheat toast.',
    prepMin: 8,
    cookMin: 2,
    servings: 1,
    categories: ['Breakfast', 'Lunch', 'Snacks'],
    tags: ['non-vegetarian', 'high-protein', 'under-20', 'international'],
    ingredients: [
      { foodId: 'tuna-canned-water', name: 'Drained canned tuna in water', grams: 110, measure: '1 small tin drained (110 g)' },
      { foodId: 'hung-curd', name: 'Thick hung curd or Greek yogurt', grams: 40, measure: '2.5 tbsp (40 g)' },
      { foodId: 'cucumber-raw', name: 'Finely diced cucumber', grams: 40, measure: '1/4 cup (40 g)' },
      { foodId: 'onion-raw', name: 'Finely chopped onion', grams: 20, measure: '1.5 tbsp (20 g)' },
      { foodId: 'lemon-juice-raw', name: 'Lemon juice', grams: 8, measure: '1.5 tsp (8 ml)' },
      { foodId: 'whole-wheat-bread', name: 'Whole-wheat bread', grams: 60, measure: '2 slices (60 g)' },
      { foodId: null, name: 'Black pepper, mustard/chaat masala, salt', grams: 2, measure: 'to taste', trace: true }
    ],
    steps: [
      'Flake drained tuna in a bowl and mix with hung curd, cucumber, onion, lemon juice, pepper, and salt.',
      'Toast bread slices lightly, pile the tuna salad on one slice, top with the second, and cut in half.'
    ],
    tips: [
      'Using hung curd or Greek yogurt instead of mayonnaise keeps the sandwich fresh and light.'
    ],
    substitutions: [
      'Mashed chickpeas (kabuli chana) make a tasty vegetarian swap for tuna.'
    ],
    storage: 'Tuna filling keeps 2 days refrigerated; assemble sandwich right before eating.'
  },

  // 17. Tawa Paneer Tikka
  {
    id: 'tawa-paneer-tikka',
    name: 'Tawa Paneer & Capsicum Tikka',
    emoji: '🍢',
    image: 'assets/images/recipes/tawa-paneer-tikka.jpg',
    description: 'Smoky curd-and-besan marinated paneer cubes seared with crisp capsicum and onion.',
    prepMin: 10,
    cookMin: 10,
    servings: 2,
    categories: ['Lunch', 'Dinner', 'Snacks'],
    tags: ['vegetarian', 'high-protein', 'under-20', 'indian'],
    ingredients: [
      { foodId: 'paneer-commercial', name: 'Paneer cubes', grams: 160, measure: '160 g' },
      { foodId: 'hung-curd', name: 'Hung curd', grams: 60, measure: '1/4 cup (60 g)' },
      { foodId: 'besan-dry', name: 'Roasted besan (for binding)', grams: 10, measure: '1 tbsp (10 g)' },
      { foodId: 'capsicum-raw', name: 'Capsicum squares', grams: 70, measure: '1/2 large (70 g)' },
      { foodId: 'onion-raw', name: 'Onion petals', grams: 60, measure: '1 small-medium (60 g)' },
      { foodId: 'lemon-juice-raw', name: 'Lemon juice', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: 'cooking-oil', name: 'Oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Ajwain, tandoori masala, kasuri methi, salt', grams: 4, measure: 'to taste', trace: true }
    ],
    steps: [
      'Whisk hung curd, besan, tandoori masala, ajwain, kasuri methi, salt, and half the oil.',
      'Coat paneer cubes, capsicum, and onion gently in the marinade.',
      'Sear on a hot tawa with remaining oil for 2–3 minutes per side until charred at the edges; squeeze lemon over top.'
    ],
    tips: [
      'A tablespoon of besan keeps the marinade clinging to the paneer on the tawa.'
    ],
    substitutions: [
      'Swap paneer with extra-firm pressed tofu.'
    ],
    storage: 'Keeps 2 days in the fridge; great in wraps or salads.'
  },

  // 18. Paneer Veggie Wrap
  {
    id: 'paneer-veggie-kathi-wrap',
    name: 'Paneer & Crunchy Slaw Kathi Wrap',
    emoji: '🌯',
    image: 'assets/images/recipes/paneer-veggie-kathi-wrap.jpg',
    description: 'Whole-wheat roti roll stuffed with peppery paneer, carrot-cabbage slaw, and mint dahi.',
    prepMin: 8,
    cookMin: 8,
    servings: 1,
    categories: ['Lunch', 'Dinner'],
    tags: ['vegetarian', 'high-protein', 'under-20', 'indian'],
    ingredients: [
      { foodId: 'paneer-low-fat', name: 'Low-fat paneer strips', grams: 90, measure: '90 g' },
      { foodId: 'roti-whole-wheat-cooked', name: 'Whole-wheat rotis', grams: 70, measure: '2 medium rotis (70 g)' },
      { foodId: 'cabbage-raw', name: 'Shredded cabbage', grams: 40, measure: '1/2 cup (40 g)' },
      { foodId: 'carrot-raw', name: 'Grated carrot', grams: 35, measure: '1/3 cup (35 g)' },
      { foodId: 'curd-dahi-plain', name: 'Thick curd', grams: 40, measure: '2.5 tbsp (40 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 5, measure: '1 tsp (5 ml)' },
      { foodId: null, name: 'Black pepper, jeera powder, chaat masala, salt', grams: 3, measure: 'to taste', trace: true }
    ],
    steps: [
      'Toss paneer strips in oil with jeera powder, pepper, and salt on a hot pan for 3–4 minutes.',
      'Warm rotis, spread curd, add cabbage, carrot, and warm paneer.',
      'Sprinkle chaat masala and roll tightly.'
    ],
    tips: [
      'Warming the roti for 15 seconds on a dry tawa prevents cracking when rolling.'
    ],
    substitutions: [
      'Use regular paneer or firm tofu.'
    ],
    storage: 'Best eaten fresh or within 4 hours wrapped.'
  },

  // 19. Light Palak Paneer
  {
    id: 'light-homestyle-palak-paneer',
    name: 'Light Homestyle Palak Paneer',
    emoji: '🥬',
    image: 'assets/images/recipes/light-homestyle-palak-paneer.jpg',
    description: 'Vibrant iron-rich spinach puree simmered with garlic, ginger, and soft paneer without heavy cream.',
    prepMin: 12,
    cookMin: 16,
    servings: 2,
    categories: ['Lunch', 'Dinner'],
    tags: ['vegetarian', 'high-protein', 'indian'],
    ingredients: [
      { foodId: 'spinach-palak-raw', name: 'Fresh spinach leaves (palak)', grams: 220, measure: '1 medium bunch (220 g)' },
      { foodId: 'paneer-commercial', name: 'Paneer cubes', grams: 150, measure: '150 g' },
      { foodId: 'onion-raw', name: 'Chopped onion', grams: 60, measure: '1 small (60 g)' },
      { foodId: 'tomato-raw', name: 'Chopped tomato', grams: 70, measure: '1 small (70 g)' },
      { foodId: 'garlic-raw', name: 'Garlic cloves', grams: 9, measure: '3 cloves (9 g)' },
      { foodId: 'roti-whole-wheat-cooked', name: 'Whole-wheat rotis', grams: 140, measure: '4 rotis total (140 g)' },
      { foodId: 'cooking-oil', name: 'Oil or ghee', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Jeera, garam masala, salt', grams: 3, measure: 'to taste', trace: true }
    ],
    steps: [
      'Blanch washed spinach in boiling water for 2 minutes, drain, and blend smooth.',
      'Heat oil, crackle jeera, sauté garlic and onion 3 minutes, then cook tomato until soft.',
      'Pour in spinach puree, garam masala, and salt; simmer 4 minutes.',
      'Add paneer cubes and simmer 2 minutes more. Serve with rotis.'
    ],
    tips: [
      'Finish with a squeeze of lemon on your plate to pair Vitamin C with the spinach.'
    ],
    substitutions: [
      'Swap paneer with firm tofu for a vegan palak tofu.'
    ],
    storage: 'Refrigerates well for 2 days.'
  },

  // 20. Masala Tofu Bhurji
  {
    id: 'masala-tofu-bhurji',
    name: 'Hostel Masala Tofu Bhurji',
    emoji: '🌱',
    image: 'assets/images/recipes/masala-tofu-bhurji.jpg',
    description: 'Protein-packed crumbled tofu sautéed with onion, tomato, capsicum, and turmeric.',
    prepMin: 6,
    cookMin: 10,
    servings: 2,
    categories: ['Breakfast', 'Lunch', 'Dinner'],
    tags: ['vegetarian', 'high-protein', 'under-20', 'budget', 'indian'],
    ingredients: [
      { foodId: 'tofu-firm', name: 'Firm tofu (crumbled)', grams: 200, measure: '1 block (200 g)' },
      { foodId: 'onion-raw', name: 'Chopped onion', grams: 70, measure: '1 small-medium (70 g)' },
      { foodId: 'tomato-raw', name: 'Chopped tomato', grams: 80, measure: '1 medium (80 g)' },
      { foodId: 'capsicum-raw', name: 'Diced capsicum', grams: 50, measure: '1/2 small (50 g)' },
      { foodId: 'whole-wheat-bread', name: 'Whole-wheat toast or roti', grams: 120, measure: '4 slices (120 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Turmeric, jeera, pav bhaji masala, salt', grams: 4, measure: 'to taste', trace: true }
    ],
    steps: [
      'Pat tofu dry and crumble with your fingers.',
      'Heat oil, add jeera, and sauté onion and capsicum for 3–4 minutes.',
      'Add tomato, turmeric, masala, and salt; cook 3 minutes.',
      'Fold in crumbled tofu, cook 3–4 minutes until well coated, and serve with toast or rotis.'
    ],
    tips: [
      'Adding a pinch of black salt (kala namak) gives tofu bhurji a savoury eggy depth.'
    ],
    substitutions: [
      'Add a handful of green peas or spinach leaves.'
    ],
    storage: 'Keeps 3 days in the fridge.'
  },

  // 21. Garlic-Ginger Tofu Stir Fry
  {
    id: 'ginger-garlic-tofu-stirfry',
    name: 'Ginger-Garlic Tofu & Veggie Stir-Fry',
    emoji: '🥢',
    image: 'assets/images/recipes/ginger-garlic-tofu-stirfry.jpg',
    description: 'Crispy pan-seared tofu cubes tossed with broccoli, carrots, capsicum, and sesame over rice.',
    prepMin: 10,
    cookMin: 12,
    servings: 2,
    categories: ['Lunch', 'Dinner'],
    tags: ['vegetarian', 'high-protein', 'international'],
    ingredients: [
      { foodId: 'tofu-firm', name: 'Firm tofu (cubed)', grams: 200, measure: '200 g' },
      { foodId: 'broccoli-raw', name: 'Broccoli florets', grams: 100, measure: '1 cup (100 g)' },
      { foodId: 'carrot-raw', name: 'Sliced carrot', grams: 75, measure: '1 medium (75 g)' },
      { foodId: 'capsicum-raw', name: 'Sliced capsicum', grams: 65, measure: '1/2 capsicum (65 g)' },
      { foodId: 'sesame-seeds-dry', name: 'Toasted sesame seeds', grams: 9, measure: '1 tbsp (9 g)' },
      { foodId: 'white-rice-cooked', name: 'Steamed rice', grams: 260, measure: '2 small bowls cooked (260 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Soy sauce (2 tsp), ginger, garlic, pepper', grams: 10, measure: 'to taste', trace: true }
    ],
    steps: [
      'Pat tofu cubes dry and pan-sear in 1 tsp oil for 5–6 minutes until golden on the edges; set aside.',
      'Stir-fry carrot, broccoli, and capsicum in remaining oil on high heat for 4 minutes with grated ginger and garlic.',
      'Return tofu, add soy sauce and 2 tbsp water, toss 1 minute, top with sesame seeds, and serve over rice.'
    ],
    tips: [
      'Pressing tofu in a clean cloth for 5 minutes before searing helps it brown nicely.'
    ],
    substitutions: [
      'Use brown rice or cooked quinoa instead of white rice.'
    ],
    storage: 'Keeps 2–3 days refrigerated.'
  },

  // 22. Soya-Tofu Matar Bowl
  {
    id: 'soya-chunks-matar-masala',
    name: 'Protein-Rich Soya Matar Keema',
    emoji: '🫛',
    image: 'assets/images/recipes/soya-chunks-matar-masala.jpg',
    description: 'Budget-friendly hostel staple made with boiled soya granules/chunks, green peas, and warm spices.',
    prepMin: 10,
    cookMin: 15,
    servings: 2,
    categories: ['Lunch', 'Dinner'],
    tags: ['vegetarian', 'high-protein', 'budget', 'indian'],
    ingredients: [
      { foodId: 'soya-chunks-dry', name: 'Soya chunks or granules (dry weight)', grams: 60, measure: '3/4 cup dry (60 g)' },
      { foodId: 'green-peas-raw', name: 'Green peas (matar)', grams: 70, measure: '1/2 cup (70 g)' },
      { foodId: 'onion-raw', name: 'Finely chopped onion', grams: 70, measure: '1 small-medium (70 g)' },
      { foodId: 'tomato-raw', name: 'Chopped tomato', grams: 90, measure: '1 medium (90 g)' },
      { foodId: 'roti-whole-wheat-cooked', name: 'Whole-wheat rotis', grams: 140, measure: '4 rotis total (140 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Ginger-garlic, jeera, garam masala, salt', grams: 5, measure: 'to taste', trace: true }
    ],
    steps: [
      'Boil soya chunks in salted water for 5 minutes, drain, rinse in cold water, and squeeze out excess water well (chop smaller if desired).',
      'Heat oil, add jeera, ginger-garlic, and onion; sauté 4 minutes until browned.',
      'Add tomato and spices; cook 4 minutes, then toss in peas and squeezed soya with 1/4 cup water.',
      'Simmer covered 5 minutes so soya absorbs all the masala. Serve with rotis.'
    ],
    tips: [
      'Squeezing the boiled soya chunks twice removes the raw beany aroma and lets them soak up gravy flavour.'
    ],
    substitutions: [
      'Serve over rice or stuff into toasted bread for a quick sandwich.'
    ],
    storage: 'Keeps 3 days refrigerated.'
  },

  // 23. Comforting Dal Tadka
  {
    id: 'comforting-moong-toor-dal',
    name: 'Comforting Moong-Toor Dal Tadka',
    emoji: '🍲',
    image: 'assets/images/recipes/comforting-moong-toor-dal.jpg',
    description: 'Soothing blend of yellow moong and toor dal tempered with hing, jeera, garlic, and ghee.',
    prepMin: 10,
    cookMin: 18,
    servings: 2,
    categories: ['Lunch', 'Dinner'],
    tags: ['vegetarian', 'budget', 'indian'],
    ingredients: [
      { foodId: 'moong-dal-dry', name: 'Yellow moong dal (dry)', grams: 50, measure: '1/4 cup dry (50 g)' },
      { foodId: 'toor-dal-dry', name: 'Toor dal (dry)', grams: 50, measure: '1/4 cup dry (50 g)' },
      { foodId: 'tomato-raw', name: 'Chopped tomato', grams: 75, measure: '1 medium (75 g)' },
      { foodId: 'garlic-raw', name: 'Sliced garlic', grams: 6, measure: '2 cloves (6 g)' },
      { foodId: 'white-rice-cooked', name: 'Steamed rice', grams: 280, measure: '2 katoris cooked (280 g)' },
      { foodId: 'ghee-clarified', name: 'Ghee for tadka', grams: 10, measure: '2 tsp (10 g)' },
      { foodId: null, name: 'Hing, jeera, turmeric, coriander, salt', grams: 4, measure: 'to taste', trace: true }
    ],
    steps: [
      'Rinse moong and toor dal well; soak 20 minutes if time permits, then discard soaking water.',
      'Pressure cook dals with 2.5 cups fresh water, tomato, turmeric, and salt for 3 whistles until soft.',
      'Heat ghee in a small tadka pan, crackle jeera, add a pinch of hing and sliced garlic until golden, and pour over hot dal.',
      'Serve with steamed rice and a wedge of lemon.'
    ],
    tips: [
      'Mixing moong with toor makes the dal creamy and much gentler on digestion than plain toor alone.'
    ],
    substitutions: [
      'Use 100% yellow moong dal on days when your stomach feels bloated.'
    ],
    storage: 'Keeps 2–3 days refrigerated; add a splash of water when reheating.'
  },

  // 24. Homestyle Rajma Masala
  {
    id: 'homestyle-rajma-chawal',
    name: 'Homestyle Rajma Chawal Bowl',
    emoji: '🫘',
    image: 'assets/images/recipes/homestyle-rajma-chawal.jpg',
    description: 'Slow-simmered red kidney beans in spiced tomato-ginger gravy with steamed rice and cucumber.',
    prepMin: 12,
    cookMin: 25,
    servings: 2,
    categories: ['Lunch', 'Dinner'],
    tags: ['vegetarian', 'high-protein', 'budget', 'indian'],
    ingredients: [
      { foodId: 'rajma-cooked', name: 'Soaked & thoroughly boiled rajma', grams: 240, measure: '1.5 cups cooked (240 g)' },
      { foodId: 'onion-raw', name: 'Finely chopped onion', grams: 75, measure: '1 medium (75 g)' },
      { foodId: 'tomato-raw', name: 'Pureed tomatoes', grams: 150, measure: '2 medium (150 g)' },
      { foodId: 'white-rice-cooked', name: 'Steamed rice', grams: 280, measure: '2 katoris cooked (280 g)' },
      { foodId: 'cucumber-raw', name: 'Cucumber slices (side)', grams: 80, measure: '1/2 cucumber (80 g)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Hing, jeera, ginger, rajma masala, salt', grams: 5, measure: 'to taste', trace: true }
    ],
    steps: [
      'Always soak dry rajma overnight, discard soak water, and pressure cook in fresh water until completely mashable.',
      'Heat oil, crackle jeera and a pinch of hing, sauté onion and grated ginger until golden.',
      'Add tomato puree and rajma masala; cook 6 minutes until thickened.',
      'Stir in boiled rajma with 1/2 cup cooking liquid, mash a few beans for creaminess, and simmer 8 minutes. Serve with rice and cucumber.'
    ],
    tips: [
      'Discarding soak water and mashing a few beans makes rajma both velvety and much easier to digest.'
    ],
    substitutions: [
      'Swap rajma with boiled kala chana or lobia.'
    ],
    storage: 'Tastes even better the next day! Keeps 3 days refrigerated.'
  },

  // 25. Light Chole Bowl
  {
    id: 'light-pindi-chole-bowl',
    name: 'Light Chole & Kachumber Salad Bowl',
    emoji: '🥗',
    image: 'assets/images/recipes/light-pindi-chole-bowl.jpg',
    description: 'Tangy, lightly spiced chickpeas served with crisp onion-tomato-cucumber kachumber and a roti.',
    prepMin: 10,
    cookMin: 15,
    servings: 2,
    categories: ['Lunch', 'Dinner'],
    tags: ['vegetarian', 'high-protein', 'budget', 'indian'],
    ingredients: [
      { foodId: 'kabuli-chana-cooked', name: 'Well-cooked kabuli chana', grams: 240, measure: '1.5 cups cooked (240 g)' },
      { foodId: 'tomato-raw', name: 'Chopped tomatoes', grams: 120, measure: '1.5 medium (120 g)' },
      { foodId: 'onion-raw', name: 'Chopped onion', grams: 60, measure: '1 small (60 g)' },
      { foodId: 'cucumber-raw', name: 'Diced cucumber', grams: 80, measure: '1/2 cucumber (80 g)' },
      { foodId: 'roti-whole-wheat-cooked', name: 'Whole-wheat rotis', grams: 70, measure: '2 rotis total (70 g)' },
      { foodId: 'lemon-juice-raw', name: 'Lemon juice', grams: 15, measure: '1 tbsp (15 ml)' },
      { foodId: 'cooking-oil', name: 'Cooking oil', grams: 8, measure: '1.5 tsp (8 ml)' },
      { foodId: null, name: 'Chole masala, ajwain, amchur, salt', grams: 5, measure: 'to taste', trace: true }
    ],
    steps: [
      'Heat oil in a pan, add ajwain, half the onion, and half the tomato; cook 4 minutes.',
      'Add chole masala, amchur, salt, and cooked chickpeas with 1/3 cup water; simmer 8 minutes.',
      'Toss remaining onion, tomato, cucumber, and lemon juice into a fresh kachumber salad.',
      'Serve warm chole with kachumber and 1 roti per bowl.'
    ],
    tips: [
      'Adding a pinch of ajwain and amchur boosts digestion and tang without heavy oil.'
    ],
    substitutions: [
      'Use cooked quinoa or brown rice instead of roti.'
    ],
    storage: 'Keeps 3 days refrigerated.'
  },

  // 26. Sprouted Moong Chaat Salad
  {
    id: 'sprouted-moong-chaat',
    name: 'Steamed Moong Sprouts & Peanut Chaat',
    emoji: '🥗',
    image: 'assets/images/recipes/sprouted-moong-chaat.jpg',
    description: 'Vibrant crunchy chaat with gently steamed sprouts, pomegranate, roasted peanuts, and nimbu.',
    prepMin: 8,
    cookMin: 4,
    servings: 1,
    categories: ['Breakfast', 'Snacks', 'Lunch'],
    tags: ['vegetarian', 'under-20', 'budget', 'indian'],
    ingredients: [
      { foodId: 'moong-sprouts-raw', name: 'Green moong sprouts', grams: 120, measure: '1.25 cups (120 g)' },
      { foodId: 'peanuts-roasted', name: 'Roasted peanuts', grams: 20, measure: '1.5 tbsp (20 g)' },
      { foodId: 'tomato-raw', name: 'Chopped tomato', grams: 50, measure: '1 small (50 g)' },
      { foodId: 'cucumber-raw', name: 'Diced cucumber', grams: 60, measure: '1/3 cup (60 g)' },
      { foodId: 'pomegranate-raw', name: 'Pomegranate seeds', grams: 40, measure: '1/4 cup (40 g)' },
      { foodId: 'lemon-juice-raw', name: 'Lemon juice', grams: 12, measure: '2.5 tsp (12 ml)' },
      { foodId: null, name: 'Chaat masala, roasted jeera, black salt', grams: 2, measure: 'to taste', trace: true }
    ],
    steps: [
      'Steam or microwave sprouts with 2 tbsp water for 3 minutes until just tender (easier on digestion than raw), then cool slightly.',
      'Toss with tomato, cucumber, pomegranate, roasted peanuts, lemon juice, chaat masala, and roasted jeera powder.'
    ],
    tips: [
      'Steaming sprouts for 3 minutes keeps them crunchy while reducing raw-legume gas.'
    ],
    substitutions: [
      'Add 40 g boiled kala chana or 50 g diced paneer for extra protein.'
    ],
    storage: 'Mix sprouts and veggies ahead; add peanuts and lemon right before eating.'
  },

  // 27. Soya Chunks Vegetable Pulao
  {
    id: 'soya-veggie-pulao',
    name: 'One-Pot Soya & Veg Masala Pulao',
    emoji: '🍲',
    image: 'assets/images/recipes/soya-veggie-pulao.jpg',
    description: 'Fragrant one-pot rice cooked with protein-rich soya chunks, peas, carrots, and curd raita.',
    prepMin: 10,
    cookMin: 16,
    servings: 2,
    categories: ['Lunch', 'Dinner'],
    tags: ['vegetarian', 'high-protein', 'budget', 'indian'],
    ingredients: [
      { foodId: 'white-rice-raw', name: 'White rice (rinsed)', grams: 100, measure: '1/2 cup dry (100 g)' },
      { foodId: 'soya-chunks-dry', name: 'Soya chunks (dry weight)', grams: 45, measure: '1/2 cup dry (45 g)' },
      { foodId: 'green-peas-raw', name: 'Green peas', grams: 50, measure: '1/3 cup (50 g)' },
      { foodId: 'carrot-raw', name: 'Diced carrot', grams: 60, measure: '1/2 cup (60 g)' },
      { foodId: 'onion-raw', name: 'Sliced onion', grams: 60, measure: '1 small (60 g)' },
      { foodId: 'curd-dahi-plain', name: 'Plain curd (for raita)', grams: 120, measure: '1/2 cup (120 g)' },
      { foodId: 'cooking-oil', name: 'Oil or ghee', grams: 10, measure: '2 tsp (10 ml)' },
      { foodId: null, name: 'Bay leaf, jeera, garam masala, salt', grams: 4, measure: 'to taste', trace: true }
    ],
    steps: [
      'Boil soya chunks 5 minutes, drain, rinse, and squeeze dry.',
      'Heat oil in a pressure cooker; crackle jeera and bay leaf, then sauté onion 3 minutes.',
      'Stir in carrot, peas, squeezed soya, rinsed rice, garam masala, salt, and 1.25 cups water.',
      'Pressure cook for 2 whistles, fluff gently, and serve with plain curd.'
    ],
    tips: [
      'Rinse rice 2–3 times for fluffy, separated grains.'
    ],
    substitutions: [
      'Use brown rice (increase water to 1.5 cups and cook 3 whistles).'
    ],
    storage: 'Keeps 2 days refrigerated; packs nicely in a tiffin.'
  },

  // 28. Roasted Chana & Peanut Snack Mix
  {
    id: 'spiced-chana-seed-trailmix',
    name: 'Hostel Desk Roasted Chana & Seed Mix',
    emoji: '🥜',
    image: 'assets/images/recipes/spiced-chana-seed-trailmix.jpg',
    description: 'No-cook crunchy study snack combining bhuna chana, roasted peanuts, pumpkin seeds, and dates.',
    prepMin: 5,
    cookMin: 0,
    servings: 2,
    categories: ['Snacks'],
    tags: ['vegetarian', 'high-protein', 'under-20', 'budget', 'indian'],
    ingredients: [
      { foodId: 'roasted-chana-dry', name: 'Roasted chana (unsalted)', grams: 60, measure: '1/2 cup (60 g)' },
      { foodId: 'peanuts-roasted', name: 'Dry-roasted peanuts', grams: 30, measure: '2.5 tbsp (30 g)' },
      { foodId: 'pumpkin-seeds-dry', name: 'Pumpkin seeds', grams: 24, measure: '2 tbsp (24 g)' },
      { foodId: 'dates-dry', name: 'Chopped dates', grams: 24, measure: '3 dates (24 g)' },
      { foodId: null, name: 'Chaat masala, black pepper (optional)', grams: 1, measure: 'pinch', trace: true }
    ],
    steps: [
      'Toss roasted chana, peanuts, pumpkin seeds, and chopped dates in a dry jar.',
      'Dust lightly with chaat masala and pepper if you like a sweet-savoury crunch.'
    ],
    tips: [
      'Keep a jar in your backpack for long library sessions so you aren’t stuck with only sugary biscuits.'
    ],
    substitutions: [
      'Add puffed makhana or almonds.'
    ],
    storage: 'Keeps 2–3 weeks in an airtight jar at room temperature.'
  },

  // 29. Curd-Herb Hummus & Veggie Sticks
  {
    id: 'curd-chickpea-hummus-plate',
    name: 'Desi Chickpea & Sesame Hummus Plate',
    emoji: '🥕',
    image: 'assets/images/recipes/curd-chickpea-hummus-plate.jpg',
    description: 'Creamy homemade chickpea dip blended with toasted sesame, curd, garlic, and crisp carrot-cucumber sticks.',
    prepMin: 10,
    cookMin: 0,
    servings: 2,
    categories: ['Snacks', 'Lunch'],
    tags: ['vegetarian', 'under-20', 'budget', 'international'],
    ingredients: [
      { foodId: 'kabuli-chana-cooked', name: 'Soft boiled kabuli chana', grams: 160, measure: '1 cup cooked (160 g)' },
      { foodId: 'sesame-seeds-dry', name: 'Toasted sesame seeds (til)', grams: 18, measure: '2 tbsp (18 g)' },
      { foodId: 'curd-dahi-plain', name: 'Plain curd', grams: 40, measure: '2.5 tbsp (40 g)' },
      { foodId: 'garlic-raw', name: 'Garlic clove', grams: 3, measure: '1 small clove (3 g)' },
      { foodId: 'lemon-juice-raw', name: 'Lemon juice', grams: 15, measure: '1 tbsp (15 ml)' },
      { foodId: 'carrot-raw', name: 'Carrot sticks', grams: 100, measure: '1.5 carrots (100 g)' },
      { foodId: 'cucumber-raw', name: 'Cucumber sticks', grams: 120, measure: '1 medium (120 g)' },
      { foodId: 'cooking-oil', name: 'Oil', grams: 7, measure: '1.5 tsp (7 ml)' },
      { foodId: null, name: 'Roasted jeera, salt, cold water', grams: 3, measure: 'to taste', trace: true }
    ],
    steps: [
      'Dry-roast sesame seeds 1 minute until fragrant, then blend with garlic, lemon juice, and oil first.',
      'Add boiled chickpeas, curd, jeera, salt, and 2–3 tbsp cold water; blend until silky smooth.',
      'Serve in a wide bowl topped with a drizzle of oil alongside carrot and cucumber sticks.'
    ],
    tips: [
      'Using toasted til instead of expensive imported tahini saves money and tastes wonderful.'
    ],
    substitutions: [
      'Spread onto whole-wheat toast or chapati wraps.'
    ],
    storage: 'Hummus keeps 4 days in an airtight jar in the fridge.'
  },

  // 30. Peanut Banana Overnight Oats
  {
    id: 'peanut-banana-overnight-oats',
    name: 'Peanut Butter Banana Overnight Oats',
    emoji: '🥣',
    image: 'assets/images/recipes/peanut-banana-overnight-oats.jpg',
    description: 'Zero-cook grab-and-go jar with rolled oats, milk, chia seeds, peanut butter, and ripe banana.',
    prepMin: 5,
    cookMin: 0,
    servings: 1,
    categories: ['Breakfast'],
    tags: ['vegetarian', 'high-protein', 'under-20', 'budget', 'international'],
    ingredients: [
      { foodId: 'rolled-oats-dry', name: 'Rolled oats', grams: 45, measure: '1/2 cup (45 g)' },
      { foodId: 'milk-toned', name: 'Toned milk (or soy milk)', grams: 150, measure: '2/3 cup (150 ml)' },
      { foodId: 'curd-dahi-plain', name: 'Plain curd or Greek yogurt', grams: 50, measure: '3 tbsp (50 g)' },
      { foodId: 'chia-seeds-dry', name: 'Chia seeds', grams: 12, measure: '1 tbsp (12 g)' },
      { foodId: 'peanut-butter-natural', name: 'Natural peanut butter', grams: 16, measure: '1 tbsp (16 g)' },
      { foodId: 'banana-raw', name: 'Sliced ripe banana', grams: 90, measure: '1 small banana (90 g)' },
      { foodId: null, name: 'Pinch of cinnamon (optional)', grams: 1, measure: 'pinch', trace: true }
    ],
    steps: [
      'Mix oats, milk, curd, chia seeds, and cinnamon in a glass jar.',
      'Cover and refrigerate overnight (or at least 3 hours).',
      'In the morning, stir well and top with peanut butter and sliced banana.'
    ],
    tips: [
      'Soaking oats and chia overnight softens fibres and makes them very easy on the morning stomach.'
    ],
    substitutions: [
      'Use unsweetened soy milk + curd swap for dairy-free.'
    ],
    storage: 'Keeps up to 2 days chilled (add fresh banana right before eating).'
  },

  // 31. Greek Yogurt Mango-Chia Bowl
  {
    id: 'yogurt-fruit-seed-bowl',
    name: 'Greek Yogurt, Papaya & Seed Bowl',
    emoji: '🥣',
    image: 'assets/images/recipes/yogurt-fruit-seed-bowl.jpg',
    description: 'Cool, gut-friendly probiotic bowl with creamy Greek yogurt, ripe papaya, pumpkin seeds, and flax.',
    prepMin: 5,
    cookMin: 0,
    servings: 1,
    categories: ['Breakfast', 'Snacks'],
    tags: ['vegetarian', 'high-protein', 'under-20', 'international'],
    ingredients: [
      { foodId: 'greek-yogurt-plain', name: 'Plain Greek yogurt', grams: 150, measure: '1 bowl (150 g)' },
      { foodId: 'papaya-raw', name: 'Cubed ripe papaya', grams: 120, measure: '3/4 cup (120 g)' },
      { foodId: 'pumpkin-seeds-dry', name: 'Pumpkin seeds', grams: 12, measure: '1 tbsp (12 g)' },
      { foodId: 'flax-seeds-dry', name: 'Roasted ground flax seeds', grams: 10, measure: '1 tbsp (10 g)' },
      { foodId: 'almonds-raw', name: 'Sliced almonds', grams: 12, measure: '10 almonds (12 g)' },
      { foodId: 'honey-raw', name: 'Honey drizzle', grams: 7, measure: '1 tsp (7 g)' }
    ],
    steps: [
      'Spoon chilled Greek yogurt into a bowl and drizzle with honey.',
      'Top with ripe papaya cubes, pumpkin seeds, ground flax seeds, and sliced almonds.'
    ],
    tips: [
      'Always use ground flax (alsi) rather than whole seeds so your body absorbs the omega-3s.'
    ],
    substitutions: [
      'Use thick homemade hung curd if Greek yogurt isn’t stocked nearby; swap papaya for mango or guava.'
    ],
    storage: 'Assemble fresh in 5 minutes.'
  },

  // 32. Ragi Banana Porridge
  {
    id: 'warm-ragi-almond-porridge',
    name: 'Warm Calcium-Rich Ragi & Banana Bowl',
    emoji: '🌾',
    image: 'assets/images/recipes/warm-ragi-almond-porridge.jpg',
    description: 'Soothing warm finger-millet porridge cooked in milk, naturally sweetened with banana and almonds.',
    prepMin: 3,
    cookMin: 7,
    servings: 1,
    categories: ['Breakfast', 'Snacks'],
    tags: ['vegetarian', 'under-20', 'budget', 'indian'],
    ingredients: [
      { foodId: 'ragi-flour-dry', name: 'Ragi (finger millet) flour', grams: 30, measure: '2.5 tbsp (30 g)' },
      { foodId: 'milk-toned', name: 'Toned milk', grams: 200, measure: '1 glass (200 ml)' },
      { foodId: 'banana-raw', name: 'Mashed/sliced ripe banana', grams: 100, measure: '1 medium banana (100 g)' },
      { foodId: 'almonds-raw', name: 'Chopped almonds', grams: 12, measure: '10 almonds (12 g)' },
      { foodId: 'jaggery-dry', name: 'Optional grated jaggery', grams: 8, measure: '1.5 tsp (8 g)' },
      { foodId: null, name: 'Cardamom (elaichi) pinch & water', grams: 1, measure: 'pinch', trace: true }
    ],
    steps: [
      'Whisk ragi flour with 1/4 cup cold water in a saucepan until completely smooth (no lumps).',
      'Cook on medium-low heat for 3 minutes, stirring constantly, until glossy and thickened.',
      'Pour in milk and cardamom; simmer 3 minutes more, stir in jaggery if using, and top with banana and almonds.'
    ],
    tips: [
      'Mixing ragi in cold water first guarantees zero lumps.'
    ],
    substitutions: [
      'Use unsweetened soy milk instead of dairy milk.'
    ],
    storage: 'Best served warm immediately.'
  }
];
