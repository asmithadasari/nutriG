/**
 * nutriG localStorage persistence helper.
 * Wraps localStorage in try/catch with schema defaults, recipe management,
 * and JSON backup export/import.
 */

import { RECIPES } from '../data/recipes.js';
import { showToast } from './components/toast.js';

const STORAGE_KEY = 'nutriG_app_data_v1';
const LEGACY_STORAGE_KEY = 'nourish_app_data_v1';

const OVERRIDABLE_FIELDS = [
  'name',
  'emoji',
  'image',
  'description',
  'prepMin',
  'cookMin',
  'servings',
  'categories',
  'tags',
  'ingredients',
  'steps',
  'tips',
  'substitutions',
  'storage'
];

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
    bloatingJournal: [],
    customRecipes: [],
    recipeOverrides: {}
  };
}

function sanitizeRecipeEntry(r, fallbackIdPrefix = 'custom-') {
  if (!r || typeof r !== 'object') return null;
  const name = typeof r.name === 'string' ? r.name.trim() : '';
  if (!name) return null;
  const id = typeof r.id === 'string' && r.id.trim()
    ? r.id.trim()
    : `${fallbackIdPrefix}${Date.now()}`;

  return {
    id,
    name,
    emoji: typeof r.emoji === 'string' && r.emoji.trim() ? r.emoji.trim() : '🍽️',
    image: typeof r.image === 'string' ? r.image : '',
    description: typeof r.description === 'string' ? r.description : '',
    prepMin: Number.isFinite(Number(r.prepMin)) && Number(r.prepMin) >= 0 ? Number(r.prepMin) : 0,
    cookMin: Number.isFinite(Number(r.cookMin)) && Number(r.cookMin) >= 0 ? Number(r.cookMin) : 0,
    servings: Number.isFinite(Number(r.servings)) && Number(r.servings) >= 1 ? Number(r.servings) : 1,
    categories: Array.isArray(r.categories) ? r.categories.filter((x) => typeof x === 'string') : [],
    tags: Array.isArray(r.tags) ? r.tags.filter((x) => typeof x === 'string') : [],
    ingredients: Array.isArray(r.ingredients) ? r.ingredients : [],
    steps: Array.isArray(r.steps) ? r.steps.filter((x) => typeof x === 'string') : [],
    tips: Array.isArray(r.tips) ? r.tips.filter((x) => typeof x === 'string') : [],
    substitutions: Array.isArray(r.substitutions) ? r.substitutions.filter((x) => typeof x === 'string') : [],
    storage: typeof r.storage === 'string' ? r.storage : ''
  };
}

function sanitizeOverrides(rawOverrides) {
  if (!rawOverrides || typeof rawOverrides !== 'object' || Array.isArray(rawOverrides)) return {};
  const clean = {};
  for (const [id, patch] of Object.entries(rawOverrides)) {
    if (!patch || typeof patch !== 'object' || Array.isArray(patch)) continue;
    const picked = {};
    for (const key of OVERRIDABLE_FIELDS) {
      if (Object.hasOwn(patch, key)) {
        picked[key] = patch[key];
      }
    }
    if (Object.keys(picked).length > 0) {
      clean[id] = picked;
    }
  }
  return clean;
}

function mergeWithDefaults(raw) {
  const def = getDefaultState();
  if (!raw || typeof raw !== 'object') return def;

  const customRecipes = Array.isArray(raw.customRecipes)
    ? raw.customRecipes.map((r) => sanitizeRecipeEntry(r)).filter(Boolean)
    : [];

  return {
    version: 1,
    bookmarkedFoods: Array.isArray(raw.bookmarkedFoods) ? raw.bookmarkedFoods : [],
    favoriteRecipes: Array.isArray(raw.favoriteRecipes) ? raw.favoriteRecipes : [],
    triedRecipes: Array.isArray(raw.triedRecipes) ? raw.triedRecipes : [],
    recipeNotes: raw.recipeNotes && typeof raw.recipeNotes === 'object' && !Array.isArray(raw.recipeNotes) ? raw.recipeNotes : {},
    proteinTarget: typeof raw.proteinTarget === 'number' && raw.proteinTarget > 0 ? raw.proteinTarget : 60,
    mealPlan: {
      Breakfast: Array.isArray(raw.mealPlan?.Breakfast) ? raw.mealPlan.Breakfast : [],
      Lunch: Array.isArray(raw.mealPlan?.Lunch) ? raw.mealPlan.Lunch : [],
      Dinner: Array.isArray(raw.mealPlan?.Dinner) ? raw.mealPlan.Dinner : [],
      Snack: Array.isArray(raw.mealPlan?.Snack) ? raw.mealPlan.Snack : []
    },
    savedMeals: Array.isArray(raw.savedMeals) ? raw.savedMeals : [],
    checklistByDate: raw.checklistByDate && typeof raw.checklistByDate === 'object' ? raw.checklistByDate : {},
    bloatingJournal: Array.isArray(raw.bloatingJournal) ? raw.bloatingJournal : [],
    customRecipes,
    recipeOverrides: sanitizeOverrides(raw.recipeOverrides)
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
    const isQuota = err && (err.name === 'QuotaExceededError' || err.code === 22 || err.code === 1014);
    try {
      showToast(
        isQuota
          ? 'Storage is full — could not save changes. Try smaller photos or export a backup.'
          : 'Could not save your changes to browser storage.'
      );
    } catch {
      // Ignore if DOM toast region is unavailable (e.g. unit test)
    }
    return false;
  }
}

