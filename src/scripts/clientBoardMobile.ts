type BoardViewMode = 'cards' | 'canvas';

const VIEW_MODE_STORAGE_KEY = 'hss-client-board-view';
const PHONE_BREAKPOINT = 768;
const DESKTOP_BREAKPOINT = 1024;

const MOBILE_BOARD_CSS = `
/* Hide local-only comment controls — feedback is sent via the header's Send Feedback button */
.tc-controls .tc-comment,
.tc-controls .tc-caret,
.tc-controls .tc-sep:has(+ .tc-comment),
neueface-annotate {
  display: none !important;
}

/* Touch-friendly controls for tablet & mobile */
@media (max-width: 1023px), (pointer: coarse) {
  .tc-controls {
    gap: 2px;
    padding: 4px;
    border-radius: 10px;
    bottom: calc(14px + env(safe-area-inset-bottom, 0px));
    box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.1), 0 8px 24px -4px rgba(15, 23, 42, 0.16);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }
  .tc-controls button {
    min-width: 34px;
    height: 34px;
    padding: 0 8px;
    border-radius: 7px;
    font-size: 12px;
    line-height: 34px;
    cursor: pointer;
  }
  .tc-controls .tc-zoom {
    min-width: 44px;
    padding: 0 4px;
  }
  .tc-controls .tc-caret {
    min-width: 24px;
    width: 24px;
  }
  .tc-controls .tc-sep {
    height: 18px;
    margin: 0 3px;
  }
  .tc-controls .hss-cards-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 0 10px;
    font-weight: 600;
  }
}

@media (max-width: 767px) {
  .tc-controls {
    left: 50%;
    right: auto;
    transform: translateX(-50%);
    max-width: calc(100vw - 20px);
  }
  .tc-controls button[aria-label="Reset view"] {
    display: none;
  }
}

/* Hide Cards toggle inside .tc-controls on desktop (>= 1024px) */
@media (min-width: 1024px) {
  .tc-controls .hss-cards-btn,
  .tc-controls .hss-cards-sep {
    display: none !important;
  }
  .hss-mode-dock {
    display: none !important;
  }
}

/* Mobile / Tablet Vertical Cards Feed Mode (single bounded scroll container on body for iOS Safari iframe compatibility) */
html:has(body.tc-mobile-stack) {
  height: 100% !important;
  overflow: hidden !important;
}

body.tc-mobile-stack {
  height: 100% !important;
  overflow-x: hidden !important;
  overflow-y: auto !important;
  overscroll-behavior-y: contain !important;
  -webkit-overflow-scrolling: touch !important;
  touch-action: pan-y !important;
}

body.tc-mobile-stack .tc-viewport {
  position: static !important;
  inset: auto !important;
  height: auto !important;
  overflow: visible !important;
  touch-action: pan-y !important;
  padding: 16px 14px calc(92px + env(safe-area-inset-bottom, 0px));
  box-sizing: border-box;
}

body.tc-mobile-stack .tc-world {
  position: relative !important;
  left: auto !important;
  top: auto !important;
  transform: none !important;
  --inv: 1 !important;
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
}

body.tc-mobile-stack .tc-item {
  position: relative !important;
  left: auto !important;
  top: auto !important;
  transform: none !important;
  width: 100%;
}

body.tc-mobile-stack .tc-bar {
  position: relative !important;
  left: auto !important;
  bottom: auto !important;
  transform: none !important;
  max-width: 100% !important;
  height: auto !important;
  margin-bottom: 8px;
  padding: 0 2px;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 500;
  white-space: normal;
}

body.tc-mobile-stack .tc-bar .tc-name {
  margin-left: 0;
  padding: 2px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

body.tc-mobile-stack .tc-bar .tc-handle {
  display: none !important;
}

body.tc-mobile-stack .tc-frame {
  border-radius: 6px;
  box-shadow: 0 0 0 1px var(--canvas-line, rgba(0, 0, 0, 0.1)), 0 6px 20px -6px rgba(0, 0, 0, 0.08);
}

body.tc-mobile-stack .tc-controls {
  display: none !important;
}

/* Floating Bottom Mode Dock (shown only in Cards mode on mobile/tablet) */
.hss-mode-dock {
  position: fixed;
  left: 50%;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  z-index: 30;
  display: none;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.1), 0 10px 26px -6px rgba(15, 23, 42, 0.22);
  font: 500 12.5px/1 Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

body.tc-mobile-stack .hss-mode-dock {
  display: inline-flex;
}

.hss-mode-dock button {
  all: unset;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 14px;
  border-radius: 9999px;
  color: #475569;
  font-weight: 500;
  transition: background-color 150ms ease, color 150ms ease;
  white-space: nowrap;
}

.hss-mode-dock button[aria-pressed="true"] {
  background: #0B0F19;
  color: #ffffff;
  font-weight: 600;
}

.hss-mode-dock button:focus-visible {
  outline: 2px solid #0B0F19;
  outline-offset: 2px;
}
`;

