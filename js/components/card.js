/**
 * Reusable UI cards and badges for foods and recipes.
 */

import { computeRecipeNutrition, escapeHtml, formatNum } from '../utils.js';
import { loadState, toggleIdInList } from '../store.js';
import { showToast } from './toast.js';

export function renderBasisBadge(basis) {
  const map = {
    raw: { cls: 'badge-raw', label: 'Raw' },
    dry: { cls: 'badge-dry', label: 'Dry' },
    cooked: { cls: 'badge-cooked', label: 'Cooked' }
  };
  const info = map[basis] || { cls: 'badge-neutral', label: basis || 'Unknown' };
  return `<span class="badge ${info.cls}">${escapeHtml(info.label)}</span>`;
}

export function renderApproxBadge(isApprox) {
  if (!isApprox) return '';
  return '<span class="badge badge-approx">Approximate estimate</span>';
}

export function createImageFallbackNode(emoji, name) {
  const box = document.createElement('div');
  box.className = 'image-fallback';
  box.innerHTML = `
    <span class="image-fallback-emoji" aria-hidden="true">${escapeHtml(emoji || '🍽️')}</span>
    <span class="image-fallback-name">${escapeHtml(name || 'Recipe')}</span>
  `;
  return box;
}

export function wireRecipeImage(imgEl, emoji, name) {
  const replaceWithFallback = () => {
    const parent = imgEl.parentElement;
    if (!parent) return;
    if (parent.querySelector('.image-fallback')) return;
    imgEl.replaceWith(createImageFallbackNode(emoji, name));
  };

  imgEl.addEventListener('error', replaceWithFallback, { once: true });
  if (imgEl.complete && imgEl.naturalWidth === 0) {
    replaceWithFallback();
  }
}

export function createRecipeCard(recipe, foodsMap, options = {}) {
  const { onFavoriteChange } = options;
  const state = loadState();
  const isFav = state.favoriteRecipes.includes(recipe.id);
  const nutrition = computeRecipeNutrition(recipe, foodsMap);

  const card = document.createElement('article');
  card.className = 'card card-interactive recipe-card';

  const media = document.createElement('div');
  media.className = 'recipe-media';

  const img = document.createElement('img');
  img.src = recipe.image;
  img.alt = `${recipe.name} — ${recipe.description}`;
  img.loading = 'lazy';
  img.width = 480;
  img.height = 360;
  wireRecipeImage(img, recipe.emoji, recipe.name);
  media.appendChild(img);

  const favBtn = document.createElement('button');
  favBtn.type = 'button';
  favBtn.className = 'icon-btn recipe-fav-overlay';
  favBtn.setAttribute('aria-pressed', String(isFav));
  favBtn.setAttribute('aria-label', `${isFav ? 'Remove' : 'Save'} ${recipe.name} ${isFav ? 'from' : 'to'} favorites`);
  favBtn.textContent = isFav ? '♥' : '♡';
  favBtn.addEventListener('click', () => {
    const added = toggleIdInList('favoriteRecipes', recipe.id);
    favBtn.setAttribute('aria-pressed', String(added));
    favBtn.setAttribute('aria-label', `${added ? 'Remove' : 'Save'} ${recipe.name} ${added ? 'from' : 'to'} favorites`);
    favBtn.textContent = added ? '♥' : '♡';
    showToast(added ? `Saved "${recipe.name}" to favorites.` : `Removed "${recipe.name}" from favorites.`);
    if (typeof onFavoriteChange === 'function') onFavoriteChange(added);
  });
  media.appendChild(favBtn);

  const body = document.createElement('div');
  body.className = 'recipe-card-body';

  const visibleTags = (recipe.tags || []).slice(0, 3);
  body.innerHTML = `
    <h3 class="recipe-card-title">
      <a href="#/recipe/${encodeURIComponent(recipe.id)}">${escapeHtml(recipe.emoji)} ${escapeHtml(recipe.name)}</a>
    </h3>
    <div class="recipe-meta-row">
      <span>Prep ${recipe.prepMin} min</span>
      <span>Cook ${recipe.cookMin} min</span>
      <span>${recipe.servings} serving${recipe.servings > 1 ? 's' : ''}</span>
    </div>
    <p class="muted" style="font-size: 0.88rem;">${escapeHtml(recipe.description)}</p>
    <div class="recipe-macros-pill">
      <span class="badge badge-cooked">~${formatNum(nutrition.perServing.protein, 1)} g protein/serving</span>
      <span class="badge badge-neutral">~${formatNum(nutrition.perServing.calories, 0)} kcal/serving</span>
      ${nutrition.isPartial ? '<span class="badge badge-approx">Partial total</span>' : ''}
    </div>
    <div class="chip-group" aria-label="Recipe tags">
      ${visibleTags.map((t) => `<span class="badge badge-sage">${escapeHtml(t)}</span>`).join('')}
    </div>
  `;

  card.append(media, body);
  return card;
}
