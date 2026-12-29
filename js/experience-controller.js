/* =====================================================================
   BOSS CAFE — Unified Cinematic Experience Controller
   Orchestrates the exact required visitor flow:
   Coffee Spiral Intro -> Oat & Ember Transition -> 7 Floating 3D Foods
   -> Corresponding Original Food Animation -> Corresponding Collection -> Cart
   ===================================================================== */

(() => {
  const COLLECTIONS = window.BOSS_COLLECTIONS || {};
  const ORDER = window.BOSS_CATEGORY_ORDER || Object.keys(COLLECTIONS);

  const FALLBACK_FOOD_SVG =
    'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3B231A"/><stop offset="100%" stop-color="#1A0F0B"/>
        </linearGradient></defs>
        <rect width="400" height="300" fill="url(#g)"/>
        <circle cx="200" cy="140" r="56" fill="none" stroke="#D8A76A" stroke-width="2" opacity="0.7"/>
        <text x="200" y="148" text-anchor="middle" fill="#F5EDE3" font-family="Georgia,serif" font-size="22">BOSS CAFÉ</text>
        <text x="200" y="230" text-anchor="middle" fill="#C9A27E" font-family="sans-serif" font-size="13" letter-spacing="3">CRAFTED FRESH</text>
      </svg>`
    );

  // DOM References
  const cinemaOverlay = document.getElementById('cinema-stage-overlay');
  const cinemaMount = document.getElementById('cinema-iframe-mount');
  const cinemaBrandSub = document.getElementById('cinema-stage-subtitle');
  const cinemaProgressBar = document.getElementById('cinema-progress-bar');
  const cinemaProgressText = document.getElementById('cinema-progress-text');
  const cinemaScrollingBtn = document.getElementById('cinema-scrolling-btn');
  const cinemaBackBtn = document.getElementById('cinema-back-btn');
  const cinemaContinueBtn = document.getElementById('cinema-continue-btn');

  const transitionVeil = document.getElementById('oat-ember-transition');
  const transitionTitle = document.getElementById('transition-title');
  const transitionSub = document.getElementById('transition-sub');

  const cravingsSection = document.getElementById('floating-cravings');
  const cravingsDock = document.getElementById('cravings-dock');

  const collectionSection = document.getElementById('collection-stage');
  const collectionHeading = document.getElementById('collection-heading');
  const collectionTagline = document.getElementById('collection-tagline');
  const collectionRefNote = document.getElementById('collection-ref-note');
  const collectionGrid = document.getElementById('collection-grid');
  const collectionSwitcher = document.getElementById('collection-switcher');
  const collectionBackBtn = document.getElementById('collection-back-btn');
  const collectionReplayBtn = document.getElementById('collection-replay-btn');

  let state = 'idle'; // 'coffee-intro' | 'floating-food' | 'food-animation' | 'collection'
  let coffeeIntroCompleted = false;
  let activeAnimKey = null;
  let activeCategoryKey = null;
  let activeIframe = null;
  let isTransitioning = false;
  let transitionTimer = null;
  let food3DStage = null;
  let scrollingMode = false;

  function syncScrollingBtnUI(key) {
    if (!cinemaScrollingBtn) return;
    cinemaScrollingBtn.hidden = key === 'milkshake';
    cinemaScrollingBtn.classList.toggle('running', scrollingMode);
    cinemaScrollingBtn.innerHTML = scrollingMode
      ? '<i class="fas fa-arrows-up-down"></i><span>Scrolling: ON</span>'
      : '<i class="fas fa-arrows-up-down"></i><span>Scrolling</span>';
  }

  function teardownAnimation() {
    if (transitionTimer) {
      clearTimeout(transitionTimer);
      transitionTimer = null;
    }
    if (activeIframe) {
      try {
        activeIframe.contentWindow?.postMessage({ type: 'BOSS_CLEANUP' }, '*');
      } catch (_) {}
      activeIframe.src = 'about:blank';
      activeIframe.remove();
      activeIframe = null;
    }
    cinemaMount.innerHTML = '';
    activeAnimKey = null;
  }

  function runOatEmberTransition(title, sub, midCallback, durationMs = 950) {
    if (transitionTimer) clearTimeout(transitionTimer);
    if (transitionTitle) transitionTitle.textContent = title || 'BOSS CAFÉ';
    if (transitionSub) transitionSub.textContent = sub || 'Every Craving Has A Story.';
    transitionVeil.classList.remove('exiting');
    transitionVeil.classList.add('active');

    transitionTimer = setTimeout(() => {
      if (midCallback) midCallback();
      transitionVeil.classList.add('exiting');
      transitionTimer = setTimeout(() => {
        transitionVeil.classList.remove('active', 'exiting');
        isTransitioning = false;
      }, 520);
    }, Math.round(durationMs * 0.55));
  }

  function updateCinemaHUD({ key, title, progress = 0, label = '' }) {
    if (cinemaBrandSub) {
      cinemaBrandSub.textContent =
        key === 'coffee'
          ? 'BOSS CAFE · "Every Craving Has A Story."'
          : `BOSS CAFE · ${title}`;
    }
    if (cinemaProgressBar) {
      cinemaProgressBar.style.width = `${Math.max(4, Math.min(100, progress))}%`;
    }
    if (cinemaProgressText) {
      cinemaProgressText.textContent = label || 'Scroll to experience';
    }
    if (cinemaBackBtn) {
      cinemaBackBtn.hidden = key === 'coffee' && !coffeeIntroCompleted;
    }
    if (cinemaContinueBtn) {
      const canShowContinue = key !== 'archive' && progress >= 95;
      cinemaContinueBtn.hidden = !canShowContinue;
      cinemaContinueBtn.textContent =
        key === 'coffee'
          ? 'Enter 3D Food Gallery →'
          : `Open ${COLLECTIONS[key]?.label || ''} Collection →`;
    }
  }

  function mountIframeAnimation({ key, src, title }) {
    teardownAnimation();
    activeAnimKey = key;

    const iframe = document.createElement('iframe');
    iframe.className = 'cinema-iframe';
    iframe.title = `${title} — Original BOSS CAFE Animation`;
    iframe.setAttribute('allow', 'autoplay; fullscreen');
    iframe.src = src;

    cinemaMount.appendChild(iframe);
    activeIframe = iframe;

    syncScrollingBtnUI(key);

    updateCinemaHUD({
      key,
      title,
      progress: 4,
      label:
        key === 'milkshake'
          ? 'Interactive Blendy Slider · Explore flavours'
          : scrollingMode
            ? 'Scroll to experience story'
            : 'Auto-playing story...',
    });

    cinemaOverlay.classList.add('active');
    cinemaOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cinema-locked');
  }

  function startCoffeeIntro() {
    if (isTransitioning) return;
    state = 'coffee-intro';
    food3DStage?.pause();
    mountIframeAnimation({
      key: 'coffee',
      src: 'animations/coffee-spiral-scroll.html',
      title: 'Coffee Spiral Intro',
    });
  }

  function enterFloatingFoodScene({ withTransition = true } = {}) {
    if (isTransitioning) return;
    isTransitioning = true;

    const reveal = () => {
      collectionSection.hidden = true;
      cravingsSection.hidden = false;
      state = 'floating-food';

      // Build & size the 3D book shelf before fading out the overlay so there is zero frame hitch
      initFloating3DScene();
      food3DStage?.resize();
      food3DStage?.start();

      teardownAnimation();
      cinemaOverlay.classList.remove('active');
      cinemaOverlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('cinema-locked');

      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    if (withTransition) {
      runOatEmberTransition(
        'EXPLORE YOUR CRAVINGS',
        'Every flavour has its own story.',
        reveal,
        820
      );
    } else {
      reveal();
      isTransitioning = false;
    }
  }

  function launchFoodAnimation(categoryKey) {
    const col = COLLECTIONS[categoryKey];
    if (!col || isTransitioning) return;
    isTransitioning = true;
    activeCategoryKey = categoryKey;

    runOatEmberTransition(
      col.label,
      col.animationTitle,
      () => {
        food3DStage?.pause();
        state = 'food-animation';
        mountIframeAnimation({
          key: col.id,
          src: col.animationFile,
          title: col.animationTitle,
        });
      },
      750
    );
  }

  function showCollection(categoryKey) {
    const col = COLLECTIONS[categoryKey];
    if (!col) return;
    if (isTransitioning) return;
    isTransitioning = true;
    activeCategoryKey = categoryKey;

    runOatEmberTransition(
      col.collectionHeading,
      col.tagline,
      () => {
        teardownAnimation();
        cinemaOverlay.classList.remove('active');
        cinemaOverlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('cinema-locked');

        food3DStage?.pause();
        cravingsSection.hidden = true;
        collectionSection.hidden = false;
        state = 'collection';

        renderCollectionView(col);
        window.scrollTo({ top: 0, behavior: 'instant' });
      },
      850
    );
  }

  function renderCollectionView(col) {
    collectionHeading.textContent = col.collectionHeading;
    collectionTagline.textContent = col.tagline;
    if (collectionRefNote) {
      collectionRefNote.hidden = !col.referenceNote;
      collectionRefNote.textContent = col.referenceNote || '';
    }

    // Category quick switcher pills (clicking launches that category's animation first)
    collectionSwitcher.innerHTML = '';
    for (const id of ORDER) {
      const cat = COLLECTIONS[id];
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `switcher-pill ${id === col.id ? 'active' : ''}`;
      pill.textContent = cat.label;
      pill.addEventListener('click', () => {
        if (id === col.id) return;
        launchFoodAnimation(id);
      });
      collectionSwitcher.appendChild(pill);
    }

    // Render all product cards
    collectionGrid.innerHTML = '';
    col.items.forEach((item) => {
      let selectedSize = col.hasSizes ? col.sizes[0] : null;
      const computePrice = () => item.price + (selectedSize ? selectedSize.delta : 0);

      const card = document.createElement('article');
      card.className = 'collection-card';

      const ingredientsHTML =
        item.ingredients && item.ingredients.length
          ? `<div class="collection-ingredients">
              ${item.ingredients.map((ing) => `<span class="ing-chip">${ing}</span>`).join('')}
            </div>`
          : '';

      const sizeHTML = col.hasSizes
        ? `<div class="size-selector" role="group" aria-label="Select size for ${item.name}">
            ${col.sizes
              .map(
                (sz, idx) =>
                  `<button type="button" class="size-pill ${idx === 0 ? 'active' : ''}" data-size-id="${sz.id}">${sz.label}</button>`
              )
              .join('')}
          </div>`
        : '';

      card.innerHTML = `
        <div class="collection-card-media">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <div class="collection-card-badges">
            <span class="veg-badge ${item.veg ? '' : 'non-veg'}" title="${item.veg ? 'Vegetarian' : 'Contains Meat/Chicken'}">
              <span class="veg-dot"></span>
            </span>
            ${item.popular ? '<span class="popular-pill">SIGNATURE</span>' : ''}
          </div>
        </div>
        <div class="collection-card-body">
          <h3>${item.name}</h3>
          <p class="collection-card-desc">${item.description}</p>
          ${ingredientsHTML}
          ${sizeHTML}
          <div class="collection-card-footer">
            <div class="price-stack">
              <span class="sample-tag">Sample Price</span>
              <span class="collection-price">₹${computePrice()}</span>
            </div>
            <button type="button" class="btn btn-add-collection">
              <i class="fas fa-shopping-bag"></i> Add to Cart
            </button>
          </div>
        </div>
      `;

      const img = card.querySelector('img');
      img.addEventListener('error', () => {
        if (img.src !== FALLBACK_FOOD_SVG) img.src = FALLBACK_FOOD_SVG;
      });

      const priceEl = card.querySelector('.collection-price');
      if (col.hasSizes) {
        card.querySelectorAll('.size-pill').forEach((btn) => {
          btn.addEventListener('click', () => {
            card.querySelectorAll('.size-pill').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            selectedSize = col.sizes.find((s) => s.id === btn.dataset.sizeId) || col.sizes[0];
            priceEl.textContent = `₹${computePrice()}`;
          });
        });
      }

      const addBtn = card.querySelector('.btn-add-collection');
      addBtn.addEventListener('click', () => {
        const finalPrice = computePrice();
        const variantSuffix = selectedSize ? ` (${selectedSize.label})` : '';
        const cartId = selectedSize ? `${item.id}-${selectedSize.id}` : item.id;
        if (window.BossCafeCart && typeof window.BossCafeCart.addExternalItem === 'function') {
          window.BossCafeCart.addExternalItem({
            id: cartId,
            name: `${item.name}${variantSuffix}`,
            price: finalPrice,
            image: img.src || item.image,
          });
        }
        addBtn.innerHTML = '<i class="fas fa-check"></i> Added';
        setTimeout(() => {
          addBtn.innerHTML = '<i class="fas fa-shopping-bag"></i> Add to Cart';
        }, 1200);
      });

      collectionGrid.appendChild(card);
    });
  }

  function buildCravingsDock() {
    if (!cravingsDock) return;
    cravingsDock.innerHTML = '';
    for (const id of ORDER) {
      const col = COLLECTIONS[id];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'craving-pill';
      btn.dataset.category = id;
      btn.innerHTML = `<span class="craving-dot" style="--dot:${col.accent}"></span><strong>${col.label}</strong><small>${col.animationTitle}</small>`;

      btn.addEventListener('pointerenter', () => food3DStage?.setExternalHover(id));
      btn.addEventListener('focus', () => food3DStage?.setExternalHover(id));
      btn.addEventListener('pointerleave', () => food3DStage?.setExternalHover(null));
      btn.addEventListener('blur', () => food3DStage?.setExternalHover(null));
      btn.addEventListener('click', () => launchFoodAnimation(id));

      cravingsDock.appendChild(btn);
    }
  }

  function initFloating3DScene() {
    if (food3DStage || !cravingsSection) return;
    if (!window.BossVasariShelf) {
      window.addEventListener('boss-vasari-shelf-ready', () => {
        if (state === 'floating-food') {
          initFloating3DScene();
          food3DStage?.resize();
          food3DStage?.start();
        }
      }, { once: true });
      return;
    }
    const { VasariCravingsShelf } = window.BossVasariShelf;
    food3DStage = new VasariCravingsShelf({
      containerEl: cravingsSection,
      onSelect: (categoryKey) => launchFoodAnimation(categoryKey),
    });
  }

  // Listen to bridge messages from active animation iframe
  window.addEventListener('message', (e) => {
    const data = e.data;
    if (!data || data.source !== 'BOSS_ANIM_BRIDGE') return;
    if (data.key !== activeAnimKey) return;

    if (data.type === 'BOSS_ANIM_READY' && data.key !== 'milkshake') {
      // Normal mode = Auto-play (unless user clicked Scrolling mode)
      if (!scrollingMode) {
        setTimeout(() => {
          if (!scrollingMode && activeAnimKey === data.key && activeIframe?.contentWindow) {
            activeIframe.contentWindow.postMessage({ type: 'BOSS_AUTOPLAY' }, '*');
          }
        }, data.key === 'coffee' ? 250 : 450);
      }
    } else if (data.type === 'BOSS_ANIM_PROGRESS') {
      const title =
        data.key === 'coffee'
          ? 'Coffee Spiral Intro'
          : COLLECTIONS[data.key]?.animationTitle || data.key;
      updateCinemaHUD({
        key: data.key,
        title,
        progress: data.progress,
        label: data.label,
      });
    } else if (data.type === 'BOSS_ANIM_COMPLETE') {
      if (data.key === 'coffee') {
        coffeeIntroCompleted = true;
        enterFloatingFoodScene({ withTransition: true });
      } else if (COLLECTIONS[data.key]) {
        showCollection(data.key);
      }
    } else if (data.type === 'BOSS_OPEN_CONTACT') {
      teardownAnimation();
      cinemaOverlay.classList.remove('active');
      cinemaOverlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('cinema-locked');
      food3DStage?.pause();
      state = 'floating-food';
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });

  // Cinema HUD Controls: Scrolling Toggle (normal = Auto, click Scrolling = manual scroll-driven)
  cinemaScrollingBtn?.addEventListener('click', () => {
    if (!activeAnimKey || activeAnimKey === 'milkshake') return;
    scrollingMode = !scrollingMode;
    syncScrollingBtnUI(activeAnimKey);

    if (scrollingMode) {
      // Switch to manual scroll mode from the start so user can scroll through the animation
      if (activeAnimKey === 'coffee') {
        mountIframeAnimation({
          key: 'coffee',
          src: 'animations/coffee-spiral-scroll.html',
          title: 'Coffee Spiral Intro',
        });
      } else if (COLLECTIONS[activeAnimKey]) {
        const col = COLLECTIONS[activeAnimKey];
        mountIframeAnimation({
          key: col.id,
          src: col.animationFile,
          title: col.animationTitle,
        });
      }
    } else if (activeIframe?.contentWindow) {
      activeIframe.contentWindow.postMessage({ type: 'BOSS_AUTOPLAY' }, '*');
    }
  });

  cinemaBackBtn?.addEventListener('click', () => {
    enterFloatingFoodScene({ withTransition: true });
  });

  cinemaContinueBtn?.addEventListener('click', () => {
    if (activeAnimKey === 'coffee') {
      coffeeIntroCompleted = true;
      enterFloatingFoodScene({ withTransition: true });
    } else if (activeAnimKey && COLLECTIONS[activeAnimKey]) {
      showCollection(activeAnimKey);
    }
  });

  // Collection Navigation Controls
  collectionBackBtn?.addEventListener('click', () => {
    enterFloatingFoodScene({ withTransition: true });
  });

  collectionReplayBtn?.addEventListener('click', () => {
    if (activeCategoryKey) launchFoodAnimation(activeCategoryKey);
  });

  // Expose public API for navbar & site links
  window.BossExperience = {
    startCoffeeIntro,
    goToFloatingFood: () => enterFloatingFoodScene({ withTransition: true }),
    launchFoodAnimation,
    getState: () => ({ state, coffeeIntroCompleted, activeAnimKey, activeCategoryKey }),
  };

  // Boot Experience
  document.addEventListener('DOMContentLoaded', () => {
    buildCravingsDock();

    // Pause 3D WebGL render loop automatically when visitor scrolls down to the rest of the cafe website
    if ('IntersectionObserver' in window && cravingsSection) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (state === 'floating-food') {
              if (entry.isIntersecting) food3DStage?.start();
              else food3DStage?.pause();
            }
          });
        },
        { threshold: 0.05 }
      );
      io.observe(cravingsSection);
    }

    // Pause 3D WebGL render loop automatically when tab is hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        food3DStage?.pause();
      } else if (state === 'floating-food' && !cravingsSection?.hidden) {
        food3DStage?.start();
      }
    });

    // Wait for ES module (scene-3d-food.js) readiness in background while launching Scene One immediately
    startCoffeeIntro();
  });
})();
