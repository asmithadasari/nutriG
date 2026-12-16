/**
 * Reusable Daily Nourishment Checklist widget (embedded on Home and full Checklist page).
 */

import {
  DEFAULT_CHECKLIST_ITEMS,
  getChecklistForDate,
  getLocalDateKey,
  resetChecklistForDate,
  setChecklistItem
} from '../store.js';
import { escapeHtml } from '../utils.js';
import { showToast } from './toast.js';

export function renderChecklistWidget(options = {}) {
  const { showHints = true, onChange } = options;
  const todayKey = getLocalDateKey();

  const wrap = document.createElement('div');
  wrap.className = 'checklist-widget';

  const checkedMap = getChecklistForDate(todayKey);
  const total = DEFAULT_CHECKLIST_ITEMS.length;

  wrap.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-block-end:0.75rem;">
      <div>
        <strong id="cl-summary-count"></strong>
        <span class="muted" style="font-size:0.86rem;"> • ${escapeHtml(todayKey)}</span>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" id="reset-checklist-btn">
        Reset for a new day
      </button>
    </div>
    <div class="progress-track" style="margin-block-end:0.9rem;" aria-hidden="true">
      <div class="progress-fill" id="cl-progress-fill" style="width:0%"></div>
    </div>
    <div class="checklist-items"></div>
  `;

  const summaryEl = wrap.querySelector('#cl-summary-count');
  const progressFill = wrap.querySelector('#cl-progress-fill');
  const listEl = wrap.querySelector('.checklist-items');
  const resetBtn = wrap.querySelector('#reset-checklist-btn');

  const updateProgress = () => {
    const latest = getChecklistForDate(todayKey);
    const completedCount = DEFAULT_CHECKLIST_ITEMS.filter((i) => latest[i.id]).length;
    const pct = Math.round((completedCount / total) * 100);
    summaryEl.textContent = `${completedCount} of ${total} gentle check-ins`;
    progressFill.style.width = `${pct}%`;
  };

  for (const item of DEFAULT_CHECKLIST_ITEMS) {
    const isChecked = Boolean(checkedMap[item.id]);
    const row = document.createElement('label');
    row.className = `checklist-row ${isChecked ? 'is-checked' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = isChecked;
    checkbox.dataset.itemId = item.id;
    checkbox.addEventListener('change', () => {
      setChecklistItem(item.id, checkbox.checked, todayKey);
      row.classList.toggle('is-checked', checkbox.checked);
      updateProgress();
      if (typeof onChange === 'function') onChange();
    });

    const textBox = document.createElement('div');
    textBox.innerHTML = `
      <div style="font-weight:600;">${escapeHtml(item.label)}</div>
      ${showHints ? `<div class="muted" style="font-size:0.85rem;">${escapeHtml(item.hint)}</div>` : ''}
    `;

    row.append(checkbox, textBox);
    listEl.appendChild(row);
  }

  resetBtn.addEventListener('click', () => {
    resetChecklistForDate(todayKey);
    listEl.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.checked = false;
      cb.closest('.checklist-row')?.classList.remove('is-checked');
    });
    updateProgress();
    showToast('Fresh slate ready for today!');
    if (typeof onChange === 'function') onChange();
  });

  updateProgress();
  return wrap;
}
