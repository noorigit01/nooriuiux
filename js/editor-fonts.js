(function () {
  if (window.__editorFontsInit) return;
  window.__editorFontsInit = true;

  const STORAGE_KEY = 'editor_global_font';
  const baseFonts = [
    { name: 'TemplateDefault', label: 'فونت قالب (بدون تغییر)', stack: 'inherit' },
    {
      name: 'Vazirmatn',
      label: 'Vazirmatn (CDN)',
      files: [
        {
          src: 'https://cdn.jsdelivr.net/npm/vazirmatn@33.003/dist/webfonts/Vazirmatn-VariableFont_wght.woff2',
          format: 'woff2',
          weight: '100 900'
        }
      ],
      stack: 'Vazirmatn, Tahoma, Arial, sans-serif'
    },
    {
      name: 'Vazir',
      label: 'Vazir (CDN)',
      files: [
        { src: 'https://cdn.fontcdn.ir/Fonts/Vazir/Vazir.woff2', format: 'woff2', weight: '400' }
      ],
      stack: 'Vazir, Tahoma, Arial, sans-serif'
    },
    {
      name: 'Roboto',
      label: 'Roboto (CDN)',
      files: [
        { src: 'https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Mu4mxP.woff2', format: 'woff2', weight: '100 700' }
      ],
      stack: 'Roboto, Arial, sans-serif'
    },
    {
      name: 'Inter',
      label: 'Inter (CDN)',
      files: [
        { src: 'https://fonts.gstatic.com/s/inter/v13/UcC73FwrK3iLTeHuS_fvQtMwCp50KnMa.woff2', format: 'woff2', weight: '100 900' }
      ],
      stack: 'Inter, Arial, sans-serif'
    },
    { name: 'Tahoma', label: 'Tahoma', stack: 'Tahoma, Arial, sans-serif' },
    {
      name: 'SystemUI',
      label: 'System UI',
      stack: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif'
    },
    { name: 'CourierNew', label: 'Courier New', stack: '"Courier New", monospace' }
  ];

  const styleElement = document.createElement('style');
  styleElement.id = '__editorFontsStyle';
  styleElement.textContent = '/* Dynamic font faces (loaded via FontFace API) */\n';
  document.head.appendChild(styleElement);

  window.globalFonts = baseFonts.map((font) => ({
    name: font.name,
    label: font.label || font.name,
    stack: font.stack || font.name,
    files: font.files
  }));

  window.injectEditorFonts = function injectEditorFonts(doc) {
    try {
      if (!doc || !doc.head) return;
      if (!doc.getElementById('__editorFontsStyle')) {
        const clone = styleElement.cloneNode(true);
        doc.head.appendChild(clone);
      }
    } catch (error) {
      // ignore
    }
  };

  window.addEditorFont = function addEditorFont(definition) {
    if (!definition || !definition.name) return;
    if (window.globalFonts.find((font) => font.name === definition.name)) return;
    window.globalFonts.push({
      name: definition.name,
      label: definition.label || definition.name,
      stack: definition.stack || definition.name,
      files: definition.files
    });
    document.dispatchEvent(new CustomEvent('editor-fonts-updated'));
  };

  function removeOverrides(doc) {
    try {
      const scope = doc || document;
      const tag = scope.getElementById('__editorFontVarStyle');
      if (tag) tag.remove();
    } catch (error) {
      // ignore
    }

    if (doc) return;

    try {
      const frame = document.getElementById('editFrame');
      const iframeDoc = frame?.contentDocument;
      if (iframeDoc) removeOverrides(iframeDoc);
    } catch (error) {
      // ignore
    }
  }

  function applyGlobalFont(stack) {
    const finalStack = stack || 'Vazirmatn, Tahoma, Arial, sans-serif';
    document.documentElement.style.setProperty('--editor-global-font', finalStack);
    const hostRule = `:root{--editor-global-font:${finalStack}}\nbody{font-family:var(--editor-global-font);}`;
    let tag = document.getElementById('__editorFontVarStyle');
    if (!tag) {
      tag = document.createElement('style');
      tag.id = '__editorFontVarStyle';
      document.head.appendChild(tag);
    }
    tag.textContent = hostRule;

    try {
      const frame = document.getElementById('editFrame');
      const iframeDoc = frame?.contentDocument;
      if (!iframeDoc) return;
      window.injectEditorFonts(iframeDoc);
      let iframeTag = iframeDoc.getElementById('__editorFontVarStyle');
      if (!iframeTag) {
        iframeTag = iframeDoc.createElement('style');
        iframeTag.id = '__editorFontVarStyle';
        iframeDoc.head.appendChild(iframeTag);
      }
      iframeTag.textContent = `:root{--editor-global-font:${finalStack}}\nhtml body, :root body, body{font-family:var(--editor-global-font)!important;}\n:where(h1,h2,h3,h4,h5,h6,p,li,button,input,textarea,div,span){font-family:var(--editor-global-font)!important;}`;
    } catch (error) {
      // ignore
    }
  }

  window.__applyEditorGlobalFont = applyGlobalFont;

  const getStoredFont = () => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  };

  const storeFont = (name) => {
    try {
      localStorage.setItem(STORAGE_KEY, name);
    } catch (error) {
      // ignore
    }
  };

  const resolveStack = (name) => {
    const entry = window.globalFonts.find((font) => font.name === name);
    return entry ? entry.stack : 'Vazirmatn, Tahoma, Arial, sans-serif';
  };

  function buildFontPopup() {
    const list = document.getElementById('fontListPop');
    if (!list) return;
    list.innerHTML = '';
    const current = getStoredFont();
    window.globalFonts.forEach((font) => {
      const button = document.createElement('div');
      button.className = 'font-item';
      button.dataset.font = font.name;
      button.textContent = font.label || font.name;
      button.style.fontFamily = font.stack;
      if (font.name === current) button.classList.add('selected');
      button.addEventListener('click', () => setFont(font.name));
      list.appendChild(button);
    });
  }

  const refreshSelected = (name) => {
    document
      .querySelectorAll('#fontListPop .font-item')
      .forEach((item) => item.classList.toggle('selected', item.dataset.font === name));
  };

  async function loadFontIfNeeded(name) {
    const meta = window.globalFonts.find((font) => font.name === name) || baseFonts.find((font) => font.name === name);
    if (!meta) return true;
    if (!meta.files || !meta.files.length) return true;
    if (styleElement.textContent.includes(`font-family:${meta.name}`)) return true;

    for (const file of meta.files) {
      try {
        const format = file.format || 'woff2';
        const faceSrc = `url(${file.src}) format('${format}')`;
        const face = new FontFace(meta.name, faceSrc, {
          weight: file.weight || meta.weight || 'normal',
          style: file.style || meta.style || 'normal',
          display: 'swap'
        });
        await face.load();
        document.fonts.add(face);
        styleElement.textContent += `@font-face{font-family:${meta.name};src:${faceSrc};font-weight:${file.weight ||
          meta.weight ||
          'normal'};font-style:${file.style || meta.style || 'normal'};font-display:swap;}`;
        return true;
      } catch (error) {
        console.warn('[Font] source failed', meta.name, file.src, error);
      }
    }

    return false;
  }

  async function setFont(name) {
    if (name === 'TemplateDefault') {
      storeFont(name);
      removeOverrides();
      refreshSelected(name);
      document.dispatchEvent(new CustomEvent('editor-font-changed', { detail: { name, stack: 'inherit' } }));
      updatePreview('TemplateDefault', 'inherit', true);
      markItemStatus(name, 'loaded');
      return;
    }

    const loadedSuccessfully = await loadFontIfNeeded(name);
    if (!loadedSuccessfully && name !== 'Vazirmatn') {
      return setFont('Vazirmatn');
    }

    storeFont(name);
    const stack = resolveStack(name);
    applyGlobalFont(stack);
    refreshSelected(name);
    document.dispatchEvent(new CustomEvent('editor-font-changed', { detail: { name, stack } }));
    const loaded = document.fonts.check(`1rem ${name}`);
    markItemStatus(name, loaded ? 'loaded' : 'failed');
    updatePreview(name, stack, loaded);
  }

  window.setEditorGlobalFont = setFont;

  function markItemStatus() {
    // kept for backward compatibility (visual status removed from popup)
  }

  function ensurePreviewBadge() {
    if (document.getElementById('fontStatusBadge')) return;
    const badge = document.createElement('div');
    badge.id = 'fontStatusBadge';
    badge.setAttribute('aria-live', 'polite');
    badge.style.cssText =
      'position:fixed;top:6px;left:6px;z-index:5000;background:rgba(15,23,32,.72);color:#fff;font-size:.63rem;padding:.4rem .55rem;border-radius:8px;font-weight:600;display:flex;align-items:center;gap:.4rem;backdrop-filter:blur(6px);direction:rtl;';
    badge.innerHTML =
      '<span class="fs-dot" style="width:10px;height:10px;border-radius:50%;background:#999;display:inline-block"></span>' +
      '<span class="fs-name">فونت جاری: -</span>';
    document.body.appendChild(badge);
  }

  function updatePreview(name, stack, ok) {
    ensurePreviewBadge();
    const dot = document.querySelector('#fontStatusBadge .fs-dot');
    const label = document.querySelector('#fontStatusBadge .fs-name');
    if (label) {
      label.textContent = name === 'TemplateDefault' ? 'فونت قالب (بدون تغییر)' : `فونت جاری: ${name}`;
    }
    if (dot) {
      dot.style.background = ok ? '#1db954' : '#d32f2f';
      dot.title = ok ? 'بارگذاری موفق' : 'بارگذاری شکست خورد - fallback';
    }
    const badge = document.getElementById('fontStatusBadge');
    if (badge) {
      badge.style.fontFamily = name === 'TemplateDefault' ? 'inherit' : stack;
    }
    clearTimeout(updatePreview.__hideTimer);
    updatePreview.__hideTimer = setTimeout(() => {
      const target = document.getElementById('fontStatusBadge');
      if (target) target.style.display = 'none';
    }, 1000);
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildFontPopup();
    let initial = getStoredFont();
    if (!initial) {
      initial = 'Vazirmatn';
      storeFont(initial);
    }

    if (!styleElement.textContent.includes('font-family:Vazirmatn')) {
      styleElement.textContent +=
        "@font-face{font-family:Vazirmatn;src:local('Vazirmatn'),local('Vazirmatn VF');font-weight:100 900;font-display:swap;}";
    }

    setFont(initial);

    setTimeout(() => {
      const current = getStoredFont();
      if (current && current !== 'TemplateDefault') {
        const loaded = document.fonts.check(`1rem ${current}`);
        markItemStatus(current, loaded ? 'loaded' : 'failed');
        updatePreview(current, resolveStack(current), loaded);
      } else if (current === 'TemplateDefault') {
        updatePreview('TemplateDefault', 'inherit', true);
      }
    }, 350);

    const trigger = document.getElementById('btnFontGlobal');
    const popup = document.getElementById('fontPop');
    if (trigger && popup && !trigger.__wired) {
      trigger.__wired = true;
      trigger.addEventListener('click', () => popup.classList.toggle('show'));
      document.addEventListener('click', (event) => {
        if (!popup.contains(event.target) && event.target !== trigger) popup.classList.remove('show');
      });
    }

    const frame = document.getElementById('editFrame');
    if (frame) {
      frame.addEventListener('load', () => {
        const current = getStoredFont();
        if (current) setTimeout(() => applyGlobalFont(resolveStack(current)), 120);
      });
    }
  });

  document.addEventListener('editor-fonts-updated', buildFontPopup);
  document.dispatchEvent(new CustomEvent('editor-fonts-ready'));
})();
