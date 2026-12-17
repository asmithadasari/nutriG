/**
 * Favorites & Personalization Page (#/favorites)
 */

import {
  exportBackupJson,
  getAllRecipes,
  getLocalDateKey,
  getStorageUsageBytes,
  importBackupJson,
  loadState,
  setRecipeNote,
  toggleIdInList,
  updateState
} from '../store.js';
import { escapeHtml, formatBytes, formatNum, parsePositiveNumber, sumMealEntries } from '../utils.js';
import { createRecipeCard, renderApproxBadge, renderBasisBadge } from '../components/card.js';
import { renderEmptyState } from '../components/emptyState.js';
import { showToast } from '../components/toast.js';

export function renderFavoritesPage(container, { foodsMap }) {
  let activeTab = 'recipes';

  container.innerHTML = `
    <header class="page-header">
      <span class="page-eyebrow">Your Personal Space</span>
      <h1>Saved &amp; <span class="serif-accent hl-blush">Personalization</span></h1>
      <p class="page-lead">
        Everything saved stays privately on your device in localStorage. Back up or restore your data anytime as a JSON file.
      </p>
    </header>

    <div class="tabs-bar" id="fav-tabs" role="tablist" aria-label="Saved categories">
      <button type="button" class="chip" data-tab="recipes" aria-pressed="true">Saved Recipes</button>
      <button type="button" class="chip" data-tab="foods" aria-pressed="false">Bookmarked Foods</button>
      <button type="button" class="chip" data-tab="meals" aria-pressed="false">Saved Meals</button>
      <button type="button" class="chip" data-tab="tried" aria-pressed="false">Tried Recipes</button>
      <button type="button" class="chip" data-tab="notes" aria-pressed="false">Notes &amp; Backup</button>
    </div>

    <div id="fav-content"></div>
  `;

  const tabsEl = container.querySelector('#fav-tabs');
  const contentEl = container.querySelector('#fav-content');

  const renderTab = () => {
    const state = loadState();
    const allRecipes = getAllRecipes();
    contentEl.innerHTML = '';

    if (activeTab === 'recipes') {
      const list = allRecipes.filter((r) => state.favoriteRecipes.includes(r.id));
      if (!list.length) {
        contentEl.appendChild(renderEmptyState({
          emoji: '🤍',
          title: 'No saved recipes yet',
          message: 'Tap the heart on any recipe card or detail page to keep your favourites handy.',
          actionLabel: 'Browse Recipes',
          onAction: () => { window.location.hash = '#/recipes'; }
        }));
        return;
      }
      const grid = document.createElement('div');
      grid.className = 'grid-cards';
      list.forEach((r) => grid.appendChild(createRecipeCard(r, foodsMap, { onFavoriteChange: renderTab })));
      contentEl.appendChild(grid);
      return;
    }

    if (activeTab === 'foods') {
      const list = state.bookmarkedFoods.map((id) => foodsMap.get(id)).filter(Boolean);
      if (!list.length) {
        contentEl.appendChild(renderEmptyState({
          emoji: '🔖',
          title: 'No bookmarked foods yet',
          message: 'Bookmark staples from the Foods page for fast reference.',
          actionLabel: 'Browse Foods',
          onAction: () => { window.location.hash = '#/foods'; }
        }));
        return;
      }
      const grid = document.createElement('div');
      grid.className = 'grid-cards';
      for (const food of list) {
        const card = document.createElement('article');
        card.className = 'card food-card';
        card.innerHTML = `
          <div style="display:flex; justify-content:space-between; gap:0.5rem;">
            <h2 style="font-size:1.05rem; margin:0;">${escapeHtml(food.name)}</h2>
            <button type="button" class="btn btn-ghost btn-sm remove-bm-btn">Remove</button>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.35rem;">
            ${renderBasisBadge(food.basis)}
            ${renderApproxBadge(food.approx)}
          </div>
          <p class="muted" style="font-size:0.88rem;">
            Per 100 g: <strong>${formatNum(food.per100g.protein, 1)} g protein</strong>, ${formatNum(food.per100g.calories, 0)} kcal, ${formatNum(food.per100g.fibre, 1)} g fibre.
          </p>
        `;
        card.querySelector('.remove-bm-btn').addEventListener('click', () => {
          toggleIdInList('bookmarkedFoods', food.id);
          showToast(`Removed "${food.name}" from bookmarks.`);
          renderTab();
        });
        grid.appendChild(card);
      }
      contentEl.appendChild(grid);
      return;
    }

    if (activeTab === 'meals') {
      if (!state.savedMeals.length) {
        contentEl.appendChild(renderEmptyState({
          emoji: '🥗',
          title: 'No saved meals yet',
          message: 'Build a meal in the Meal Builder and save it with a custom name.',
          actionLabel: 'Open Meal Builder',
          onAction: () => { window.location.hash = '#/meal-builder'; }
        }));
        return;
      }
      const grid = document.createElement('div');
      grid.className = 'grid-2';
      for (const meal of state.savedMeals) {
        const sum = sumMealEntries(meal.items, foodsMap);
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
            <h2 style="font-size:1.15rem; margin:0;">${escapeHtml(meal.name)}</h2>
            <button type="button" class="btn btn-danger-soft btn-sm delete-meal-btn">Delete</button>
          </div>
          <p class="muted" style="font-size:0.88rem; margin-block:0.4rem;">
            Approx. totals: <strong>${formatNum(sum.totals.protein, 1)} g protein</strong>,
            ${formatNum(sum.totals.calories, 0)} kcal,
            ${formatNum(sum.totals.carbs, 1)} g carbs,
            ${formatNum(sum.totals.fat, 1)} g fat
          </p>
          <ul style="font-size:0.88rem;">
            ${meal.items.map((item) => {
              const f = foodsMap.get(item.foodId);
              return `<li>${escapeHtml(f?.name || item.foodId)} — ${formatNum(item.grams, 0)} g</li>`;
            }).join('')}
          </ul>
          <a href="#/meal-builder" class="btn btn-secondary btn-sm">Open in Meal Builder</a>
        `;
        card.querySelector('.delete-meal-btn').addEventListener('click', () => {
          updateState((s) => {
            s.savedMeals = s.savedMeals.filter((m) => m.id !== meal.id);
            return s;
          });
          showToast(`Deleted saved meal "${meal.name}".`);
          renderTab();
        });
        grid.appendChild(card);
      }
      contentEl.appendChild(grid);
      return;
    }

    if (activeTab === 'tried') {
      const list = allRecipes.filter((r) => state.triedRecipes.includes(r.id));
      if (!list.length) {
        contentEl.appendChild(renderEmptyState({
          emoji: '🍳',
          title: 'No tried recipes marked yet',
          message: 'Open any recipe and tap "Mark as Tried" once you cook it.',
          actionLabel: 'Explore Recipes',
          onAction: () => { window.location.hash = '#/recipes'; }
        }));
        return;
      }
      const grid = document.createElement('div');
      grid.className = 'grid-cards';
      list.forEach((r) => grid.appendChild(createRecipeCard(r, foodsMap)));
      contentEl.appendChild(grid);
      return;
    }

    // Notes & Backup tab
    const noteIds = Object.keys(state.recipeNotes || {});
    const usedBytes = getStorageUsageBytes();
    const customCount = (state.customRecipes || []).length;
    const overrideCount = Object.keys(state.recipeOverrides || {}).length;

    contentEl.innerHTML = `
      <div class="grid-2" style="align-items:start;">
        <section class="card" aria-labelledby="pref-target-heading">
          <h2 id="pref-target-heading">Personal Protein Reference Target</h2>
          <p class="muted" style="font-size:0.88rem;">
            Default is 60 g/day. This is purely a personal reference for the Meal Builder progress bar — not medical advice or a prescription.
          </p>
          <form id="protein-target-form" novalidate style="display:flex; flex-wrap:wrap; gap:0.65rem; align-items:flex-end;">
            <div style="flex:1 1 160px;">
              <label for="protein-target-input">Daily protein reference (g)</label>
              <input id="protein-target-input" type="number" inputmode="decimal" min="10" max="400" step="1" value="${escapeHtml(state.proteinTarget)}" required>
            </div>
            <button type="submit" class="btn btn-primary">Save Target</button>
          </form>
          <div id="protein-target-err" class="field-error" aria-live="polite"></div>
        </section>

        <section class="card card-soft-sage" aria-labelledby="backup-heading">
          <h2 id="backup-heading">Backup &amp; Restore Data</h2>
          <p class="muted" style="font-size:0.88rem;">
            Download a JSON file containing your favorites, bookmarked foods, saved meals, custom recipes (${customCount}), recipe edits (${overrideCount}), and recipe notes.
          </p>
          <div class="callout" style="font-size:0.84rem; margin-block:0.65rem;">
            <strong>Browser storage used:</strong> <span id="storage-usage-val">${formatBytes(usedBytes)}</span>
            <p style="margin:0.35rem 0 0;">
              Photos, custom recipes, and edits are stored only in this browser and do not sync between devices — exporting a backup regularly is recommended.
            </p>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.65rem; margin-block-start:0.75rem;">
            <button type="button" class="btn btn-primary" id="export-json-btn">Export JSON Backup</button>
            <label class="btn btn-secondary" for="import-json-input" style="margin:0; cursor:pointer;">
              Import JSON Backup
            </label>
            <input id="import-json-input" type="file" accept="application/json,.json" class="visually-hidden">
          </div>
          <div id="import-status" class="muted" style="font-size:0.86rem; font-weight:600; margin-block-start:0.6rem;" aria-live="polite"></div>
        </section>
      </div>

      <section class="card" style="margin-block-start:1.25rem;" aria-labelledby="saved-notes-heading">
        <h2 id="saved-notes-heading">Recipe Notes (${noteIds.length})</h2>
        <div id="saved-notes-list"></div>
      </section>
    `;

    const targetForm = contentEl.querySelector('#protein-target-form');
    const targetInput = contentEl.querySelector('#protein-target-input');
    const targetErr = contentEl.querySelector('#protein-target-err');

    targetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const parsed = parsePositiveNumber(targetInput.value);
      if (!parsed.ok || parsed.value < 10 || parsed.value > 400) {
        targetErr.textContent = 'Please enter a realistic target between 10 g and 400 g.';
        return;
      }
      targetErr.textContent = '';
      updateState((s) => {
        s.proteinTarget = Math.round(parsed.value);
        return s;
      });
      showToast(`Protein reference target updated to ${Math.round(parsed.value)} g.`);
    });

    contentEl.querySelector('#export-json-btn').addEventListener('click', () => {
      const json = exportBackupJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nutriG-backup-${getLocalDateKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Backup JSON downloaded.');
    });

    const importInput = contentEl.querySelector('#import-json-input');
    const importStatus = contentEl.querySelector('#import-status');
    importInput.addEventListener('change', async () => {
      const file = importInput.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const result = importBackupJson(text);
        if (!result.ok) {
          importStatus.textContent = result.error;
          importStatus.style.color = 'var(--danger)';
          showToast(result.error);
          return;
        }
        showToast(result.summaryText);
        renderTab();
        const freshStatus = contentEl.querySelector('#import-status');
        if (freshStatus) {
          freshStatus.textContent = result.summaryText;
          freshStatus.style.color = 'var(--deep-sage-text)';
        }
      } catch {
        importStatus.textContent = 'Could not read that file.';
      } finally {
        importInput.value = '';
      }
    });

    const notesList = contentEl.querySelector('#saved-notes-list');
    if (!noteIds.length) {
      notesList.innerHTML = '<p class="muted">No personal recipe notes yet. Add notes on any recipe detail page.</p>';
    } else {
      notesList.innerHTML = '';
      for (const rId of noteIds) {
        const recipe = allRecipes.find((r) => r.id === rId);
        const box = document.createElement('div');
        box.className = 'meal-entry-row';
        box.style.marginBlockEnd = '0.5rem';
        box.innerHTML = `
          <div>
            <strong><a href="#/recipe/${encodeURIComponent(rId)}">${escapeHtml(recipe?.name || rId)}</a></strong>
            <p style="margin:0.25rem 0 0;">${escapeHtml(state.recipeNotes[rId])}</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm delete-note-btn">Delete</button>
        `;
        box.querySelector('.delete-note-btn').addEventListener('click', () => {
          setRecipeNote(rId, '');
          showToast('Recipe note removed.');
          renderTab();
        });
        notesList.appendChild(box);
      }
    }
  };

  tabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    activeTab = btn.dataset.tab;
    tabsEl.querySelectorAll('.chip').forEach((c) => {
      c.setAttribute('aria-pressed', String(c === btn));
    });
    renderTab();
  });

  renderTab();
}
