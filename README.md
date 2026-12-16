# nutriG 🌿

**nutriG** is a warm, Pinterest-inspired personal nutrition and recipe hub built for Indian students. It runs completely in the browser using plain **HTML, CSS, and JavaScript (ES modules)** — with no frameworks, no build step, no backend, no login, and full `localStorage` persistence.

---

## Features

- **Home (`#/home`)**: Time-based greeting, quick navigation cards, deterministic Recipe & Food of the Day, quick protein calculator, Balanced Indian Plate visual guide, and embedded daily checklist.
- **Foods Database (`#/foods`)**: 116 Indian-focused foods across 14 categories with explicit **Raw / Dry / Cooked** badges, `approx` labels, category chips, debounced search, sorting, bookmarks, and a portion calculator (grams & common Indian servings).
- **Nutrients Guide (`#/nutrients`)**: All 5 macronutrients and 12 micronutrients with roles, Indian sources, ICMR-NIN adult RDAs, absorption boosters/inhibitors, deficiency disclaimers, and "Foods to include regularly".
- **Recipes (`#/recipes` & `#/recipe/:id`)**: 32 student-friendly recipes with custom SVG illustrations + automatic `onerror` gradient fallbacks, multi-filter chips, search by name or ingredient, **live computed per-serving nutrition**, servings scaler, Favorite / Mark as Tried toggles, and personal notes.
- **Meal Builder (`#/meal-builder`)**: Add, edit, and remove foods across Breakfast, Lunch, Dinner, and Snack; view live totals vs. your personal protein reference target; save and reload named meals.
- **Daily Checklist (`#/checklist`)**: Kind, non-restrictive daily nourishment check-ins persisted per calendar date with a reset option.
- **Bloating-Friendly Eating Guide (`#/bloating`)**: Educational digestion guidance (dal soaking/discarding soak water/tempering, gradual fibre, tolerance spectrum, prominent medical red-flag disclaimer) plus a full **Food & Symptom Journal** (add/edit/delete).
- **Saved & Backup (`#/favorites`)**: Manage saved recipes, bookmarked foods, saved meals, tried recipes, notes, editable protein reference target (default 60 g), and one-click JSON backup export/import.

---

## Folder Structure

```text
/
├── index.html                  # App shell, landmarks, native <dialog> modal & drawer
├── css/
│   ├── base.css                # Design tokens, palette, typography, form & a11y resets
│   ├── components.css          # Header, nav, cards, badges, chips, calculator, toasts
│   └── pages.css               # Page layouts (Home, Foods, Recipes, Meal Builder, etc.)
├── js/
│   ├── app.js                  # Hash-based router (#/home, #/recipe/:id, etc.)
│   ├── store.js                # localStorage persistence helper + JSON export/import
│   ├── utils.js                # Nutrition math, validation, debounce, escaping
│   ├── components/
│   │   ├── calculator.js       # Reusable portion & protein calculator widget
│   │   ├── card.js             # Recipe card, basis badges, image error fallback
│   │   ├── checklistWidget.js  # Reusable date-persisted checklist
│   │   ├── emptyState.js       # Friendly empty-state message component
│   │   ├── modal.js            # Native <dialog> modal with light-dismiss fallback
│   │   ├── nav.js              # Desktop top nav, mobile tab bar & <dialog> drawer
│   │   └── toast.js            # Accessible live-region toast notifications
│   └── pages/
│       ├── home.js
│       ├── foods.js
│       ├── nutrients.js
│       ├── recipes.js
│       ├── recipeDetail.js
│       ├── mealBuilder.js
│       ├── checklist.js
│       ├── bloating.js
│       └── favorites.js
├── data/
│   ├── foods.js                # 116 Indian-focused food entries + schema docs
│   ├── recipes.js              # 32 recipes referencing foodIds + schema docs
│   ├── nutrients.js            # 5 macros + 12 micros + ICMR-NIN RDAs + schema docs
│   └── bloating.js             # Bloating guide educational content + schema docs
├── assets/
│   └── images/
│       └── recipes/            # Local SVG illustrations for every recipe
└── README.md
```

---

## How to Run Locally

Because nutriG uses standard **ES modules** (`<script type="module">`), modern browsers enforce CORS rules that block module imports over `file://`. Run it with any zero-config static server from the project root:

### Option 1: Python (built into macOS/Linux)
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 2: Node (`npx serve`)
```bash
npx serve .
```
Then open the local URL printed in your terminal (typically `http://localhost:3000`).

### Option 3: VS Code Live Server
Open the folder in VS Code and click **Go Live** (Live Server extension) on `index.html`.

---

## Expanding Data Without Touching Page Code

All content lives in `/data/`. You can add new entries directly to the arrays inside those files.

