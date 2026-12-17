/**
 * Reusable "Change Photo" modal supporting:
 * 1. Device/camera upload -> client-side canvas resize (<= 1000px long side) & JPEG ~0.8
 * 2. Paste image URL -> verified via Image load before saving
 * 3. Reset to original built-in photo OR use emoji placeholder for custom recipes
 */

import { getBuiltInRecipeById, isCustomRecipeId } from '../store.js';
import { escapeHtml } from '../utils.js';
import { createImageFallbackNode } from './card.js';
import { openModal } from './modal.js';

const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB
const MAX_LONG_SIDE = 1000;
const JPEG_QUALITY = 0.8;

function resizeImageFileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error('Could not read image dimensions.'));
          return;
        }
        const scale = Math.min(1, MAX_LONG_SIDE / Math.max(w, h));
        const targetW = Math.max(1, Math.round(w * scale));
        const targetH = Math.max(1, Math.round(h * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFCF7';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const dataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
        URL.revokeObjectURL(objectUrl);
        resolve({ dataUrl, width: targetW, height: targetH });
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('That file could not be decoded as an image.'));
    };
    img.src = objectUrl;
  });
}

export function verifyImageUrlLoads(url) {
  return new Promise((resolve, reject) => {
    const trimmed = String(url || '').trim();
    if (!trimmed) {
      reject(new Error('Please paste an image URL first.'));
      return;
    }
    const allowed =
      trimmed.startsWith('https://') ||
      trimmed.startsWith('http://') ||
      trimmed.startsWith('assets/') ||
      trimmed.startsWith('data:image/');
    if (!allowed) {
      reject(new Error('Please enter a valid http(s) image URL.'));
      return;
    }

    const img = new Image();
    const timer = window.setTimeout(() => {
      img.onload = null;
      img.onerror = null;
      reject(new Error('Image timed out while loading. Please check the URL.'));
    }, 8000);

    img.onload = () => {
      window.clearTimeout(timer);
      if (img.naturalWidth > 0) {
        resolve(trimmed);
      } else {
        reject(new Error('URL did not return a valid image.'));
      }
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      reject(new Error('Could not load an image from that URL. Please check the link.'));
    };
    img.src = trimmed;
  });
}

