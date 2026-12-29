/* =====================================================================
   BOSS CAFE — 7-Book 3D Collectible Carousel
   Exactly 7 unique 3D food books (zero duplicates):
   01 Cake · 02 Chocolate · 03 Pie · 04 Milkshake · 05 Brownie · 06 Pasta · 07 Burger
   Smooth linear-arc positioning, 3D spine + page-edge thickness, spotlight,
   drag / touch swipe / keyboard / arrow navigation, and 3D cover-open launch.
   ===================================================================== */

const BOOKS = [
  {
    id: 'cake',
    num: '01',
    category: 'Cake',
    title: 'RUBELLE STRAWBERRY MELT',
    description: 'Velvety vanilla sponge layered with whipped chantilly cream and glossy strawberry coulis.',
    accent: '#e07b6e',
    spineTone: 'linear-gradient(180deg, #5c2426 0%, #240d0f 100%)',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 'chocolate',
    num: '02',
    category: 'Chocolate',
    title: 'CHERRY CHOCOLATE',
    description: 'Crisp dark chocolate shell concealing tart Morello cherry compote and shaved cocoa curls.',
    accent: '#c25a5d',
    spineTone: 'linear-gradient(180deg, #4b1d22 0%, #19090b 100%)',
    image: 'assets/covers/chocolate.jpg',
  },
  {
    id: 'pie',
    num: '03',
    category: 'Pie',
    title: 'ORCHARD PIE',
    description: 'Flaky all-butter golden lattice crust baked around warm cinnamon-spiced orchard apples.',
    accent: '#e39b4f',
    spineTone: 'linear-gradient(180deg, #5a381b 0%, #1e1108 100%)',
    image: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 'milkshake',
    num: '04',
    category: 'Milkshake',
    title: 'BLENDY MILKSHAKE',
    description: 'Thick chilled strawberry, Belgian cocoa, and velvety gelato spun to perfection.',
    accent: '#e49bb6',
    spineTone: 'linear-gradient(180deg, #55283b 0%, #1e0d14 100%)',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 'brownie',
    num: '05',
    category: 'Brownie',
    title: 'MIDNIGHT FUDGE',
    description: 'Rich brown-butter dark chocolate brownie layered with molten fudge and crisp edges.',
    accent: '#c89260',
    spineTone: 'linear-gradient(180deg, #452919 0%, #140b06 100%)',
    image: 'assets/covers/brownie.jpg',
  },
  {
    id: 'pasta',
    num: '06',
    category: 'Pasta',
    title: 'PEANUT PASTA',
    description: 'Artisanal bronze-cut pasta tossed in roasted peanut emulsion, garlic, and Calabrian chilli.',
    accent: '#e36b4f',
    spineTone: 'linear-gradient(180deg, #5b281c 0%, #1f0c08 100%)',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 'burger',
    num: '07',
    category: 'Burger',
    title: 'BURGER STACK',
    description: 'Seared smash patties stacked with aged cheddar, crisp greens, and toasted brioche.',
    accent: '#e6b84c',
    spineTone: 'linear-gradient(180deg, #584118 0%, #1c1306 100%)',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=900&auto=format&fit=crop',
  },
];

export class VasariCravingsShelf {
  constructor({ containerEl, onSelect, onLoaded }) {
    this.containerEl = containerEl;
    this.onSelect = onSelect;
    this.onLoaded = onLoaded;

    this.shelfEl = containerEl.querySelector('#vasari-shelf');
    this.stageEl = containerEl.querySelector('#vasari-stage');
    this.capTitle = containerEl.querySelector('#vasari-cap-t');
    this.capDesc = containerEl.querySelector('#vasari-cap-d');
    this.openStoryBtn = containerEl.querySelector('#vasari-open-story');
    this.prevBtn = containerEl.querySelector('#vasari-prev');
    this.nextBtn = containerEl.querySelector('#vasari-next');
    this.pillsWrap = containerEl.querySelector('#book-category-pills');

    this.N = BOOKS.length; // Strictly 7 unique books
    this.activeIndex = 3; // Center on Book 04 (Milkshake) so 3 sit left & 3 sit right
    this.s = this.activeIndex;
    this.T = this.activeIndex;
    this.hoverIdx = -1;
    this.isOpening = false;

    this.W = window.innerWidth;
    this.bookH = 320;
    this.bookW = 220;
    this.bookD = 42;
    this.stepX = 112;
    this.mx = this.W / 2;
    this.my = window.innerHeight / 2;
    this.tiltX = 0;
    this.tiltY = 0;

    this.dragging = false;
    this.dragMoved = false;
    this.dx0 = 0;
    this.T0 = 0;
    this.wheelTimer = null;

    this.running = false;
    this.disposed = false;
    this.raf = 0;
    this.lastTime = performance.now();
    this.reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.books = [];
    this.pills = [];

    this.buildBooks();
    this.buildCategoryPills();
    this.measure();
    this.bindEvents();
    this.setActive(this.activeIndex, true);

    if (this.onLoaded) this.onLoaded();
  }

