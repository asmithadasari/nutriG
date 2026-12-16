/**
 * nutriG localStorage persistence helper.
 * Wraps localStorage in try/catch with schema defaults and JSON backup export/import.
 */

const STORAGE_KEY = 'nutriG_app_data_v1';
const LEGACY_STORAGE_KEY = 'nourish_app_data_v1';

export const DEFAULT_CHECKLIST_ITEMS = [
  { id: 'protein-meals', label: 'Included a protein source with most meals', hint: 'Dal, curd, paneer, eggs, tofu, fish, chicken, or nuts/seeds.' },
  { id: 'fruits', label: 'Had 1–2 servings of whole fruit', hint: 'Guava, banana, papaya, apple, orange, or berries.' },
  { id: 'vegetables', label: 'Included colourful vegetables or sabzi', hint: 'Leafy greens, bhindi, carrots, cucumber, tomatoes, or gourds.' },
  { id: 'healthy-fats', label: 'Added a little healthy fat', hint: 'Nuts, seeds, mustard/groundnut oil, or a tsp of ghee.' },
  { id: 'fibre-foods', label: 'Included fibre-rich whole foods', hint: 'Whole wheat roti, oats, dals, sprouts, millets, or veggies.' },
  { id: 'water', label: 'Drank water steadily through the day', hint: 'Keep a bottle near your study desk or hostel bed.' },
  { id: 'variety', label: 'Aimed for variety across food groups', hint: 'Different colours, grains, and protein sources over the day.' }
];

export function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultState() {
  return {
    version: 1,
    bookmarkedFoods: [],
    favoriteRecipes: [],
    triedRecipes: [],
    recipeNotes: {},
    proteinTarget: 60,
    mealPlan: {
      Breakfast: [],
      Lunch: [],
      Dinner: [],
      Snack: []
    },
    savedMeals: [],
    checklistByDate: {},
    bloatingJournal: []
  };
}

function mergeWithDefaults(raw) {
  const def = getDefaultState();
  if (!raw || typeof raw !== 'object') return def;

  return {
    version: 1,
    bookmarkedFoods: Array.isArray(raw.bookmarkedFoods) ? raw.bookmarkedFoods : [],
    favoriteRecipes: Array.isArray(raw.favoriteRecipes) ? raw.favoriteRecipes : [],
    triedRecipes: Array.isArray(raw.triedRecipes) ? raw.triedRecipes : [],
    recipeNotes: raw.recipeNotes && typeof raw.recipeNotes === 'object' ? raw.recipeNotes : {},
    proteinTarget: typeof raw.proteinTarget === 'number' && raw.proteinTarget > 0 ? raw.proteinTarget : 60,
    mealPlan: {
      Breakfast: Array.isArray(raw.mealPlan?.Breakfast) ? raw.mealPlan.Breakfast : [],
      Lunch: Array.isArray(raw.mealPlan?.Lunch) ? raw.mealPlan.Lunch : [],
      Dinner: Array.isArray(raw.mealPlan?.Dinner) ? raw.mealPlan.Dinner : [],
      Snack: Array.isArray(raw.mealPlan?.Snack) ? raw.mealPlan.Snack : []
    },
    savedMeals: Array.isArray(raw.savedMeals) ? raw.savedMeals : [],
    checklistByDate: raw.checklistByDate && typeof raw.checklistByDate === 'object' ? raw.checklistByDate : {},
    bloatingJournal: Array.isArray(raw.bloatingJournal) ? raw.bloatingJournal : []
  };
}

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return getDefaultState();
    return mergeWithDefaults(JSON.parse(raw));
  } catch (err) {
    console.warn('Could not read nutriG state from localStorage:', err);
    return getDefaultState();
  }
}

export function saveState(nextState) {
  try {
    const safe = mergeWithDefaults(nextState);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
    return true;
  } catch (err) {
    console.warn('Could not save nutriG state to localStorage:', err);
    return false;
  }
}

export function updateState(updater) {
  const current = loadState();
  const next = updater(current) || current;
  saveState(next);
  return next;
}

export function toggleIdInList(listKey, id) {
  let added = false;
  updateState((state) => {
    const set = new Set(state[listKey] || []);
    if (set.has(id)) {
      set.delete(id);
      added = false;
    } else {
      set.add(id);
      added = true;
    }
    state[listKey] = Array.from(set);
    return state;
  });
  return added;
}

export function setRecipeNote(recipeId, text) {
  updateState((state) => {
    const trimmed = String(text || '').trim();
    if (!trimmed) {
      delete state.recipeNotes[recipeId];
    } else {
      state.recipeNotes[recipeId] = trimmed;
    }
    return state;
  });
}

export function getChecklistForDate(dateKey = getLocalDateKey()) {
  const state = loadState();
  return state.checklistByDate[dateKey] || {};
}

export function setChecklistItem(itemId, checked, dateKey = getLocalDateKey()) {
  return updateState((state) => {
    if (!state.checklistByDate[dateKey]) {
      state.checklistByDate[dateKey] = {};
    }
    state.checklistByDate[dateKey][itemId] = Boolean(checked);
    return state;
  });
}

export function resetChecklistForDate(dateKey = getLocalDateKey()) {
  return updateState((state) => {
    state.checklistByDate[dateKey] = {};
    return state;
  });
}

export function exportBackupJson() {
  const data = {
    app: 'nutriG',
    exportedAt: new Date().toISOString(),
    data: loadState()
  };
  return JSON.stringify(data, null, 2);
}

export function importBackupJson(jsonText) {
  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, error: 'That file is not valid JSON.' };
  }

  const candidate = parsed && typeof parsed === 'object' && parsed.data ? parsed.data : parsed;
  if (!candidate || typeof candidate !== 'object') {
    return { ok: false, error: 'The backup file structure is invalid.' };
  }

  const merged = mergeWithDefaults(candidate);
  const ok = saveState(merged);
  if (!ok) {
    return { ok: false, error: 'Unable to save imported data to localStorage.' };
  }
  return { ok: true, state: merged };
}
