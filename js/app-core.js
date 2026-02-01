/* Core shared enhancements */
(function () {
  'use strict';

  // 1. Safe localStorage wrapper
  window.$store = {
    get(key, fallback) {
      try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
      } catch (error) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        // ignore
      }
    },
    del(key) {
      try {
        localStorage.removeItem(key);
      } catch (error) {
        // ignore
      }
    }
  };

  // 2. Event bus
  const bus = {};
  window.$bus = {
    on(eventName, fn) {
      (bus[eventName] = bus[eventName] || []).push(fn);
    },
    emit(eventName, data) {
      (bus[eventName] || []).forEach((fn) => {
        try {
          fn(data);
        } catch (error) {
          // ignore subscriber errors
        }
      });
    }
  };

  // 3. Prefers reduced motion helper
  window.prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 4. Debounce utility
  window.$debounce = (fn, delay = 250) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  };

  // 5. Copy to clipboard helper
  window.$copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      $bus.emit('toast', { type: 'success', msg: 'کپی شد' });
    } catch (error) {
      $bus.emit('toast', { type: 'error', msg: 'کپی نشد' });
    }
  };

  // 6. Toast system
  const toastHost = document.createElement('div');
  toastHost.className = 'toast-host';
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(toastHost));

  $bus.on('toast', ({ type = 'info', msg = '', timeout = 2600 }) => {
    const toast = document.createElement('div');
    toast.className = 'toast t-' + type;
    toast.textContent = msg;
    toastHost.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, timeout);
  });

  // 7. Service worker registration (if present)
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  // 8. Simple performance mark
  window.perfMark = (name) => {
    try {
      performance.mark(name);
    } catch (error) {
      // ignore
    }
  };

  // 9. Live year updater
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-year]').forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  });

  // 10. Focus outline only for keyboard users
  (function () {
    function handleFirstTab(event) {
      if (event.key === 'Tab') {
        document.documentElement.classList.add('kbd');
        window.removeEventListener('keydown', handleFirstTab);
      }
    }

    window.addEventListener('keydown', handleFirstTab);
  })();

  // 11. Hash scroll with offset (future header)
  window.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const targetId = anchor.getAttribute('href').slice(1);
    const targetNode = document.getElementById(targetId);
    if (targetNode) {
      event.preventDefault();
      targetNode.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // 12. Color scheme sync across tabs
  window.addEventListener('storage', (event) => {
    if (event.key === 'welcome_theme') {
      document.documentElement.setAttribute('data-theme', event.newValue || 'light');
    }
  });

  // 13. Minimal offline indicator
  function showOfflineBanner() {
    let bar = document.querySelector('.offline-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'offline-bar';
      bar.textContent = 'آفلاین';
      document.body.appendChild(bar);
    }
    bar.classList.add('show');
  }

  function hideOfflineBanner() {
    const bar = document.querySelector('.offline-bar');
    if (bar) {
      bar.classList.remove('show');
    }
  }

  window.addEventListener('offline', showOfflineBanner);
  window.addEventListener('online', hideOfflineBanner);

  // 14. Resize observer utility
  window.observeSize = (element, callback) => {
    if (!('ResizeObserver' in window)) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        callback(entry.contentRect);
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  };

  // 15. UUID helper
  window.$uuid = () =>
    crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36);

  // 16. Simple cache for template fetch (future use)
  const templateCache = new Map();
  const encodeTemplatePath = (value) =>
    (value || '')
      .split('/')
      .map((segment) => encodeURIComponent(segment))
      .join('/');
  window.encodeTemplatePath = window.encodeTemplatePath || encodeTemplatePath;
  window.fetchTemplate = async (name) => {
    if (templateCache.has(name)) return templateCache.get(name);

    if (location.protocol === 'file:') {
      console.warn(
        '[App] Running from file://. Browser blocks fetch/XHR to local files. Please use a local web server (http://localhost).'
      );
      try {
        window.$bus.emit('toast', {
          type: 'error',
          msg: 'برای بارگذاری قالب‌ها، پروژه را از طریق وب‌سرور باز کنید'
        });
      } catch (error) {
        // ignore
      }
    }

    try {
      const response = await fetch('templates/' + encodeTemplatePath(name), { cache: 'no-cache' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const template = await response.text();
      templateCache.set(name, template);
      return template;
    } catch (error) {
      console.warn('[App] Template fetch failed:', error);
      try {
        window.$bus.emit('toast', {
          type: 'error',
          msg: 'بارگذاری قالب ممکن نیست؛ روی وب‌سرور اجرا کنید'
        });
      } catch (toastError) {
        // ignore
      }
      throw error;
    }
  };

  // 17. Lazy image upgrade (future) placeholder
  window.upgradeImages = () => {
    document.querySelectorAll('img[data-src]').forEach((img) => {
      img.setAttribute('src', img.dataset.src);
      img.removeAttribute('data-src');
    });
  };

  // 18. Escape HTML util
  window.$escape = (value) =>
    value.replace(/[&<>"']/g, (match) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[match]);

  // 19. Medium style selection highlight (optional)
  document.addEventListener(
    'selectionchange',
    $debounce(() => {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed) return;
      perfMark('selection');
    }, 800)
  );

  // 20. Auto dark align meta theme-color
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    const sync = () => {
      const accent = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent')
        .trim();
      metaTheme.setAttribute('content', accent || '#0b5ed7');
    };
    setTimeout(sync, 50);
    $bus.on('toast', sync);
  }

  // 21. User agent info (for debug toast once)
  setTimeout(() => {
    $bus.emit('toast', {
      type: 'info',
      msg: navigator.language + ' | ' + (navigator.onLine ? 'آنلاین' : 'آفلاین'),
      timeout: 3200
    });
  }, 1200);

  // 21.1 Warn if opened without a web server
  document.addEventListener('DOMContentLoaded', () => {
    if (location.protocol === 'file:') {
      $bus.emit('toast', {
        type: 'error',
        msg: 'این پروژه را مستقیم با دوبل‌کلیک اجرا نکنید؛ از وب‌سرور استفاده کنید'
      });
    }
  });

  // 22. Progressive enhancement: add lazy loading & decoding to images (keep first few eager for LCP)
  document.addEventListener('DOMContentLoaded', () => {
    let index = 0;
    document.querySelectorAll('img:not([loading])').forEach((img) => {
      if (index++ > 2) {
        img.setAttribute('loading', 'lazy');
      }
      img.setAttribute('decoding', 'async');
    });
  });

  // 23. (Optional future) unified theme helper (not intrusive for existing pages)
  window.initThemeToggle = (options = {}) => {
    const { storageKey = 'welcome_theme', root = document.documentElement, onChange } = options;
    const savedTheme = localStorage.getItem(storageKey);

    if (savedTheme) {
      root.setAttribute('data-theme', savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      root.setAttribute('data-theme', 'dark');
    }

    return function toggle(force) {
      const isDark = root.getAttribute('data-theme') === 'dark';
      const next = typeof force === 'boolean' ? force : !isDark;
      root.setAttribute('data-theme', next ? 'dark' : 'light');
      localStorage.setItem(storageKey, next ? 'dark' : 'light');
      if (typeof onChange === 'function') onChange(next);
      return next;
    };
  };
})();
