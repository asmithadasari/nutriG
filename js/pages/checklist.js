/**
 * Daily Nourishment Checklist Page (#/checklist)
 */

import { renderChecklistWidget } from '../components/checklistWidget.js';

export function renderChecklistPage(container) {
  container.innerHTML = `
    <header class="page-header">
      <span class="page-eyebrow">Gentle Everyday Habits</span>
      <h1>Daily Nourishment Checklist</h1>
      <p class="page-lead">
        A kind, low-pressure way to check in with what you added today — protein, colourful produce, healthy fats, fibre, and water.
      </p>
    </header>

    <div class="callout" style="margin-block-end:1.25rem;">
      <strong>No perfection required:</strong> Skipping an item or having a busy canteen day is completely normal. Think of this as gentle awareness, never guilt or restriction.
    </div>

    <section class="card" aria-label="Daily nourishment check-ins">
      <div id="full-checklist-slot"></div>
    </section>
  `;

  container.querySelector('#full-checklist-slot').appendChild(renderChecklistWidget({ showHints: true }));
}
