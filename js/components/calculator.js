/**
 * Interactive protein & nutrition calculator widget (reused on Home and Foods pages).
 */

import { computeFoodNutrition, createUid, escapeHtml, formatNum, parsePositiveNumber } from '../utils.js';
import { renderApproxBadge, renderBasisBadge } from './card.js';

export function renderCalculatorWidget(foods, options = {}) {
  const {
    initialFoodId = foods[0]?.id || '',
    initialGrams = 100,
    compact = false
  } = options;

  const uid = createUid('calc');
  const wrap = document.createElement('div');
  wrap.className = 'calc-grid';

  let selectedFood = foods.find((f) => f.id === initialFoodId) || foods[0];

  wrap.innerHTML = `
    <div class="calc-grid calc-grid-inputs">
      <div>
        <label for="${uid}-food">Choose a food</label>
        <select id="${uid}-food" name="foodId">
          ${foods.map((f) => `
            <option value="${escapeHtml(f.id)}" ${f.id === selectedFood?.id ? 'selected' : ''}>
              ${escapeHtml(f.name)} (${escapeHtml(f.basis)})
            </option>
          `).join('')}
        </select>
      </div>
      <div>
        <label for="${uid}-grams">Quantity (g or ml)</label>
        <input id="${uid}-grams" type="number" inputmode="decimal" min="1" max="10000" step="any" value="${escapeHtml(initialGrams)}">
        <div id="${uid}-err" class="field-error" aria-live="polite"></div>
      </div>
    </div>
    <div id="${uid}-servings" class="chip-group" aria-label="Quick serving sizes"></div>
    <div id="${uid}-badges" style="display:flex; flex-wrap:wrap; gap:0.4rem; align-items:center;"></div>
    <div id="${uid}-results" class="calc-results" aria-live="polite"></div>
  `;

  const foodSelect = wrap.querySelector(`#${uid}-food`);
  const gramsInput = wrap.querySelector(`#${uid}-grams`);
  const errEl = wrap.querySelector(`#${uid}-err`);
  const servingsEl = wrap.querySelector(`#${uid}-servings`);
  const badgesEl = wrap.querySelector(`#${uid}-badges`);
  const resultsEl = wrap.querySelector(`#${uid}-results`);

  const renderServings = () => {
    servingsEl.innerHTML = '';
    const presetChips = [{ label: '100 g', grams: 100 }];
    if (selectedFood?.servings?.length) {
      for (const s of selectedFood.servings) {
        presetChips.push(s);
      }
    }
    for (const s of presetChips) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.textContent = `${s.label} (${s.grams} g)`;
      btn.addEventListener('click', () => {
        gramsInput.value = String(s.grams);
        errEl.textContent = '';
        gramsInput.removeAttribute('aria-invalid');
        updateOutput();
      });
      servingsEl.appendChild(btn);
    }
  };

  const updateOutput = () => {
    selectedFood = foods.find((f) => f.id === foodSelect.value) || foods[0];
    if (!selectedFood) return;

    badgesEl.innerHTML = `
      ${renderBasisBadge(selectedFood.basis)}
      ${renderApproxBadge(selectedFood.approx)}
      <span class="muted" style="font-size:0.82rem;">Source: ${escapeHtml(selectedFood.source)}</span>
    `;

    const parsed = parsePositiveNumber(gramsInput.value);
    if (!parsed.ok) {
      errEl.textContent = parsed.error;
      gramsInput.setAttribute('aria-invalid', 'true');
      resultsEl.innerHTML = '';
      return;
    }

    errEl.textContent = '';
    gramsInput.removeAttribute('aria-invalid');

    const macros = computeFoodNutrition(selectedFood, parsed.value);
    const items = compact
      ? [
          { label: 'Approx. Protein', val: `${formatNum(macros.protein, 1)} g` },
          { label: 'Calories', val: `${formatNum(macros.calories, 0)} kcal` },
          { label: 'Carbs', val: `${formatNum(macros.carbs, 1)} g` }
        ]
      : [
          { label: 'Protein', val: `${formatNum(macros.protein, 1)} g` },
          { label: 'Calories', val: `${formatNum(macros.calories, 0)} kcal` },
          { label: 'Carbs', val: `${formatNum(macros.carbs, 1)} g` },
          { label: 'Fat', val: `${formatNum(macros.fat, 1)} g` },
          { label: 'Fibre', val: `${formatNum(macros.fibre, 1)} g` }
        ];

    resultsEl.innerHTML = items.map((item) => `
      <div class="macro-stat">
        <span class="macro-stat-val">${escapeHtml(item.val)}</span>
        <span class="macro-stat-label">${escapeHtml(item.label)}</span>
      </div>
    `).join('');
  };

  foodSelect.addEventListener('change', () => {
    selectedFood = foods.find((f) => f.id === foodSelect.value) || foods[0];
    renderServings();
    updateOutput();
  });
  gramsInput.addEventListener('input', updateOutput);

  renderServings();
  updateOutput();
  return wrap;
}
