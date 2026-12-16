/**
 * Foods Database Page (#/foods)
 */

import { FOOD_CATEGORIES, FOODS } from '../../data/foods.js';
import { loadState, toggleIdInList } from '../store.js';
import { debounce, escapeHtml, formatNum } from '../utils.js';
import { renderApproxBadge, renderBasisBadge } from '../components/card.js';
import { renderCalculatorWidget } from '../components/calculator.js';
import { renderEmptyState } from '../components/emptyState.js';
import { openModal } from '../components/modal.js';
import { showToast } from '../components/toast.js';

export function renderFoodsPage(container) {
  let activeCategory = 'All';
  let searchQuery = '';
  let sortBy = 'name-asc';

  container.innerHTML = `
    <header class="page-header">
      <span class="page-eyebrow">IFCT 2017 &amp; USDA Reference</span>
      <h1>Foods <span class="serif-accent hl-sky">Nutrition</span> Database</h1>
      <p class="page-lead">
        Compare raw, dry, and cooked Indian foods per 100 g or common serving. Bookmark staples or tap any food to calculate your exact portion.
      </p>
    </header>

    <section class="foods-controls" aria-label="Filter and search foods">
      <div class="foods-top-bar">
        <search class="search-input-wrap">
          <span class="search-icon" aria-hidden="true">🔍</span>
          <label for="foods-search" class="visually-hidden">Search foods</label>
          <input id="foods-search" type="search" placeholder="Search dal, paneer, egg, rohu, ragi, mango…">
        </search>

        <div class="foods-sort-wrap">
          <label for="foods-sort" class="visually-hidden">Sort foods</label>
          <select id="foods-sort">
            <option value="name-asc">Sort: Name (A–Z)</option>
            <option value="protein-desc">Sort: Highest protein / 100 g</option>
            <option value="calories-asc">Sort: Lowest calories / 100 g</option>
            <option value="fibre-desc">Sort: Highest fibre / 100 g</option>
          </select>
        </div>
      </div>

      <div class="chip-group" id="foods-categories" role="group" aria-label="Food categories">
        <button type="button" class="chip" data-cat="All" aria-pressed="true">All (${FOODS.length})</button>
        ${FOOD_CATEGORIES.map((cat) => {
          const count = FOODS.filter((f) => f.category === cat).length;
          return `<button type="button" class="chip" data-cat="${escapeHtml(cat)}" aria-pressed="false">${escapeHtml(cat)} (${count})</button>`;
        }).join('')}
      </div>
    </section>

    <p id="foods-count" class="muted" style="font-size:0.9rem; margin-block-end:0.85rem;"></p>
    <div id="foods-grid" class="grid-cards"></div>
  `;

  const searchInput = container.querySelector('#foods-search');
  const sortSelect = container.querySelector('#foods-sort');
  const catGroup = container.querySelector('#foods-categories');
  const countEl = container.querySelector('#foods-count');
  const gridEl = container.querySelector('#foods-grid');

  const openFoodModal = (food) => {
    openModal({
      title: food.name,
      renderBody: (body) => {
        const servingHtml = food.servings?.length
          ? food.servings.map((s) => {
              const p = food.per100g.protein !== null ? formatNum((food.per100g.protein * s.grams) / 100, 1) : '–';
              const c = food.per100g.calories !== null ? formatNum((food.per100g.calories * s.grams) / 100, 0) : '–';
              return `<li>${escapeHtml(s.label)} (${s.grams} g): ~${p} g protein, ~${c} kcal</li>`;
            }).join('')
          : '<li>Use the calculator below for custom gram portions.</li>';

        body.innerHTML = `
          <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-block-end:0.85rem;">
            ${renderBasisBadge(food.basis)}
            ${renderApproxBadge(food.approx)}
            <span class="badge badge-neutral">${escapeHtml(food.category)}</span>
          </div>
          <p class="muted" style="font-size:0.88rem;">
            Source: ${escapeHtml(food.source)}. Values marked "–" are not reliably established.
          </p>

          <h2 style="font-size:1.1rem; margin-block-start:1rem;">Per 100 g (${escapeHtml(food.basis)})</h2>
          <div class="calc-results" style="margin-block-end:1rem;">
            <div class="macro-stat"><span class="macro-stat-val">${formatNum(food.per100g.protein, 1)} g</span><span class="macro-stat-label">Protein</span></div>
            <div class="macro-stat"><span class="macro-stat-val">${formatNum(food.per100g.calories, 0)}</span><span class="macro-stat-label">Calories (kcal)</span></div>
            <div class="macro-stat"><span class="macro-stat-val">${formatNum(food.per100g.carbs, 1)} g</span><span class="macro-stat-label">Carbs</span></div>
            <div class="macro-stat"><span class="macro-stat-val">${formatNum(food.per100g.fat, 1)} g</span><span class="macro-stat-label">Fat</span></div>
            <div class="macro-stat"><span class="macro-stat-val">${formatNum(food.per100g.fibre, 1)} g</span><span class="macro-stat-label">Fibre</span></div>
          </div>

          <h2 style="font-size:1.1rem;">Common Servings</h2>
          <ul style="font-size:0.92rem;">${servingHtml}</ul>

          <h2 style="font-size:1.1rem;">Key Micronutrients</h2>
          <div class="chip-group" style="margin-block-end:1.1rem;">
            ${food.keyMicronutrients.map((m) => `<span class="badge badge-sage">${escapeHtml(m)}</span>`).join('')}
          </div>

          <h2 style="font-size:1.1rem;">Portion Calculator</h2>
          <div id="modal-food-calc"></div>
        `;
        body.querySelector('#modal-food-calc').appendChild(
          renderCalculatorWidget([food], { initialFoodId: food.id, initialGrams: food.servings?.[0]?.grams || 100 })
        );
      }
    });
  };

  const renderGrid = () => {
    const q = searchQuery.trim().toLowerCase();
    const state = loadState();

    let list = FOODS.filter((f) => {
      const catOk = activeCategory === 'All' || f.category === activeCategory;
      const searchOk = !q ||
        f.name.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.keyMicronutrients.some((m) => m.toLowerCase().includes(q));
      return catOk && searchOk;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === 'protein-desc') return (b.per100g.protein ?? -1) - (a.per100g.protein ?? -1);
      if (sortBy === 'calories-asc') return (a.per100g.calories ?? 99999) - (b.per100g.calories ?? 99999);
      if (sortBy === 'fibre-desc') return (b.per100g.fibre ?? -1) - (a.per100g.fibre ?? -1);
      return a.name.localeCompare(b.name);
    });

    countEl.textContent = `Showing ${list.length} of ${FOODS.length} foods`;
    gridEl.innerHTML = '';

    if (!list.length) {
      gridEl.appendChild(renderEmptyState({
        emoji: '🥣',
        title: 'No matching foods found',
        message: 'Try clearing your search or choosing another food category.',
        actionLabel: 'Reset filters',
        onAction: () => {
          activeCategory = 'All';
          searchQuery = '';
          searchInput.value = '';
          catGroup.querySelectorAll('.chip').forEach((c) => {
            c.setAttribute('aria-pressed', String(c.dataset.cat === 'All'));
          });
          renderGrid();
        }
      }));
      return;
    }

    for (const food of list) {
      const isBookmarked = state.bookmarkedFoods.includes(food.id);
      const card = document.createElement('article');
      card.className = 'card card-interactive food-card';

      card.innerHTML = `
        <div class="food-card-header">
          <div>
            <h2 class="food-card-title">${escapeHtml(food.name)}</h2>
            <span class="muted" style="font-size:0.82rem;">${escapeHtml(food.category)}</span>
          </div>
          <button
            type="button"
            class="icon-btn bookmark-food-btn"
            aria-pressed="${isBookmarked}"
            aria-label="${isBookmarked ? 'Remove' : 'Bookmark'} ${escapeHtml(food.name)}"
          >${isBookmarked ? '🔖' : '＋'}</button>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:0.35rem;">
          ${renderBasisBadge(food.basis)}
          ${renderApproxBadge(food.approx)}
        </div>

        <div class="food-macro-strip">
          <div><strong>${formatNum(food.per100g.protein, 1)} g</strong>Protein/100g</div>
          <div><strong>${formatNum(food.per100g.calories, 0)}</strong>kcal/100g</div>
          <div><strong>${formatNum(food.per100g.fibre, 1)} g</strong>Fibre/100g</div>
        </div>

        <p class="muted" style="font-size:0.82rem; margin:0;">
          Carbs: ${formatNum(food.per100g.carbs, 1)} g • Fat: ${formatNum(food.per100g.fat, 1)} g
          ${food.servings?.[0] ? ` • ${escapeHtml(food.servings[0].label)} (${food.servings[0].grams} g)` : ''}
        </p>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-block-start:auto; padding-block-start:0.25rem;">
          <span class="muted" style="font-size:0.75rem;">${escapeHtml(food.source)}</span>
          <button type="button" class="btn btn-secondary btn-sm detail-food-btn">Calculate / Details</button>
        </div>
      `;

      const bmBtn = card.querySelector('.bookmark-food-btn');
      bmBtn.addEventListener('click', () => {
        const added = toggleIdInList('bookmarkedFoods', food.id);
        bmBtn.setAttribute('aria-pressed', String(added));
        bmBtn.textContent = added ? '🔖' : '＋';
        showToast(added ? `Bookmarked "${food.name}".` : `Removed "${food.name}" from bookmarks.`);
      });

      card.querySelector('.detail-food-btn').addEventListener('click', () => openFoodModal(food));
      gridEl.appendChild(card);
    }
  };

  catGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    catGroup.querySelectorAll('.chip').forEach((c) => {
      c.setAttribute('aria-pressed', String(c === btn));
    });
    renderGrid();
  });

  searchInput.addEventListener('input', debounce(() => {
    searchQuery = searchInput.value;
    renderGrid();
  }, 180));

  sortSelect.addEventListener('change', () => {
    sortBy = sortSelect.value;
    renderGrid();
  });

  renderGrid();
}
