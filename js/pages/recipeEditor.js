/**
 * Recipe Add / Edit / Duplicate Full-Page Editor
 * Routes: #/recipe-new, #/recipe-edit/:id, #/recipe-duplicate/:id
 */

import { FOODS } from '../../data/foods.js';
import {
  deleteCustomRecipe,
  getAllRecipes,
  getBuiltInRecipeById,
  hasRecipeOverride,
  isCustomRecipeId,
  restoreBuiltInRecipe,
  saveCustomRecipe,
  saveRecipeOverride
} from '../store.js';
import {
  INGREDIENT_UNITS,
  computeRecipeNutrition,
  convertIngredientToGrams,
  escapeHtml,
  formatNum
} from '../utils.js';
import { createImageFallbackNode } from '../components/card.js';
import { openConfirmModal } from '../components/modal.js';
import { openPhotoModal } from '../components/photoModal.js';
import { renderEmptyState } from '../components/emptyState.js';
import { showToast } from '../components/toast.js';

const ALL_CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];
const ALL_TAGS = [
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'non-vegetarian', label: 'Non-vegetarian' },
  { id: 'high-protein', label: 'High protein' },
  { id: 'under-20', label: 'Under 20 minutes' },
  { id: 'budget', label: 'Budget-friendly' },
  { id: 'indian', label: 'Indian' },
  { id: 'international', label: 'International' }
];

function inferUnitAndQty(ing) {
  if (ing.unit && ing.quantity !== undefined) {
    return { quantity: String(ing.quantity), unit: ing.unit };
  }
  const m = String(ing.measure || '').toLowerCase();
  if (m.includes('ml')) return { quantity: String(ing.grams || 100), unit: 'ml' };
  return { quantity: String(ing.grams || ''), unit: 'g' };
}

function buildInitialDraft(mode, sourceRecipe) {
  if (mode === 'new') {
    return {
      id: '',
      name: '',
      emoji: '🍲',
      image: '',
      description: '',
      prepMin: 10,
      cookMin: 15,
      servings: 2,
      categories: ['Lunch'],
      tags: ['vegetarian', 'indian'],
      ingredients: [
        { foodId: FOODS[0]?.id || '', customName: '', quantity: '100', unit: 'g', trace: false }
      ],
      steps: [''],
      tips: [],
      substitutions: [],
      storage: ''
    };
  }

  const ingredients = (sourceRecipe.ingredients || []).map((ing) => {
    const { quantity, unit } = inferUnitAndQty(ing);
    return {
      foodId: ing.foodId || '',
      customName: ing.foodId ? '' : (ing.name || ''),
      quantity,
      unit,
      trace: Boolean(ing.trace)
    };
  });

  return {
    id: mode === 'edit' ? sourceRecipe.id : '',
    name: mode === 'duplicate' ? `${sourceRecipe.name} (copy)` : sourceRecipe.name,
    emoji: sourceRecipe.emoji || '🍽️',
    image: sourceRecipe.image || '',
    description: sourceRecipe.description || '',
    prepMin: Number(sourceRecipe.prepMin ?? 0),
    cookMin: Number(sourceRecipe.cookMin ?? 0),
    servings: Number(sourceRecipe.servings ?? 1),
    categories: [...(sourceRecipe.categories || [])],
    tags: [...(sourceRecipe.tags || [])],
    ingredients: ingredients.length ? ingredients : [{ foodId: '', customName: '', quantity: '', unit: 'g', trace: false }],
    steps: sourceRecipe.steps?.length ? [...sourceRecipe.steps] : [''],
    tips: [...(sourceRecipe.tips || [])],
    substitutions: [...(sourceRecipe.substitutions || [])],
    storage: sourceRecipe.storage || ''
  };
}

