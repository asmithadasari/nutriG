/**
 * Native <dialog> modal helper with Safari light-dismiss fallback.
 */

let initialized = false;

function enableClosedByFallback(dialog) {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  let pressedOutside = false;
  const isOutside = (e) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  dialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e);
  });
  dialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e)) {
      dialog.close();
    }
    pressedOutside = false;
  });
}

export function initModal() {
  if (initialized) return;
  const dialog = document.getElementById('app-modal');
  const closeBtn = document.getElementById('app-modal-close');
  if (!dialog || !closeBtn) return;

  closeBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });
  enableClosedByFallback(dialog);
  initialized = true;
}

export function openModal({ title, renderBody }) {
  initModal();
  const dialog = document.getElementById('app-modal');
  const titleEl = document.getElementById('app-modal-title');
  const bodyEl = document.getElementById('app-modal-body');
  if (!dialog || !titleEl || !bodyEl) return;

  titleEl.textContent = title;
  bodyEl.innerHTML = '';
  if (typeof renderBody === 'function') {
    renderBody(bodyEl, () => dialog.close());
  } else if (typeof renderBody === 'string') {
    bodyEl.innerHTML = renderBody;
  }

  if (!dialog.open) {
    dialog.showModal();
  }
}

export function closeModal() {
  const dialog = document.getElementById('app-modal');
  if (dialog && dialog.open) {
    dialog.close();
  }
}