  buildBooks() {
    if (!this.stageEl) return;
    this.stageEl.innerHTML = '';
    this.books = [];

    BOOKS.forEach((book, idx) => {
      const el = document.createElement('article');
      el.className = 'food-book';
      el.dataset.bookId = book.id;
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', `${book.num} ${book.title} (${book.category})`);

      el.innerHTML = `
        <div class="book-3d">
          <div class="book-face book-front" style="background-image:url('${book.image}');--book-accent:${book.accent}">
            <div class="book-texture"></div>
            <div class="book-vignette"></div>
            <div class="book-top-bar">
              <span class="book-edition">EDITION ${book.num}</span>
              <span class="book-cat-tag">${book.category.toUpperCase()}</span>
            </div>
            <div class="book-cover-footer">
              <h3 class="book-cover-title">${book.title}</h3>
              <span class="book-cover-cta">OPEN STORY →</span>
            </div>
          </div>
          <div class="book-face book-spine" style="background:${book.spineTone};--book-accent:${book.accent}">
            <span class="spine-num">${book.num}</span>
            <span class="spine-title">${book.title}</span>
            <span class="spine-dot"></span>
          </div>
          <div class="book-face book-pages"></div>
          <div class="book-face book-back"></div>
        </div>
        <div class="book-floor-shadow"></div>
      `;

      el.addEventListener('pointerenter', () => { this.hoverIdx = idx; this.wake(); });
      el.addEventListener('pointerleave', () => { if (this.hoverIdx === idx) { this.hoverIdx = -1; this.wake(); } });
      el.addEventListener('click', () => {
        if (this.dragMoved || this.isOpening) return;
        if (Math.abs(this.s - idx) < 0.35 && this.activeIndex === idx) {
          this.openBookAndLaunch(idx);
        } else {
          this.goToIndex(idx);
        }
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (this.activeIndex === idx) this.openBookAndLaunch(idx);
          else this.goToIndex(idx);
        }
      });

      this.stageEl.appendChild(el);
      this.books.push({ el, box: el.querySelector('.book-3d'), book, idx, lift: 0 });
    });
  }

  buildCategoryPills() {
    if (!this.pillsWrap) return;
    this.pillsWrap.innerHTML = '';
    this.pills = BOOKS.map((book, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'book-cat-pill';
      btn.dataset.bookId = book.id;
      btn.innerHTML = `<span class="pill-dot" style="--dot:${book.accent}"></span><span>${book.category}</span>`;
      btn.addEventListener('click', () => {
        if (this.isOpening) return;
        this.goToIndex(idx);
      });
      this.pillsWrap.appendChild(btn);
      return btn;
    });
  }

  measure() {
    if (!this.shelfEl || !this.stageEl || this.disposed) return;
    this.W = this.containerEl.clientWidth || window.innerWidth;
    const ch = this.containerEl.clientHeight || window.innerHeight;

    if (this.W < 680) {
      // Phone portrait & compact screens: fits cleanly inside 100dvh with header + controls
      this.bookH = Math.max(175, Math.min(ch * 0.33, this.W * 0.52, 250));
      this.bookW = Math.round(this.bookH * 0.68);
      this.bookD = Math.round(this.bookH * 0.14);
      this.stepX = Math.round(this.bookW * 0.90);
    } else if (this.W < 1080) {
      // Tablet
      this.bookH = Math.max(230, Math.min(ch * 0.38, this.W * 0.27));
      this.bookW = Math.round(this.bookH * 0.68);
      this.bookD = Math.round(this.bookH * 0.14);
      this.stepX = Math.round(this.bookW * 0.66);
    } else {
      // Desktop: all 7 large books visible across one clean horizontal arc
      this.bookH = Math.max(255, Math.min(ch * 0.42, 365));
      this.bookW = Math.round(this.bookH * 0.68);
      this.bookD = Math.round(this.bookH * 0.14);
      this.stepX = Math.min(Math.round(this.W * 0.118), Math.round(this.bookW * 0.72));
    }

    this.stageEl.style.setProperty('--bk-h', `${this.bookH}px`);
    this.stageEl.style.setProperty('--bk-w', `${this.bookW}px`);
    this.stageEl.style.setProperty('--bk-d', `${this.bookD}px`);
    this.shelfEl.style.height = `${this.bookH + (this.W < 680 ? 34 : 52)}px`;
    this.wake();
  }

  resize() {
    this.measure();
  }

  goToIndex(idx) {
    const clamped = ((idx % this.N) + this.N) % this.N;
    this.T = clamped;
    this.setActive(clamped);
    this.wake();
  }

  focusCategory(id) {
    const idx = BOOKS.findIndex((b) => b.id === id);
    if (idx >= 0) this.goToIndex(idx);
  }

  setExternalHover(id) {
    if (id) this.focusCategory(id);
  }

  setActive(idx, immediate = false) {
    if (!immediate && idx === this.activeIndex) return;
    this.activeIndex = idx;
    const book = BOOKS[idx];
    if (this.capTitle) this.capTitle.textContent = book.title;
    if (this.capDesc) this.capDesc.textContent = book.description;
    if (this.openStoryBtn) {
      this.openStoryBtn.style.setProperty('--btn-accent', book.accent);
    }
    this.containerEl.style.setProperty('--active-accent', book.accent);
    this.pills.forEach((p, i) => p.classList.toggle('active', i === idx));
    this.books.forEach((b, i) => b.el.classList.toggle('is-active', i === idx));
  }

  openBookAndLaunch(idx = this.activeIndex) {
    if (this.isOpening) return;
    const entry = this.books[idx];
    if (!entry) return;
    this.isOpening = true;
    this.T = idx;
    this.s = idx;
    this.setActive(idx, true);

    entry.el.classList.add('is-opening');
    setTimeout(() => {
      entry.el.classList.remove('is-opening');
      this.isOpening = false;
      if (this.onSelect) this.onSelect(entry.book.id);
    }, this.reduceMotion ? 60 : 460);
  }

  bindEvents() {
    this._onResize = () => this.measure();
    window.addEventListener('resize', this._onResize);

    this.prevBtn?.addEventListener('click', () => {
      if (this.isOpening) return;
      this.goToIndex(this.activeIndex - 1);
    });
    this.nextBtn?.addEventListener('click', () => {
      if (this.isOpening) return;
      this.goToIndex(this.activeIndex + 1);
    });
    this.openStoryBtn?.addEventListener('click', () => this.openBookAndLaunch(this.activeIndex));

    this._onPointerDown = (e) => {
      if (this.isOpening) return;
      this.dragging = true;
      this.dragMoved = false;
      this.dx0 = e.clientX;
      this.T0 = this.T;
      this.wake();
    };
    this._onPointerUp = () => {
      if (this.dragging) {
        this.dragging = false;
        const snapped = Math.max(0, Math.min(this.N - 1, Math.round(this.T)));
        this.T = snapped;
        this.setActive(snapped);
        this.wake();
        setTimeout(() => { this.dragMoved = false; }, 0);
      }
    };
    this._onPointerMove = (e) => {
      const rect = this.containerEl.getBoundingClientRect();
      this.mx = e.clientX - rect.left;
      this.my = e.clientY - rect.top;
      if (this.dragging) {
        const dx = e.clientX - this.dx0;
        if (Math.abs(dx) > 6) this.dragMoved = true;
        if (this.dragMoved) {
          this.T = Math.max(-0.25, Math.min(this.N - 0.75, this.T0 - dx / this.stepX));
        }
      }
      this.wake();
    };
    this._onWheel = (e) => {
      if (this.isOpening) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) / this.stepX * 0.55;
        this.T = Math.max(0, Math.min(this.N - 1, this.T + delta));
        this.wake();
        clearTimeout(this.wheelTimer);
        this.wheelTimer = setTimeout(() => {
          const snapped = Math.max(0, Math.min(this.N - 1, Math.round(this.T)));
          this.T = snapped;
          this.setActive(snapped);
          this.wake();
        }, 120);
      }
    };
    this._onKeyDown = (e) => {
      if (!this.running || this.containerEl.hidden || this.isOpening) return;
      if (document.body.classList.contains('cinema-locked')) return;
      if (e.key === 'ArrowRight') this.goToIndex(this.activeIndex + 1);
      else if (e.key === 'ArrowLeft') this.goToIndex(this.activeIndex - 1);
    };

    this.shelfEl?.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointerup', this._onPointerUp);
    this.containerEl.addEventListener('pointermove', this._onPointerMove, { passive: true });
    this.shelfEl?.addEventListener('wheel', this._onWheel, { passive: false });
    window.addEventListener('keydown', this._onKeyDown);
  }

  wake() {
    if (!this.running || this.disposed || this.raf) return;
    this.lastTime = performance.now();
    this.raf = requestAnimationFrame((t) => this._step(t));
  }

  _step(now) {
    this.raf = 0;
    if (!this.running || this.disposed) return;

    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    const k = this.reduceMotion ? 1 : 1 - Math.exp(-dt * (this.dragging ? 18 : 7.5));
    this.s += (this.T - this.s) * k;
    if (Math.abs(this.T - this.s) < 1e-4) this.s = this.T;

    const nearest = Math.max(0, Math.min(this.N - 1, Math.round(this.s)));
    if (nearest !== this.activeIndex) this.setActive(nearest);

    const ka = 1 - Math.exp(-dt * 8);
    const targetTY = ((this.mx - this.W / 2) / Math.max(1, this.W)) * 10;
    const ch = this.containerEl.clientHeight || 700;
    const targetTX = -((this.my - ch * 0.48) / Math.max(1, ch)) * 6;
    this.tiltY += (targetTY - this.tiltY) * ka;
    this.tiltX += (targetTX - this.tiltX) * ka;
    if (Math.abs(targetTY - this.tiltY) < 0.02) this.tiltY = targetTY;
    if (Math.abs(targetTX - this.tiltX) < 0.02) this.tiltX = targetTX;

    let anyMoving = this.dragging || Math.abs(this.T - this.s) > 1e-4 || Math.abs(targetTY - this.tiltY) > 0.02 || Math.abs(targetTX - this.tiltX) > 0.02;

    const isMobile = this.W < 680;
    for (const item of this.books) {
      const d = item.idx - this.s;
      const ad = Math.abs(d);
      const isCenter = Math.max(0, 1 - ad);

      const hoverTarget = item.idx === this.hoverIdx && !this.isOpening ? 1 : 0;
      item.lift += (hoverTarget - item.lift) * (this.reduceMotion ? 1 : 1 - Math.exp(-dt * 12));
      if (Math.abs(hoverTarget - item.lift) < 0.005) item.lift = hoverTarget;
      else anyMoving = true;

      const spreadExtra = Math.sign(d) * Math.min(1, ad) * (this.bookW * 0.24);
      const x = d * this.stepX + spreadExtra;
      const z = isCenter * 95 - ad * (isMobile ? 65 : 34);
      const y = -isCenter * 6 - item.lift * 14 + ad * 4;
      const scale = isMobile
        ? Math.max(0.7, 1.05 - ad * 0.22)
        : Math.max(0.76, 1.08 - ad * 0.09);

      const baseRotY = d === 0 ? -6 : (d < 0 ? 28 + Math.min(16, ad * 4) : -28 - Math.min(16, ad * 4));
      const rotY = baseRotY * (1 - isCenter * 0.78) + this.tiltY * isCenter;
      const rotX = this.tiltX * isCenter;

      item.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      item.box.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      item.el.style.zIndex = String(Math.round(100 - ad * 10));
      item.el.style.opacity = isMobile && ad > 1.85 ? '0' : '1';
    }

    if (anyMoving) {
      this.raf = requestAnimationFrame((t) => this._step(t));
    }
  }

  start() {
    if (this.running || this.disposed) return;
    this.running = true;
    this.wake();
  }

  pause() {
    this.running = false;
    if (this.raf) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
  }

  dispose() {
    this.pause();
    this.disposed = true;
    clearTimeout(this.wheelTimer);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('keydown', this._onKeyDown);
    this.shelfEl?.removeEventListener('pointerdown', this._onPointerDown);
    this.shelfEl?.removeEventListener('wheel', this._onWheel);
    this.containerEl?.removeEventListener('pointermove', this._onPointerMove);
  }
}

window.BossVasariShelf = { VasariCravingsShelf };
window.dispatchEvent(new Event('boss-vasari-shelf-ready'));
