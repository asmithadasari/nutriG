/**
 * Recipes Catalog Page (#/recipes)
 */

import { RECIPE_FILTER_CHIPS } from '../../data/recipes.js';
import { getAllRecipes } from '../store.js';
import { debounce, escapeHtml } from '../utils.js';
import { createRecipeCard } from '../components/card.js';
import { renderEmptyState } from '../components/emptyState.js';

const ALL_CHIPS = [
  ...RECIPE_FILTER_CHIPS,
  { id: 'my-recipes', type: 'custom', label: 'My recipes' }
];

export function renderRecipesPage(container, { foodsMap }) {
  const activeFilters = new Set();
  let searchText = '';
  const allRecipes = getAllRecipes();

  container.innerHTML = `
    <header class="page-header">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:0.85rem;">
        <div>
          <span class="page-eyebrow">${allRecipes.length} Student-Realistic Dishes</span>
          <h1>Recipes <span class="serif-accent hl-peach">Hub</span></h1>
          <p class="page-lead">
            Everyday Indian &amp; easy international meals using hostel- and supermarket-friendly ingredients. Nutrition per serving is calculated live from the food database.
          </p>
        </div>
        <a href="#/recipe-new" class="btn btn-primary" id="add-recipe-btn">+ Add recipe</a>
      </div>
    </header>

    <section style="display:grid; gap:0.85rem; margin-block-end:1.25rem;" aria-label="Search and filter recipes">
      <search class="search-input-wrap">
        <span class="search-icon" aria-hidden="true">🔍</span>
        <label for="recipe-search" class="visually-hidden">Search recipes by name or ingredient</label>
        <input id="recipe-search" type="search" placeholder="Search by recipe name or ingredient (e.g., moong, paneer, oats, fish)…">
      </search>

      <div class="chip-group" id="recipe-filter-chips" role="group" aria-label="Recipe filters">
        ${ALL_CHIPS.map((chip) => `
          <button
            type="button"
            class="chip"
            data-filter-id="${escapeHtml(chip.id)}"
            data-filter-type="${escapeHtml(chip.type)}"
            aria-pressed="false"
          >${escapeHtml(chip.label)}</button>
        `).join('')}
        <button type="button" class="btn btn-ghost btn-sm" id="clear-recipe-filters" hidden>Clear filters</button>
      </div>
    </section>

    <p id="recipes-count" class="muted" style="font-size:0.9rem; margin-block-end:0.85rem;"></p>
    <div id="recipes-grid" class="grid-cards"></div>
  `;

  const searchInput = container.querySelector('#recipe-search');
  const chipsContainer = container.querySelector('#recipe-filter-chips');
  const clearBtn = container.querySelector('#clear-recipe-filters');
  const countEl = container.querySelector('#recipes-count');
  const gridEl = container.querySelector('#recipes-grid');

  const matchesFilters = (recipe) => {
    const selectedCats = [];
    const selectedDiet = [];
    const selectedCuisines = [];
    const selectedTraits = [];
    let onlyMyRecipes = false;

    for (const id of activeFilters) {
      if (id === 'my-recipes') onlyMyRecipes = true;
      else if (['Breakfast', 'Lunch', 'Dinner', 'Snacks'].includes(id)) selectedCats.push(id);
      else if (['vegetarian', 'non-vegetarian'].includes(id)) selectedDiet.push(id);
      else if (['indian', 'international'].includes(id)) selectedCuisines.push(id);
      else selectedTraits.push(id);
    }

    if (onlyMyRecipes && !recipe.isCustom) return false;
    if (selectedCats.length && !selectedCats.some((c) => recipe.categories.includes(c))) {
      return false;
    }
    if (selectedDiet.length && !selectedDiet.some((d) => recipe.tags.includes(d))) {
      return false;
    }
    if (selectedCuisines.length && !selectedCuisines.some((c) => recipe.tags.includes(c))) {
      return false;
    }
    if (selectedTraits.length && !selectedTraits.every((t) => recipe.tags.includes(t))) {
      return false;
    }
    return true;
  };

  const renderGrid = () => {
    const recipes = getAllRecipes();
    const q = searchText.trim().toLowerCase();
    clearBtn.hidden = activeFilters.size === 0 && !q;

    const list = recipes.filter((r) => {
      if (!matchesFilters(r)) return false;
      if (!q) return true;
      const inName = r.name.toLowerCase().includes(q) || (r.description || '').toLowerCase().includes(q);
      const inIng = (r.ingredients || []).some((ing) => (ing.name || '').toLowerCase().includes(q));
      return inName || inIng;
    });

    countEl.textContent = `Showing ${list.length} of ${recipes.length} recipes`;
    gridEl.innerHTML = '';

    if (!list.length) {
      gridEl.appendChild(renderEmptyState({
        emoji: '🍳',
        title: 'No recipes match, try removing a filter',
        message: 'Combine fewer tags or clear your search term to see more ideas.',
        actionLabel: 'Reset all filters',
        onAction: () => {
          activeFilters.clear();
          searchText = '';
          searchInput.value = '';
          chipsContainer.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
          renderGrid();
        }
      }));
      return;
    }

    for (const recipe of list) {
      gridEl.appendChild(createRecipeCard(recipe, foodsMap));
    }
  };

  chipsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    const id = btn.dataset.filterId;
    if (activeFilters.has(id)) {
      activeFilters.delete(id);
      btn.setAttribute('aria-pressed', 'false');
    } else {
      activeFilters.add(id);
      btn.setAttribute('aria-pressed', 'true');
    }
    renderGrid();
  });

  clearBtn.addEventListener('click', () => {
    activeFilters.clear();
    searchText = '';
    searchInput.value = '';
    chipsContainer.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
    renderGrid();
  });

  searchInput.addEventListener('input', debounce(() => {
    searchText = searchInput.value;
    renderGrid();
  }, 180));

  renderGrid();
}
