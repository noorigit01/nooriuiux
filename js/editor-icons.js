(function () {
  if (window.__editorIconsInit) return;
  window.__editorIconsInit = true;

  const groups = [
    {
      name: 'رایج',
      icons: [
        'fa-user',
        'fa-users',
        'fa-home',
        'fa-heart',
        'fa-star',
        'fa-gear',
        'fa-cog',
        'fa-wrench',
        'fa-bell',
        'fa-envelope',
        'fa-phone',
        'fa-camera',
        'fa-image',
        'fa-images',
        'fa-video',
        'fa-microphone',
        'fa-search',
        'fa-download',
        'fa-upload',
        'fa-link',
        'fa-lock',
        'fa-unlock',
        'fa-trash',
        'fa-plus',
        'fa-minus',
        'fa-check',
        'fa-times',
        'fa-xmark',
        'fa-edit',
        'fa-pen',
        'fa-print',
        'fa-share',
        'fa-share-nodes',
        'fa-copy',
        'fa-file',
        'fa-file-code',
        'fa-folder',
        'fa-layer-group',
        'fa-bars',
        'fa-list',
        'fa-globe',
        'fa-map',
        'fa-location-dot',
        'fa-calendar',
        'fa-clock',
        'fa-chart-bar',
        'fa-chart-line',
        'fa-chart-pie',
        'fa-bolt',
        'fa-cloud',
        'fa-lightbulb',
        'fa-paper-plane',
        'fa-play',
        'fa-pause',
        'fa-stop',
        'fa-eye',
        'fa-eye-slash',
        'fa-tag',
        'fa-tags',
        'fa-book',
        'fa-bookmark',
        'fa-graduation-cap',
        'fa-trophy',
        'fa-gift',
        'fa-leaf',
        'fa-fire',
        'fa-water',
        'fa-shield',
        'fa-bug',
        'fa-question',
        'fa-info',
        'fa-exclamation',
        'fa-triangle-exclamation'
      ]
    },
    {
      name: 'رسانه',
      icons: [
        'fa-music',
        'fa-headphones',
        'fa-volume-up',
        'fa-volume-down',
        'fa-volume-off',
        'fa-film',
        'fa-photo-film',
        'fa-record-vinyl',
        'fa-podcast',
        'fa-radio',
        'fa-guitar',
        'fa-drum',
        'fa-play-circle',
        'fa-stop-circle',
        'fa-pause-circle',
        'fa-circle-play',
        'fa-circle-pause',
        'fa-circle-stop',
        'fa-forward',
        'fa-backward',
        'fa-step-forward',
        'fa-step-backward',
        'fa-fast-forward',
        'fa-fast-backward'
      ]
    },
    {
      name: 'کسب‌وکار',
      icons: [
        'fa-briefcase',
        'fa-building',
        'fa-building-columns',
        'fa-suitcase',
        'fa-user-tie',
        'fa-chart-simple',
        'fa-money-bill',
        'fa-wallet',
        'fa-credit-card',
        'fa-coins',
        'fa-handshake',
        'fa-scale-balanced',
        'fa-calculator',
        'fa-receipt',
        'fa-file-invoice',
        'fa-cart-shopping',
        'fa-store',
        'fa-storefront',
        'fa-basket-shopping',
        'fa-bag-shopping',
        'fa-shop',
        'fa-chart-area',
        'fa-warehouse'
      ]
    },
    {
      name: 'فناوری',
      icons: [
        'fa-microchip',
        'fa-microchip-ai',
        'fa-robot',
        'fa-server',
        'fa-database',
        'fa-plug',
        'fa-screwdriver-wrench',
        'fa-code',
        'fa-terminal',
        'fa-desktop',
        'fa-laptop',
        'fa-tablet',
        'fa-mobile',
        'fa-mobile-screen',
        'fa-tablet-screen-button',
        'fa-keyboard',
        'fa-mouse',
        'fa-hard-drive',
        'fa-sd-card',
        'fa-satellite-dish',
        'fa-signal',
        'fa-wifi',
        'fa-ethernet',
        'fa-cloud-arrow-up',
        'fa-cloud-arrow-down',
        'fa-cloud-bolt',
        'fa-shield-halved',
        'fa-lock-keyhole'
      ]
    },
    {
      name: 'اجتماعی',
      icons: [
        'fa-thumbs-up',
        'fa-thumbs-down',
        'fa-comment',
        'fa-comments',
        'fa-comment-dots',
        'fa-message',
        'fa-messages',
        'fa-user-plus',
        'fa-user-minus',
        'fa-user-check',
        'fa-user-clock',
        'fa-user-gear',
        'fa-user-shield',
        'fa-share-from-square',
        'fa-quote-left',
        'fa-hashtag',
        'fa-at',
        'fa-retweet',
        'fa-bell-slash',
        'fa-hand-point-up',
        'fa-handshake-angle'
      ]
    },
    {
      name: 'سلامت',
      icons: [
        'fa-heart-pulse',
        'fa-heart-circle-check',
        'fa-stethoscope',
        'fa-syringe',
        'fa-notes-medical',
        'fa-kit-medical',
        'fa-pills',
        'fa-capsules',
        'fa-bandage',
        'fa-hospital',
        'fa-bed-pulse',
        'fa-briefcase-medical',
        'fa-tooth',
        'fa-dna',
        'fa-lungs',
        'fa-bacteria',
        'fa-virus',
        'fa-virus-covid',
        'fa-biohazard',
        'fa-prescription',
        'fa-weight-scale',
        'fa-heart-circle-exclamation'
      ]
    },
    {
      name: 'تحصیل',
      icons: [
        'fa-school',
        'fa-chalkboard',
        'fa-chalkboard-user',
        'fa-person-chalkboard',
        'fa-book-open',
        'fa-book-atlas',
        'fa-book-bookmark',
        'fa-book-open-reader',
        'fa-graduation-cap',
        'fa-person-harassing',
        'fa-pencil',
        'fa-pencil-alt',
        'fa-ruler',
        'fa-ruler-combined',
        'fa-compass-drafting',
        'fa-flask',
        'fa-microscope',
        'fa-atom',
        'fa-vial',
        'fa-laptop-code'
      ]
    },
    {
      name: 'ورزش',
      icons: [
        'fa-football',
        'fa-basketball',
        'fa-baseball',
        'fa-table-tennis-paddle-ball',
        'fa-dumbbell',
        'fa-person-running',
        'fa-bicycle',
        'fa-medal',
        'fa-volleyball',
        'fa-golf-ball-tee',
        'fa-stopwatch',
        'fa-trophy',
        'fa-flag-checkered',
        'fa-heart-pulse',
        'fa-person-swimming',
        'fa-skiing',
        'fa-snowboarding',
        'fa-futbol',
        'fa-person-biking',
        'fa-shoe-prints'
      ]
    },
    {
      name: 'غذا',
      icons: [
        'fa-utensils',
        'fa-bowl-food',
        'fa-burger',
        'fa-pizza-slice',
        'fa-apple-whole',
        'fa-lemon',
        'fa-ice-cream',
        'fa-mug-hot',
        'fa-coffee',
        'fa-bread-slice',
        'fa-egg',
        'fa-carrot',
        'fa-fish',
        'fa-wine-glass',
        'fa-beer-mug-empty',
        'fa-martini-glass',
        'fa-seedling',
        'fa-wheat-awn',
        'fa-cheese',
        'fa-pepper-hot'
      ]
    },
    {
      name: 'سفر و مکان',
      icons: [
        'fa-plane',
        'fa-plane-departure',
        'fa-plane-arrival',
        'fa-earth-americas',
        'fa-earth-asia',
        'fa-earth-europe',
        'fa-earth-africa',
        'fa-earth-oceania',
        'fa-globe',
        'fa-location-dot',
        'fa-map-location-dot',
        'fa-map-pin',
        'fa-map-signs',
        'fa-compass',
        'fa-route',
        'fa-road',
        'fa-taxi',
        'fa-bus',
        'fa-car',
        'fa-truck',
        'fa-ship',
        'fa-anchor',
        'fa-mountain',
        'fa-tree',
        'fa-campground'
      ]
    },
    {
      name: 'طبیعت و آب‌وهوا',
      icons: [
        'fa-cloud-sun',
        'fa-cloud-moon',
        'fa-sun',
        'fa-moon',
        'fa-snowflake',
        'fa-cloud-rain',
        'fa-cloud-showers-heavy',
        'fa-cloud-bolt',
        'fa-wind',
        'fa-temperature-high',
        'fa-temperature-low',
        'fa-droplet',
        'fa-fire',
        'fa-water',
        'fa-leaf',
        'fa-tree',
        'fa-seedling',
        'fa-mountain-sun',
        'fa-rainbow',
        'fa-cloud'
      ]
    },
    {
      name: 'حیوانات',
      icons: [
        'fa-dog',
        'fa-cat',
        'fa-cow',
        'fa-horse',
        'fa-fish',
        'fa-frog',
        'fa-spider',
        'fa-paw',
        'fa-hippo',
        'fa-dragon',
        'fa-dove',
        'fa-feather',
        'fa-fish-fins',
        'fa-horse-head',
        'fa-otter',
        'fa-shrimp',
        'fa-bug',
        'fa-worm',
        'fa-locust',
        'fa-crow'
      ]
    },
    {
      name: 'اجسام',
      icons: [
        'fa-car',
        'fa-car-side',
        'fa-motorcycle',
        'fa-tv',
        'fa-radio',
        'fa-chair',
        'fa-couch',
        'fa-bed',
        'fa-bath',
        'fa-shower',
        'fa-toilet',
        'fa-door-open',
        'fa-lightbulb',
        'fa-fan',
        'fa-blender',
        'fa-bottle-water',
        'fa-jar',
        'fa-mug-saucer',
        'fa-battery-full',
        'fa-battery-half',
        'fa-battery-empty',
        'fa-gas-pump',
        'fa-key',
        'fa-umbrella'
      ]
    },
    {
      name: 'نمادها',
      icons: [
        'fa-infinity',
        'fa-recycle',
        'fa-anchor',
        'fa-peace',
        'fa-scale-balanced',
        'fa-filter',
        'fa-magnet',
        'fa-radiation',
        'fa-circle',
        'fa-square',
        'fa-triangle-exclamation',
        'fa-diamond',
        'fa-star',
        'fa-star-half-stroke',
        'fa-heart',
        'fa-heart-crack',
        'fa-bolt',
        'fa-shield-halved',
        'fa-certificate',
        'fa-hashtag'
      ]
    },
    {
      name: 'زمان',
      icons: [
        'fa-hourglass',
        'fa-hourglass-start',
        'fa-hourglass-half',
        'fa-hourglass-end',
        'fa-clock',
        'fa-stopwatch',
        'fa-calendar',
        'fa-calendar-days',
        'fa-calendar-check',
        'fa-calendar-week',
        'fa-alarm-clock',
        'fa-timer',
        'fa-business-time',
        'fa-history',
        'fa-forward',
        'fa-backward',
        'fa-rotate',
        'fa-rotate-left',
        'fa-rotate-right',
        'fa-repeat'
      ]
    },
    {
      name: 'امنیت',
      icons: [
        'fa-user-shield',
        'fa-shield-halved',
        'fa-lock',
        'fa-lock-open',
        'fa-fingerprint',
        'fa-key',
        'fa-shield',
        'fa-file-shield',
        'fa-passport',
        'fa-id-card',
        'fa-id-badge',
        'fa-eye',
        'fa-eye-slash',
        'fa-bug',
        'fa-virus',
        'fa-shield-virus',
        'fa-helmet-safety',
        'fa-triangle-exclamation',
        'fa-circle-exclamation',
        'fa-ban'
      ]
    },
    {
      name: 'ساختمان',
      icons: [
        'fa-building',
        'fa-city',
        'fa-house',
        'fa-house-chimney',
        'fa-house-user',
        'fa-igloo',
        'fa-industry',
        'fa-warehouse',
        'fa-shop',
        'fa-store',
        'fa-tent',
        'fa-landmark',
        'fa-landmark-dome',
        'fa-tower-broadcast',
        'fa-hotel',
        'fa-school',
        'fa-hospital',
        'fa-church',
        'fa-mosque',
        'fa-kaaba'
      ]
    }
  ];

  window.__iconLibraryMeta = {
    groupCount: groups.length,
    iconCount: groups.reduce((acc, group) => acc + group.icons.length, 0)
  };

  function buildIconPicker(container, initial) {
    container.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'icon-lib-wrap';

    const header = document.createElement('div');
    header.className = 'icon-lib-head';

    const groupSelect = document.createElement('select');
    groupSelect.innerHTML =
      '<option value="_all">همه دسته‌ها</option>' +
      groups.map((group) => `<option value="${group.name}">${group.name}</option>`).join('');

    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'جستجو آیکون...';
    searchInput.autocomplete = 'off';
    searchInput.dir = 'ltr';

    const info = document.createElement('div');
    info.style.cssText = 'font-size:.55rem;font-weight:700;color:var(--accent);margin-right:auto';
    info.textContent = 'مجموع ' + window.__iconLibraryMeta.iconCount + ' آیکون';

    header.appendChild(groupSelect);
    header.appendChild(searchInput);
    header.appendChild(info);

    const grid = document.createElement('div');
    grid.className = 'icon-lib-grid';

    const matchesFilter = (name, term) => !term || name.toLowerCase().includes(term.toLowerCase());

    function render() {
      grid.innerHTML = '';
      const term = searchInput.value.trim();
      const activeGroup = groupSelect.value;
      let hasAny = false;
      const fragment = document.createDocumentFragment();

      groups.forEach((group) => {
        if (activeGroup !== '_all' && group.name !== activeGroup) return;
        group.icons.forEach((iconName) => {
          if (!matchesFilter(iconName, term)) return;
          hasAny = true;
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'icon-pick-btn';
          button.dataset.icon = iconName;
          button.innerHTML = `<i class="fa-solid ${iconName}"></i><small>${iconName.replace('fa-', '')}</small>`;
          if (initial && iconName === initial) button.classList.add('active');

          button.addEventListener('click', () => {
            grid.querySelectorAll('.icon-pick-btn.active').forEach((active) => active.classList.remove('active'));
            button.classList.add('active');
            container.dispatchEvent(new CustomEvent('icon-selected', { detail: { icon: iconName } }));
          });

          fragment.appendChild(button);
        });
      });

      if (!hasAny) {
        const empty = document.createElement('div');
        empty.className = 'icon-lib-empty';
        empty.textContent = 'نتیجه‌ای یافت نشد';
        grid.appendChild(empty);
      }

      grid.appendChild(fragment);
    }

    groupSelect.addEventListener('change', render);
    searchInput.addEventListener('input', render);

    wrapper.appendChild(header);
    wrapper.appendChild(grid);
    container.appendChild(wrapper);
    render();
  }

  window.buildIconPicker = buildIconPicker;
})();