export function updateState(updater) {
  const current = loadState();
  const next = updater(current) || current;
  saveState(next);
  return next;
}

export function updateStateWithStatus(updater) {
  const current = loadState();
  const next = updater(current) || current;
  const ok = saveState(next);
  return { ok, state: ok ? next : current };
}

/* ==========================================================================
   Recipe Management (Built-in + Overrides + Custom)
   ========================================================================== */

export function isCustomRecipeId(id) {
  return String(id || '').startsWith('custom-');
}

export function getBuiltInRecipeById(id) {
  return RECIPES.find((r) => r.id === id) || null;
}

export function hasRecipeOverride(id) {
  const overrides = loadState().recipeOverrides || {};
  return Boolean(overrides[id] && Object.keys(overrides[id]).length > 0);
}

/**
 * Single source of truth merging built-in read-only defaults + recipeOverrides + customRecipes.
 */
export function getAllRecipes() {
  const state = loadState();
  const overrides = state.recipeOverrides || {};
  const custom = state.customRecipes || [];

  const mergedBuiltIns = RECIPES.map((base) => {
    const patch = overrides[base.id];
    const hasEdits = Boolean(patch && Object.keys(patch).length > 0);
    return {
      ...base,
      ...(patch || {}),
      isCustom: false,
      isEdited: hasEdits
    };
  });

  const mappedCustom = custom.map((r) => ({
    ...r,
    isCustom: true,
    isEdited: false
  }));

  return [...mappedCustom, ...mergedBuiltIns];
}

export function saveCustomRecipe(recipeInput) {
  const nowId = `custom-${Date.now()}`;
  const clean = sanitizeRecipeEntry({
    ...recipeInput,
    id: isCustomRecipeId(recipeInput.id) ? recipeInput.id : nowId
  });
  if (!clean) return { ok: false, recipe: null };

  const res = updateStateWithStatus((state) => {
    const idx = state.customRecipes.findIndex((r) => r.id === clean.id);
    if (idx >= 0) {
      state.customRecipes[idx] = clean;
    } else {
      state.customRecipes.unshift(clean);
    }
    return state;
  });

  return { ok: res.ok, recipe: clean };
}

export function saveRecipeOverride(recipeId, editedRecipe) {
  const base = getBuiltInRecipeById(recipeId);
  if (!base) return { ok: false };

  const diff = {};
  for (const key of OVERRIDABLE_FIELDS) {
    if (!Object.hasOwn(editedRecipe, key)) continue;
    if (JSON.stringify(editedRecipe[key]) !== JSON.stringify(base[key])) {
      diff[key] = editedRecipe[key];
    }
  }

  const res = updateStateWithStatus((state) => {
    if (Object.keys(diff).length === 0) {
      delete state.recipeOverrides[recipeId];
    } else {
      state.recipeOverrides[recipeId] = diff;
    }
    return state;
  });

  return { ok: res.ok };
}

export function updateRecipeImage(recipeId, nextImage) {
  if (isCustomRecipeId(recipeId)) {
    return updateStateWithStatus((state) => {
      const target = state.customRecipes.find((r) => r.id === recipeId);
      if (target) {
        target.image = typeof nextImage === 'string' ? nextImage : '';
      }
      return state;
    });
  }

  const base = getBuiltInRecipeById(recipeId);
  if (!base) return { ok: false };

  return updateStateWithStatus((state) => {
    const current = { ...(state.recipeOverrides[recipeId] || {}) };
    if (nextImage === null || nextImage === base.image) {
      delete current.image;
    } else {
      current.image = nextImage;
    }
    if (Object.keys(current).length === 0) {
      delete state.recipeOverrides[recipeId];
    } else {
      state.recipeOverrides[recipeId] = current;
    }
    return state;
  });
}

export function restoreBuiltInRecipe(recipeId) {
  return updateStateWithStatus((state) => {
    delete state.recipeOverrides[recipeId];
    return state;
  });
}

export function deleteCustomRecipe(recipeId) {
  return updateStateWithStatus((state) => {
    state.customRecipes = state.customRecipes.filter((r) => r.id !== recipeId);
    state.favoriteRecipes = state.favoriteRecipes.filter((id) => id !== recipeId);
    state.triedRecipes = state.triedRecipes.filter((id) => id !== recipeId);
    if (state.recipeNotes && Object.hasOwn(state.recipeNotes, recipeId)) {
      delete state.recipeNotes[recipeId];
    }
    return state;
  });
}

