/**
 * Bloating-Friendly Eating Guide & Food/Symptom Journal Page (#/bloating)
 */

import { BLOATING_GUIDE } from '../../data/bloating.js';
import { getLocalDateKey, loadState, updateState } from '../store.js';
import { createUid, escapeHtml } from '../utils.js';
import { renderEmptyState } from '../components/emptyState.js';
import { showToast } from '../components/toast.js';

export function renderBloatingPage(container) {
  let editingEntryId = null;

  container.innerHTML = `
    <header class="page-header">
      <span class="page-eyebrow">Digestive Comfort • Educational Only</span>
      <h1>Bloating-Friendly Eating Guide</h1>
      <p class="page-lead">
        Practical Indian kitchen habits—from soaking dals and adjusting fibre slowly to noticing your own patterns without restrictive dieting.
      </p>
    </header>

    <div class="callout callout-warn" role="note" aria-label="Medical evaluation warning" style="margin-block-end:1.5rem;">
      <strong>Please read first:</strong> ${escapeHtml(BLOATING_GUIDE.medicalDisclaimer)}
    </div>

    <div class="grid-2">
      <section class="card" aria-labelledby="causes-heading">
        <h2 id="causes-heading">Common Everyday Causes</h2>
        <ul>
          ${BLOATING_GUIDE.possibleCauses.map((c) => `
            <li style="margin-block-end:0.55rem;">
              <strong>${escapeHtml(c.title)}:</strong> ${escapeHtml(c.detail)}
            </li>
          `).join('')}
        </ul>
      </section>

      <section class="card" aria-labelledby="habits-heading">
        <h2 id="habits-heading">Meal Size &amp; Eating Speed</h2>
        <ul>
          ${BLOATING_GUIDE.eatingHabits.map((h) => `
            <li style="margin-block-end:0.55rem;">
              <strong>${escapeHtml(h.title)}:</strong> ${escapeHtml(h.detail)}
            </li>
          `).join('')}
        </ul>
        <div class="callout" style="margin-block-start:0.85rem;">
          <strong>${escapeHtml(BLOATING_GUIDE.fibreGuidance.headline)}:</strong>
          <ul style="margin-block:0.4rem 0;">
            ${BLOATING_GUIDE.fibreGuidance.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
          </ul>
        </div>
      </section>
    </div>

    <section class="card card-soft-sage" style="margin-block-start:1.25rem;" aria-labelledby="dal-prep-heading">
      <h2 id="dal-prep-heading">Preparing Dals &amp; Legumes for Comfort</h2>
      <div class="grid-2" style="margin-block-start:0.75rem;">
        ${BLOATING_GUIDE.dalPrepTips.map((tip) => `
          <div class="callout" style="background:var(--warm-white);">
            <strong>${escapeHtml(tip.step)}</strong>
            <p class="muted" style="font-size:0.88rem; margin-block-start:0.25rem;">${escapeHtml(tip.why)}</p>
          </div>
        `).join('')}
      </div>
      <div style="margin-block-start:1rem;">
        <h3>Hydration &amp; Gentle Movement</h3>
        <ul>
          ${BLOATING_GUIDE.hydrationAndMovement.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
        </ul>
      </div>
    </section>

    <section class="card" style="margin-block-start:1.25rem;" aria-labelledby="tolerance-heading">
      <h2 id="tolerance-heading">Individual Tolerance Spectrum</h2>
      <p class="muted">${escapeHtml(BLOATING_GUIDE.toleranceSpectrum.note)}</p>
      <div class="grid-2" style="margin-block-start:0.85rem;">
        <div class="callout">
          <h3 style="margin-block-end:0.5rem;">Often Easier to Tolerate</h3>
          <ul>
            ${BLOATING_GUIDE.toleranceSpectrum.oftenEasier.map((e) => `
              <li><strong>${escapeHtml(e.item)}:</strong> ${escapeHtml(e.why)}</li>
            `).join('')}
          </ul>
        </div>
        <div class="callout" style="background:var(--peach-soft); border-color:var(--peach);">
          <h3 style="margin-block-end:0.5rem;">May Trigger Gas for Some People</h3>
          <ul>
            ${BLOATING_GUIDE.toleranceSpectrum.mayNeedAttention.map((e) => `
              <li><strong>${escapeHtml(e.item)}:</strong> ${escapeHtml(e.tip)}</li>
            `).join('')}
          </ul>
        </div>
      </div>
    </section>

    <section class="grid-2" style="margin-block-start:1.5rem; align-items:start;" aria-labelledby="journal-heading">
      <div class="card">
        <h2 id="journal-heading">Food &amp; Symptom Journal</h2>
        <p class="muted" style="font-size:0.88rem;">
          Track patterns gently over a week to see what portions, timings, or dal prep styles feel best for you. Saved locally in your browser.
        </p>

        <form id="journal-form" novalidate style="display:grid; gap:0.85rem; margin-block-start:0.75rem;">
          <div class="grid-2">
            <div>
              <label for="j-date">Date</label>
              <input id="j-date" type="date" value="${getLocalDateKey()}" required>
            </div>
            <div>
              <label for="j-meal">Meal</label>
              <select id="j-meal">
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snack">Snack</option>
              </select>
            </div>
          </div>

          <div>
            <label for="j-foods">Foods &amp; prep notes</label>
            <input id="j-foods" type="text" placeholder="e.g. Rajma chawal + cucumber salad (ate quickly)" required>
            <div id="j-foods-err" class="field-error" aria-live="polite"></div>
          </div>

          <div>
            <label for="j-symptoms">How did your stomach feel?</label>
            <input id="j-symptoms" type="text" placeholder="e.g. Mild fullness after 1 hr, or comfortable" required>
            <div id="j-symptoms-err" class="field-error" aria-live="polite"></div>
          </div>

          <div>
            <label for="j-severity">Discomfort severity (1 = very mild / comfortable, 5 = strong)</label>
            <select id="j-severity">
              <option value="1">1 — Very mild / comfortable</option>
              <option value="2">2 — Mild</option>
              <option value="3">3 — Moderate</option>
              <option value="4">4 — Uncomfortable</option>
              <option value="5">5 — Strong discomfort</option>
            </select>
          </div>

          <div>
            <label for="j-notes">Notes (hydration, walk, stress, sleep)</label>
            <textarea id="j-notes" rows="2" placeholder="e.g. Drank warm water and walked 15 min after lunch"></textarea>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
            <button type="submit" class="btn btn-primary" id="j-submit-btn">Add Journal Entry</button>
            <button type="button" class="btn btn-ghost" id="j-cancel-edit" hidden>Cancel Edit</button>
          </div>
        </form>
      </div>

      <div class="card">
        <h2 style="margin-block-end:0.75rem;">Saved Journal Entries</h2>
        <div id="journal-list" class="journal-list"></div>
      </div>
    </section>
  `;

  const form = container.querySelector('#journal-form');
  const dateEl = container.querySelector('#j-date');
  const mealEl = container.querySelector('#j-meal');
  const foodsEl = container.querySelector('#j-foods');
  const foodsErr = container.querySelector('#j-foods-err');
  const symptomsEl = container.querySelector('#j-symptoms');
  const symptomsErr = container.querySelector('#j-symptoms-err');
  const severityEl = container.querySelector('#j-severity');
  const notesEl = container.querySelector('#j-notes');
  const submitBtn = container.querySelector('#j-submit-btn');
  const cancelEditBtn = container.querySelector('#j-cancel-edit');
  const listEl = container.querySelector('#journal-list');

  const resetForm = () => {
    editingEntryId = null;
    dateEl.value = getLocalDateKey();
    mealEl.value = 'Breakfast';
    foodsEl.value = '';
    symptomsEl.value = '';
    severityEl.value = '1';
    notesEl.value = '';
    foodsErr.textContent = '';
    symptomsErr.textContent = '';
    submitBtn.textContent = 'Add Journal Entry';
    cancelEditBtn.hidden = true;
  };

  const renderJournal = () => {
    const entries = loadState().bloatingJournal;
    listEl.innerHTML = '';

    if (!entries.length) {
      listEl.appendChild(renderEmptyState({
        emoji: '🫖',
        title: 'No journal entries yet',
        message: 'Log a meal and how you felt afterwards to gently spot patterns over time.'
      }));
      return;
    }

    for (const entry of entries) {
      const item = document.createElement('article');
      item.className = 'card';
      item.style.padding = '0.95rem';
      const sev = Number(entry.severity) || 1;
      const dots = Array.from({ length: 5 }, (_, idx) => `<span class="severity-dot ${idx < sev ? 'is-on' : ''}"></span>`).join('');

      item.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
          <div>
            <strong>${escapeHtml(entry.date)} • ${escapeHtml(entry.meal)}</strong>
          </div>
          <div class="severity-dots" aria-label="Severity ${sev} out of 5">
            ${dots}
            <span class="muted" style="font-size:0.8rem; margin-inline-start:0.25rem;">${sev}/5</span>
          </div>
        </div>
        <p style="margin-block:0.45rem 0.25rem;"><strong>Foods:</strong> ${escapeHtml(entry.foods)}</p>
        <p style="margin-block:0 0.25rem;"><strong>Feelings:</strong> ${escapeHtml(entry.symptoms)}</p>
        ${entry.notes ? `<p class="muted" style="font-size:0.86rem;"><strong>Notes:</strong> ${escapeHtml(entry.notes)}</p>` : ''}
        <div style="display:flex; gap:0.45rem; margin-block-start:0.6rem;">
          <button type="button" class="btn btn-secondary btn-sm edit-j-btn">Edit</button>
          <button type="button" class="btn btn-danger-soft btn-sm delete-j-btn">Delete</button>
        </div>
      `;

      item.querySelector('.edit-j-btn').addEventListener('click', () => {
        editingEntryId = entry.id;
        dateEl.value = entry.date;
        mealEl.value = entry.meal;
        foodsEl.value = entry.foods;
        symptomsEl.value = entry.symptoms;
        severityEl.value = String(entry.severity);
        notesEl.value = entry.notes || '';
        submitBtn.textContent = 'Save Changes';
        cancelEditBtn.hidden = false;
        foodsEl.focus();
      });

      item.querySelector('.delete-j-btn').addEventListener('click', () => {
        updateState((s) => {
          s.bloatingJournal = s.bloatingJournal.filter((x) => x.id !== entry.id);
          return s;
        });
        if (editingEntryId === entry.id) resetForm();
        showToast('Journal entry deleted.');
        renderJournal();
      });

      listEl.appendChild(item);
    }
  };

  foodsEl.addEventListener('input', () => { foodsErr.textContent = ''; });
  symptomsEl.addEventListener('input', () => { symptomsErr.textContent = ''; });
  cancelEditBtn.addEventListener('click', resetForm);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const foods = foodsEl.value.trim();
    const symptoms = symptomsEl.value.trim();

    let valid = true;
    if (!foods) {
      foodsErr.textContent = 'Please enter what foods you ate.';
      valid = false;
    }
    if (!symptoms) {
      symptomsErr.textContent = 'Please note how you felt (even "comfortable").';
      valid = false;
    }
    if (!valid) return;

    const payload = {
      id: editingEntryId || createUid('bloat'),
      date: dateEl.value || getLocalDateKey(),
      meal: mealEl.value,
      foods,
      symptoms,
      severity: Number(severityEl.value) || 1,
      notes: notesEl.value.trim()
    };

    updateState((s) => {
      if (editingEntryId) {
        s.bloatingJournal = s.bloatingJournal.map((x) => (x.id === editingEntryId ? payload : x));
      } else {
        s.bloatingJournal.unshift(payload);
      }
      return s;
    });

    showToast(editingEntryId ? 'Journal entry updated.' : 'Journal entry added.');
    resetForm();
    renderJournal();
  });

  renderJournal();
}
