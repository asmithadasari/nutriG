/**
 * Shared formatting, validation, nutrition calculation, unit conversion, and date utilities.
 */

export const INGREDIENT_UNITS = ['g', 'ml', 'tsp', 'tbsp', 'piece'];

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function debounce(fn, delay = 200) {
  let timer = null;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), delay);
  };
}

export function getGreeting(now = new Date()) {
  const h = now.getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export function getDayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / 86400000);
}

export function formatNum(value, decimals = 1) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '–';
  }
  const factor = 10 ** decimals;
  const rounded = Math.round(value * factor) / factor;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(decimals);
}

export function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `~${Math.round(kb)} KB`;
  return `~${(kb / 1024).toFixed(2)} MB`;
}

export function parsePositiveNumber(rawValue) {
  const str = String(rawValue ?? '').trim();
  if (!str) {
    return { ok: false, error: 'Please enter a quantity.' };
  }
  const num = Number(str);
  if (Number.isNaN(num) || !Number.isFinite(num)) {
    return { ok: false, error: 'Please enter a valid number.' };
  }
  if (num <= 0) {
    return { ok: false, error: 'Quantity must be greater than zero.' };
  }
  if (num > 10000) {
    return { ok: false, error: 'Please enter a realistic quantity (up to 10,000 g).' };
  }
  return { ok: true, value: num };
}

/**
 * Converts a recipe ingredient quantity + unit into grams using food data when possible.
 * Returns { ok, grams, note } where ok=false means the row cannot be converted and makes nutrition partial.
 */
export function convertIngredientToGrams(unit, quantity, food) {
  const qty = Number(quantity);
  if (!Number.isFinite(qty) || qty <= 0) {
    return { ok: false, grams: null, note: 'Enter a quantity > 0' };
  }
  if (!food) {
    return { ok: false, grams: null, note: 'Custom ingredient (no nutrition data)' };
  }

  switch (unit) {
    case 'g':
      return { ok: true, grams: qty, note: `${formatNum(qty, 0)} g` };
    case 'ml':
      return { ok: true, grams: qty, note: `≈ ${formatNum(qty, 0)} g` };
    case 'tsp':
      return { ok: true, grams: qty * 5, note: `≈ ${formatNum(qty * 5, 0)} g` };
    case 'tbsp':
      return { ok: true, grams: qty * 15, note: `≈ ${formatNum(qty * 15, 0)} g` };
    case 'piece': {
      const ref = food.servings?.[0];
      if (ref && Number(ref.grams) > 0) {
        const g = qty * Number(ref.grams);
        return { ok: true, grams: g, note: `≈ ${formatNum(g, 0)} g (${ref.label})` };
      }
      return { ok: false, grams: null, note: 'Cannot convert "piece" — marked partial' };
    }
    default:
      return { ok: true, grams: qty, note: `${formatNum(qty, 0)} g` };
  }
}

export function computeFoodNutrition(food, grams) {
  const ratio = grams / 100;
  const p = food.per100g;
  const scale = (val) => (val === null || val === undefined ? null : val * ratio);

  return {
    protein: scale(p.protein),
    calories: scale(p.calories),
    carbs: scale(p.carbs),
    fat: scale(p.fat),
    fibre: scale(p.fibre)
  };
}

/**
 * Computes total and per-serving nutrition directly from recipe ingredients x food database.
 * Marks `isPartial` true if any non-trace ingredient lacks a foodId, cannot convert units, or has null fields.
 */
export function computeRecipeNutrition(recipe, foodsMap) {
  const keys = ['protein', 'calories', 'carbs', 'fat', 'fibre'];
  const totals = { protein: 0, calories: 0, carbs: 0, fat: 0, fibre: 0 };
  const partialKeys = new Set();
  const missingIngredients = [];
  let anyApprox = false;

  for (const ing of recipe.ingredients || []) {
    if (!ing.foodId) {
      if (!ing.trace) {
        keys.forEach((k) => partialKeys.add(k));
        missingIngredients.push(ing.name || 'Custom ingredient');
      }
      continue;
    }

    const food = foodsMap.get(ing.foodId);
    if (!food) {
      keys.forEach((k) => partialKeys.add(k));
      missingIngredients.push(ing.name || ing.foodId);
      continue;
    }

    if (ing.unconvertible || ing.grams === null || ing.grams === undefined) {
      keys.forEach((k) => partialKeys.add(k));
      missingIngredients.push(ing.name || food.name);
      continue;
    }

    if (food.approx) anyApprox = true;

    const contrib = computeFoodNutrition(food, ing.grams || 0);
    for (const k of keys) {
      if (contrib[k] === null) {
        partialKeys.add(k);
      } else {
        totals[k] += contrib[k];
      }
    }
  }

  const servings = recipe.servings > 0 ? recipe.servings : 1;
  const perServing = {};
  for (const k of keys) {
    perServing[k] = totals[k] / servings;
  }

  return {
    totals,
    perServing,
    isPartial: partialKeys.size > 0,
    partialKeys: Array.from(partialKeys),
    missingIngredients,
    anyApprox
  };
}

export function sumMealEntries(entries, foodsMap) {
  const totals = { protein: 0, calories: 0, carbs: 0, fat: 0, fibre: 0 };
  let isPartial = false;

  for (const entry of entries) {
    const food = foodsMap.get(entry.foodId);
    if (!food) {
      isPartial = true;
      continue;
    }
    const vals = computeFoodNutrition(food, entry.grams);
    for (const key of Object.keys(totals)) {
      if (vals[key] === null) {
        isPartial = true;
      } else {
        totals[key] += vals[key];
      }
    }
  }

  return { totals, isPartial };
}

export function createUid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
