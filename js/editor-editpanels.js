(function () {
  if (window.__editorEditPanelsInit) return;
  window.__editorEditPanelsInit = true;

  // Registry pattern: each editor defines which tags it handles and a render/apply pair
  const editors = [];
  const register = (definition) => editors.push(definition);
  const matches = (definition, node) => {
    if (definition.match) return definition.match(node);
    if (definition.tags) return definition.tags.includes(node.tagName.toLowerCase());
    return false;
  };

  function getDefaultTitle() {
    const titleElement = document.getElementById('editTitle');
    if (!titleElement) return 'عنصری انتخاب نشده';
    if (!titleElement.__defaultTitle) {
      titleElement.__defaultTitle = titleElement.dataset.defaultTitle || titleElement.textContent || 'عنصری انتخاب نشده';
    }
    return titleElement.__defaultTitle;
  }

  function closeEditPanel() {
    const form = document.getElementById('editForm');
    const titleElement = document.getElementById('editTitle');
    const closeBtn = document.getElementById('editCloseBtn');
    if (form) form.innerHTML = '';
    if (titleElement) titleElement.textContent = getDefaultTitle();
    if (closeBtn) closeBtn.setAttribute('hidden', '');
    const sidebar = document.getElementById('editorSidebar');
    if (sidebar) {
      sidebar.classList.remove('show');
      sidebar.classList.remove('show-mobile-pop');
    }
    document.body.classList.remove('sidebar-edit-open');
    try {
      if (window.__editorSelectElement) window.__editorSelectElement(null);
    } catch (_error) {
      // ignore selection clear failure
    }
  }
  window.closeEditPanel = closeEditPanel;

  function ensureCloseButton() {
    const closeBtn = document.getElementById('editCloseBtn');
    if (!closeBtn || closeBtn.__wired) return;
    closeBtn.__wired = true;
    closeBtn.addEventListener('click', (event) => {
      event.preventDefault();
      closeEditPanel();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureCloseButton);
  else ensureCloseButton();

  function wireMoveBar(form, node) {
    form.querySelectorAll('[data-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.moveNodePx) window.moveNodePx(node, btn.dataset.move);
        if (window.saveCurrentFrame) window.saveCurrentFrame();
      });
    });

    const deleteBtn = form.querySelector('[data-remove]');
    if (!deleteBtn) return;

    deleteBtn.addEventListener('click', () => {
      if (!confirm('حذف شود؟')) return;
      node.remove();
      if (window.saveCurrentFrame) window.saveCurrentFrame();
      form.innerHTML = '';
    });
  }

  const esc = (value) => (value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const directSpans = (node) =>
    !node || !node.children
      ? []
      : Array.from(node.children).filter((child) => child.tagName && child.tagName.toLowerCase() === 'span');

  function setNodeTextPreserveInline(node, text) {
    const textNodes = Array.from(node.childNodes || []).filter((child) => child.nodeType === 3);

    if (textNodes.length) {
      textNodes[0].textContent = text;
      for (let i = 1; i < textNodes.length; i += 1) {
        const current = textNodes[i];
        if (current.parentNode) current.parentNode.removeChild(current);
      }
    } else {
      node.appendChild(node.ownerDocument.createTextNode(text));
    }
  }

  // Text-like editor
  register({
    id: 'text',
    tags: ['p', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'label', 'small', 'strong', 'b', 'em', 'button', 'li', 'figcaption', 'td', 'th'],
    title: 'ویرایش متن',
    render(node) {
      const spans = directSpans(node);
      const spanInputs = spans.length
        ? `<div class="field-group"><label>اسپن‌های داخلی</label>${spans
            .map(
              (span, index) =>
                `<input type="text" data-span-index="${index}" value="${esc(span.textContent.trim())}" placeholder="متن اسپن ${
                  index + 1
                }">`
            )
            .join('')}</div>`
        : '';

      return `
        <div class="field-group">
          <label>متن</label>
          <textarea id="ep_txt" rows="4">${esc(node.textContent.trim())}</textarea>
        </div>
        ${spanInputs}
        <div class="edit-btns">
          <button class="edit-btn" id="ep_applyText">اعمال</button>
        </div>`;
    },
    afterRender(node, form) {
      form.__spanTargets = directSpans(node);
    },
    apply(node, form) {
      const newText = form.querySelector('#ep_txt').value;
      if (newText.trim() !== node.textContent.trim()) setNodeTextPreserveInline(node, newText);
      if (form.__spanTargets && form.__spanTargets.length) {
        form.querySelectorAll('[data-span-index]').forEach((input) => {
          const index = Number.parseInt(input.dataset.spanIndex, 10);
          if (!Number.isNaN(index) && form.__spanTargets[index]) {
            form.__spanTargets[index].textContent = input.value;
          }
        });
      }
      if (window.saveCurrentFrame) window.saveCurrentFrame();
    }
  });

  // Image editor
  register({
    id: 'image',
    tags: ['img'],
    title: 'ویرایش تصویر',
    render(node) {
      return `
        <div class="field-group">
          <label>Alt:</label>
          <input type="text" id="ep_alt" value="${node.getAttribute('alt') || ''}">
        </div>
        <div class="field-group">
          <label>منبع جدید:</label>
          <input type="file" id="ep_srcFile" accept="image/*">
        </div>
        <div class="edit-btns">
          <button class="edit-btn" id="ep_applyImg">اعمال</button>
        </div>`;
    },
    apply(node, form) {
      const alt = form.querySelector('#ep_alt').value.trim();
      if (alt) node.setAttribute('alt', alt);

      const file = form.querySelector('#ep_srcFile').files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          node.src = event.target.result;
          if (window.saveCurrentFrame) window.saveCurrentFrame();
        };
        reader.readAsDataURL(file);
      }

      if (window.saveCurrentFrame) window.saveCurrentFrame();
    }
  });

  // Link editor
  register({
    id: 'link',
    tags: ['a'],
    title: 'ویرایش لینک',
    render(node) {
      return `
        <div class="field-group">
          <label>متن:</label>
          <input type="text" id="ep_linkTxt" value="${node.textContent.trim()}">
        </div>
        <div class="field-group">
          <label>آدرس (href):</label>
          <input type="text" id="ep_href" value="${node.getAttribute('href') || ''}">
        </div>
        <div class="field-group">
          <label>Target:</label>
          <select id="ep_target">
            <option value="">Same</option>
            <option value="_blank" ${node.target === '_blank' ? 'selected' : ''}>_blank</option>
          </select>
        </div>
        <div class="edit-btns">
          <button class="edit-btn" id="ep_applyLink">اعمال</button>
        </div>`;
    },
    apply(node, form) {
      node.textContent = form.querySelector('#ep_linkTxt').value.trim() || 'لینک';
      node.setAttribute('href', form.querySelector('#ep_href').value.trim() || '#');
      const target = form.querySelector('#ep_target').value;
      if (target) node.target = target;
      else node.removeAttribute('target');
      if (window.saveCurrentFrame) window.saveCurrentFrame();
    }
  });

  // Icon editor
  register({
    id: 'icon',
    tags: ['i'],
    title: 'آیکون',
    render() {
      return `
        <div class="field-group">
          <label>کتابخانه آیکون:</label>
          <div id="ep_iconPicker"></div>
        </div>
        <div class="edit-btns">
          <button class="edit-btn" id="ep_applyIcon">اعمال</button>
        </div>`;
    },
    afterRender(node, form) {
      const host = form.querySelector('#ep_iconPicker');
      let chosen = null;
      if (window.buildIconPicker) {
        buildIconPicker(host, Array.from(node.classList).find((cls) => cls.startsWith('fa-')) || '');
        host.addEventListener('icon-selected', (event) => {
          chosen = event.detail.icon;
        });
      }
      form.__iconChosen = () => chosen;
    },
    apply(node, form) {
      const chosen = form.__iconChosen && form.__iconChosen();
      if (chosen) {
        // Preserve non-FontAwesome classes (e.g., layout or custom classes)
        const preserved = Array.from(node.classList).filter(c => !c.startsWith('fa-') && c !== 'fa' && c !== 'fas' && c !== 'far' && c !== 'fab' && c !== 'fa-solid');
        node.className = (preserved.join(' ') + ' fa fa-solid ' + chosen).trim();
      }
      if (window.saveCurrentFrame) window.saveCurrentFrame();
    }
  });

  // Public integration: patch existing showEditPanel
  const originalShowPanel = window.showEditPanel;
  window.showEditPanel = function showEditPanel(type, node) {
    try {
      if (originalShowPanel) originalShowPanel(type, node);
    } catch (error) {
      // ignore
    }

    if (!node) return;
    const form = document.getElementById('editForm');
    const titleElement = document.getElementById('editTitle');
    if (!form || !titleElement) return;

    const definition = editors.find((entry) => matches(entry, node));
    if (!definition) return;

    try {
      ensureCloseButton();
      titleElement.textContent = definition.title;
      const closeBtn = document.getElementById('editCloseBtn');
      if (closeBtn) closeBtn.removeAttribute('hidden');
      const sidebar = document.getElementById('editorSidebar');
      if (sidebar) sidebar.classList.add('show');
      form.innerHTML = definition.render(node);
      wireMoveBar(form, node);

      form.__origSnapshot = {
        html: node.innerHTML,
        text: node.textContent,
        style: node.getAttribute('style') || ''
      };
      form.__userEdited = false;

      const flagDirty = () => {
        form.__userEdited = true;
      };

      form.addEventListener('input', flagDirty);
      form.addEventListener('change', flagDirty);

      form.querySelectorAll('.edit-btn').forEach((button) => {
        if (!button.id.startsWith('ep_apply')) return;
        button.addEventListener('click', (event) => {
          event.preventDefault();
          definition.apply(node, form);
        });
      });

      if (definition.afterRender) definition.afterRender(node, form);
    } catch (error) {
      console.warn('[EditPanels] render error', error);
    }
    document.body.classList.add('sidebar-edit-open');
  };
})();
