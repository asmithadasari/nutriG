/**
 * Nutrients Educational Guide Page (#/nutrients)
 */

import { FOODS_TO_INCLUDE_REGULARLY, NUTRIENTS } from '../../data/nutrients.js';
import { escapeHtml } from '../utils.js';

export function renderNutrientsPage(container) {
  let activeTab = 'all';

  container.innerHTML = `
    <header class="page-header">
      <span class="page-eyebrow">Educational Guide • ICMR-NIN Reference</span>
      <h1>Macronutrients &amp; Micronutrients</h1>
      <p class="page-lead">
        Understand what each nutrient does, realistic Indian food sources, ICMR-NIN adult RDAs, and practical pairing tips to absorb them better.
      </p>
    </header>

    <div class="callout" style="margin-block-end:1.25rem;">
      <strong>Food-first perspective:</strong> Whole Indian meals cover most daily needs naturally. Supplements should never replace varied meals or be taken in high doses without checking blood levels and speaking with a doctor.
    </div>

    <div class="tabs-bar" id="nutrient-tabs" role="tablist" aria-label="Nutrient sections">
      <button type="button" class="chip" data-tab="all" aria-pressed="true">All (${NUTRIENTS.length})</button>
      <button type="button" class="chip" data-tab="macro" aria-pressed="false">Macronutrients (5)</button>
      <button type="button" class="chip" data-tab="micro" aria-pressed="false">Micronutrients (12)</button>
      <button type="button" class="chip" data-tab="regular" aria-pressed="false">Foods to Include Regularly</button>
    </div>

    <div id="nutrients-content"></div>
  `;

  const tabsEl = container.querySelector('#nutrient-tabs');
  const contentEl = container.querySelector('#nutrients-content');

  const renderRegularFoods = () => {
    const section = document.createElement('section');
    section.setAttribute('aria-labelledby', 'regular-foods-heading');
    section.innerHTML = `
      <h2 id="regular-foods-heading">Foods to Include Regularly</h2>
      <p class="muted">Think of these as gentle weekly staples rather than strict rules.</p>
      <div class="grid-2" style="margin-block-start:1rem;">
        ${FOODS_TO_INCLUDE_REGULARLY.map((g) => `
          <article class="card card-soft-sage">
            <h3>${escapeHtml(g.group)}</h3>
            <p><strong>Staples:</strong> ${escapeHtml(g.items)}</p>
            <p class="muted" style="font-size:0.9rem;">${escapeHtml(g.why)}</p>
          </article>
        `).join('')}
      </div>
    `;
    return section;
  };

  const renderView = () => {
    contentEl.innerHTML = '';

    if (activeTab === 'regular') {
      contentEl.appendChild(renderRegularFoods());
      return;
    }

    const filtered = activeTab === 'all'
      ? NUTRIENTS
      : NUTRIENTS.filter((n) => n.group === activeTab);

    const grid = document.createElement('div');
    grid.className = 'grid-2';

    for (const n of filtered) {
      const card = document.createElement('article');
      card.className = 'card nutrient-card';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
          <div>
            <span class="badge ${n.group === 'macro' ? 'badge-sage' : 'badge-approx'}">
              ${n.group === 'macro' ? 'Macronutrient' : 'Micronutrient'}
            </span>
            <h2 style="margin-block-start:0.4rem;">${escapeHtml(n.emoji)} ${escapeHtml(n.name)}</h2>
          </div>
        </div>
        <p>${escapeHtml(n.tagline)}</p>
        <p class="muted" style="font-size:0.9rem;"><strong>Why it matters:</strong> ${escapeHtml(n.whyItMatters)}</p>

        <details>
          <summary>Role, Indian food sources, RDA &amp; absorption tips</summary>
          <div class="nutrient-detail-grid">
            <div>
              <strong>Role in the body:</strong>
              <p>${escapeHtml(n.roleInBody)}</p>
            </div>
            <div>
              <strong>Indian food sources:</strong>
              <ul>${n.indianSources.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
            </div>
            <div>
              <strong>Approximate amounts in common servings:</strong>
              <ul>${n.approxServingAmounts.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul>
            </div>
            <div class="callout">
              <strong>Adult RDA (${escapeHtml(n.rdaIndia.source)}):</strong>
              <ul style="margin-block:0.35rem 0;">
                <li><strong>Adult Men:</strong> ${escapeHtml(n.rdaIndia.men)}</li>
                <li><strong>Adult Women:</strong> ${escapeHtml(n.rdaIndia.women)}</li>
              </ul>
              <p class="muted" style="font-size:0.86rem; margin-block-start:0.35rem;">${escapeHtml(n.rdaIndia.note)}</p>
            </div>
            <div>
              <strong>Absorption boosters:</strong>
              <ul>${n.absorptionBoosters.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
              <strong>What can reduce absorption:</strong>
              <ul>${n.absorptionInhibitors.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>
            </div>
            <div class="callout callout-warn">
              <strong>Possible deficiency signs:</strong>
              <ul style="margin-block:0.35rem;">
                ${n.deficiencySigns.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
              </ul>
              <p style="font-weight:600; font-size:0.86rem;">${escapeHtml(n.deficiencyNote)}</p>
            </div>
          </div>
        </details>
      `;
      grid.appendChild(card);
    }

    contentEl.appendChild(grid);

    if (activeTab === 'all') {
      const divider = document.createElement('div');
      divider.style.marginBlockStart = '2rem';
      divider.appendChild(renderRegularFoods());
      contentEl.appendChild(divider);
    }
  };

  tabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    activeTab = btn.dataset.tab;
    tabsEl.querySelectorAll('.chip').forEach((c) => {
      c.setAttribute('aria-pressed', String(c === btn));
    });
    renderView();
  });

  renderView();
}
