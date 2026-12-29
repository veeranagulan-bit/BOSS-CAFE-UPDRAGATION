/* =========================================================
   BOSS CAFE — Animation Integration Bridge
   Non-destructive runtime bridge between the 8 original
   HTML animations (in /animations) and the main BOSS CAFE stage.
   Only activates when embedded inside the parent BOSS CAFE frame.
   ========================================================= */
(() => {
  if (window.parent === window) return;

  const path = location.pathname.toLowerCase();
  const FILE_TO_KEY = [
    ['coffee-spiral-scroll', 'coffee'],
    ['orchard-pie-scroll', 'pie'],
    ['cherry-chocolate', 'chocolate'],
    ['rubelle-strawberry-melt', 'cake'],
    ['waffle-layer-scroll', 'brownie'],
    ['peanut-pasta', 'pasta'],
    ['burger-stack', 'burger'],
    ['smoothie-slider', 'milkshake'],
  ];
  const matched = FILE_TO_KEY.find(([needle]) => path.includes(needle));
  const key = matched ? matched[1] : null;
  if (!key) return;

  // Hide third-party inner navbars (Home, Gifts, Shop, Cellar, Story, Sign In, etc.)
  // using visibility/opacity so original JS layout measurements (offsetHeight) never break.
  const hideStyle = document.createElement('style');
  hideStyle.textContent =
    key === 'milkshake'
      ? 'header.nav .logo, header.nav .acc { visibility: hidden !important; opacity: 0 !important; pointer-events: none !important; }'
      : key === 'coffee'
        ? 'header#nav, nav#nav, .stage > .nav, footer.end .foot nav { visibility: hidden !important; opacity: 0 !important; pointer-events: none !important; } .ringwrap { display: none !important; }'
        : 'header#nav, nav#nav, .stage > .nav, footer.end .foot nav { visibility: hidden !important; opacity: 0 !important; pointer-events: none !important; }';
  (document.head || document.documentElement).appendChild(hideStyle);

  let completed = false;
  let autoPlayActive = false;
  let autoPlayTimer = null;
  let autoPlayRaf = 0;
  let monitorTimer = null;
  let cachedMaxS = -1;
  let lastPct = -1;
  let dwellStart = 0;

  const post = (type, payload = {}) => {
    try {
      window.parent.postMessage({ source: 'BOSS_ANIM_BRIDGE', type, key, ...payload }, '*');
    } catch (_) {}
  };

  const emitProgress = (pct, label) => {
    const rounded = Math.max(0, Math.min(100, Math.round(pct)));
    if (rounded !== lastPct) {
      lastPct = rounded;
      post('BOSS_ANIM_PROGRESS', { progress: rounded, label: label || '' });
    }
  };

  const stopMonitor = () => {
    if (monitorTimer) {
      clearInterval(monitorTimer);
      monitorTimer = null;
    }
  };

  const startMonitor = (fn, ms = 160) => {
    stopMonitor();
    fn();
    monitorTimer = setInterval(() => {
      if (completed || document.hidden) return;
      fn();
    }, ms);
  };

  const emitComplete = (reason = 'finished') => {
    if (completed) return;
    completed = true;
    stopMonitor();
    stopAutoPlay();
    emitProgress(100, 'Complete');
    post('BOSS_ANIM_COMPLETE', { reason });
  };

  const stopAutoPlay = () => {
    autoPlayActive = false;
    if (autoPlayTimer) {
      clearTimeout(autoPlayTimer);
      autoPlayTimer = null;
    }
    if (autoPlayRaf) {
      cancelAnimationFrame(autoPlayRaf);
      autoPlayRaf = 0;
    }
  };

  // Prevent dead relative links (#, /) inside original HTML files from breaking the iframe
  // and connect template chat buttons (.chat / #chat) to BOSS CAFE Contact section
  document.addEventListener('click', (e) => {
    const chatBtn = e.target.closest('.chat, #chat');
    if (chatBtn) {
      e.preventDefault();
      e.stopPropagation();
      post('BOSS_OPEN_CONTACT');
      return;
    }
    const link = e.target.closest('a');
    if (link) {
      const href = link.getAttribute('href') || '';
      if (href === '#' || href === '/' || href === '') {
        e.preventDefault();
      }
    }
  }, true);

  // Smoothly scroll window from current Y to target Y over durationMs without stalling at start/end
  const animateScrollTo = (targetY, durationMs, onDone) => {
    stopAutoPlay();
    autoPlayActive = true;
    const startY = window.scrollY || document.documentElement.scrollTop || 0;
    const dist = targetY - startY;
    const t0 = performance.now();
    const step = (now) => {
      if (!autoPlayActive) return;
      const k = Math.min(1, (now - t0) / durationMs);
      const easeInOut = -(Math.cos(Math.PI * k) - 1) / 2;
      const ease = 0.78 * k + 0.22 * easeInOut;
      window.scrollTo({ top: startY + dist * ease, behavior: 'instant' });
      if (k < 1) {
        autoPlayRaf = requestAnimationFrame(step);
      } else {
        autoPlayActive = false;
        if (onDone) onDone();
      }
    };
    autoPlayRaf = requestAnimationFrame(step);
  };

  const refreshMaxScrollY = () => {
    cachedMaxS = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    return cachedMaxS;
  };
  const maxScrollY = () => (cachedMaxS > 0 ? cachedMaxS : refreshMaxScrollY());
  window.addEventListener('resize', () => { cachedMaxS = -1; }, { passive: true });
  window.addEventListener('load', refreshMaxScrollY, { once: true });

  // Cancel autoPlay if the user manually interacts with wheel or touch
  const cancelOnUser = () => {
    if (autoPlayActive) stopAutoPlay();
  };
  window.addEventListener('wheel', cancelOnUser, { passive: true });
  window.addEventListener('touchstart', cancelOnUser, { passive: true });

  // Category-specific progress, CTA bindings, and auto-play sequences
  if (key === 'coffee') {
    startMonitor(() => {
      const maxS = refreshMaxScrollY();
      const ratio = maxS > 0 ? Math.min(1, (window.scrollY || 0) / maxS) : 0;
      const pct = Math.min(100, ratio * 100);
      const label = ratio < 0.35 ? 'Pouring coffee spiral...' : ratio < 0.8 ? 'Diving into the crema...' : 'Opening 3D Cravings...';
      emitProgress(pct, label);

      if (ratio >= 0.985) {
        if (!dwellStart) dwellStart = performance.now();
        if (performance.now() - dwellStart > 1550) {
          emitComplete('spiral_complete');
        }
      } else {
        dwellStart = 0;
      }
    });

    document.addEventListener('click', (e) => {
      const cta = e.target.closest('#cta, .headline');
      if (cta) {
        e.preventDefault();
        emitComplete('cta_click');
      }
    });

    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'BOSS_AUTOPLAY') {
        const startAuto = () => {
          const splash = document.getElementById('splash');
          if (splash) {
            autoPlayTimer = setTimeout(startAuto, 220);
            return;
          }
          // Let the post-splash stream entrance & WebGL ring settle before scrolling
          autoPlayTimer = setTimeout(() => {
            if (!completed) {
              const targetY = refreshMaxScrollY();
              animateScrollTo(targetY, 6500, () => {
                // Dwell handled by monitor (1550ms) so the 1.53s landing spin finishes cleanly
              });
            }
          }, 550);
        };
        startAuto();
      }
    });
  } else if (key === 'pie') {
    startMonitor(() => {
      const maxS = maxScrollY();
      const ratio = maxS > 0 ? Math.min(1, (window.scrollY || 0) / maxS) : 0;
      const label = ratio < 0.28 ? 'Orchard apples...' : ratio < 0.72 ? 'Baking golden crust...' : 'Wildly good pie';
      emitProgress(ratio * 100, label);
      if (ratio >= 0.975) {
        if (!dwellStart) dwellStart = performance.now();
        if (performance.now() - dwellStart > 700) {
          emitComplete('scroll_complete');
        }
      } else {
        dwellStart = 0;
      }
    });

    document.addEventListener('click', (e) => {
      const cta = e.target.closest('#s4 .cta, #s4 .badge, .hero .btn');
      if (!cta) return;
      e.preventDefault();
      const maxS = maxScrollY();
      const ratio = maxS > 0 ? (window.scrollY || 0) / maxS : 0;
      if (cta.matches('#s4 .cta, #s4 .badge') && ratio >= 0.88) {
        emitComplete('cta_click');
      } else {
        animateScrollTo(maxS, 4500);
      }
    });

    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'BOSS_AUTOPLAY') {
        animateScrollTo(maxScrollY(), 9200);
      }
    });
  } else if (key === 'chocolate') {
    startMonitor(() => {
      if (typeof window.__state === 'function') {
        const st = window.__state();
        const phaseA = st.MAXA > 0 ? Math.min(1, st.sc / st.MAXA) : 0;
        const pct = st.introDone
          ? 10 + phaseA * 40 + (st.P[3] || 0) * 25 + (st.P[4] || 0) * 25
          : 5;
        const label = !st.introDone
          ? 'Tempering chocolate shell...'
          : st.state === 3
            ? 'Cherry & chocolate curls...'
            : st.state === 4
              ? 'Sealing the shell...'
              : 'Cracking the cherry core!';
        emitProgress(pct, label);

        if (st.state >= 5 && st.P[4] >= 0.985) {
          if (!dwellStart) dwellStart = performance.now();
          if (performance.now() - dwellStart > 800) {
            emitComplete('state_complete');
          }
        } else {
          dwellStart = 0;
        }
      }
    });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.tx .btn');
      if (!btn) return;
      e.preventDefault();
      if (typeof window.__state === 'function') {
        const st = window.__state();
        if (st.state >= 5 && st.P[4] >= 0.92) {
          emitComplete('cta_click');
        } else if (typeof window.__stepFn === 'function') {
          if (st.state === 3 && st.sc < st.MAXA - 5 && window.__lenis) {
            window.__lenis.scrollTo(st.MAXA, { duration: 1.4 });
          } else {
            window.__stepFn(1);
          }
        }
      }
    });

    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'BOSS_AUTOPLAY') {
        stopAutoPlay();
        autoPlayActive = true;
        const runChocAuto = () => {
          if (!autoPlayActive || completed) return;
          const st = typeof window.__state === 'function' ? window.__state() : null;
          if (!st || !st.introDone) {
            autoPlayTimer = setTimeout(runChocAuto, 200);
            return;
          }
          if (st.state === 3 && st.sc < st.MAXA - 4 && window.__lenis) {
            window.__lenis.scrollTo(st.MAXA, { duration: 3.6 });
            autoPlayTimer = setTimeout(runChocAuto, 3800);
          } else if (st.state === 3 && typeof window.__stepFn === 'function') {
            window.__stepFn(1);
            autoPlayTimer = setTimeout(runChocAuto, 2200);
          } else if (st.state === 4 && typeof window.__stepFn === 'function') {
            window.__stepFn(1);
            autoPlayTimer = setTimeout(runChocAuto, 900);
          }
        };
        runChocAuto();
      }
    });
  } else if (key === 'cake') {
    const ctaEl = document.getElementById('cta');
    startMonitor(() => {
      const maxS = maxScrollY();
      const ratio = maxS > 0 ? Math.min(1, (window.scrollY || 0) / maxS) : 0;
      const ready = ctaEl && ctaEl.classList.contains('on');
      const label = ratio < 0.38 ? 'Strawberry coulis pour...' : ratio < 0.72 ? 'Whipped cream harmony...' : 'Shortcake rapture!';
      emitProgress(ratio * 100, label);
      if (ratio >= 0.975 && ready) {
        if (!dwellStart) dwellStart = performance.now();
        if (performance.now() - dwellStart > 700) {
          emitComplete('scroll_complete');
        }
      } else {
        dwellStart = 0;
      }
    });

    document.addEventListener('click', (e) => {
      const pill = e.target.closest('.cta .pill, .hero-copy .pill');
      if (!pill) return;
      e.preventDefault();
      if (pill.closest('.cta') && document.getElementById('cta')?.classList.contains('on')) {
        emitComplete('cta_click');
      } else {
        animateScrollTo(maxScrollY(), 4500);
      }
    });

    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'BOSS_AUTOPLAY') {
        animateScrollTo(maxScrollY(), 9500);
      }
    });
  } else if (key === 'brownie') {
    startMonitor(() => {
      const maxS = maxScrollY();
      const ratio = maxS > 0 ? Math.min(1, (window.scrollY || 0) / maxS) : 0;
      const label = ratio < 0.3 ? 'Midnight fudge layers...' : ratio < 0.65 ? 'Dark cocoa & brown butter...' : 'Fresh raspberry & white chocolate';
      emitProgress(ratio * 100, label);
      if (ratio >= 0.975) {
        if (!dwellStart) dwellStart = performance.now();
        if (performance.now() - dwellStart > 700) {
          emitComplete('scroll_complete');
        }
      } else {
        dwellStart = 0;
      }
    });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.s4 .build, .s4 .menu2, .tag.build, .tag.menu2, .s1 .pill');
      if (!btn) return;
      e.preventDefault();
      const maxS = maxScrollY();
      const ratio = maxS > 0 ? (window.scrollY || 0) / maxS : 0;
      if ((btn.closest('.s4') || btn.matches('.tag.build, .tag.menu2')) && ratio >= 0.65) {
        emitComplete('cta_click');
      } else {
        animateScrollTo(maxS, 4500);
      }
    });

    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'BOSS_AUTOPLAY') {
        animateScrollTo(maxScrollY(), 9500);
      }
    });
  } else if (key === 'pasta') {
    const trackEl = document.querySelector('.track');
    startMonitor(() => {
      const maxS = maxScrollY();
      const y = window.scrollY || 0;
      const ratio = maxS > 0 ? Math.min(1, y / maxS) : 0;
      const trackBottom = trackEl ? trackEl.offsetHeight - window.innerHeight : maxS * 0.6;
      const label = y < trackBottom * 0.55
        ? 'Pouring roasted peanut sauce...'
        : y < trackBottom
          ? 'Calabrian chilli, garlic & sea salt...'
          : 'Three pasta shapes & finishing notes';
      emitProgress(ratio * 100, label);

      if (ratio >= 0.96) {
        if (!dwellStart) dwellStart = performance.now();
        if (performance.now() - dwellStart > 700) {
          emitComplete('scroll_complete');
        }
      } else {
        dwellStart = 0;
      }
    });

    document.addEventListener('click', (e) => {
      const cta = e.target.closest('.b3 .btn, .end .btn');
      if (!cta) return;
      const track = document.querySelector('.track');
      const trackBottom = track ? track.offsetHeight - window.innerHeight : 0;
      if (cta.closest('.end') || ((window.scrollY || 0) >= trackBottom * 0.85 && cta.closest('.b3'))) {
        // Let the user scroll through .shop naturally or go straight to collection if they hit "Pick a box" at the end
        if (cta.closest('.end')) {
          e.preventDefault();
          emitComplete('cta_click');
        }
      }
    });

    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'BOSS_AUTOPLAY') {
        animateScrollTo(maxScrollY(), 10500);
      }
    });
  } else if (key === 'burger') {
    startMonitor(() => {
      if (typeof window.__state === 'function') {
        const st = window.__state();
        const pct = st.introDone ? 12 + st.s * 88 : 6;
        const label = !st.introDone
          ? 'Stacking patties from above...'
          : st.s < 0.55
            ? 'Exploding brioche, sauce & double smash...'
            : 'Landing on the house lineup';
        emitProgress(pct, label);
        if (st.s >= 0.96) {
          if (!dwellStart) dwellStart = performance.now();
          if (performance.now() - dwellStart > 700) {
            emitComplete('scroll_complete');
          }
        } else {
          dwellStart = 0;
        }
      }
    });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('#s3t .btn, #s1a .btn, #s1b .btn, #nav .pill');
      if (!btn) return;
      e.preventDefault();
      const st = typeof window.__state === 'function' ? window.__state() : { s: 0 };
      if (btn.closest('#s3t') && st.s >= 0.85) {
        emitComplete('cta_click');
      } else if (window.__lenis) {
        const maxS = maxScrollY();
        window.__lenis.scrollTo(maxS, { duration: 4.5 });
      }
    });

    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'BOSS_AUTOPLAY') {
        stopAutoPlay();
        autoPlayActive = true;
        const runBurgerAuto = () => {
          if (!autoPlayActive || completed) return;
          const st = typeof window.__state === 'function' ? window.__state() : null;
          if (!st || !st.introDone) {
            autoPlayTimer = setTimeout(runBurgerAuto, 250);
            return;
          }
          if (window.__lenis) {
            window.__lenis.scrollTo(maxScrollY(), { duration: 8.0 });
          }
        };
        runBurgerAuto();
      }
    });
  } else if (key === 'milkshake') {
    const visited = new Set([0]);
    const total = 4;
    const tabs = [...document.querySelectorAll('#tabs button')];
    startMonitor(() => {
      tabs.forEach((btn, idx) => {
        if (btn.getAttribute('aria-current') === 'true') visited.add(idx);
      });
      const ratio = Math.min(1, visited.size / Math.max(1, tabs.length || total));
      const activeTab = tabs.find((b) => b.getAttribute('aria-current') === 'true');
      const flavourName = activeTab ? activeTab.textContent.trim() : 'Berry';
      emitProgress(ratio * 100, `Blending ${flavourName} (${visited.size}/${tabs.length || total})`);

      if (tabs.length > 0 && visited.size >= tabs.length) {
        if (!dwellStart) dwellStart = performance.now();
        if (performance.now() - dwellStart > 900) {
          emitComplete('slider_complete');
        }
      } else {
        dwellStart = 0;
      }
    });

    document.addEventListener('click', (e) => {
      const shop = e.target.closest('.shop');
      if (shop) {
        e.preventDefault();
        emitComplete('cta_click');
      }
    });

    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'BOSS_AUTOPLAY') {
        stopAutoPlay();
        autoPlayActive = true;
        const advanceNext = () => {
          if (!autoPlayActive || completed) return;
          const nextBtn = document.getElementById('next');
          if (nextBtn) nextBtn.click();
          if (visited.size < (document.querySelectorAll('#tabs button').length || total)) {
            autoPlayTimer = setTimeout(advanceNext, 1800);
          }
        };
        advanceNext();
      }
    });
  }

  window.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'BOSS_STOP_AUTOPLAY') {
      stopAutoPlay();
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (e.data && e.data.type === 'BOSS_CLEANUP') {
      stopMonitor();
      stopAutoPlay();
      completed = true;
    }
  });

  post('BOSS_ANIM_READY');
})();