function getPreferredViewMode(): BoardViewMode {
  if (window.innerWidth >= DESKTOP_BREAKPOINT) {
    return 'canvas';
  }
  try {
    const saved = sessionStorage.getItem(VIEW_MODE_STORAGE_KEY);
    if (saved === 'cards' || saved === 'canvas') {
      return saved;
    }
  } catch {
    // Ignore storage access failures in private browsing modes
  }
  return window.innerWidth < PHONE_BREAKPOINT ? 'cards' : 'canvas';
}

function savePreferredViewMode(mode: BoardViewMode) {
  try {
    sessionStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
  } catch {
    // Ignore storage access failures
  }
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest('input, textarea, select, button, a, summary, [contenteditable="true"]'));
}

function enhanceBoardDocument(doc: Document, win: Window) {
  if (doc.documentElement.dataset.hssMobileEnhanced === '1') {
    return;
  }

  const viewport = doc.querySelector<HTMLElement>('.tc-viewport');
  const world = doc.querySelector<HTMLElement>('.tc-world');
  const controls = doc.querySelector<HTMLElement>('.tc-controls');
  if (!viewport || !world || !controls) {
    return;
  }

  doc.documentElement.dataset.hssMobileEnhanced = '1';

  // 1. Inject mobile, touch, and UI cleanup CSS + disable iOS auto-telephone detection
  const style = doc.createElement('style');
  style.id = 'hss-mobile-enhancements';
  style.textContent = MOBILE_BOARD_CSS;
  doc.head.appendChild(style);

  if (!doc.querySelector('meta[name="format-detection"]')) {
    const fmt = doc.createElement('meta');
    fmt.name = 'format-detection';
    fmt.content = 'telephone=no';
    doc.head.appendChild(fmt);
  }

  // 1b. Remove local-only comment controls & tear down annotate.js listeners completely
  const commentBtn = controls.querySelector<HTMLElement>('.tc-comment');
  const commentPrev = commentBtn?.previousElementSibling;
  if (commentPrev?.classList.contains('tc-sep')) {
    commentPrev.remove();
  }
  commentBtn?.remove();
  controls.querySelector<HTMLElement>('.tc-caret')?.remove();

  const teardownAnnotate = () => {
    try {
      win.sessionStorage.removeItem('taste-comment');
      const annotateApi = (win as Window & { annotate?: { destroy?: () => void; disable?: () => void } }).annotate;
      if (annotateApi?.destroy) {
        annotateApi.destroy();
        return true;
      }
      annotateApi?.disable?.();
    } catch {
      // Ignore storage or annotate access failures
    }
    return false;
  };

  if (!teardownAnnotate()) {
    // annotate.js loads asynchronously via a Blob <script>; retry briefly until it initializes
    let attempts = 0;
    const poll = win.setInterval(() => {
      attempts += 1;
      if (teardownAnnotate() || attempts >= 20) {
        win.clearInterval(poll);
      }
    }, 100);
    win.addEventListener('pagehide', () => win.clearInterval(poll), { once: true });
  }

  const frames = Array.from(doc.querySelectorAll<HTMLElement>('.tc-frame'));

  // 2. Scale cards cleanly to fit viewport width while in Cards mode
  const layoutCards = () => {
    if (!doc.body.classList.contains('tc-mobile-stack')) return;
    const availWidth = Math.max(240, Math.min(680, doc.documentElement.clientWidth - 28));

    for (const frame of frames) {
      const rawWidth = parseFloat(frame.style.width) || frame.offsetWidth || 640;
      const scale = Math.min(1, availWidth / rawWidth);
      const rawHeight = frame.offsetHeight;

      const nextTransform = scale < 1 ? `scale(${scale})` : '';
      const nextMargin = scale < 1 ? `${Math.round((rawHeight * scale - rawHeight) * 10) / 10}px` : '';

      if (frame.style.transform !== nextTransform) {
        frame.style.transform = nextTransform;
      }
      if (frame.style.transformOrigin !== 'top left') {
        frame.style.transformOrigin = 'top left';
      }
      if (frame.style.marginBottom !== nextMargin) {
        frame.style.marginBottom = nextMargin;
      }
    }
  };

  const clearCardLayout = () => {
    for (const frame of frames) {
      frame.style.transform = '';
      frame.style.transformOrigin = '';
      frame.style.marginBottom = '';
    }
  };

  // 3. Build floating mode dock (visible in Cards mode on mobile/tablet)
  const dock = doc.createElement('div');
  dock.className = 'hss-mode-dock';
  dock.setAttribute('role', 'group');
  dock.setAttribute('aria-label', 'Board view mode');
  dock.dataset.annotateUi = '';

  const dockCardsBtn = doc.createElement('button');
  dockCardsBtn.type = 'button';
  dockCardsBtn.textContent = 'Cards';
  dockCardsBtn.setAttribute('aria-pressed', 'true');

  const dockCanvasBtn = doc.createElement('button');
  dockCanvasBtn.type = 'button';
  dockCanvasBtn.textContent = 'Canvas';
  dockCanvasBtn.setAttribute('aria-pressed', 'false');

  dock.append(dockCardsBtn, dockCanvasBtn);
  doc.body.appendChild(dock);

  // 4. Add a compact "Cards" toggle button to the left of .tc-controls (visible in Canvas mode on <1024px)
  const cardsToggleBtn = doc.createElement('button');
  cardsToggleBtn.type = 'button';
  cardsToggleBtn.className = 'hss-cards-btn';
  cardsToggleBtn.setAttribute('aria-label', 'Switch to vertical cards view');
  cardsToggleBtn.title = 'Cards view';
  cardsToggleBtn.innerHTML =
    '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2" width="11" height="4.5" rx="1"/><rect x="2.5" y="9.5" width="11" height="4.5" rx="1"/></svg><span>Cards</span>';

  const cardsSep = doc.createElement('span');
  cardsSep.className = 'tc-sep hss-cards-sep';

  controls.prepend(cardsToggleBtn, cardsSep);

  // 5. Mode switching logic
  const triggerFit = () => {
    const fitBtn = controls.querySelector<HTMLButtonElement>('button[aria-label="Fit all items"]');
    fitBtn?.click();
  };

  const applyViewMode = (mode: BoardViewMode, persist: boolean) => {
    const effectiveMode: BoardViewMode = window.innerWidth >= DESKTOP_BREAKPOINT ? 'canvas' : mode;
    const isCards = effectiveMode === 'cards';

    doc.body.classList.toggle('tc-mobile-stack', isCards);
    dockCardsBtn.setAttribute('aria-pressed', String(isCards));
    dockCanvasBtn.setAttribute('aria-pressed', String(!isCards));

    if (persist) {
      savePreferredViewMode(effectiveMode);
    }

    if (isCards) {
      doc.body.scrollTop = 0;
      win.scrollTo(0, 0);
      win.requestAnimationFrame(() => layoutCards());
    } else {
      doc.body.scrollTop = 0;
      win.scrollTo(0, 0);
      clearCardLayout();
      win.requestAnimationFrame(() => triggerFit());
    }
  };

  dockCardsBtn.addEventListener('click', () => applyViewMode('cards', true));
  dockCanvasBtn.addEventListener('click', () => applyViewMode('canvas', true));
  cardsToggleBtn.addEventListener('click', () => applyViewMode('cards', true));

  // Keep card scales crisp as webfonts load or window resizes (using iframe's own ResizeObserver, disconnected on unload)
  let observerRaf = 0;
  const IframeResizeObserver = (win as Window & typeof globalThis).ResizeObserver ?? ResizeObserver;
  const frameResizeObserver = new IframeResizeObserver(() => {
    if (!doc.body.classList.contains('tc-mobile-stack') || observerRaf) return;
    observerRaf = win.requestAnimationFrame(() => {
      observerRaf = 0;
      layoutCards();
    });
  });
  for (const frame of frames) {
    frameResizeObserver.observe(frame);
  }
  win.addEventListener('pagehide', () => frameResizeObserver.disconnect(), { once: true });

  // While in vertical Cards mode, stop Taste Canvas's canvas pan/wheel/keyboard handlers
  // so native vertical scrolling works smoothly on iOS Safari, Android, trackpad, mouse wheel, and keyboard
  win.addEventListener(
    'wheel',
    (e: WheelEvent) => {
      if (doc.body.classList.contains('tc-mobile-stack')) {
        e.stopPropagation();
      }
    },
    { capture: true, passive: true }
  );

  win.addEventListener(
    'pointermove',
    (e: PointerEvent) => {
      if (doc.body.classList.contains('tc-mobile-stack')) {
        e.stopPropagation();
      }
    },
    { capture: true, passive: true }
  );

  win.addEventListener(
    'keydown',
    (e: KeyboardEvent) => {
      if (
        doc.body.classList.contains('tc-mobile-stack') &&
        (e.code === 'Space' || e.key.startsWith('Arrow') || e.key === 'PageDown' || e.key === 'PageUp') &&
        !isInteractiveTarget(e.target)
      ) {
        e.stopPropagation();
      }
    },
    true
  );

  doc.addEventListener(
    'pointerdown',
    (e: PointerEvent) => {
      if (!doc.body.classList.contains('tc-mobile-stack')) return;
      const target = e.target instanceof Element ? e.target : null;
      if (target && (target === viewport || target === world || target.classList.contains('tc-item'))) {
        e.stopPropagation();
      }
    },
    true
  );

  let resizeRaf = 0;
  win.addEventListener('resize', () => {
    if (resizeRaf) return;
    resizeRaf = win.requestAnimationFrame(() => {
      resizeRaf = 0;
      if (window.innerWidth >= DESKTOP_BREAKPOINT) {
        if (doc.body.classList.contains('tc-mobile-stack')) {
          applyViewMode('canvas', false);
        }
      } else if (doc.body.classList.contains('tc-mobile-stack')) {
        layoutCards();
      }
    });
  });

  // Re-run card scaling once web fonts finish loading
  doc.fonts?.ready?.then(() => {
    if (doc.body.classList.contains('tc-mobile-stack')) {
      layoutCards();
    }
  });

  // 6. Enable smooth 1-finger touch pan anywhere inside cards in Canvas mode (iOS Safari + Android)
  //    (native board.html only 1-finger pans on empty space around cards; this delegates
  //    to board.html's native wheel-pan handler while yielding immediately to 2-finger pinch-zoom)
  let touchDrag: { x: number; y: number; active: boolean } = { x: 0, y: 0, active: false };

  viewport.addEventListener(
    'touchstart',
    (e: TouchEvent) => {
      if (doc.body.classList.contains('tc-mobile-stack') || e.touches.length !== 1) {
        touchDrag.active = false;
        return;
      }
      const target = e.target instanceof Element ? e.target : null;
      const inCard = Boolean(target?.closest('.tc-frame')) && !isInteractiveTarget(target);
      if (!inCard) {
        touchDrag.active = false;
        return;
      }
      const t = e.touches[0];
      touchDrag = { x: t.clientX, y: t.clientY, active: true };
    },
    { capture: true, passive: true }
  );

  viewport.addEventListener(
    'touchmove',
    (e: TouchEvent) => {
      if (doc.body.classList.contains('tc-mobile-stack') || !touchDrag.active) return;
      if (e.touches.length !== 1) {
        touchDrag.active = false;
        return;
      }
      const t = e.touches[0];
      const dx = t.clientX - touchDrag.x;
      const dy = t.clientY - touchDrag.y;
      touchDrag.x = t.clientX;
      touchDrag.y = t.clientY;

      e.preventDefault();
      const IframeWheelEvent = (win as Window & typeof globalThis).WheelEvent ?? WheelEvent;
      viewport.dispatchEvent(
        new IframeWheelEvent('wheel', {
          deltaX: -dx,
          deltaY: -dy,
          bubbles: false,
          cancelable: true,
        })
      );
    },
    { capture: true, passive: false }
  );

  const endTouchDrag = (e: TouchEvent) => {
    if (e.touches.length !== 1) {
      touchDrag.active = false;
    }
  };
  viewport.addEventListener('touchend', endTouchDrag, { capture: true, passive: true });
  viewport.addEventListener('touchcancel', endTouchDrag, { capture: true, passive: true });

  // 7. Apply initial view mode (Cards on phones < 768px, Canvas on tablet/desktop)
  applyViewMode(getPreferredViewMode(), false);
}

export function attachMobileBoardSupport(iframe: HTMLIFrameElement) {
  const tryEnhance = () => {
    try {
      const doc = iframe.contentDocument;
      const win = iframe.contentWindow;
      if (!doc || !win) return;

      if (doc.querySelector('.tc-viewport')) {
        enhanceBoardDocument(doc, win);
      } else {
        win.requestAnimationFrame(() => {
          if (doc.querySelector('.tc-viewport')) {
            enhanceBoardDocument(doc, win);
          }
        });
      }
    } catch {
      // Cross-origin iframe guard (same-origin boards always succeed)
    }
  };

  iframe.addEventListener('load', tryEnhance);

  if (iframe.contentDocument?.readyState === 'complete') {
    tryEnhance();
  }
}
