/**
 * nutriG — App Entry Point & Hash-Based Router
 */

import { FOODS } from '../data/foods.js';
import { initModal } from './components/modal.js';
import { renderNavigation } from './components/nav.js';
import { renderEmptyState } from './components/emptyState.js';
import { renderHomePage } from './pages/home.js';
import { renderFoodsPage } from './pages/foods.js';
import { renderRecipesPage } from './pages/recipes.js';
import { renderRecipeDetailPage } from './pages/recipeDetail.js';
import { renderRecipeEditorPage } from './pages/recipeEditor.js';
import { renderMealBuilderPage } from './pages/mealBuilder.js';
import { renderFavoritesPage } from './pages/favorites.js';

const foodsMap = new Map(FOODS.map((f) => [f.id, f]));

const PAGE_TITLES = {
  home: 'Home — nutriG',
  foods: 'Foods Database — nutriG',
  recipes: 'Recipes — nutriG',
  recipe: 'Recipe Details — nutriG',
  'recipe-new': 'Add Recipe — nutriG',
  'recipe-edit': 'Edit Recipe — nutriG',
  'recipe-duplicate': 'Duplicate Recipe — nutriG',
  'meal-builder': 'Meal Builder — nutriG',
  favorites: 'Saved & Personalization — nutriG'
};

function parseHash() {
  const raw = window.location.hash || '#/home';
  const cleaned = raw.replace(/^#\/?/, '');
  const parts = cleaned.split('/').filter(Boolean);
  const route = parts[0] || 'home';
  const param = parts[1] ? decodeURIComponent(parts[1]) : null;
  return { route, param };
}

function renderRoute() {
  const { route, param } = parseHash();
  const root = document.getElementById('page-root');
  const main = document.getElementById('main-content');
  if (!root) return;

  const navHighlightRoute = ['recipe', 'recipe-new', 'recipe-edit', 'recipe-duplicate'].includes(route)
    ? 'recipes'
    : route;
  renderNavigation(navHighlightRoute);
  root.innerHTML = '';

  const ctx = { foodsMap, recipeId: param };

  switch (route) {
    case 'home':
      renderHomePage(root, ctx);
      break;
    case 'foods':
      renderFoodsPage(root, ctx);
      break;
    case 'recipes':
      renderRecipesPage(root, ctx);
      break;
    case 'recipe':
      renderRecipeDetailPage(root, ctx);
      break;
    case 'recipe-new':
      renderRecipeEditorPage(root, { ...ctx, mode: 'new', recipeId: null });
      break;
    case 'recipe-edit':
      renderRecipeEditorPage(root, { ...ctx, mode: 'edit' });
      break;
    case 'recipe-duplicate':
      renderRecipeEditorPage(root, { ...ctx, mode: 'duplicate' });
      break;
    case 'meal-builder':
      renderMealBuilderPage(root, ctx);
      break;
    case 'favorites':
      renderFavoritesPage(root, ctx);
      break;
    default:
      root.appendChild(renderEmptyState({
        emoji: '🌿',
        title: 'Page not found',
        message: 'We could not find that section of nutriG.',
        actionLabel: 'Go to Home',
        onAction: () => {
          window.location.hash = '#/home';
        }
      }));
  }

  document.title = PAGE_TITLES[route] || 'nutriG — Personal Nutrition & Recipe Hub';
  window.scrollTo({ top: 0, behavior: 'auto' });
  if (main && document.activeElement !== document.body) {
    main.focus({ preventScroll: true });
  }
}

function init() {
  initModal();
  if (!window.location.hash) {
    window.location.hash = '#/home';
  }
  window.addEventListener('hashchange', renderRoute);
  renderRoute();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
