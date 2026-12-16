/**
 * Friendly empty state renderer.
 */

import { escapeHtml } from '../utils.js';

export function renderEmptyState({ emoji = '🍃', title, message, actionLabel, onAction }) {
  const wrap = document.createElement('div');
  wrap.className = 'empty-state';
  wrap.innerHTML = `
    <div class="empty-state-emoji" aria-hidden="true">${escapeHtml(emoji)}</div>
    <h2>${escapeHtml(title)}</h2>
    <p class="muted">${escapeHtml(message)}</p>
  `;

  if (actionLabel && typeof onAction === 'function') {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary';
    btn.textContent = actionLabel;
    btn.addEventListener('click', onAction);
    wrap.appendChild(btn);
  }

  return wrap;
}