export function openPhotoModal({ recipe, onSave }) {
  const isCustom = isCustomRecipeId(recipe.id) || recipe.isCustom;
  const builtIn = !isCustom ? getBuiltInRecipeById(recipe.id) : null;
  let stagedImage = recipe.image || '';
  let stagedInfo = '';

  openModal({
    title: `Change photo — ${recipe.name}`,
    renderBody: (body, close) => {
      body.innerHTML = `
        <div style="display:grid; gap:1rem;">
          <div class="photo-preview-box" id="pm-preview"></div>

          <div class="callout" style="padding:0.85rem;">
            <label for="pm-file-input">1. Upload from device or camera (max 8 MB)</label>
            <input id="pm-file-input" type="file" accept="image/*" style="padding:0.45rem;">
            <p class="muted" style="font-size:0.8rem; margin:0.35rem 0 0;">
              Resized automatically to max 1000 px and compressed as JPEG to save space.
            </p>
            <div id="pm-file-err" class="field-error" aria-live="polite"></div>
          </div>

          <div class="callout" style="padding:0.85rem;">
            <label for="pm-url-input">2. Or paste an image URL</label>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
              <input id="pm-url-input" type="url" placeholder="https://example.com/dish.jpg" style="flex:1 1 200px;">
              <button type="button" class="btn btn-secondary btn-sm" id="pm-url-check">Preview URL</button>
            </div>
            <div id="pm-url-err" class="field-error" aria-live="polite"></div>
          </div>

          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.6rem; padding-block-start:0.35rem;">
            <button type="button" class="btn btn-ghost btn-sm" id="pm-reset-btn">
              ${isCustom ? 'Use emoji placeholder' : 'Reset to original photo'}
            </button>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
              <button type="button" class="btn btn-secondary" id="pm-cancel-btn">Cancel</button>
              <button type="button" class="btn btn-primary" id="pm-save-btn">Save photo</button>
            </div>
          </div>
        </div>
      `;

      const previewBox = body.querySelector('#pm-preview');
      const fileInput = body.querySelector('#pm-file-input');
      const fileErr = body.querySelector('#pm-file-err');
      const urlInput = body.querySelector('#pm-url-input');
      const urlCheckBtn = body.querySelector('#pm-url-check');
      const urlErr = body.querySelector('#pm-url-err');
      const resetBtn = body.querySelector('#pm-reset-btn');
      const cancelBtn = body.querySelector('#pm-cancel-btn');
      const saveBtn = body.querySelector('#pm-save-btn');

      const renderPreview = () => {
        previewBox.innerHTML = '';
        if (!stagedImage) {
          previewBox.appendChild(createImageFallbackNode(recipe.emoji, recipe.name));
        } else {
          const img = document.createElement('img');
          img.src = stagedImage;
          img.alt = `Preview for ${recipe.name}`;
          img.addEventListener('error', () => {
            previewBox.innerHTML = '';
            previewBox.appendChild(createImageFallbackNode(recipe.emoji, recipe.name));
          }, { once: true });
          previewBox.appendChild(img);
        }
        if (stagedInfo) {
          const cap = document.createElement('p');
          cap.className = 'muted mono-label';
          cap.style.cssText = 'margin:0.4rem 0 0; text-align:center;';
          cap.textContent = stagedInfo;
          previewBox.appendChild(cap);
        }
      };

      fileInput.addEventListener('change', async () => {
        fileErr.textContent = '';
        urlErr.textContent = '';
        const file = fileInput.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
          fileErr.textContent = 'Please select an image file (JPG, PNG, WebP, etc.).';
          fileInput.value = '';
          return;
        }
        if (file.size > MAX_FILE_BYTES) {
          const mb = (file.size / (1024 * 1024)).toFixed(1);
          fileErr.textContent = `That file is ${mb} MB. Please choose an image under 8 MB.`;
          fileInput.value = '';
          return;
        }

        try {
          const { dataUrl, width, height } = await resizeImageFileToDataUrl(file);
          stagedImage = dataUrl;
          const kb = Math.round((dataUrl.length * 3) / 4 / 1024);
          stagedInfo = `Ready: ${width}×${height} px (~${kb} KB JPEG)`;
          urlInput.value = '';
          renderPreview();
        } catch (err) {
          fileErr.textContent = err.message || 'Could not process that image.';
        }
      });

      const handleUrlValidation = async () => {
        urlErr.textContent = '';
        fileErr.textContent = '';
        const raw = urlInput.value.trim();
        if (!raw) {
          urlErr.textContent = 'Please paste an image URL first.';
          return false;
        }
        try {
          urlCheckBtn.disabled = true;
          urlCheckBtn.textContent = 'Checking…';
          const okUrl = await verifyImageUrlLoads(raw);
          stagedImage = okUrl;
          stagedInfo = 'URL verified & ready';
          renderPreview();
          return true;
        } catch (err) {
          urlErr.textContent = err.message;
          return false;
        } finally {
          urlCheckBtn.disabled = false;
          urlCheckBtn.textContent = 'Preview URL';
        }
      };

      urlCheckBtn.addEventListener('click', handleUrlValidation);

      resetBtn.addEventListener('click', () => {
        fileErr.textContent = '';
        urlErr.textContent = '';
        urlInput.value = '';
        fileInput.value = '';
        if (isCustom) {
          stagedImage = '';
          stagedInfo = 'Using emoji placeholder';
        } else {
          stagedImage = builtIn?.image || '';
          stagedInfo = 'Original recipe photo';
        }
        renderPreview();
      });

      cancelBtn.addEventListener('click', close);

      saveBtn.addEventListener('click', async () => {
        const pendingUrl = urlInput.value.trim();
        if (pendingUrl && pendingUrl !== stagedImage) {
          const valid = await handleUrlValidation();
          if (!valid) return;
        }
        const finalVal = (!isCustom && builtIn && stagedImage === builtIn.image) ? null : stagedImage;
        if (typeof onSave === 'function') {
          onSave(finalVal, stagedImage);
        }
        close();
      });

      if (stagedImage && stagedImage.startsWith('http')) {
        urlInput.value = stagedImage;
      }
      renderPreview();
    }
  });
}
