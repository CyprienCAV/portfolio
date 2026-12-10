/**
 * ============================================================================
 * LECTEUR PDF 100 % CUSTOM PROPULSÉ PAR PDF.JS (HiDPI / Retina + Miniatures)
 * ============================================================================
 * - Rend automatiquement la miniature haute netteté de la page 1 sur chaque
 *   « Boîte à PDF » et détecte le nombre exact de pages.
 * - Fournit une visionneuse modale entièrement custom (navigation page/page,
 *   bandeau vignettes cliquables, zoom +/-/ajuster, rotation 90°, plein écran,
 *   raccourcis clavier) fonctionnant sur ordinateur ET mobile (iOS / Android).
 * - Fallback gracieux et propre si le CDN PDF.js est indisponible hors-ligne.
 */

import { I18N } from './i18n.js';

const PDFJS_SOURCES = [
  {
    lib: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs',
    worker: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs',
  },
  {
    lib: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.min.mjs',
    worker: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.worker.min.mjs',
  },
];

let pdfJsPromise = null;
const docCache = new Map();

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => window.setTimeout(() => reject(new Error('timeout')), ms)),
  ]);
}

async function loadPdfJs() {
  if (pdfJsPromise) return pdfJsPromise;

  pdfJsPromise = (async () => {
    for (const src of PDFJS_SOURCES) {
      try {
        const mod = await withTimeout(import(/* @vite-ignore */ src.lib), 6000);
        if (mod && typeof mod.getDocument === 'function') {
          if (mod.GlobalWorkerOptions) {
            mod.GlobalWorkerOptions.workerSrc = src.worker;
          }
          return mod;
        }
      } catch {
        // Try next CDN source silently
      }
    }
    return null;
  })();

  return pdfJsPromise;
}

async function getPdfDocument(url) {
  const absUrl = new URL(url, window.location.href).href;
  if (docCache.has(absUrl)) return docCache.get(absUrl);

  const pdfjs = await loadPdfJs();
  if (!pdfjs) return null;

  const taskPromise = pdfjs
    .getDocument({ url: absUrl, cMapPacked: true })
    .promise.catch(() => {
      docCache.delete(absUrl);
      return null;
    });

  docCache.set(absUrl, taskPromise);
  return taskPromise;
}

/**
 * Hydrate toutes les cartes `.pdf-box` présentes dans `rootEl` avec la vraie
 * miniature HiDPI de la page 1 et le nombre exact de pages détecté.
 */
export async function hydratePdfBoxes(rootEl, lang = 'fr') {
  if (!rootEl) return;
  const boxes = Array.from(rootEl.querySelectorAll('[data-pdf-thumb-url]'));
  if (boxes.length === 0) return;

  const pdfjs = await loadPdfJs();
  if (!pdfjs) {
    // Graceful offline / sandbox vector fallback (remove skeletons cleanly)
    boxes.forEach((box) => {
      box.classList.add('is-thumb-fallback');
      box.classList.remove('is-thumb-loading');
    });
    return;
  }

  await Promise.all(
    boxes.map(async (box) => {
      const url = box.getAttribute('data-pdf-thumb-url');
      const canvas = box.querySelector('.pdf-thumb-canvas');
      const pagesEl = box.querySelector('[data-pdf-pages]');
      if (!url || !canvas) return;

      try {
        const pdf = await getPdfDocument(url);
        if (!pdf) {
          box.classList.add('is-thumb-fallback');
          box.classList.remove('is-thumb-loading');
          return;
        }

        if (pagesEl) {
          const n = pdf.numPages;
          pagesEl.textContent =
            n === 1
              ? lang === 'fr'
                ? '1 page'
                : '1 page'
              : `${n} pages`;
          pagesEl.hidden = false;
        }

        const page = await pdf.getPage(1);
        const baseViewport = page.getViewport({ scale: 1 });
        const targetW = 116;
        const scale = targetW / baseViewport.width;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: scale * dpr });

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        await page.render({ canvasContext: ctx, viewport }).promise;
        box.classList.add('is-thumb-ready');
        box.classList.remove('is-thumb-loading');
      } catch {
        box.classList.add('is-thumb-fallback');
        box.classList.remove('is-thumb-loading');
      }
    })
  );
}

/**
 * Crée et pilote la visionneuse modale 100 % custom PDF.js (`#pdfModal`).
 */
