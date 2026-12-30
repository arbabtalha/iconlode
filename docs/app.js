(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const PAGE_SIZE = 120;
  const byId = (id) => document.getElementById(id);
  const elements = {
    hero: byId('hero'),
    grid: byId('catalog-grid'),
    search: byId('search'),
    category: byId('category'),
    sort: byId('sort'),
    resultCount: byId('result-count'),
    empty: byId('empty-state'),
    error: byId('catalog-error'),
    errorMessage: byId('catalog-error-message'),
    retry: byId('retry-load'),
    reset: byId('reset-filters'),
    loadMore: byId('load-more'),
    sample: byId('sample-icon'),
    dialog: byId('icon-dialog'),
    dialogClose: byId('dialog-close'),
    dialogImage: byId('dialog-image'),
    dialogTitle: byId('dialog-title'),
    dialogCategory: byId('dialog-category'),
    dialogDescription: byId('dialog-description'),
    dialogLicense: byId('dialog-license'),
    dialogSource: byId('dialog-source-label'),
    dialogBrand: byId('dialog-brand'),
    previewWarning: byId('preview-warning'),
    codeContent: byId('code-content'),
    codeFormatLabel: byId('code-format-label'),
    copyCode: byId('copy-code'),
    download: byId('download-icon'),
    dialogStatus: byId('dialog-status'),
    formatButtons: Array.from(document.querySelectorAll('[data-format]')),
    toast: byId('toast'),
    toastMessage: byId('toast-message'),
    toastDismiss: byId('toast-dismiss'),
  };

  const state = {
    icons: [],
    filtered: [],
    currentIcon: null,
    format: 'svg',
    returnFocus: null,
    downloadUrl: null,
    copyTimer: null,
    searchTimer: null,
    loadSequence: 0,
    dialogSequence: 0,
    previewSequence: 0,
    visibleCount: PAGE_SIZE,
    reducedMotion: false,
    heroVisible: true,
    hoverPaused: false,
    focusPaused: false,
    bundlePromises: new Map(),
  };

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  state.reducedMotion = motionPreference.matches;

  const LICENSE_LABELS = {
    'mit-feather': 'Feather — MIT',
    'mit-bootstrap': 'Bootstrap Icons — MIT',
    'cc-by-4.0-streamline': 'Streamline — CC BY 4.0',
    'svgl-third-party': 'svgl code — MIT; logo marks are third-party',
  };
  const FLAG_LABELS = {
    script: 'contains an upstream script',
    foreignobject: 'contains foreign content',
    image: 'contains an embedded image',
    'event-handler': 'contains an event handler',
    'external-href': 'contains an external reference',
    'missing-viewBox': 'has no root viewBox',
    'known-broken-scaling': 'has a known upstream scaling defect',
    'dangling-reference': 'has a known upstream dangling reference',
    'nested-svg': 'contains nested SVG markup',
    'white-artwork': 'contains white artwork intended for dark backgrounds',
  };

  function escapeAttribute(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('"', '&quot;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');
  }

  function pascalCase(value) {
    return value.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join('');
  }

  function addAccessibleLabel(svg, icon, react = false) {
    const label = escapeAttribute(`${icon.name} icon`);
    let result = svg.replace(/<svg\b/, `<svg${react ? ' {...props}' : ''} role="img" aria-label="${label}"`);
    if (react) {
      result = result
        .replaceAll('stroke-width=', 'strokeWidth=')
        .replaceAll('stroke-linecap=', 'strokeLinecap=')
        .replaceAll('stroke-linejoin=', 'strokeLinejoin=')
        .replaceAll('clip-path=', 'clipPath=')
        .replaceAll('fill-rule=', 'fillRule=')
        .replaceAll('clip-rule=', 'clipRule=');
    }
    return result;
  }

  function codeFor(icon, format) {
    if (!icon.svg) return '';
    if (format === 'svg') return icon.svg;
    if (format === 'html') return addAccessibleLabel(icon.svg, icon);
    const component = `${pascalCase(icon.id)}Icon`;
    const svg = addAccessibleLabel(icon.svg, icon, true);
    return `export function ${component}(props) {\n  return (\n    ${svg}\n  );\n}`;
  }

  function formatName(format) {
    return format === 'react' ? 'React' : format.toUpperCase();
  }

  function formatCount(value) {
    return Number(value).toLocaleString('en-US');
  }

  function showToast(message) {
    elements.toastMessage.textContent = message;
    if (elements.dialog.open) {
      elements.dialog.append(elements.toast);
      elements.toast.classList.add('toast-in-dialog');
    } else {
      document.body.append(elements.toast);
      elements.toast.classList.remove('toast-in-dialog');
    }
    elements.toast.hidden = false;
  }

  function hideToast() {
    elements.toast.hidden = true;
  }

  function setDialogStatus(message, tone = 'info') {
    elements.dialogStatus.textContent = message;
    if (tone === 'info') delete elements.dialogStatus.dataset.tone;
    else elements.dialogStatus.dataset.tone = tone;
  }

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function svgDataUri(svg) {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function populateCategories() {
    const selected = elements.category.value;
    const categories = [...new Set(state.icons.flatMap((icon) => icon.categories))]
      .sort((a, b) => a.localeCompare(b));
    elements.category.replaceChildren();
    const all = makeElement('option', '', 'All categories');
    all.value = 'all';
    elements.category.append(all);
    categories.forEach((category) => {
      const option = makeElement('option', '', category);
      option.value = category;
      elements.category.append(option);
    });
    elements.category.value = categories.includes(selected) ? selected : 'all';
  }

  function filteredIcons() {
    const query = elements.search.value.trim().toLowerCase();
    const category = elements.category.value;
    const sort = elements.sort.value;
    const matches = state.icons.filter((icon) => {
      const haystack = [icon.id, icon.name, icon.family, icon.set, icon.source, ...icon.categories, ...icon.tags]
        .join(' ').toLowerCase();
      return (!query || haystack.includes(query))
        && (category === 'all' || icon.categories.includes(category));
    });
    return matches.sort((a, b) => {
      if (sort === 'name-desc') return b.name.localeCompare(a.name) || a.id.localeCompare(b.id);
      if (sort === 'category') {
        return (a.categories[0] || '').localeCompare(b.categories[0] || '')
          || a.name.localeCompare(b.name) || a.id.localeCompare(b.id);
      }
      return a.name.localeCompare(b.name) || a.id.localeCompare(b.id);
    });
  }

  function resetAndRender() {
    state.visibleCount = PAGE_SIZE;
    renderCatalog();
  }

  async function loadSvg(icon) {
    if (typeof icon.svg === 'string') return icon.svg;
    if (!state.bundlePromises.has(icon.bundle)) {
      const promise = (async () => {
        const response = await fetch(`./data/svg/${icon.bundle}.json`, { cache: 'no-cache' });
        if (!response.ok) throw new Error(`SVG bundle request returned ${response.status}`);
        const bundle = await response.json();
        if (!bundle || typeof bundle !== 'object' || Array.isArray(bundle)) {
          throw new Error('SVG bundle has an invalid shape');
        }
        return bundle;
      })();
      state.bundlePromises.set(icon.bundle, promise);
      promise.catch(() => {
        if (state.bundlePromises.get(icon.bundle) === promise) state.bundlePromises.delete(icon.bundle);
      });
    }
    const bundle = await state.bundlePromises.get(icon.bundle);
    const svg = bundle[icon.id];
    if (typeof svg !== 'string') throw new Error(`SVG source is missing for ${icon.id}`);
    icon.svg = svg;
    return svg;
  }

  function queueCardPreviews(icons) {
    const sequence = ++state.previewSequence;
    const queue = icons.filter((icon) => icon.previewable);
    let cursor = 0;
    async function worker() {
      while (cursor < queue.length) {
        const icon = queue[cursor++];
        try {
          const svg = await loadSvg(icon);
          if (sequence !== state.previewSequence) return;
          const card = Array.from(elements.grid.children)
            .find((element) => element.dataset.iconId === icon.id);
          const image = card && card.querySelector('img');
          if (image) {
            image.src = svgDataUri(svg);
            image.dataset.invert = String(icon.invertPreview);
          }
        } catch {
          // The local placeholder remains if a bundle is unavailable.
        }
      }
    }
    const workers = Array.from({ length: Math.min(4, queue.length) }, () => worker());
    void Promise.all(workers).catch(() => {});
  }

  function renderCatalog() {
    state.filtered = filteredIcons();
    const count = state.filtered.length;
    const visible = state.filtered.slice(0, state.visibleCount);
    let summary = count === state.icons.length
      ? `${formatCount(count)} icons and logos in the collection`
      : `${formatCount(count)} of ${formatCount(state.icons.length)} icons and logos`;
    if (visible.length < count) summary += ` · showing ${formatCount(visible.length)}`;
    elements.resultCount.textContent = summary;
    elements.empty.hidden = count !== 0;
    elements.grid.hidden = count === 0;
    elements.grid.setAttribute('aria-busy', 'false');
    elements.loadMore.hidden = count === 0 || visible.length >= count;
    elements.loadMore.textContent = `Load more (${formatCount(Math.max(0, count - visible.length))} remaining)`;
    elements.grid.replaceChildren();

    const fragment = document.createDocumentFragment();
    visible.forEach((icon) => {
      const button = makeElement('button', 'icon-card');
      button.type = 'button';
      button.dataset.iconId = icon.id;
      button.dataset.review = String(!icon.previewable);
      button.setAttribute('aria-label', `Inspect ${icon.name} icon`);
      const image = makeElement('img');
      image.src = 'icons/feather/layers.svg';
      image.width = 48;
      image.height = 48;
      image.alt = '';
      image.loading = 'lazy';
      const text = makeElement('span');
      const category = icon.previewable ? icon.categories[0] : `${icon.categories[0]} · review`;
      text.append(
        makeElement('span', 'icon-card-name', icon.name),
        makeElement('span', 'icon-card-category', category),
      );
      button.append(image, text);
      fragment.append(button);
    });
    elements.grid.append(fragment);
    queueCardPreviews(visible);
  }

  async function loadIcons() {
    const sequence = ++state.loadSequence;
    elements.grid.setAttribute('aria-busy', 'true');
    elements.resultCount.textContent = 'Loading the collection…';
    elements.error.hidden = true;
    elements.empty.hidden = true;
    elements.loadMore.hidden = true;
    try {
      const response = await fetch('./data/icons.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error(`Manifest request returned ${response.status}`);
      const payload = await response.json();
      if (!payload || payload.version !== 1 || !Array.isArray(payload.fields) || !Array.isArray(payload.icons)) {
        throw new Error('Manifest has an invalid shape');
      }
      const fields = payload.fields;
      const required = ['id', 'name', 'family', 'set', 'categories', 'tags', 'source', 'bundle', 'license', 'flags', 'previewable'];
      if (!required.every((field) => fields.includes(field))) throw new Error('Manifest is missing required fields');
      const icons = payload.icons.map((row) => {
        if (!Array.isArray(row) || row.length !== fields.length) throw new Error('Manifest row has an invalid shape');
        const icon = Object.fromEntries(fields.map((field, index) => [field, row[index]]));
        if (typeof icon.id !== 'string' || typeof icon.name !== 'string' || typeof icon.bundle !== 'string'
          || !Array.isArray(icon.categories) || !Array.isArray(icon.tags) || !Array.isArray(icon.flags)
          || typeof icon.previewable !== 'boolean') {
          throw new Error('Manifest contains an invalid icon');
        }
        return icon;
      });
      if (icons.length === 0 || new Set(icons.map((icon) => icon.id)).size !== icons.length) {
        throw new Error('Manifest is empty or contains duplicate IDs');
      }
      if (sequence !== state.loadSequence) return;
      state.icons = icons;
      state.visibleCount = PAGE_SIZE;
      state.bundlePromises.clear();
      populateCategories();
      elements.error.hidden = true;
      renderCatalog();
    } catch (error) {
      if (sequence !== state.loadSequence) return;
      state.icons = [];
      state.filtered = [];
      elements.grid.replaceChildren();
      elements.grid.setAttribute('aria-busy', 'false');
      elements.grid.hidden = true;
      elements.loadMore.hidden = true;
      elements.resultCount.textContent = 'Collection unavailable';
      elements.errorMessage.textContent = 'The local icon manifest could not be loaded. Check your connection and try again.';
      elements.error.hidden = false;
      console.warn('Iconlode catalog could not load:', error.message);
    }
  }

  function updateCode() {
    const icon = state.currentIcon;
    if (!icon) return;
    elements.codeContent.textContent = icon.svg ? codeFor(icon, state.format) : 'Loading SVG…';
    elements.codeFormatLabel.textContent = `${formatName(state.format)} markup`;
    elements.copyCode.textContent = `Copy ${formatName(state.format)}`;
    elements.copyCode.disabled = !icon.svg;
    delete elements.copyCode.dataset.state;
    elements.formatButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.format === state.format));
    });
  }

  function revokeDownload() {
    if (state.downloadUrl) {
      URL.revokeObjectURL(state.downloadUrl);
      state.downloadUrl = null;
    }
  }

  function prepareDownload(icon) {
    revokeDownload();
    if (!icon.svg) {
      elements.download.href = '#';
      elements.download.setAttribute('aria-disabled', 'true');
      return;
    }
    try {
      const blob = new Blob([icon.svg], { type: 'image/svg+xml' });
      state.downloadUrl = URL.createObjectURL(blob);
      elements.download.href = state.downloadUrl;
    } catch (error) {
      elements.download.href = icon.source;
      console.warn('Blob download unavailable, using the source path:', error.message);
    }
    elements.download.download = `${icon.id}.svg`;
    elements.download.removeAttribute('aria-disabled');
  }

  function reviewMessage(icon) {
    if (!icon.flags.length) return '';
    const descriptions = icon.flags.map((flag) => FLAG_LABELS[flag] || flag);
    const prefix = icon.previewable ? 'Upstream notice' : 'Review required — preview unavailable';
    return `${prefix}: ${descriptions.join('; ')}. The original SVG source is preserved below.`;
  }

  async function openIcon(id, trigger) {
    const icon = state.icons.find((entry) => entry.id === id);
    if (!icon) {
      showToast('That icon is not available. Try another icon.');
      return;
    }
    const sequence = ++state.dialogSequence;
    state.currentIcon = icon;
    state.format = 'svg';
    state.returnFocus = trigger || document.activeElement;
    elements.dialogTitle.textContent = icon.name;
    elements.dialogCategory.textContent = icon.categories.join(' · ');
    elements.dialogDescription.textContent = `A ${icon.family.replaceAll('-', ' ')} asset from the iconlode repository.`;
    elements.dialogLicense.textContent = `License: ${LICENSE_LABELS[icon.license] || icon.license}`;
    elements.dialogSource.textContent = `Source: ${icon.source}`;
    if (icon.brandUrl) {
      elements.dialogBrand.href = icon.brandUrl;
      elements.dialogBrand.hidden = false;
    } else {
      elements.dialogBrand.hidden = true;
      elements.dialogBrand.removeAttribute('href');
    }
    elements.previewWarning.hidden = true;
    elements.previewWarning.textContent = '';
    elements.dialogImage.hidden = !icon.previewable;
    if (icon.previewable) {
      elements.dialogImage.src = 'icons/feather/layers.svg';
      elements.dialogImage.dataset.invert = 'true';
      elements.dialogImage.alt = `${icon.name} preview`;
    } else {
      elements.dialogImage.removeAttribute('src');
      elements.dialogImage.alt = 'Preview unavailable for this upstream SVG';
    }
    elements.codeContent.textContent = 'Loading SVG…';
    elements.copyCode.disabled = true;
    elements.download.href = '#';
    elements.download.setAttribute('aria-disabled', 'true');
    setDialogStatus('Loading SVG…');
    if (!elements.dialog.open) elements.dialog.showModal();
    syncMotion();
    window.requestAnimationFrame(() => elements.dialogClose.focus());

    try {
      const svg = await loadSvg(icon);
      if (sequence !== state.dialogSequence || state.currentIcon !== icon) return;
      updateCode();
      prepareDownload(icon);
      if (icon.previewable) {
        elements.dialogImage.src = svgDataUri(svg);
        elements.dialogImage.dataset.invert = String(icon.invertPreview);
        elements.dialogImage.hidden = false;
      }
      const warning = reviewMessage(icon);
      if (warning) {
        elements.previewWarning.textContent = warning;
        elements.previewWarning.hidden = false;
        setDialogStatus(warning, icon.previewable ? 'warning' : 'error');
      } else {
        setDialogStatus('');
      }
      window.requestAnimationFrame(() => elements.copyCode.focus());
    } catch (error) {
      if (sequence !== state.dialogSequence || state.currentIcon !== icon) return;
      setDialogStatus('The SVG could not be loaded. Try again or use the source repository.', 'error');
      console.warn('Icon preview could not load:', error.message);
    }
  }

  function closeDialog() {
    if (elements.dialog.open) elements.dialog.close();
  }

  async function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.append(textarea);
    textarea.select();
    const copied = document.execCommand && document.execCommand('copy');
    textarea.remove();
    if (!copied) throw new Error('Clipboard fallback was denied');
  }

  async function copyCurrentCode() {
    const icon = state.currentIcon;
    if (!icon || !icon.svg) return;
    const text = codeFor(icon, state.format);
    window.clearTimeout(state.copyTimer);
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else await fallbackCopy(text);
      elements.copyCode.dataset.state = 'copied';
      elements.copyCode.textContent = 'Copied';
      setDialogStatus(`${formatName(state.format)} copied to the clipboard.`);
      state.copyTimer = window.setTimeout(() => {
        delete elements.copyCode.dataset.state;
        elements.copyCode.textContent = `Copy ${formatName(state.format)}`;
      }, 2500);
    } catch (error) {
      setDialogStatus('Clipboard access was denied. Select the code and copy it manually.', 'error');
      showToast('Clipboard access was denied. Select the code and copy it manually.');
      console.warn('Clipboard write failed:', error.message);
    }
  }

  function syncMotion() {
    const running = state.heroVisible && !state.hoverPaused && !state.focusPaused
      && !state.reducedMotion && !document.hidden && !elements.dialog.open;
    elements.hero.classList.toggle('is-running', running);
  }

  function animateFeatured(button) {
    if (state.reducedMotion) return;
    button.classList.remove('is-flipped', 'is-rotated');
    void button.offsetWidth;
    button.classList.add(button.dataset.featured === 'code' ? 'is-rotated' : 'is-flipped');
    window.setTimeout(() => button.classList.remove('is-flipped', 'is-rotated'), 500);
  }

  elements.grid.addEventListener('click', (event) => {
    const card = event.target.closest('[data-icon-id]');
    if (card) openIcon(card.dataset.iconId, card);
  });
  elements.search.addEventListener('input', () => {
    window.clearTimeout(state.searchTimer);
    state.searchTimer = window.setTimeout(resetAndRender, 250);
  });
  elements.search.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && elements.search.value) {
      elements.search.value = '';
      resetAndRender();
    }
  });
  elements.category.addEventListener('change', resetAndRender);
  elements.sort.addEventListener('change', resetAndRender);
  elements.reset.addEventListener('click', () => {
    elements.search.value = '';
    elements.category.value = 'all';
    elements.sort.value = 'name-asc';
    resetAndRender();
    elements.search.focus();
  });
  elements.loadMore.addEventListener('click', () => {
    state.visibleCount += PAGE_SIZE;
    renderCatalog();
  });
  elements.retry.addEventListener('click', loadIcons);
  elements.sample.addEventListener('click', () => openIcon('layers', elements.sample));
  elements.dialogClose.addEventListener('click', closeDialog);
  elements.copyCode.addEventListener('click', copyCurrentCode);
  elements.download.addEventListener('click', (event) => {
    if (!state.currentIcon || !state.currentIcon.svg) event.preventDefault();
  });
  elements.formatButtons.forEach((button) => {
    button.addEventListener('click', () => {
      state.format = button.dataset.format;
      updateCode();
      setDialogStatus(`Showing ${formatName(state.format)} markup.`);
    });
  });
  elements.dialog.addEventListener('click', (event) => {
    if (event.target !== elements.dialog) return;
    const bounds = elements.dialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) closeDialog();
  });
  elements.dialog.addEventListener('close', () => {
    state.dialogSequence += 1;
    window.clearTimeout(state.copyTimer);
    document.body.append(elements.toast);
    elements.toast.classList.remove('toast-in-dialog');
    revokeDownload();
    if (state.returnFocus && state.returnFocus.isConnected) state.returnFocus.focus();
    state.currentIcon = null;
    syncMotion();
  });
  elements.dialogImage.addEventListener('error', () => {
    if (state.currentIcon && state.currentIcon.previewable) {
      setDialogStatus('The preview could not load. The source file is still available below.', 'error');
    }
  });
  elements.toastDismiss.addEventListener('click', hideToast);

  document.querySelectorAll('[data-featured]').forEach((button) => {
    button.addEventListener('click', () => {
      animateFeatured(button);
      openIcon(button.dataset.featured, button);
    });
  });

  motionPreference.addEventListener('change', (event) => {
    state.reducedMotion = event.matches;
    syncMotion();
  });
  document.addEventListener('visibilitychange', syncMotion);
  elements.hero.addEventListener('pointerenter', () => {
    state.hoverPaused = true;
    syncMotion();
  });
  elements.hero.addEventListener('pointerleave', () => {
    state.hoverPaused = false;
    syncMotion();
  });
  elements.hero.addEventListener('focusin', () => {
    state.focusPaused = true;
    syncMotion();
  });
  elements.hero.addEventListener('focusout', (event) => {
    if (!elements.hero.contains(event.relatedTarget)) {
      state.focusPaused = false;
      syncMotion();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !elements.dialog.open && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      event.preventDefault();
      elements.search.focus();
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      state.heroVisible = entries[0].isIntersecting;
      syncMotion();
    }, { threshold: 0.05 });
    observer.observe(elements.hero);
  }

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((error) => {
        console.warn('Offline support could not be registered:', error.message);
      });
    });
  }

  syncMotion();
  loadIcons();
})();