### 1. Adding a Food (`data/foods.js`)
```js
{
  id: 'masoor-whole-dry',
  name: 'Whole masoor (brown lentils) – dry',
  category: 'Lentils and dals', // Must match one of FOOD_CATEGORIES
  basis: 'dry',                 // "raw" | "dry" | "cooked"
  per100g: {
    protein: 24.3,              // Use null (never guessed numbers) if unreliable
    calories: 322,
    carbs: 52.5,
    fat: 0.7,
    fibre: 10.4
  },
  servings: [
    { label: '1 small katori dry', grams: 40 }
  ],
  keyMicronutrients: ['Iron', 'Folate', 'Zinc'],
  source: 'IFCT 2017 (NIN)',
  approx: true
}
```

### 2. Adding a Recipe (`data/recipes.js`)
Every ingredient's `foodId` should match an `id` in `data/foods.js` so per-serving nutrition computes automatically:
```js
{
  id: 'curd-rice-tadka',
  name: 'Cooling Curd Rice with Pomegranate',
  emoji: '🍚',
  image: 'assets/images/recipes/curd-rice-tadka.svg',
  description: 'Soothing probiotic rice bowl with mild mustard-curry leaf tempering.',
  prepMin: 5,
  cookMin: 5,
  servings: 1,
  categories: ['Lunch', 'Dinner'],
  tags: ['vegetarian', 'under-20', 'budget', 'indian'],
  ingredients: [
    { foodId: 'white-rice-cooked', name: 'Soft cooked rice', grams: 150, measure: '1 bowl (150 g)' },
    { foodId: 'curd-dahi-plain', name: 'Plain curd', grams: 120, measure: '1/2 cup (120 g)' },
    { foodId: 'pomegranate-raw', name: 'Pomegranate seeds', grams: 30, measure: '2 tbsp (30 g)' },
    { foodId: 'cooking-oil', name: 'Oil for tadka', grams: 5, measure: '1 tsp (5 ml)' },
    { foodId: null, name: 'Mustard seeds, hing, curry leaves, salt', grams: 2, measure: 'pinch', trace: true }
  ],
  steps: ['Mash warm rice slightly, cool, and mix with curd and salt.', 'Pour tadka on top and garnish with pomegranate.'],
  tips: ['Cooling the rice before mixing curd keeps it creamy and probiotic-friendly.'],
  substitutions: ['Add grated carrot or cucumber.'],
  storage: 'Eat fresh or refrigerate up to 24 hours.'
}
```

### 3. Adding or Updating Nutrients (`data/nutrients.js`)
Follow the documented `NUTRIENTS` object structure (`id`, `name`, `group: 'macro' | 'micro'`, `indianSources`, `rdaIndia`, `absorptionBoosters`, `absorptionInhibitors`, `deficiencySigns`, and `deficiencyNote`).

---

## How to Replace Images

Each recipe uses its `image` field in `data/recipes.js` (currently pointing to local food photos in `assets/images/recipes/<id>.jpg`).

1. Drop your `.jpg`, `.webp`, or `.png` photo into `assets/images/recipes/` (e.g., `assets/images/recipes/moong-dal-chilla.webp`).
2. Update the `image` property for that recipe in `data/recipes.js` (or use a reliable HTTPS photo URL).
3. Keep `loading="lazy"` intact — if an image ever fails to load, nutriG automatically replaces it with a styled gradient card displaying the recipe's emoji and name.

---

## Data Sources & Disclaimers

- **Food Composition**: Values are grounded in **IFCT 2017 (Indian Food Composition Tables, ICMR–NIN)** and **USDA FoodData Central**, plus clearly flagged `approx: true` estimates where commercial Indian packaging or cooked water-absorption yields vary. Unreliable values are stored as `null` and rendered as `–`.
- **RDAs**: Nutrient reference intakes cite **ICMR–NIN Recommended Dietary Allowances (2020/2024)** for healthy Indian adults.
- **Educational Only**: nutriG is an educational personal planning tool — **not** medical advice, diagnosis, or individualized nutrition therapy. Persistent bloating, pain, unexplained weight loss, blood in stool, or suspected nutrient deficiencies should always be evaluated by a qualified doctor.

---

## Free Deployment Guides

Because nutriG is 100% static (HTML + CSS + JS), you can host it for free in minutes:

### Option A: GitHub Pages
1. Push your repository to GitHub (`main` branch).
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. After 1–2 minutes, GitHub displays your live URL (`https://<username>.github.io/<repo>/`).

### Option B: Netlify (Drag & Drop or Git)
1. Sign in at [app.netlify.com](https://app.netlify.com).
2. Either **drag and drop** the project folder onto the Netlify dashboard ("Deploy manually"), or click **Add new site → Import an existing project** and connect your GitHub repo.
3. Leave **Build command** empty and set **Publish directory** to `.` (root).
4. Click **Deploy site**.

### Option C: Vercel
1. Sign in at [vercel.com](https://vercel.com) and click **Add New → Project**.
2. Import your GitHub repository.
3. Under **Framework Preset**, choose **Other**, leave **Build Command** blank, and set **Output Directory** to `.`.
4. Click **Deploy** (or run `npx vercel` from the project folder).
