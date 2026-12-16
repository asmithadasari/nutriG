/**
 * Meal Builder Page (#/meal-builder)
 */

import { FOODS } from '../../data/foods.js';
import { loadState, updateState } from '../store.js';
import {
  computeFoodNutrition,
  createUid,
  escapeHtml,
  formatNum,
  parsePositiveNumber,
  sumMealEntries
} from '../utils.js';
import { renderApproxBadge, renderBasisBadge } from '../components/card.js';
import { renderEmptyState } from '../components/emptyState.js';
import { showToast } from '../components/toast.js';

const MEAL_SLOTS = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

export function renderMealBuilderPage(container, { foodsMap }) {
  let foodSearch = '';
  let selectedFoodId = FOODS[0]?.id || '';
  let selectedSlot = 'Breakfast';
  let editingUid = null;

  container.innerHTML = `
    <header class="page-header">
      <span class="page-eyebrow">Daily Planner &amp; Live Totals</span>
      <h1>Meal <span class="serif-accent hl-butter">Builder</span></h1>
      <p class="page-lead">
        Combine everyday Indian foods across Breakfast, Lunch, Dinner, and Snacks to see approximate protein, calories, carbs, fat, and fibre.
      </p>
    </header>

    <div class="meal-builder-layout">
      <div style="display:flex; flex-direction:column; gap:1rem;">
        <section class="card" aria-labelledby="add-food-heading">
          <h2 id="add-food-heading">Add a Food</h2>
          <form id="meal-add-form" novalidate style="display:grid; gap:0.85rem;">
            <div>
              <label for="mb-food-filter">Filter food list (optional)</label>
              <input id="mb-food-filter" type="search" placeholder="Type to filter e.g. paneer, moong, egg, rice…">
            </div>

            <div>
              <label for="mb-food-select">Food item</label>
              <select id="mb-food-select" name="foodId"></select>
              <div id="mb-food-meta" style="display:flex; flex-wrap:wrap; gap:0.35rem; margin-block-start:0.45rem;"></div>
            </div>

            <div id="mb-quick-servings" class="chip-group" aria-label="Quick serving buttons"></div>

            <div class="grid-2">
              <div>
                <label for="mb-grams">Quantity (g or ml)</label>
                <input id="mb-grams" name="grams" type="number" inputmode="decimal" min="1" max="10000" step="any" value="100" required>
                <div id="mb-grams-err" class="field-error" aria-live="polite"></div>
              </div>
              <div>
                <label for="mb-slot">Meal slot</label>
                <select id="mb-slot" name="slot">
                  ${MEAL_SLOTS.map((s) => `<option value="${s}">${s}</option>`).join('')}
                </select>
              </div>
            </div>

            <button type="submit" class="btn btn-primary">Add to Meal</button>
          </form>
        </section>

        <section class="card card-soft-peach" aria-labelledby="save-meal-heading">
          <h2 id="save-meal-heading">Save a Named Meal</h2>
          <p class="muted" style="font-size:0.88rem;">
            Save any meal slot (or your whole day) so you can reuse your go-to hostel combos in one click.
          </p>
          <form id="save-meal-form" novalidate style="display:grid; gap:0.75rem;">
            <div>
              <label for="save-meal-name">Meal name</label>
              <input id="save-meal-name" type="text" placeholder="e.g. Hostel Moong Chilla Breakfast" maxlength="80" required>
              <div id="save-meal-err" class="field-error" aria-live="polite"></div>
            </div>
            <div>
              <label for="save-meal-source">Include items from</label>
              <select id="save-meal-source">
                ${MEAL_SLOTS.map((s) => `<option value="${s}">${s} only</option>`).join('')}
                <option value="ALL">All meals today</option>
              </select>
            </div>
            <button type="submit" class="btn btn-secondary">Save Named Meal</button>
          </form>

          <div id="saved-meals-quick" style="margin-block-start:1rem;"></div>
        </section>
      </div>

      <div style="display:flex; flex-direction:column; gap:1rem;">
        <section class="card card-soft-sage" aria-labelledby="daily-summary-heading" id="daily-summary-card"></section>
        <section id="meal-slots-container" style="display:grid; gap:1rem;" aria-label="Meals for the day"></section>
      </div>
    </div>
  `;

  const filterInput = container.querySelector('#mb-food-filter');
  const foodSelect = container.querySelector('#mb-food-select');
  const foodMeta = container.querySelector('#mb-food-meta');
  const quickServings = container.querySelector('#mb-quick-servings');
  const gramsInput = container.querySelector('#mb-grams');
  const gramsErr = container.querySelector('#mb-grams-err');
  const slotSelect = container.querySelector('#mb-slot');
  const addForm = container.querySelector('#meal-add-form');

  const saveMealForm = container.querySelector('#save-meal-form');
  const saveMealName = container.querySelector('#save-meal-name');
  const saveMealSource = container.querySelector('#save-meal-source');
  const saveMealErr = container.querySelector('#save-meal-err');
  const savedMealsQuick = container.querySelector('#saved-meals-quick');

  const summaryCard = container.querySelector('#daily-summary-card');
  const slotsContainer = container.querySelector('#meal-slots-container');

  const populateFoodSelect = () => {
    const q = foodSearch.trim().toLowerCase();
    const matches = FOODS.filter((f) => !q || f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q));
    if (!matches.length) {
      foodSelect.innerHTML = '<option value="">No foods match your filter</option>';
      foodMeta.innerHTML = '';
      quickServings.innerHTML = '';
      return;
    }

    if (!matches.some((m) => m.id === selectedFoodId)) {
      selectedFoodId = matches[0].id;
    }

    foodSelect.innerHTML = matches.map((f) => `
      <option value="${escapeHtml(f.id)}" ${f.id === selectedFoodId ? 'selected' : ''}>
        ${escapeHtml(f.name)} (${escapeHtml(f.basis)} — ${formatNum(f.per100g.protein, 1)}g P/100g)
      </option>
    `).join('');

    updateFoodMeta();
  };

  const updateFoodMeta = () => {
    const food = foodsMap.get(foodSelect.value);
    selectedFoodId = food?.id || '';
    if (!food) {
      foodMeta.innerHTML = '';
      quickServings.innerHTML = '';
      return;
    }

    foodMeta.innerHTML = `
      ${renderBasisBadge(food.basis)}
      ${renderApproxBadge(food.approx)}
      <span class="muted" style="font-size:0.8rem;">${formatNum(food.per100g.protein, 1)} g protein, ${formatNum(food.per100g.calories, 0)} kcal / 100 g</span>
    `;

    const presets = [{ label: '100 g', grams: 100 }, ...(food.servings || [])];
    quickServings.innerHTML = '';
    for (const s of presets) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.textContent = `${s.label} (${s.grams} g)`;
      btn.addEventListener('click', () => {
        gramsInput.value = String(s.grams);
        gramsErr.textContent = '';
        gramsInput.removeAttribute('aria-invalid');
      });
      quickServings.appendChild(btn);
    }
  };

  const renderSavedQuickList = () => {
    const state = loadState();
    if (!state.savedMeals.length) {
      savedMealsQuick.innerHTML = '<p class="muted" style="font-size:0.84rem;">No saved meals yet. Save a combo above to reuse it later.</p>';
      return;
    }

    savedMealsQuick.innerHTML = `
      <h3 style="font-size:0.96rem; margin-block-end:0.45rem;">Load a Saved Meal into ${escapeHtml(slotSelect.value)}</h3>
      <div style="display:grid; gap:0.45rem;">
        ${state.savedMeals.map((m) => `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; background:var(--warm-white); padding:0.45rem 0.65rem; border-radius:var(--radius-sm); border:1px solid var(--border);">
            <span style="font-size:0.86rem; font-weight:600;">${escapeHtml(m.name)} (${m.items.length})</span>
            <button type="button" class="btn btn-secondary btn-sm load-saved-meal-btn" data-meal-id="${escapeHtml(m.id)}">Load</button>
          </div>
        `).join('')}
      </div>
    `;

    savedMealsQuick.querySelectorAll('.load-saved-meal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const meal = loadState().savedMeals.find((m) => m.id === btn.dataset.mealId);
        if (!meal) return;
        const targetSlot = slotSelect.value;
        updateState((s) => {
          const cloned = meal.items.map((item) => ({
            uid: createUid('mb'),
            foodId: item.foodId,
            grams: item.grams
          }));
          s.mealPlan[targetSlot].push(...cloned);
          return s;
        });
        showToast(`Loaded "${meal.name}" into ${targetSlot}.`);
        renderRightColumn();
      });
    });
  };

  const renderRightColumn = () => {
    const state = loadState();
    const allEntries = MEAL_SLOTS.flatMap((slot) => state.mealPlan[slot] || []);
    const daySummary = sumMealEntries(allEntries, foodsMap);
    const target = state.proteinTarget || 60;
    const pct = Math.min(100, Math.round((daySummary.totals.protein / target) * 100));

    summaryCard.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h2 id="daily-summary-heading" style="margin:0;">Daily Nutrition Summary</h2>
          <p class="muted" style="font-size:0.86rem;">
            Personal protein reference: <strong>${formatNum(daySummary.totals.protein, 1)} g / ${target} g</strong> (${pct}%)
            • <a href="#/favorites">Adjust target</a>
          </p>
        </div>
        ${allEntries.length ? '<button type="button" class="btn btn-ghost btn-sm" id="clear-day-btn">Clear all meals</button>' : ''}
      </div>

      <div class="progress-track" style="margin-block:0.5rem 0.85rem;" aria-label="Protein reference progress">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="calc-results">
        <div class="macro-stat"><span class="macro-stat-val">${formatNum(daySummary.totals.protein, 1)} g</span><span class="macro-stat-label">Approx. Protein</span></div>
        <div class="macro-stat"><span class="macro-stat-val">${formatNum(daySummary.totals.calories, 0)}</span><span class="macro-stat-label">Calories (kcal)</span></div>
        <div class="macro-stat"><span class="macro-stat-val">${formatNum(daySummary.totals.carbs, 1)} g</span><span class="macro-stat-label">Carbs</span></div>
        <div class="macro-stat"><span class="macro-stat-val">${formatNum(daySummary.totals.fat, 1)} g</span><span class="macro-stat-label">Fat</span></div>
        <div class="macro-stat"><span class="macro-stat-val">${formatNum(daySummary.totals.fibre, 1)} g</span><span class="macro-stat-label">Fibre</span></div>
      </div>

      <p class="muted" style="font-size:0.78rem; margin-block-start:0.65rem;">
        Reference target is a personal guide, not medical advice. ${daySummary.isPartial ? 'Note: Some entries have missing nutrient fields so totals are partial.' : ''}
      </p>
    `;

    const clearDayBtn = summaryCard.querySelector('#clear-day-btn');
    if (clearDayBtn) {
      clearDayBtn.addEventListener('click', () => {
        updateState((s) => {
          MEAL_SLOTS.forEach((slot) => { s.mealPlan[slot] = []; });
          return s;
        });
        editingUid = null;
        showToast('Cleared all meal builder entries.');
        renderRightColumn();
      });
    }

    slotsContainer.innerHTML = '';

    if (!allEntries.length) {
      slotsContainer.appendChild(renderEmptyState({
        emoji: '🥗',
        title: 'Your meal board is empty',
        message: 'Pick a food on the left, enter grams or tap a serving size, and add it to Breakfast, Lunch, Dinner, or Snack.'
      }));
    }

    for (const slot of MEAL_SLOTS) {
      const items = state.mealPlan[slot] || [];
      const slotSum = sumMealEntries(items, foodsMap);

      const slotCard = document.createElement('section');
      slotCard.className = 'card';
      slotCard.setAttribute('aria-label', `${slot} entries`);

      slotCard.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:0.5rem; margin-block-end:0.7rem;">
          <h3 style="margin:0;">${escapeHtml(slot)}</h3>
          <span class="muted" style="font-size:0.84rem;">
            ~${formatNum(slotSum.totals.protein, 1)} g protein • ~${formatNum(slotSum.totals.calories, 0)} kcal
          </span>
        </div>
        <div class="meal-slot-list"></div>
      `;

      const listEl = slotCard.querySelector('.meal-slot-list');
      if (!items.length) {
        listEl.innerHTML = '<p class="muted" style="font-size:0.86rem;">No foods added yet.</p>';
      } else {
        for (const entry of items) {
          const food = foodsMap.get(entry.foodId);
          if (!food) continue;
          const macros = computeFoodNutrition(food, entry.grams);
          const row = document.createElement('div');
          row.className = 'meal-entry-row';

          if (editingUid === entry.uid) {
            row.innerHTML = `
              <div style="flex:1 1 200px;">
                <strong>${escapeHtml(food.name)}</strong> ${renderBasisBadge(food.basis)}
              </div>
              <form class="inline-edit-form" style="display:flex; flex-wrap:wrap; gap:0.45rem; align-items:center;">
                <label for="edit-${escapeHtml(entry.uid)}" class="visually-hidden">Quantity in grams</label>
                <input id="edit-${escapeHtml(entry.uid)}" type="number" inputmode="decimal" min="1" max="10000" step="any" value="${entry.grams}" style="width:105px; min-block-size:36px;">
                <button type="submit" class="btn btn-primary btn-sm">Save</button>
                <button type="button" class="btn btn-ghost btn-sm cancel-edit-btn">Cancel</button>
                <span class="field-error inline-edit-err" style="width:100%;"></span>
              </form>
            `;
            const form = row.querySelector('.inline-edit-form');
            const input = row.querySelector('input');
            const err = row.querySelector('.inline-edit-err');
            form.addEventListener('submit', (e) => {
              e.preventDefault();
              const parsed = parsePositiveNumber(input.value);
              if (!parsed.ok) {
                err.textContent = parsed.error;
                return;
              }
              updateState((s) => {
                const target = (s.mealPlan[slot] || []).find((x) => x.uid === entry.uid);
                if (target) target.grams = parsed.value;
                return s;
              });
              editingUid = null;
              showToast(`Updated "${food.name}" to ${parsed.value} g.`);
              renderRightColumn();
            });
            row.querySelector('.cancel-edit-btn').addEventListener('click', () => {
              editingUid = null;
              renderRightColumn();
            });
          } else {
            row.innerHTML = `
              <div>
                <div style="font-weight:600;">${escapeHtml(food.name)} ${renderBasisBadge(food.basis)}</div>
                <div class="muted" style="font-size:0.82rem;">
                  ${formatNum(entry.grams, 0)} g → ~${formatNum(macros.protein, 1)} g protein, ~${formatNum(macros.calories, 0)} kcal, ${formatNum(macros.carbs, 1)} g carbs
                </div>
              </div>
              <div style="display:flex; gap:0.35rem;">
                <button type="button" class="btn btn-secondary btn-sm edit-entry-btn">Edit</button>
                <button type="button" class="btn btn-danger-soft btn-sm delete-entry-btn" aria-label="Delete ${escapeHtml(food.name)} from ${escapeHtml(slot)}">Delete</button>
              </div>
            `;
            row.querySelector('.edit-entry-btn').addEventListener('click', () => {
              editingUid = entry.uid;
              renderRightColumn();
            });
            row.querySelector('.delete-entry-btn').addEventListener('click', () => {
              updateState((s) => {
                s.mealPlan[slot] = (s.mealPlan[slot] || []).filter((x) => x.uid !== entry.uid);
                return s;
              });
              showToast(`Removed "${food.name}" from ${slot}.`);
              renderRightColumn();
            });
          }

          listEl.appendChild(row);
        }
      }

      slotsContainer.appendChild(slotCard);
    }
  };

  filterInput.addEventListener('input', () => {
    foodSearch = filterInput.value;
    populateFoodSelect();
  });

  foodSelect.addEventListener('change', updateFoodMeta);
  slotSelect.addEventListener('change', () => {
    selectedSlot = slotSelect.value;
    renderSavedQuickList();
  });

  gramsInput.addEventListener('input', () => {
    gramsErr.textContent = '';
    gramsInput.removeAttribute('aria-invalid');
  });

  addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const food = foodsMap.get(foodSelect.value);
    if (!food) {
      gramsErr.textContent = 'Please select a food from the list.';
      return;
    }
    const parsed = parsePositiveNumber(gramsInput.value);
    if (!parsed.ok) {
      gramsErr.textContent = parsed.error;
      gramsInput.setAttribute('aria-invalid', 'true');
      gramsInput.focus();
      return;
    }

    const slot = slotSelect.value;
    updateState((s) => {
      s.mealPlan[slot].push({
        uid: createUid('mb'),
        foodId: food.id,
        grams: parsed.value
      });
      return s;
    });
    showToast(`Added ${parsed.value} g ${food.name} to ${slot}.`);
    renderRightColumn();
  });

  saveMealName.addEventListener('input', () => {
    saveMealErr.textContent = '';
    saveMealName.removeAttribute('aria-invalid');
  });

  saveMealForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = saveMealName.value.trim();
    if (!name) {
      saveMealErr.textContent = 'Please enter a name for this meal.';
      saveMealName.setAttribute('aria-invalid', 'true');
      saveMealName.focus();
      return;
    }

    const state = loadState();
    const src = saveMealSource.value;
    const rawItems = src === 'ALL'
      ? MEAL_SLOTS.flatMap((slot) => state.mealPlan[slot] || [])
      : (state.mealPlan[src] || []);

    if (!rawItems.length) {
      saveMealErr.textContent = 'Add at least one food item before saving a meal.';
      return;
    }

    updateState((s) => {
      s.savedMeals.unshift({
        id: createUid('meal'),
        name,
        items: rawItems.map((i) => ({ foodId: i.foodId, grams: i.grams })),
        createdAt: new Date().toISOString()
      });
      return s;
    });

    saveMealName.value = '';
    showToast(`Saved meal "${name}".`);
    renderSavedQuickList();
  });

  populateFoodSelect();
  renderSavedQuickList();
  renderRightColumn();
}
