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

function getMealTypeThemeClass(categories = []) {
  const primary = (categories[0] || '').toLowerCase();
  if (primary === 'breakfast') return 'recipe-card--breakfast';
  if (primary === 'lunch') return 'recipe-card--lunch';
  if (primary === 'dinner') return 'recipe-card--dinner';
  if (primary === 'snacks') return 'recipe-card--snacks';
  return '';
}

function formatMixedTitle(name) {
  const words = String(name || '').trim().split(/\s+/);
  if (words.length <= 1) return escapeHtml(name);
  const last = words.pop();
  return `${escapeHtml(words.join(' '))} <span class="serif-accent">${escapeHtml(last)}</span>`;
}

function getStickerClass(tag, idx) {
  if (tag === 'high-protein') return 'sticker sticker-sky';
  if (tag === 'under-20') return 'sticker sticker-even sticker-butter';
  if (tag === 'budget') return 'sticker sticker-blush';
  return `sticker ${idx % 2 === 1 ? 'sticker-even' : ''} sticker-sage`;
}

export function createRecipeCard(recipe, foodsMap, options = {}) {
  const { onFavoriteChange } = options;
  const state = loadState();
  const isFav = state.favoriteRecipes.includes(recipe.id);
  const nutrition = computeRecipeNutrition(recipe, foodsMap);
  const mealClass = getMealTypeThemeClass(recipe.categories);

  const card = document.createElement('article');
  card.className = `card card-interactive recipe-card ${mealClass}`.trim();

  const media = document.createElement('div');
  media.className = 'recipe-media';

  if (recipe.image) {
    const img = document.createElement('img');
    img.src = recipe.image;
    img.alt = `${recipe.name}${recipe.description ? ` — ${recipe.description}` : ''}`;
    img.loading = 'lazy';
    img.width = 480;
    img.height = 360;
    wireRecipeImage(img, recipe.emoji, recipe.name);
    media.appendChild(img);
  } else {
    media.appendChild(createImageFallbackNode(recipe.emoji, recipe.name));
  }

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
  const totalMins = (recipe.prepMin || 0) + (recipe.cookMin || 0);
  body.innerHTML = `
    <div class="recipe-meta-row">
      <span class="badge badge-protein">~${formatNum(nutrition.perServing.protein, 1)}g protein</span>
      <span>${totalMins} min</span>
      <span>${recipe.servings} srv</span>
      ${recipe.isCustom ? '<span class="sticker sticker-butter">My recipe</span>' : ''}
      ${!recipe.isCustom && recipe.isEdited ? '<span class="badge badge-neutral">Edited</span>' : ''}
    </div>
    <h3 class="recipe-card-title">
      <a href="#/recipe/${encodeURIComponent(recipe.id)}">${escapeHtml(recipe.emoji)} ${formatMixedTitle(recipe.name)}</a>
    </h3>
    <p class="muted" style="font-size: 0.9rem;">${escapeHtml(recipe.description || '')}</p>
    <div class="recipe-macros-pill">
      <span class="badge badge-neutral">~${formatNum(nutrition.perServing.calories, 0)} kcal/serving</span>
      ${nutrition.isPartial ? '<span class="badge badge-approx">Partial total</span>' : ''}
    </div>
    <div class="chip-group" aria-label="Recipe tags" style="padding-block-start:0.2rem;">
      ${visibleTags.map((t, idx) => `<span class="${getStickerClass(t, idx)}">${escapeHtml(t)}</span>`).join('')}
    </div>
  `;

  card.append(media, body);
  return card;
}