export function getStorageUsageBytes() {
  try {
    let totalBytes = 0;
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      const v = window.localStorage.getItem(k) || '';
      totalBytes += (k.length + v.length) * 2;
    }
    return totalBytes;
  } catch {
    return 0;
  }
}

/* ==========================================================================
   Lists, Notes, Checklist & Backup Export/Import
   ========================================================================== */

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

const KNOWN_BACKUP_KEYS = [
  'bookmarkedFoods',
  'favoriteRecipes',
  'triedRecipes',
  'recipeNotes',
  'proteinTarget',
  'mealPlan',
  'savedMeals',
  'customRecipes',
  'recipeOverrides',
  'checklistByDate',
  'bloatingJournal'
];

export function importBackupJson(jsonText) {
  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, error: 'That file is not valid JSON.' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Invalid backup file format.' };
  }

  const candidate = parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data)
    ? parsed.data
    : parsed;

  const hasKnownKey = KNOWN_BACKUP_KEYS.some((k) => Object.hasOwn(candidate, k));
  if (!hasKnownKey) {
    return { ok: false, error: 'This JSON file does not look like a nutriG backup.' };
  }

  if (Object.hasOwn(candidate, 'customRecipes') && !Array.isArray(candidate.customRecipes)) {
    return { ok: false, error: 'Malformed backup: customRecipes must be a list.' };
  }
  if (
    Object.hasOwn(candidate, 'recipeOverrides') &&
    (!candidate.recipeOverrides || typeof candidate.recipeOverrides !== 'object' || Array.isArray(candidate.recipeOverrides))
  ) {
    return { ok: false, error: 'Malformed backup: recipeOverrides must be an object.' };
  }

  const incoming = mergeWithDefaults(candidate);
  const current = loadState();

  // Merge custom recipes by id
  const customMap = new Map(current.customRecipes.map((r) => [r.id, r]));
  let customCount = 0;
  for (const r of incoming.customRecipes) {
    customMap.set(r.id, r);
    customCount += 1;
  }

  // Merge recipe overrides by built-in recipe id
  const mergedOverrides = { ...current.recipeOverrides };
  let overrideCount = 0;
  for (const [id, patch] of Object.entries(incoming.recipeOverrides)) {
    mergedOverrides[id] = { ...(mergedOverrides[id] || {}), ...patch };
    overrideCount += 1;
  }

  // Merge saved meals by id
  const mealsMap = new Map(current.savedMeals.map((m) => [m.id, m]));
  let mealCount = 0;
  for (const m of incoming.savedMeals) {
    if (m && m.id) {
      mealsMap.set(m.id, m);
      mealCount += 1;
    }
  }

  const mergeSlot = (a = [], b = []) => {
    const seen = new Set(a.map((x) => x.uid));
    const out = [...a];
    for (const item of b) {
      if (item && !seen.has(item.uid)) {
        out.push(item);
        seen.add(item.uid);
      }
    }
    return out;
  };

  const merged = mergeWithDefaults({
    version: 1,
    bookmarkedFoods: Array.from(new Set([...current.bookmarkedFoods, ...incoming.bookmarkedFoods])),
    favoriteRecipes: Array.from(new Set([...current.favoriteRecipes, ...incoming.favoriteRecipes])),
    triedRecipes: Array.from(new Set([...current.triedRecipes, ...incoming.triedRecipes])),
    recipeNotes: { ...current.recipeNotes, ...incoming.recipeNotes },
    proteinTarget: incoming.proteinTarget || current.proteinTarget,
    mealPlan: {
      Breakfast: mergeSlot(current.mealPlan.Breakfast, incoming.mealPlan.Breakfast),
      Lunch: mergeSlot(current.mealPlan.Lunch, incoming.mealPlan.Lunch),
      Dinner: mergeSlot(current.mealPlan.Dinner, incoming.mealPlan.Dinner),
      Snack: mergeSlot(current.mealPlan.Snack, incoming.mealPlan.Snack)
    },
    savedMeals: Array.from(mealsMap.values()),
    checklistByDate: { ...current.checklistByDate, ...incoming.checklistByDate },
    bloatingJournal: current.bloatingJournal.length ? current.bloatingJournal : incoming.bloatingJournal,
    customRecipes: Array.from(customMap.values()),
    recipeOverrides: mergedOverrides
  });

  const ok = saveState(merged);
  if (!ok) {
    return { ok: false, error: 'Unable to save imported data — browser storage may be full.' };
  }

  const parts = [];
  if (customCount) parts.push(`${customCount} custom recipe${customCount > 1 ? 's' : ''}`);
  if (overrideCount) parts.push(`${overrideCount} recipe edit${overrideCount > 1 ? 's' : ''}`);
  if (mealCount) parts.push(`${mealCount} saved meal${mealCount > 1 ? 's' : ''}`);
  const summaryText = parts.length
    ? `Imported ${parts.join(', ')}.`
    : 'Backup restored successfully.';

  return {
    ok: true,
    state: merged,
    summary: { customCount, overrideCount, mealCount },
    summaryText
  };
}
