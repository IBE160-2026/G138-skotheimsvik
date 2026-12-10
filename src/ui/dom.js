/**
 * Small DOM helpers.
 *
 * Kept deliberately thin — all the logic worth testing lives in src/core/,
 * which is what NFR-14 requires.
 */

/**
 * Create an element.
 * @param {string} tag
 * @param {object} [attrs]
 * @param {Array|string} [children]
 */
export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);

  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'html') node.innerHTML = value;
    else if (key.startsWith('on') && typeof value === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (key === 'dataset') {
      Object.assign(node.dataset, value);
    } else {
      node.setAttribute(key, value === true ? '' : String(value));
    }
  }

  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child === null || child === undefined || child === false) continue;
    node.append(typeof child === 'string' || typeof child === 'number' ? String(child) : child);
  }

  return node;
}

/** Replace a container's contents. */
export function render(container, ...nodes) {
  container.replaceChildren(...nodes.flat(Infinity).filter(Boolean));
}

/** A labelled statistic block. The value may be a string or a node. */
export function stat(label, value, extraClass = '') {
  const valueNode = el('span', { class: `stat-value ${extraClass}`.trim() });
  if (value instanceof Node) valueNode.append(value);
  else valueNode.textContent = String(value);

  return el('div', { class: 'stat' }, [
    el('span', { class: 'stat-label', text: label }),
    valueNode,
  ]);
}

/** A difficulty badge, carrying the band name as text, not only colour. */
export function bandBadge(band, label) {
  return el('span', {
    class: `badge badge-band band-${band}`,
    text: label,
  });
}

/** Format milliseconds as a human duration. */
export function formatDuration(ms) {
  const totalSeconds = Math.round(ms / 1000);
  if (totalSeconds < 60) return `${totalSeconds}s`;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes < 60) return `${minutes}m ${seconds}s`;
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

/** Format a seconds countdown as m:ss. */
export function formatClock(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

/** Readable date in English, e.g. "Sun, 15 Nov 2026". */
export function formatDate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  });
}

let activeLightboxCleanup = null;

export function closeMediaLightbox() {
  if (typeof activeLightboxCleanup === 'function') {
    activeLightboxCleanup();
    activeLightboxCleanup = null;
  }
}

/**
 * Open a full-screen lightbox modal to display an enlarged image, flag, outline SVG, or map.
 * @param {{ title?: string, subtitle?: string, createContent: () => Node }} options
 */
export function openMediaLightbox({ title = 'Enlarged View', subtitle = '', createContent }) {
  if (typeof document === 'undefined' || !document.body || typeof createContent !== 'function') {
    return;
  }
  closeMediaLightbox();

  const previousFocus = document.activeElement;
  const contentNode = createContent();
  if (!contentNode) return;

  const closeBtn = el('button', {
    type: 'button',
    class: 'media-lightbox-close',
    'aria-label': 'Close enlarged view',
    text: '✕ Close',
    onClick: (e) => {
      e.stopPropagation();
      closeMediaLightbox();
    },
  });

  const modalCard = el(
    'div',
    {
      class: 'media-lightbox-card',
      onClick: (e) => e.stopPropagation(),
    },
    [
      el('div', { class: 'media-lightbox-header' }, [
        el('strong', { class: 'media-lightbox-title', text: title }),
        closeBtn,
      ]),
      el('div', { class: 'media-lightbox-stage' }, [contentNode]),
      subtitle
        ? el('p', { class: 'media-lightbox-subtitle muted small', text: subtitle })
        : null,
    ],
  );

  const backdrop = el(
    'div',
    {
      class: 'media-lightbox-backdrop',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': title,
      onClick: () => closeMediaLightbox(),
    },
    [modalCard],
  );

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeMediaLightbox();
    }
  };

  document.addEventListener('keydown', onKeyDown, true);
  document.body.append(backdrop);
  closeBtn.focus?.();

  activeLightboxCleanup = () => {
    document.removeEventListener('keydown', onKeyDown, true);
    backdrop.remove();
    const answerInput = document.querySelector('.answer-input');
    if (answerInput && typeof answerInput.focus === 'function') {
      answerInput.focus();
    } else if (previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus();
    }
  };
}

/**
 * Attach click-to-enlarge and keyboard-enlarge behaviour to any visual container.
 * @param {HTMLElement} targetEl
 * @param {{ title?: string, subtitle?: string, badgeText?: string, createContent: () => Node }} options
 */
export function makeZoomableMedia(
  targetEl,
  { title = 'Enlarged View', subtitle = '', badgeText = '🔍 Click to enlarge', createContent },
) {
  if (!targetEl || typeof createContent !== 'function') return targetEl;
  targetEl.classList.add('is-zoomable-media');
  targetEl.setAttribute('tabindex', '0');
  targetEl.setAttribute('role', 'button');
  targetEl.setAttribute('aria-label', `${title} — click or press Enter to enlarge`);
  targetEl.setAttribute('title', 'Click to view larger');

  const badge = el('span', {
    class: 'media-zoom-badge',
    'aria-hidden': 'true',
    text: badgeText,
  });
  targetEl.append(badge);

  targetEl.addEventListener('click', (e) => {
    e.stopPropagation();
    openMediaLightbox({ title, subtitle, createContent });
  });

  targetEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      openMediaLightbox({ title, subtitle, createContent });
    }
  });

  return targetEl;
}