export function createCustomPdfModal({ modalEl, getLang, onLockScroll, onUnlockScroll }) {
  if (!modalEl) return null;

  const dialogEl = modalEl.querySelector('.modal-pdf-dialog');
  const titleEl = document.getElementById('pdfModalTitle');
  const pageInfoEl = document.getElementById('pdfPageInfo');
  const zoomInfoEl = document.getElementById('pdfZoomInfo');
  const prevBtn = document.getElementById('pdfPrevPage');
  const nextBtn = document.getElementById('pdfNextPage');
  const zoomOutBtn = document.getElementById('pdfZoomOut');
  const zoomInBtn = document.getElementById('pdfZoomIn');
  const fitBtn = document.getElementById('pdfFitWidth');
  const rotateBtn = document.getElementById('pdfRotateBtn');
  const fullscreenBtn = document.getElementById('pdfFullscreenBtn');
  const newTabLink = document.getElementById('pdfNewTabLink');
  const downloadLink = document.getElementById('pdfDownloadLink');
  const loaderEl = document.getElementById('pdfModalLoader');
  const stageEl = document.getElementById('pdfCanvasStage');
  const mainCanvas = document.getElementById('pdfMainCanvas');
  const thumbsEl = document.getElementById('pdfThumbsRail');
  const fallbackEl = document.getElementById('pdfOfflineFallback');
  const fallbackOpen = document.getElementById('pdfFallbackOpen');
  const fallbackDl = document.getElementById('pdfFallbackDownload');

  let currentDoc = null;
  let currentUrl = '';
  let currentPage = 1;
  let zoomScale = 1.0;
  let fitMode = true;
  let rotation = 0;
  let renderSeq = 0;

  function updateToolbarState() {
    const total = currentDoc ? currentDoc.numPages : 0;
    if (pageInfoEl) {
      pageInfoEl.textContent = total > 0 ? `${currentPage} / ${total}` : '—';
    }
    if (zoomInfoEl) {
      zoomInfoEl.textContent = `${Math.round(zoomScale * 100)}%`;
    }
    if (prevBtn) prevBtn.disabled = !currentDoc || currentPage <= 1;
    if (nextBtn) nextBtn.disabled = !currentDoc || currentPage >= total;

    thumbsEl?.querySelectorAll('[data-pdf-thumb-page]').forEach((btn) => {
      const p = Number(btn.getAttribute('data-pdf-thumb-page'));
      const active = p === currentPage;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });
  }

  async function renderCurrentPage() {
    if (!currentDoc || !mainCanvas || !stageEl) return;
    const seq = ++renderSeq;

    try {
      const page = await currentDoc.getPage(currentPage);
      if (seq !== renderSeq) return;

      const unscaled = page.getViewport({ scale: 1, rotation });
      if (fitMode) {
        const availW = Math.max(260, stageEl.clientWidth - 40);
        zoomScale = Math.min(2.2, Math.max(0.55, availW / unscaled.width));
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: zoomScale * dpr, rotation });
      const cssW = Math.round(viewport.width / dpr);
      const cssH = Math.round(viewport.height / dpr);

      mainCanvas.width = Math.ceil(viewport.width);
      mainCanvas.height = Math.ceil(viewport.height);
      mainCanvas.style.width = `${cssW}px`;
      mainCanvas.style.height = `${cssH}px`;

      const ctx = mainCanvas.getContext('2d');
      if (!ctx) return;

      await page.render({ canvasContext: ctx, viewport }).promise;
      if (seq !== renderSeq) return;

      loaderEl?.classList.add('is-hidden');
      updateToolbarState();
    } catch {
      loaderEl?.classList.add('is-hidden');
    }
  }

  async function renderThumbnailRail(doc) {
    if (!thumbsEl) return;
    thumbsEl.innerHTML = '';

    if (!doc || doc.numPages <= 1) {
      thumbsEl.classList.add('is-hidden');
      return;
    }

    thumbsEl.classList.remove('is-hidden');
    const maxThumbs = Math.min(doc.numPages, 16);

    for (let p = 1; p <= maxThumbs; p += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pdf-rail-thumb ${p === currentPage ? 'is-active' : ''}`;
      btn.setAttribute('data-pdf-thumb-page', String(p));
      btn.setAttribute('aria-label', `Page ${p}`);
      btn.innerHTML = `<canvas class="pdf-rail-canvas"></canvas><span class="pdf-rail-num">${p}</span>`;
      thumbsEl.appendChild(btn);

      // Render asynchronously without blocking main page display
      doc
        .getPage(p)
        .then((page) => {
          const cv = btn.querySelector('canvas');
          if (!cv) return;
          const base = page.getViewport({ scale: 1 });
          const vp = page.getViewport({ scale: 96 / base.width });
          cv.width = Math.ceil(vp.width);
          cv.height = Math.ceil(vp.height);
          const ctx = cv.getContext('2d');
          if (ctx) page.render({ canvasContext: ctx, viewport: vp });
        })
        .catch(() => {});
    }
  }

  function showOfflineFallback(url, downloadName) {
    loaderEl?.classList.add('is-hidden');
    if (stageEl) stageEl.style.display = 'none';
    thumbsEl?.classList.add('is-hidden');
    if (fallbackEl) fallbackEl.classList.add('is-visible');
    if (fallbackOpen) fallbackOpen.href = url;
    if (fallbackDl) {
      fallbackDl.href = url;
      fallbackDl.setAttribute('download', downloadName);
    }
  }

  async function open(path, title, downloadName = '') {
    const safeDl = downloadName || path.split('/').pop() || 'document.pdf';
    currentUrl = path;
    currentDoc = null;
    currentPage = 1;
    zoomScale = 1.0;
    fitMode = true;
    rotation = 0;

    if (titleEl) titleEl.textContent = title || 'Document PDF';
    if (newTabLink) newTabLink.href = path;
    if (downloadLink) {
      downloadLink.href = path;
      downloadLink.setAttribute('download', safeDl);
    }

    if (fallbackEl) fallbackEl.classList.remove('is-visible');
    if (stageEl) stageEl.style.display = 'flex';
    loaderEl?.classList.remove('is-hidden');
    updateToolbarState();

    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    onLockScroll?.();
    modalEl.querySelector('.modal-close')?.focus();

    const doc = await getPdfDocument(path);
    if (!modalEl.classList.contains('is-open') || currentUrl !== path) return;

    if (!doc) {
      showOfflineFallback(path, safeDl);
      return;
    }

    currentDoc = doc;
    updateToolbarState();
    await renderCurrentPage();
    renderThumbnailRail(doc);
  }

  function close() {
    if (document.fullscreenElement === dialogEl) {
      document.exitFullscreen?.().catch(() => {});
    }
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
    currentDoc = null;
    renderSeq += 1;
    onUnlockScroll?.();
  }

  function isOpen() {
    return modalEl.classList.contains('is-open');
  }

  function goPage(next) {
    if (!currentDoc) return;
    const clamped = Math.max(1, Math.min(currentDoc.numPages, next));
    if (clamped !== currentPage) {
      currentPage = clamped;
      if (stageEl) stageEl.scrollTop = 0;
      renderCurrentPage();
    }
  }

  function changeZoom(delta) {
    if (!currentDoc) return;
    fitMode = false;
    zoomScale = Math.min(2.6, Math.max(0.5, Number((zoomScale + delta).toFixed(2))));
    renderCurrentPage();
  }

  prevBtn?.addEventListener('click', () => goPage(currentPage - 1));
  nextBtn?.addEventListener('click', () => goPage(currentPage + 1));
  zoomOutBtn?.addEventListener('click', () => changeZoom(-0.2));
  zoomInBtn?.addEventListener('click', () => changeZoom(0.2));
  fitBtn?.addEventListener('click', () => {
    if (!currentDoc) return;
    fitMode = true;
    renderCurrentPage();
  });
  rotateBtn?.addEventListener('click', () => {
    if (!currentDoc) return;
    rotation = (rotation + 90) % 360;
    renderCurrentPage();
  });
  fullscreenBtn?.addEventListener('click', () => {
    if (!dialogEl) return;
    if (document.fullscreenElement === dialogEl) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      dialogEl.requestFullscreen?.().catch(() => {});
    }
  });

  thumbsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pdf-thumb-page]');
    if (!btn) return;
    goPage(Number(btn.getAttribute('data-pdf-thumb-page')));
  });

  // Keyboard shortcuts while custom PDF viewer is open
  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      goPage(currentPage + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goPage(currentPage - 1);
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      changeZoom(0.2);
    } else if (e.key === '-') {
      e.preventDefault();
      changeZoom(-0.2);
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      rotation = (rotation + 90) % 360;
      renderCurrentPage();
    }
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (!isOpen() || !currentDoc || !fitMode) return;
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => renderCurrentPage(), 150);
  });

  return {
    open,
    close,
    isOpen,
    refreshLabels() {
      const lang = getLang();
      const t = I18N[lang].pdf;
      if (fitBtn) fitBtn.setAttribute('title', t.fitWidth);
      if (rotateBtn) rotateBtn.setAttribute('title', t.rotate);
      if (fullscreenBtn) fullscreenBtn.setAttribute('title', t.fullscreen);
    },
  };
}