export function renderRecipeEditorPage(container, { mode, recipeId, foodsMap }) {
  const allRecipes = getAllRecipes();
  const sourceRecipe = recipeId ? allRecipes.find((r) => r.id === recipeId) : null;

  if ((mode === 'edit' || mode === 'duplicate') && !sourceRecipe) {
    container.appendChild(renderEmptyState({
      emoji: '🍳',
      title: 'Recipe not found',
      message: 'We could not find that recipe to edit.',
      actionLabel: 'Back to Recipes',
      onAction: () => { window.location.hash = '#/recipes'; }
    }));
    return;
  }

  const isEditingBuiltIn = mode === 'edit' && !isCustomRecipeId(sourceRecipe.id);
  const isEditingCustom = mode === 'edit' && isCustomRecipeId(sourceRecipe.id);
  const canRestore = isEditingBuiltIn && hasRecipeOverride(sourceRecipe.id);

  const draft = buildInitialDraft(mode, sourceRecipe);
  const initialSnapshot = JSON.stringify(draft);
  const manualTagOverrides = new Set();
  if (mode === 'edit') {
    manualTagOverrides.add('high-protein');
    manualTagOverrides.add('under-20');
  }

  let foodSearchFilter = '';

  const pageHeading = mode === 'new'
    ? 'Add <span class="serif-accent hl-butter">New Recipe</span>'
    : mode === 'duplicate'
      ? 'Duplicate <span class="serif-accent hl-peach">Recipe</span>'
      : 'Edit <span class="serif-accent hl-sage">Recipe</span>';

  container.innerHTML = `
    <nav aria-label="Breadcrumb" style="margin-block-end:0.85rem;">
      <a href="${mode === 'edit' ? `#/recipe/${encodeURIComponent(sourceRecipe.id)}` : '#/recipes'}" id="editor-back-link">
        ← Back
      </a>
    </nav>

    <header class="page-header">
      <span class="page-eyebrow">${isEditingBuiltIn ? 'Editing Built-in Recipe' : isEditingCustom ? 'Editing My Recipe' : 'Create Your Own Recipe'}</span>
      <h1>${pageHeading}</h1>
      <p class="page-lead">
        Nutrition per serving updates automatically from the foods database — never typed manually.
      </p>
    </header>

    <form id="recipe-editor-form" novalidate style="display:grid; gap:1.25rem;">
      <div class="grid-2" style="align-items:start;">
        <section class="card" aria-labelledby="ed-basics-h">
          <h2 id="ed-basics-h">Basics &amp; Photo</h2>

          <div class="editor-photo-row">
            <div class="photo-preview-box photo-preview-box--sm" id="ed-photo-preview"></div>
            <div style="display:flex; flex-direction:column; gap:0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="ed-change-photo-btn">Change photo</button>
              <span class="muted" style="font-size:0.82rem;">Upload from device/camera, paste an image URL, or use emoji placeholder.</span>
            </div>
          </div>

          <div class="grid-2" style="margin-block-start:1rem;">
            <div style="grid-column: 1 / -1;">
              <label for="ed-name">Recipe name *</label>
              <input id="ed-name" type="text" maxlength="100" value="${escapeHtml(draft.name)}" required>
              <div id="ed-name-err" class="field-error" aria-live="polite"></div>
            </div>

            <div>
              <label for="ed-emoji">Emoji</label>
              <input id="ed-emoji" type="text" maxlength="8" value="${escapeHtml(draft.emoji)}">
            </div>

            <div>
              <label for="ed-servings">Servings *</label>
              <input id="ed-servings" type="number" inputmode="numeric" min="1" max="50" step="1" value="${escapeHtml(draft.servings)}" required>
              <div id="ed-servings-err" class="field-error" aria-live="polite"></div>
            </div>

            <div>
              <label for="ed-prep">Prep time (min) *</label>
              <input id="ed-prep" type="number" inputmode="numeric" min="0" max="600" step="1" value="${escapeHtml(draft.prepMin)}" required>
              <div id="ed-prep-err" class="field-error" aria-live="polite"></div>
            </div>

            <div>
              <label for="ed-cook">Cook time (min) *</label>
              <input id="ed-cook" type="number" inputmode="numeric" min="0" max="600" step="1" value="${escapeHtml(draft.cookMin)}" required>
              <div id="ed-cook-err" class="field-error" aria-live="polite"></div>
            </div>

            <div style="grid-column: 1 / -1;">
              <label for="ed-desc">Short description</label>
              <textarea id="ed-desc" rows="2" maxlength="260" placeholder="One friendly sentence describing the dish…">${escapeHtml(draft.description)}</textarea>
            </div>
          </div>
        </section>

        <div style="display:grid; gap:1.25rem;">
          <section class="card card-soft-sky" aria-labelledby="ed-nutrition-h">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
              <h2 id="ed-nutrition-h" style="margin:0;">Live Nutrition <span class="serif-accent">Preview</span></h2>
              <span id="ed-partial-badge" class="badge badge-approx" hidden>Partial total</span>
            </div>
            <p class="muted" style="font-size:0.84rem; margin-block:0.35rem 0;">
              Approx. per serving (computed automatically from ingredients ÷ servings).
            </p>
            <div id="ed-nutrition-stats" class="calc-results"></div>
          </section>

          <section class="card" aria-labelledby="ed-tags-h">
            <h2 id="ed-tags-h">Categories &amp; Tags</h2>

            <fieldset class="editor-fieldset">
              <legend class="mono-label">Meal Categories</legend>
              <div class="editor-checks" id="ed-categories">
                ${ALL_CATEGORIES.map((c) => `
                  <label class="editor-check-label">
                    <input type="checkbox" value="${escapeHtml(c)}" ${draft.categories.includes(c) ? 'checked' : ''}>
                    <span>${escapeHtml(c)}</span>
                  </label>
                `).join('')}
              </div>
            </fieldset>

            <fieldset class="editor-fieldset" style="margin-block-start:0.85rem;">
              <legend class="mono-label">Tags (high-protein &amp; under-20 auto-suggested)</legend>
              <div class="editor-checks" id="ed-tags">
                ${ALL_TAGS.map((t) => `
                  <label class="editor-check-label">
                    <input type="checkbox" value="${escapeHtml(t.id)}" ${draft.tags.includes(t.id) ? 'checked' : ''}>
                    <span>${escapeHtml(t.label)}</span>
                    ${(t.id === 'high-protein' || t.id === 'under-20') ? `<span class="badge badge-neutral" data-suggest-for="${escapeHtml(t.id)}" hidden>Suggested</span>` : ''}
                  </label>
                `).join('')}
              </div>
            </fieldset>
          </section>
        </div>
      </div>

      <section class="card" aria-labelledby="ed-ing-h">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem; margin-block-end:0.85rem;">
          <div>
            <h2 id="ed-ing-h" style="margin:0;">Ingredients *</h2>
            <p class="muted" style="font-size:0.86rem; margin:0.2rem 0 0;">
              Pick from the foods database or choose "Custom ingredient" (marked partial).
            </p>
          </div>
          <div style="min-inline-size:210px;">
            <label for="ed-ing-food-filter" class="visually-hidden">Filter food dropdown list</label>
            <input id="ed-ing-food-filter" type="search" placeholder="Filter food choices…">
          </div>
        </div>

        <div id="ed-ingredients-list" class="editor-rows"></div>
        <div id="ed-ingredients-err" class="field-error" aria-live="polite"></div>

        <div style="margin-block-start:0.85rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="ed-add-ing-btn">+ Add ingredient</button>
        </div>
      </section>

      <section class="card" aria-labelledby="ed-steps-h">
        <h2 id="ed-steps-h">Method Steps *</h2>
        <div id="ed-steps-list" class="editor-rows"></div>
        <div id="ed-steps-err" class="field-error" aria-live="polite"></div>
        <div style="margin-block-start:0.85rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="ed-add-step-btn">+ Add step</button>
        </div>
      </section>

      <div class="grid-2">
        <section class="card" aria-labelledby="ed-tips-h">
          <h2 id="ed-tips-h">Helpful Tips</h2>
          <div id="ed-tips-list" class="editor-rows"></div>
          <div style="margin-block-start:0.75rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="ed-add-tip-btn">+ Add tip</button>
          </div>
        </section>

        <section class="card" aria-labelledby="ed-subs-h">
          <h2 id="ed-subs-h">Substitutions &amp; Storage</h2>
          <div id="ed-subs-list" class="editor-rows"></div>
          <div style="margin-block-start:0.75rem; margin-block-end:1rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="ed-add-sub-btn">+ Add substitution</button>
          </div>
          <label for="ed-storage">Storage notes</label>
          <input id="ed-storage" type="text" maxlength="200" value="${escapeHtml(draft.storage)}" placeholder="e.g. Refrigerates well for 2 days">
        </section>
      </div>

      <div class="editor-actions-bar card card-soft-butter">
        <div style="display:flex; flex-wrap:wrap; gap:0.6rem;">
          <button type="submit" class="btn btn-primary" id="ed-save-btn">Save Recipe</button>
          <button type="button" class="btn btn-secondary" id="ed-cancel-btn">Cancel</button>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.6rem;">
          ${canRestore ? '<button type="button" class="btn btn-peach" id="ed-restore-btn">Restore original</button>' : ''}
          ${isEditingCustom ? '<button type="button" class="btn btn-danger-soft" id="ed-delete-btn">Delete recipe</button>' : ''}
        </div>
      </div>
    </form>
  `;

  const form = container.querySelector('#recipe-editor-form');
  const photoPreview = container.querySelector('#ed-photo-preview');
  const changePhotoBtn = container.querySelector('#ed-change-photo-btn');
  const nameInput = container.querySelector('#ed-name');
  const nameErr = container.querySelector('#ed-name-err');
  const emojiInput = container.querySelector('#ed-emoji');
  const servingsInput = container.querySelector('#ed-servings');
  const servingsErr = container.querySelector('#ed-servings-err');
  const prepInput = container.querySelector('#ed-prep');
  const prepErr = container.querySelector('#ed-prep-err');
  const cookInput = container.querySelector('#ed-cook');
  const cookErr = container.querySelector('#ed-cook-err');
  const descInput = container.querySelector('#ed-desc');
  const storageInput = container.querySelector('#ed-storage');
  const categoriesBox = container.querySelector('#ed-categories');
  const tagsBox = container.querySelector('#ed-tags');
  const foodFilterInput = container.querySelector('#ed-ing-food-filter');
  const ingListEl = container.querySelector('#ed-ingredients-list');
  const ingErrEl = container.querySelector('#ed-ingredients-err');
  const stepsListEl = container.querySelector('#ed-steps-list');
  const stepsErrEl = container.querySelector('#ed-steps-err');
  const tipsListEl = container.querySelector('#ed-tips-list');
  const subsListEl = container.querySelector('#ed-subs-list');
  const nutStatsEl = container.querySelector('#ed-nutrition-stats');
  const partialBadge = container.querySelector('#ed-partial-badge');

  const renderPhotoPreview = () => {
    photoPreview.innerHTML = '';
    if (!draft.image) {
      photoPreview.appendChild(createImageFallbackNode(draft.emoji, draft.name || 'New Recipe'));
    } else {
      const img = document.createElement('img');
      img.src = draft.image;
      img.alt = `Photo preview for ${draft.name || 'recipe'}`;
      img.addEventListener('error', () => {
        photoPreview.innerHTML = '';
        photoPreview.appendChild(createImageFallbackNode(draft.emoji, draft.name || 'New Recipe'));
      }, { once: true });
      photoPreview.appendChild(img);
    }
  };

  const buildNormalizedIngredients = () => {
    return draft.ingredients.map((row) => {
      const food = row.foodId ? foodsMap.get(row.foodId) : null;
      const qtyNum = Number(row.quantity);
      const conv = convertIngredientToGrams(row.unit, qtyNum, food);
      const name = food ? food.name : (row.customName || '').trim();
      const measure = `${row.quantity || 0} ${row.unit}`;

      return {
        foodId: food ? food.id : null,
        name,
        quantity: Number.isFinite(qtyNum) ? qtyNum : 0,
        unit: row.unit,
        grams: conv.ok ? conv.grams : null,
        measure,
        unconvertible: food ? !conv.ok : false,
        trace: Boolean(row.trace && !food && !name)
      };
    });
  };

  const updateLiveNutritionAndSuggestions = () => {
    const servings = Math.max(1, Number(draft.servings) || 1);
    const previewRecipe = {
      servings,
      ingredients: buildNormalizedIngredients()
    };
    const nut = computeRecipeNutrition(previewRecipe, foodsMap);

    partialBadge.hidden = !nut.isPartial;
    nutStatsEl.innerHTML = `
      <div class="macro-stat"><span class="macro-stat-val">${formatNum(nut.perServing.protein, 1)} g</span><span class="macro-stat-label">Protein / srv</span></div>
      <div class="macro-stat"><span class="macro-stat-val">${formatNum(nut.perServing.calories, 0)}</span><span class="macro-stat-label">kcal / srv</span></div>
      <div class="macro-stat"><span class="macro-stat-val">${formatNum(nut.perServing.carbs, 1)} g</span><span class="macro-stat-label">Carbs / srv</span></div>
      <div class="macro-stat"><span class="macro-stat-val">${formatNum(nut.perServing.fat, 1)} g</span><span class="macro-stat-label">Fat / srv</span></div>
      <div class="macro-stat"><span class="macro-stat-val">${formatNum(nut.perServing.fibre, 1)} g</span><span class="macro-stat-label">Fibre / srv</span></div>
    `;

    // Auto-suggest high-protein (>= 15g/srv) and under-20 (total <= 20min) unless overridden
    const suggestHP = nut.perServing.protein >= 15;
    const totalMin = (Number(draft.prepMin) || 0) + (Number(draft.cookMin) || 0);
    const suggestUnder20 = totalMin > 0 && totalMin <= 20;

    const hpBadge = tagsBox.querySelector('[data-suggest-for="high-protein"]');
    const u20Badge = tagsBox.querySelector('[data-suggest-for="under-20"]');
    if (hpBadge) hpBadge.hidden = !suggestHP;
    if (u20Badge) u20Badge.hidden = !suggestUnder20;

    const syncSuggestedTag = (tagId, shouldCheck) => {
      if (manualTagOverrides.has(tagId)) return;
      const cb = tagsBox.querySelector(`input[value="${tagId}"]`);
      if (!cb) return;
      cb.checked = shouldCheck;
      const set = new Set(draft.tags);
      if (shouldCheck) set.add(tagId);
      else set.delete(tagId);
      draft.tags = Array.from(set);
    };

    syncSuggestedTag('high-protein', suggestHP);
    syncSuggestedTag('under-20', suggestUnder20);
  };

  const renderIngredients = () => {
    const q = foodSearchFilter.trim().toLowerCase();
    ingListEl.innerHTML = '';

    draft.ingredients.forEach((row, idx) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'editor-ing-row';

      const matchingFoods = FOODS.filter((f) =>
        f.id === row.foodId || !q || f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q)
      );

      const food = row.foodId ? foodsMap.get(row.foodId) : null;
      const conv = convertIngredientToGrams(row.unit, Number(row.quantity), food);

      rowEl.innerHTML = `
        <div class="editor-ing-food">
          <label for="ed-ing-food-${idx}">Food or custom ingredient</label>
          <select id="ed-ing-food-${idx}" class="ed-food-select">
            <option value="">— Custom ingredient (no nutrition data) —</option>
            ${matchingFoods.map((f) => `
              <option value="${escapeHtml(f.id)}" ${f.id === row.foodId ? 'selected' : ''}>
                ${escapeHtml(f.name)} (${escapeHtml(f.basis)})
              </option>
            `).join('')}
          </select>
          <div class="ed-custom-name-wrap" ${row.foodId ? 'hidden' : ''} style="margin-block-start:0.45rem;">
            <label for="ed-ing-custom-${idx}">Custom ingredient name</label>
            <input id="ed-ing-custom-${idx}" type="text" class="ed-custom-name-input" placeholder="e.g. Homemade chutney" value="${escapeHtml(row.customName)}">
          </div>
        </div>

        <div class="editor-ing-qty">
          <label for="ed-ing-qty-${idx}">Qty</label>
          <input id="ed-ing-qty-${idx}" type="number" inputmode="decimal" min="0.1" max="10000" step="any" class="ed-qty-input" value="${escapeHtml(row.quantity)}">
        </div>

        <div class="editor-ing-unit">
          <label for="ed-ing-unit-${idx}">Unit</label>
          <select id="ed-ing-unit-${idx}" class="ed-unit-select">
            ${INGREDIENT_UNITS.map((u) => `<option value="${u}" ${u === row.unit ? 'selected' : ''}>${u}</option>`).join('')}
          </select>
        </div>

        <div class="editor-ing-actions">
          <span class="muted mono-label ed-ing-conv" style="font-size:0.7rem;">${escapeHtml(conv.note)}</span>
          <button type="button" class="btn btn-danger-soft btn-sm ed-remove-ing" aria-label="Remove ingredient ${idx + 1}">✕</button>
        </div>
      `;

      const foodSel = rowEl.querySelector('.ed-food-select');
      const customWrap = rowEl.querySelector('.ed-custom-name-wrap');
      const customInp = rowEl.querySelector('.ed-custom-name-input');
      const qtyInp = rowEl.querySelector('.ed-qty-input');
      const unitSel = rowEl.querySelector('.ed-unit-select');
      const convEl = rowEl.querySelector('.ed-ing-conv');
      const removeBtn = rowEl.querySelector('.ed-remove-ing');

      const refreshRowConv = () => {
        const curFood = row.foodId ? foodsMap.get(row.foodId) : null;
        const nextConv = convertIngredientToGrams(row.unit, Number(row.quantity), curFood);
        convEl.textContent = nextConv.note;
        ingErrEl.textContent = '';
        updateLiveNutritionAndSuggestions();
      };

      foodSel.addEventListener('change', () => {
        row.foodId = foodSel.value;
        row.trace = false;
        customWrap.hidden = Boolean(row.foodId);
        refreshRowConv();
      });

      customInp.addEventListener('input', () => {
        row.customName = customInp.value;
        row.trace = false;
        ingErrEl.textContent = '';
      });

      qtyInp.addEventListener('input', () => {
        row.quantity = qtyInp.value;
        refreshRowConv();
      });

      unitSel.addEventListener('change', () => {
        row.unit = unitSel.value;
        refreshRowConv();
      });

      removeBtn.addEventListener('click', () => {
        draft.ingredients.splice(idx, 1);
        renderIngredients();
        updateLiveNutritionAndSuggestions();
      });

      ingListEl.appendChild(rowEl);
    });
  };

  const renderTextList = (listKey, listEl, placeholder, errEl) => {
    listEl.innerHTML = '';
    const items = draft[listKey];

    if (!items.length) {
      listEl.innerHTML = '<p class="muted" style="font-size:0.86rem; margin:0;">None added yet.</p>';
      return;
    }

    items.forEach((val, idx) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'editor-text-row';

      rowEl.innerHTML = `
        <div style="flex:1 1 220px;">
          <label for="ed-${listKey}-${idx}">${listKey === 'steps' ? `Step ${idx + 1}` : `Item ${idx + 1}`}</label>
          <textarea id="ed-${listKey}-${idx}" rows="2" placeholder="${escapeHtml(placeholder)}">${escapeHtml(val)}</textarea>
        </div>
        <div class="editor-reorder-btns">
          <button type="button" class="icon-btn ed-up" aria-label="Move item ${idx + 1} up" ${idx === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="icon-btn ed-down" aria-label="Move item ${idx + 1} down" ${idx === items.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="btn btn-danger-soft btn-sm ed-del" aria-label="Remove item ${idx + 1}">✕</button>
        </div>
      `;

      const ta = rowEl.querySelector('textarea');
      ta.addEventListener('input', () => {
        draft[listKey][idx] = ta.value;
        if (errEl) errEl.textContent = '';
      });

      rowEl.querySelector('.ed-up').addEventListener('click', () => {
        if (idx === 0) return;
        [draft[listKey][idx - 1], draft[listKey][idx]] = [draft[listKey][idx], draft[listKey][idx - 1]];
        renderTextList(listKey, listEl, placeholder, errEl);
      });

      rowEl.querySelector('.ed-down').addEventListener('click', () => {
        if (idx >= items.length - 1) return;
        [draft[listKey][idx + 1], draft[listKey][idx]] = [draft[listKey][idx], draft[listKey][idx + 1]];
        renderTextList(listKey, listEl, placeholder, errEl);
      });

      rowEl.querySelector('.ed-del').addEventListener('click', () => {
        draft[listKey].splice(idx, 1);
        renderTextList(listKey, listEl, placeholder, errEl);
      });

      listEl.appendChild(rowEl);
    });
  };

  // Wire header fields
  nameInput.addEventListener('input', () => {
    draft.name = nameInput.value;
    nameErr.textContent = '';
    if (!draft.image) renderPhotoPreview();
  });
  emojiInput.addEventListener('input', () => {
    draft.emoji = emojiInput.value;
    if (!draft.image) renderPhotoPreview();
  });
  servingsInput.addEventListener('input', () => {
    draft.servings = servingsInput.value;
    servingsErr.textContent = '';
    updateLiveNutritionAndSuggestions();
  });
  prepInput.addEventListener('input', () => {
    draft.prepMin = prepInput.value;
    prepErr.textContent = '';
    updateLiveNutritionAndSuggestions();
  });
  cookInput.addEventListener('input', () => {
    draft.cookMin = cookInput.value;
    cookErr.textContent = '';
    updateLiveNutritionAndSuggestions();
  });
  descInput.addEventListener('input', () => { draft.description = descInput.value; });
  storageInput.addEventListener('input', () => { draft.storage = storageInput.value; });

  categoriesBox.addEventListener('change', () => {
    draft.categories = [...categoriesBox.querySelectorAll('input:checked')].map((el) => el.value);
  });
  tagsBox.addEventListener('change', (e) => {
    if (e.target?.value) {
      manualTagOverrides.add(e.target.value);
    }
    draft.tags = [...tagsBox.querySelectorAll('input:checked')].map((el) => el.value);
  });

  foodFilterInput.addEventListener('input', () => {
    foodSearchFilter = foodFilterInput.value;
    renderIngredients();
  });

  container.querySelector('#ed-add-ing-btn').addEventListener('click', () => {
    draft.ingredients.push({ foodId: FOODS[0]?.id || '', customName: '', quantity: '100', unit: 'g', trace: false });
    ingErrEl.textContent = '';
    renderIngredients();
    updateLiveNutritionAndSuggestions();
  });

  container.querySelector('#ed-add-step-btn').addEventListener('click', () => {
    draft.steps.push('');
    stepsErrEl.textContent = '';
    renderTextList('steps', stepsListEl, 'Describe this cooking step…', stepsErrEl);
  });

  container.querySelector('#ed-add-tip-btn').addEventListener('click', () => {
    draft.tips.push('');
    renderTextList('tips', tipsListEl, 'Optional cooking or digestion tip…');
  });

  container.querySelector('#ed-add-sub-btn').addEventListener('click', () => {
    draft.substitutions.push('');
    renderTextList('substitutions', subsListEl, 'Optional ingredient swap…');
  });

  changePhotoBtn.addEventListener('click', () => {
    openPhotoModal({
      recipe: {
        id: isEditingBuiltIn ? sourceRecipe.id : (draft.id || 'custom-preview'),
        name: draft.name || 'New Recipe',
        emoji: draft.emoji || '🍽️',
        image: draft.image,
        isCustom: !isEditingBuiltIn
      },
      onSave: (_finalVal, previewVal) => {
        draft.image = previewVal || '';
        renderPhotoPreview();
        showToast('Photo updated in editor — click Save Recipe to keep changes.');
      }
    });
  });

  const handleCancel = (targetHash) => {
    const isDirty = JSON.stringify(draft) !== initialSnapshot;
    if (!isDirty) {
      window.location.hash = targetHash;
      return;
    }
    openConfirmModal({
      title: 'Discard unsaved changes?',
      message: 'You have unsaved changes to this recipe. Leave without saving?',
      confirmLabel: 'Discard changes',
      cancelLabel: 'Keep editing',
      danger: true,
      onConfirm: () => {
        window.location.hash = targetHash;
      }
    });
  };

  container.querySelector('#ed-cancel-btn').addEventListener('click', () => {
    handleCancel(mode === 'edit' ? `#/recipe/${encodeURIComponent(sourceRecipe.id)}` : '#/recipes');
  });

  container.querySelector('#editor-back-link').addEventListener('click', (e) => {
    const isDirty = JSON.stringify(draft) !== initialSnapshot;
    if (isDirty) {
      e.preventDefault();
      handleCancel(e.currentTarget.getAttribute('href'));
    }
  });

  const restoreBtn = container.querySelector('#ed-restore-btn');
  if (restoreBtn) {
    restoreBtn.addEventListener('click', () => {
      openConfirmModal({
        title: 'Restore original recipe?',
        message: 'This will remove your edits and restore the built-in nutriG version of this recipe.',
        confirmLabel: 'Restore original',
        onConfirm: () => {
          restoreBuiltInRecipe(sourceRecipe.id);
          showToast(`Restored "${getBuiltInRecipeById(sourceRecipe.id)?.name || 'recipe'}" to original.`);
          window.location.hash = `#/recipe/${encodeURIComponent(sourceRecipe.id)}`;
        }
      });
    });
  }

  const deleteBtn = container.querySelector('#ed-delete-btn');
  if (deleteBtn) {
    deleteBtn.addEventListener('click', () => {
      openConfirmModal({
        title: 'Delete custom recipe?',
        message: `Delete "${sourceRecipe.name}" permanently? This will also remove it from your favorites, tried list, and recipe notes.`,
        confirmLabel: 'Delete recipe',
        danger: true,
        onConfirm: () => {
          deleteCustomRecipe(sourceRecipe.id);
          showToast(`Deleted "${sourceRecipe.name}".`);
          window.location.hash = '#/recipes';
        }
      });
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    nameErr.textContent = '';
    servingsErr.textContent = '';
    prepErr.textContent = '';
    cookErr.textContent = '';
    ingErrEl.textContent = '';
    stepsErrEl.textContent = '';

    let firstInvalid = null;
    const markInvalid = (el, msgEl, msg) => {
      msgEl.textContent = msg;
      if (!firstInvalid) firstInvalid = el;
    };

    if (!draft.name.trim()) {
      markInvalid(nameInput, nameErr, 'Recipe name is required.');
    }

    const servingsVal = Number(draft.servings);
    if (!Number.isFinite(servingsVal) || servingsVal < 1) {
      markInvalid(servingsInput, servingsErr, 'Servings must be at least 1.');
    }

    const prepVal = Number(draft.prepMin);
    if (draft.prepMin === '' || !Number.isFinite(prepVal) || prepVal < 0) {
      markInvalid(prepInput, prepErr, 'Prep time must be 0 minutes or more.');
    }

    const cookVal = Number(draft.cookMin);
    if (draft.cookMin === '' || !Number.isFinite(cookVal) || cookVal < 0) {
      markInvalid(cookInput, cookErr, 'Cook time must be 0 minutes or more.');
    }

    if (!draft.ingredients.length) {
      markInvalid(container.querySelector('#ed-add-ing-btn'), ingErrEl, 'Add at least 1 ingredient.');
    } else {
      for (let i = 0; i < draft.ingredients.length; i++) {
        const row = draft.ingredients[i];
        const qty = Number(row.quantity);
        if (!Number.isFinite(qty) || qty <= 0) {
          markInvalid(
            ingListEl.querySelectorAll('.ed-qty-input')[i] || ingListEl,
            ingErrEl,
            `Ingredient ${i + 1} needs a quantity greater than 0.`
          );
          break;
        }
        if (!row.foodId && !row.customName.trim()) {
          markInvalid(
            ingListEl.querySelectorAll('.ed-custom-name-input')[i] || ingListEl,
            ingErrEl,
            `Enter a name for custom ingredient ${i + 1}, or pick a food.`
          );
          break;
        }
      }
    }

    const cleanSteps = draft.steps.map((s) => s.trim()).filter(Boolean);
    if (!cleanSteps.length) {
      markInvalid(
        stepsListEl.querySelector('textarea') || container.querySelector('#ed-add-step-btn'),
        stepsErrEl,
        'Add at least 1 method step.'
      );
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const payload = {
      id: isEditingBuiltIn ? sourceRecipe.id : (isEditingCustom ? sourceRecipe.id : `custom-${Date.now()}`),
      name: draft.name.trim(),
      emoji: draft.emoji.trim() || '🍽️',
      image: draft.image || '',
      description: draft.description.trim(),
      prepMin: Math.round(prepVal),
      cookMin: Math.round(cookVal),
      servings: Math.round(servingsVal),
      categories: draft.categories.length ? draft.categories : ['Lunch'],
      tags: [...draft.tags],
      ingredients: buildNormalizedIngredients(),
      steps: cleanSteps,
      tips: draft.tips.map((t) => t.trim()).filter(Boolean),
      substitutions: draft.substitutions.map((s) => s.trim()).filter(Boolean),
      storage: draft.storage.trim()
    };

    if (isEditingBuiltIn) {
      const res = saveRecipeOverride(sourceRecipe.id, payload);
      if (!res.ok) return;
      showToast(`Saved changes to "${payload.name}".`);
      window.location.hash = `#/recipe/${encodeURIComponent(sourceRecipe.id)}`;
    } else {
      const res = saveCustomRecipe(payload);
      if (!res.ok) return;
      showToast(isEditingCustom ? `Updated "${res.recipe.name}".` : `Added "${res.recipe.name}" to your recipes!`);
      window.location.hash = `#/recipe/${encodeURIComponent(res.recipe.id)}`;
    }
  });

  renderPhotoPreview();
  renderIngredients();
  renderTextList('steps', stepsListEl, 'Describe this cooking step…', stepsErrEl);
  renderTextList('tips', tipsListEl, 'Optional cooking or digestion tip…');
  renderTextList('substitutions', subsListEl, 'Optional ingredient swap…');
  updateLiveNutritionAndSuggestions();
}
