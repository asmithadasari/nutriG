/**
 * Accessible toast notification helper using #toast-region live region.
 */

export function showToast(message, durationMs = 3200) {
  const region = document.getElementById('toast-region');
  if (!region) return;

  const toast = document.createElement('div');
  toast.className = 'toast';

  const text = document.createElement('span');
  text.textContent = message;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'toast-close';
  closeBtn.setAttribute('aria-label', 'Dismiss notification');
  closeBtn.textContent = '✕';

  let timer = null;
  const dismiss = () => {
    if (timer) window.clearTimeout(timer);
    toast.remove();
  };

  closeBtn.addEventListener('click', dismiss);
  toast.append(text, closeBtn);
  region.appendChild(toast);

  timer = window.setTimeout(dismiss, durationMs);
}
