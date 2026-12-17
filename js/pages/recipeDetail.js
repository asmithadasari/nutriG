/**
 * Recipe Detail Page (#/recipe/:id)
 */

import {
  deleteCustomRecipe,
  getAllRecipes,
  hasRecipeOverride,
  isCustomRecipeId,
  loadState,
  restoreBuiltInRecipe,
  setRecipeNote,
  toggleIdInList,
  updateRecipeImage
} from '../store.js';
import { computeRecipeNutrition, escapeHtml, formatNum } from '../utils.js';
import { createImageFallbackNode, renderBasisBadge, wireRecipeImage } from '../components/card.js';
import { openConfirmModal } from '../components/modal.js';
import { openPhotoModal } from '../components/photoModal.js';
import { renderEmptyState } from '../components/emptyState.js';
import { showToast } from '../components/toast.js';

export function renderRecipeDetailPage(container, { recipeId, foodsMap }) {
  let currentServings = null;

  const draw = () => {
    const recipe = getAllRecipes().find((r) => r.id === recipeId);

    if (!recipe) {
      container.innerHTML = '';
      container.appendChild(renderEmptyState({
        emoji: '🍽️',
        title: 'Recipe not found',
        message: 'This recipe link may be outdated or deleted.',
        actionLabel: 'Back to all recipes',
        onAction: () => {
          window.location.hash = '#/recipes';
        }
      }));
      return;
    }

    if (currentServings === null) {
      currentServings = recipe.servings || 1;
    }

    const isCustom = isCustomRecipeId(recipe.id) || recipe.isCustom;
    const isEdited = !isCustom && hasRecipeOverride(recipe.id);
    const nutrition = computeRecipeNutrition(recipe, foodsMap);
    const state = loadState();
    const isFav = state.favoriteRecipes.includes(recipe.id);
    const isTried = state.triedRecipes.includes(recipe.id);
    const savedNote = state.recipeNotes[recipe.id] || '';
    const scaleFactor = currentServings / (recipe.servings || 1);

    container.innerHTML = `
      <nav aria-label="Breadcrumb" style="margin-block-end:0.85rem;">
        <a href="#/recipes">← Back to Recipes</a>
      </nav>

      <article>
        <div class="recipe-hero">
          <div>
            <div class="recipe-hero-media" id="detail-media-slot"></div>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-block-start:0.75rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="detail-change-photo-btn">Change photo</button>
              ${isEdited ? '<button type="button" class="btn btn-ghost btn-sm" id="detail-restore-btn">Restore original</button>' : ''}
            </div>
          </div>

          <div>
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-block-end:0.5rem;">
              ${isCustom ? '<span class="sticker sticker-butter">My recipe</span>' : ''}
              ${isEdited ? '<span class="badge badge-neutral">Edited</span>' : ''}
              ${(recipe.categories || []).map((c) => `<span class="badge badge-sage">${escapeHtml(c)}</span>`).join('')}
              ${(recipe.tags || []).map((t) => `<span class="badge badge-neutral">${escapeHtml(t)}</span>`).join('')}
            </div>

            <h1>${escapeHtml(recipe.emoji)} ${escapeHtml(recipe.name)}</h1>
            <p class="page-lead">${escapeHtml(recipe.description || '')}</p>

            <div class="recipe-meta-row" style="margin-block:0.85rem;">
              <span>⏱️ Prep: <strong>${recipe.prepMin} min</strong></span>
              <span>🍳 Cook: <strong>${recipe.cookMin} min</strong></span>
              <span>🍽️ Base yield: <strong>${recipe.servings} serving${recipe.servings > 1 ? 's' : ''}</strong></span>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:0.55rem; margin-block:1rem;">
              <button type="button" class="btn ${isFav ? 'btn-peach' : 'btn-secondary'} btn-sm" id="detail-fav-btn" aria-pressed="${isFav}">
                ${isFav ? '♥ Saved in Favorites' : '♡ Save to Favorites'}
              </button>
              <button type="button" class="btn ${isTried ? 'btn-primary' : 'btn-secondary'} btn-sm" id="detail-tried-btn" aria-pressed="${isTried}">
                ${isTried ? '✓ Marked as Tried' : 'Mark as Tried'}
              </button>
              <a href="#/recipe-edit/${encodeURIComponent(recipe.id)}" class="btn btn-secondary btn-sm" id="detail-edit-btn">Edit recipe</a>
              <a href="#/recipe-duplicate/${encodeURIComponent(recipe.id)}" class="btn btn-ghost btn-sm" id="detail-dup-btn">Duplicate this recipe</a>
              ${isCustom ? '<button type="button" class="btn btn-danger-soft btn-sm" id="detail-delete-btn">Delete recipe</button>' : ''}
            </div>

            <div class="card" style="padding:1rem;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
                <h2 style="font-size:1.05rem; margin:0;">Nutrition (approx. per serving)</h2>
                ${nutrition.isPartial ? '<span class="badge badge-approx">Partial total</span>' : '<span class="badge badge-approx">Approx. estimate</span>'}
              </div>
              <div class="calc-results">
                <div class="macro-stat"><span class="macro-stat-val">${formatNum(nutrition.perServing.protein, 1)} g</span><span class="macro-stat-label">Protein</span></div>
                <div class="macro-stat"><span class="macro-stat-val">${formatNum(nutrition.perServing.calories, 0)}</span><span class="macro-stat-label">Calories (kcal)</span></div>
                <div class="macro-stat"><span class="macro-stat-val">${formatNum(nutrition.perServing.carbs, 1)} g</span><span class="macro-stat-label">Carbs</span></div>
                <div class="macro-stat"><span class="macro-stat-val">${formatNum(nutrition.perServing.fat, 1)} g</span><span class="macro-stat-label">Fat</span></div>
                <div class="macro-stat"><span class="macro-stat-val">${formatNum(nutrition.perServing.fibre, 1)} g</span><span class="macro-stat-label">Fibre</span></div>
              </div>
              <p class="muted" style="font-size:0.8rem; margin-block-start:0.6rem;">
                Computed directly from ingredient quantities ÷ ${recipe.servings} serving(s).
                ${nutrition.isPartial ? 'Note: Some ingredients lack full composition data or unit conversion, so this total is partial.' : ''}
              </p>
            </div>
          </div>
        </div>

        <div class="recipe-detail-columns">
          <section class="card" aria-labelledby="ingredients-heading">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-block-end:0.9rem;">
              <h2 id="ingredients-heading" style="margin:0;">Ingredients</h2>
              <div class="scaler-row" aria-label="Scale servings">
                <button type="button" class="icon-btn" id="scale-down" aria-label="Decrease servings">−</button>
                <span style="font-weight:600; font-size:0.9rem;">${currentServings} serving${currentServings > 1 ? 's' : ''}</span>
                <button type="button" class="icon-btn" id="scale-up" aria-label="Increase servings">+</button>
              </div>
            </div>

            <ul class="ingredient-list">
              ${(recipe.ingredients || []).map((ing) => {
                const food = ing.foodId ? foodsMap.get(ing.foodId) : null;
                let qtyDisplay = escapeHtml(ing.measure || '');
                if (ing.trace) {
                  qtyDisplay = escapeHtml(ing.measure || 'to taste');
                } else if (ing.quantity !== undefined && ing.unit) {
                  const scaledQty = formatNum(Number(ing.quantity) * scaleFactor, 1);
                  const scaledG = ing.grams !== null && ing.grams !== undefined
                    ? ` (≈ ${formatNum(Number(ing.grams) * scaleFactor, 0)} g)`
                    : '';
                  qtyDisplay = `${scaledQty} ${escapeHtml(ing.unit)}${ing.unit === 'g' ? '' : scaledG}`;
                } else if (ing.grams !== null && ing.grams !== undefined) {
                  const scaledGrams = formatNum(ing.grams * scaleFactor, 0);
                  qtyDisplay = `${scaledGrams} g${scaleFactor === 1 && ing.measure ? ` (${escapeHtml(ing.measure)})` : ''}`;
                }
                return `
                  <li class="ingredient-item">
                    <div>
                      <span>${escapeHtml(ing.name)}</span>
                      ${food ? renderBasisBadge(food.basis) : ''}
                    </div>
                    <span style="font-weight:600; white-space:nowrap;">${qtyDisplay}</span>
                  </li>
                `;
              }).join('')}
            </ul>
          </section>

          <section class="card" aria-labelledby="steps-heading">
            <h2 id="steps-heading">Method</h2>
            <ol class="step-list">
              ${(recipe.steps || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
            </ol>

            ${recipe.tips?.length ? `
              <h3 style="margin-block-start:1.25rem;">Helpful Tips</h3>
              <ul>${recipe.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
            ` : ''}

            ${recipe.substitutions?.length ? `
              <h3>Easy Substitutions</h3>
              <ul>${recipe.substitutions.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
            ` : ''}

            ${recipe.storage ? `
              <div class="callout" style="margin-block-start:1rem;">
                <strong>Storage:</strong> ${escapeHtml(recipe.storage)}
              </div>
            ` : ''}
          </section>
        </div>

        <section class="card" style="margin-block-start:1.25rem;" aria-labelledby="recipe-notes-heading">
          <h2 id="recipe-notes-heading">Personal Kitchen Notes</h2>
          <form id="recipe-note-form">
            <label for="recipe-note-input">Jot down spice tweaks, hostel shortcuts, or how it felt to digest</label>
            <textarea id="recipe-note-input" rows="3" placeholder="e.g. Added extra jeera and used 1 tsp oil; felt super light!">${escapeHtml(savedNote)}</textarea>
            <div style="display:flex; gap:0.6rem; margin-block-start:0.75rem;">
              <button type="submit" class="btn btn-primary">Save Note</button>
              ${savedNote ? '<button type="button" class="btn btn-ghost" id="clear-note-btn">Clear Note</button>' : ''}
            </div>
          </form>
        </section>
      </article>
    `;

    const mediaSlot = container.querySelector('#detail-media-slot');
    if (recipe.image) {
      const img = document.createElement('img');
      img.src = recipe.image;
      img.alt = `${recipe.name}${recipe.description ? ` — ${recipe.description}` : ''}`;
      img.width = 480;
      img.height = 360;
      wireRecipeImage(img, recipe.emoji, recipe.name);
      mediaSlot.appendChild(img);
    } else {
      mediaSlot.appendChild(createImageFallbackNode(recipe.emoji, recipe.name));
    }

    container.querySelector('#detail-change-photo-btn').addEventListener('click', () => {
      openPhotoModal({
        recipe,
        onSave: (finalVal) => {
          const res = updateRecipeImage(recipe.id, finalVal);
          if (res.ok) {
            showToast('Recipe photo updated.');
            draw();
          }
        }
      });
    });

    const restoreBtn = container.querySelector('#detail-restore-btn');
    if (restoreBtn) {
      restoreBtn.addEventListener('click', () => {
        openConfirmModal({
          title: 'Restore original recipe?',
          message: 'This will remove all custom edits and photo overrides for this built-in recipe.',
          confirmLabel: 'Restore original',
          onConfirm: () => {
            restoreBuiltInRecipe(recipe.id);
            currentServings = null;
            showToast('Restored recipe to original.');
            draw();
          }
        });
      });
    }

    const deleteBtn = container.querySelector('#detail-delete-btn');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', () => {
        openConfirmModal({
          title: 'Delete custom recipe?',
          message: `Delete "${recipe.name}" permanently? Favorites, tried status, and notes for it will also be removed.`,
          confirmLabel: 'Delete recipe',
          danger: true,
          onConfirm: () => {
            deleteCustomRecipe(recipe.id);
            showToast(`Deleted "${recipe.name}".`);
            window.location.hash = '#/recipes';
          }
        });
      });
    }

    container.querySelector('#detail-fav-btn').addEventListener('click', () => {
      const added = toggleIdInList('favoriteRecipes', recipe.id);
      showToast(added ? `Saved "${recipe.name}" to favorites.` : `Removed "${recipe.name}" from favorites.`);
      draw();
    });

    container.querySelector('#detail-tried-btn').addEventListener('click', () => {
      const added = toggleIdInList('triedRecipes', recipe.id);
      showToast(added ? `Marked "${recipe.name}" as tried!` : `Removed "${recipe.name}" from tried list.`);
      draw();
    });

    container.querySelector('#scale-down').addEventListener('click', () => {
      if (currentServings > 1) {
        currentServings -= 1;
        draw();
      }
    });

    container.querySelector('#scale-up').addEventListener('click', () => {
      if (currentServings < 20) {
        currentServings += 1;
        draw();
      }
    });

    const noteForm = container.querySelector('#recipe-note-form');
    const noteInput = container.querySelector('#recipe-note-input');
    noteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      setRecipeNote(recipe.id, noteInput.value);
      showToast('Personal recipe note saved.');
      draw();
    });

    const clearNoteBtn = container.querySelector('#clear-note-btn');
    if (clearNoteBtn) {
      clearNoteBtn.addEventListener('click', () => {
        setRecipeNote(recipe.id, '');
        showToast('Note cleared.');
        draw();
      });
    }
  };

  draw();
}
