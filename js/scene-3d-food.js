import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const FOOD_SPECS = [
  {
    id: 'cake',
    label: 'CAKE',
    story: 'Rubelle Strawberry Melt',
    accent: '#e07b6e',
    model: 'assets/models/cake.glb',
    baseScale: 1.52,
    tilt: [0.22, -0.35, 0.04],
    motion: { ampY: 0.19, ampX: 0.06, speed: 1.05, phase: 0.0, spin: 0.34, wobble: 0.05 },
  },
  {
    id: 'chocolate',
    label: 'CHOCOLATE',
    story: 'Cherry Chocolate',
    accent: '#c25a5d',
    model: 'assets/models/chocolate.glb',
    baseScale: 1.48,
    tilt: [0.26, 0.38, -0.14],
    motion: { ampY: 0.16, ampX: 0.11, speed: 1.18, phase: 1.1, spin: -0.30, wobble: 0.08 },
  },
  {
    id: 'pie',
    label: 'PIE',
    story: 'Orchard Pie',
    accent: '#e39b4f',
    model: 'assets/models/pie.glb',
    baseScale: 1.68,
    tilt: [0.38, 0.18, 0.02],
    motion: { ampY: 0.20, ampX: 0.05, speed: 0.92, phase: 2.2, spin: 0.28, wobble: 0.06 },
  },
  {
    id: 'milkshake',
    label: 'MILKSHAKE',
    story: 'Blendy Smoothies',
    accent: '#e49bb6',
    model: 'assets/models/milkshake.glb',
    baseScale: 1.58,
    tilt: [0.16, -0.25, 0.06],
    motion: { ampY: 0.22, ampX: 0.07, speed: 1.25, phase: 3.1, spin: -0.36, wobble: 0.07 },
  },
  {
    id: 'brownie',
    label: 'BROWNIE',
    story: 'Waffle Layer Fudge',
    accent: '#c89260',
    model: 'assets/models/brownie.glb',
    baseScale: 1.62,
    tilt: [0.34, 0.48, -0.06],
    motion: { ampY: 0.17, ampX: 0.09, speed: 0.98, phase: 4.0, spin: 0.31, wobble: 0.07 },
  },
  {
    id: 'pasta',
    label: 'PASTA',
    story: 'Peanut Pasta',
    accent: '#e36b4f',
    model: 'assets/models/pasta.glb',
    baseScale: 1.64,
    tilt: [0.36, -0.14, 0.02],
    motion: { ampY: 0.18, ampX: 0.12, speed: 1.08, phase: 5.0, spin: -0.27, wobble: 0.05 },
  },
  {
    id: 'burger',
    label: 'BURGER',
    story: 'Burger Stack',
    accent: '#e6b84c',
    model: 'assets/models/burger.glb',
    baseScale: 1.54,
    tilt: [0.24, -0.42, 0.05],
    motion: { ampY: 0.21, ampX: 0.06, speed: 1.14, phase: 5.9, spin: 0.33, wobble: 0.06 },
  },
];

function createRadialShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 10, 128, 128, 122);
  grad.addColorStop(0, 'rgba(5, 2, 1, 0.68)');
  grad.addColorStop(0.45, 'rgba(10, 5, 3, 0.32)');
  grad.addColorStop(1, 'rgba(10, 5, 3, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHaloRingTexture(colorHex) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 56, 128, 128, 124);
  grad.addColorStop(0, 'rgba(216, 167, 106, 0)');
  grad.addColorStop(0.55, colorHex + '55');
  grad.addColorStop(0.75, 'rgba(255, 230, 185, 0.65)');
  grad.addColorStop(1, 'rgba(216, 167, 106, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class FloatingFoodStage {
  constructor({ canvas, tooltipEl, containerEl, onSelect, onLoaded }) {
    this.canvas = canvas;
    this.tooltipEl = tooltipEl;
    this.containerEl = containerEl;
    this.onSelect = onSelect;
    this.onLoaded = onLoaded;

    this.items = [];
    this.hitMeshes = [];
    this.hoveredId = null;
    this.externalHoverId = null;
    this.running = false;
    this.disposed = false;
    this.raf = 0;
    this.clock = new THREE.Clock();
    this.pointer = new THREE.Vector2(0, 0);
    this.pointerScreen = { x: 0, y: 0, active: false };
    this.smoothPointer = new THREE.Vector2(0, 0);
    this.raycaster = new THREE.Raycaster();
    this._proj = new THREE.Vector3();
    this._rect = null;
    this._needsRaycast = false;
    this._headerBottom = 195;
    this._dockTop = 620;
    this._lastTipKey = '';
    this._lastTipPos = '';

    this.initScene();
    this.loadModels();
    this.bindEvents();
  }

  initScene() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = false;

    this.scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.85;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
    this.camera.position.set(0, 0.58, 15.0);

    // Warm studio lighting matching Oat & Ember / Espresso aesthetics
    const hemi = new THREE.HemisphereLight('#fff0dc', '#26140c', 0.78);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#fff2de', 1.9);
    keyLight.position.set(-5, 9, 8);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#e3a764', 1.35);
    rimLight.position.set(7, 3, -6);
    this.scene.add(rimLight);

    const fillLight = new THREE.PointLight('#d8a76a', 1.2, 26);
    fillLight.position.set(0, -3.5, 6);
    this.scene.add(fillLight);

    // Subtle floating golden crema/ember dust motes
    const dustCount = 48;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 20;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: '#e5b97d',
      size: 0.06,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.dust = new THREE.Points(dustGeo, dustMat);
    this.scene.add(this.dust);

    this.shadowTex = createRadialShadowTexture();
    this.resize();
  }

  computeLayoutPositions() {
    const w = this.containerEl.clientWidth || window.innerWidth;
    const h = this.containerEl.clientHeight || window.innerHeight;
    const aspect = w / Math.max(1, h);

    if (aspect < 0.85) {
      // Mobile portrait: balanced 2-3-2 vertical constellation inside safe middle zone
      this.camera.fov = 44;
      this.camera.position.set(0, 0.65, 17.2);
      this.camera.lookAt(0, 0.42, 0);
      this.camera.updateProjectionMatrix();
      return {
        cake: [-1.45, 1.25, 0.2],
        chocolate: [1.45, 1.25, 0.3],
        pie: [-1.85, -0.42, -0.2],
        milkshake: [0.0, -0.3, 0.7],
        brownie: [1.85, -0.42, -0.2],
        pasta: [-1.45, -2.02, 0.3],
        burger: [1.45, -2.02, 0.2],
      };
    }

    if (aspect < 1.32) {
      // Tablet / square layout cleanly framed below header and above dock
      this.camera.fov = 39;
      this.camera.position.set(0, 0.6, 15.6);
      this.camera.lookAt(0, 0.38, 0);
      this.camera.updateProjectionMatrix();
      return {
        cake: [-3.55, 0.72, -0.2],
        chocolate: [-1.2, 0.78, 0.45],
        pie: [1.2, 0.78, 0.35],
        milkshake: [3.55, 0.72, -0.15],
        brownie: [-2.4, -1.08, 0.55],
        pasta: [0.0, -1.18, 0.75],
        burger: [2.4, -1.08, 0.5],
      };
    }

    // Desktop / widescreen Oat & Ember constellation kept clear of header & dock
    this.camera.fov = 36;
    this.camera.position.set(0, 0.58, 15.0);
    this.camera.lookAt(0, 0.36, 0);
    this.camera.updateProjectionMatrix();
    return {
      cake: [-4.75, 0.78, -0.3],
      chocolate: [-1.72, 0.82, 0.45],
      pie: [1.72, 0.82, 0.35],
      milkshake: [4.75, 0.78, -0.25],
      brownie: [-3.2, -0.88, 0.55],
      pasta: [0.0, -0.96, 0.85],
      burger: [3.2, -0.88, 0.5],
    };
  }

  async loadModels() {
    const loader = new GLTFLoader();
    const positions = this.computeLayoutPositions();

    const loadOne = async (spec) => {
      const root = new THREE.Group();
      const pivot = new THREE.Group();
      root.add(pivot);

      try {
        const gltf = await loader.loadAsync(spec.model);
        const model = gltf.scene;

        // Normalize model center and scale to a consistent studio size
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const normScale = spec.baseScale / maxDim;

        model.position.sub(center);
        model.scale.setScalar(normScale);

        model.traverse((obj) => {
          if (obj.isMesh && obj.material) {
            obj.material = obj.material.clone();
            // Subtle appetizing specular polish while preserving original PBR textures
            if (obj.material.roughness !== undefined) {
              obj.material.roughness = Math.max(0.22, obj.material.roughness * 0.88);
            }
            obj.material.needsUpdate = true;
          }
        });

        pivot.add(model);
      } catch (err) {
        console.warn(`Could not load ${spec.model}:`, err);
        const fallback = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.75, 2),
          new THREE.MeshStandardMaterial({ color: spec.accent, roughness: 0.35, metalness: 0.1 })
        );
        pivot.add(fallback);
      }

      pivot.rotation.set(...spec.tilt);

      // Soft shadow disc underneath
      const shadowMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.9, 1.9),
        new THREE.MeshBasicMaterial({
          map: this.shadowTex,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
        })
      );
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.position.y = -1.08;
      root.add(shadowMesh);

      // Golden hover highlight halo ring
      const haloMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(2.45, 2.45),
        new THREE.MeshBasicMaterial({
          map: createHaloRingTexture(spec.accent),
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      haloMesh.position.z = -0.55;
      root.add(haloMesh);

      // Generous invisible raycast collider so hovering & clicking feels effortless
      const hitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(1.02, 16, 12),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.userData.foodId = spec.id;
      root.add(hitMesh);
      this.hitMeshes.push(hitMesh);

      const pos = positions[spec.id] || [0, 0, 0];
      root.position.set(pos[0], pos[1], pos[2]);
      this.scene.add(root);

      this.items.push({
        spec,
        root,
        pivot,
        shadowMesh,
        haloMesh,
        basePos: new THREE.Vector3(...pos),
        hoverAmount: 0,
        spinOffset: 0,
      });
    };

    await Promise.all(FOOD_SPECS.map(loadOne));
    if (!this.disposed) {
      this.renderer.compile(this.scene, this.camera);
      this.renderOnce();
    }
    if (this.onLoaded) this.onLoaded();
  }

  resize() {
    if (!this.containerEl || this.disposed) return;
    const w = this.containerEl.clientWidth || window.innerWidth;
    const h = this.containerEl.clientHeight || window.innerHeight;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();

    this._rect = this.canvas.getBoundingClientRect();
    const headerEl = this.containerEl.querySelector('.cravings-header');
    const dockEl = this.containerEl.querySelector('.cravings-bottom-bar');
    this._headerBottom = headerEl && headerEl.offsetHeight ? headerEl.offsetTop + headerEl.offsetHeight : 195;
    this._dockTop = dockEl && dockEl.offsetTop ? dockEl.offsetTop : Math.max(260, h - 135);

    const positions = this.computeLayoutPositions();
    const isNarrow = w / Math.max(1, h) < 0.85;
    for (const item of this.items) {
      const p = positions[item.spec.id];
      if (p) item.basePos.set(p[0], p[1], p[2]);
      item.root.userData.mobileScale = isNarrow ? 0.78 : 1.0;
    }
    this._lastTipPos = '';
  }

  bindEvents() {
    this._onResize = () => this.resize();
    this._onScroll = () => {
      this._rect = this.canvas.getBoundingClientRect();
    };
    window.addEventListener('resize', this._onResize);
    window.addEventListener('scroll', this._onScroll, { passive: true });

    this._onPointerMove = (e) => {
      if (!this._rect || !this._rect.width || !this._rect.height) {
        this._rect = this.canvas.getBoundingClientRect();
      }
      const rect = this._rect;
      if (!rect || !rect.width || !rect.height) return;
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.pointerScreen = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
      this._needsRaycast = true;
    };

    this._onPointerLeave = () => {
      this.pointerScreen.active = false;
      this._needsRaycast = false;
      this.hoveredId = null;
      this.syncHoverUI();
    };

    this._onClick = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this._rect = rect;
      if (rect.width && rect.height) {
        this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      }
      this.updateHoverRaycast();
      const chosen = this.hoveredId || this.externalHoverId;
      if (chosen && this.onSelect) {
        this.onSelect(chosen);
      }
    };

    this.canvas.addEventListener('pointermove', this._onPointerMove, { passive: true });
    this.canvas.addEventListener('pointerleave', this._onPointerLeave);
    this.canvas.addEventListener('click', this._onClick);
  }

  updateHoverRaycast() {
    if (!this.hitMeshes.length) return;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.hitMeshes, false);
    const hitId = hits.length > 0 ? hits[0].object.userData.foodId : null;
    if (hitId !== this.hoveredId) {
      this.hoveredId = hitId;
      this.syncHoverUI();
    }
  }

  setExternalHover(id) {
    this.externalHoverId = id;
    this.syncHoverUI();
  }

  syncHoverUI() {
    const activeId = this.hoveredId || this.externalHoverId;
    if (!activeId) {
      if (this._lastTipKey) {
        this._lastTipKey = '';
        this._lastTipPos = '';
        this.canvas.style.cursor = 'default';
        if (this.tooltipEl) this.tooltipEl.classList.remove('visible', 'below');
      }
      return;
    }

    const item = this.items.find((it) => it.spec.id === activeId);
    if (!item || !this.tooltipEl) return;

    if (this._lastTipKey !== activeId) {
      this._lastTipKey = activeId;
      this.canvas.style.cursor = 'pointer';
      const titleEl = this.tooltipEl.querySelector('[data-tip-title]');
      const storyEl = this.tooltipEl.querySelector('[data-tip-story]');
      if (titleEl) titleEl.textContent = item.spec.label;
      if (storyEl) storyEl.textContent = `${item.spec.story} · Click to experience`;
      this.tooltipEl.style.setProperty('--tip-accent', item.spec.accent);
      this.tooltipEl.classList.add('visible');
    }

    // Place tooltip cleanly below upper-row models (never overlapping header) and above lower-row models
    this._proj.copy(item.root.position).project(this.camera);
    const cw = this.containerEl.clientWidth || window.innerWidth;
    const ch = this.containerEl.clientHeight || window.innerHeight;
    const sx = (this._proj.x * 0.5 + 0.5) * cw;
    const sy = (-this._proj.y * 0.5 + 0.5) * ch;

    const placeBelow = sy < Math.max(this._headerBottom + 135, ch * 0.50);
    const clampedX = Math.round(Math.max(130, Math.min(cw - 130, sx)));
    const clampedY = placeBelow
      ? Math.round(Math.min(this._dockTop - 88, Math.max(this._headerBottom + 12, sy + 72)))
      : Math.round(Math.max(this._headerBottom + 94, Math.min(this._dockTop - 20, sy - 76)));

    const posKey = `${clampedX}:${clampedY}:${placeBelow ? 'b' : 'a'}`;
    if (posKey !== this._lastTipPos) {
      this._lastTipPos = posKey;
      this.tooltipEl.classList.toggle('below', placeBelow);
      this.tooltipEl.style.left = `${clampedX}px`;
      this.tooltipEl.style.top = `${clampedY}px`;
    }
  }

  renderOnce() {
    if (this.disposed) return;
    this.renderer.render(this.scene, this.camera);
  }

  start() {
    if (this.running || this.disposed) return;
    this.running = true;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.clock.start();
    const loop = () => {
      if (!this.running || this.disposed) return;
      const dt = Math.min(0.033, this.clock.getDelta());
      const elapsed = reduceMotion ? 0 : this.clock.elapsedTime;

      if (this._needsRaycast) {
        this._needsRaycast = false;
        this.updateHoverRaycast();
      }

      // Smooth mouse parallax
      this.smoothPointer.x += (this.pointer.x - this.smoothPointer.x) * 0.08;
      this.smoothPointer.y += (this.pointer.y - this.smoothPointer.y) * 0.08;

      const baseCamY = this.camera.aspect < 0.85 ? 0.65 : this.camera.aspect < 1.32 ? 0.6 : 0.58;
      const lookY = this.camera.aspect < 0.85 ? 0.42 : this.camera.aspect < 1.32 ? 0.38 : 0.36;
      this.camera.position.x = this.smoothPointer.x * 0.42;
      this.camera.position.y = baseCamY + this.smoothPointer.y * 0.24;
      this.camera.lookAt(0, lookY, 0);

      // Slowly drift golden dust motes
      if (this.dust) {
        this.dust.rotation.y = elapsed * 0.025;
        this.dust.position.y = Math.sin(elapsed * 0.4) * 0.18;
      }

      const activeId = this.hoveredId || this.externalHoverId;
      for (const item of this.items) {
        const m = item.spec.motion;
        const isHovered = item.spec.id === activeId;
        item.hoverAmount += ((isHovered ? 1 : 0) - item.hoverAmount) * 0.12;

        // Distinct organic floating trajectory per food item
        const t = elapsed * m.speed + m.phase;
        const floatY = Math.sin(t) * m.ampY + Math.cos(t * 0.65) * 0.05;
        const floatX = Math.sin(t * 0.72 + m.phase) * m.ampX;
        const floatZ = Math.cos(t * 0.55) * 0.12;

        item.root.position.set(
          item.basePos.x + floatX,
          item.basePos.y + floatY + item.hoverAmount * 0.16,
          item.basePos.z + floatZ + item.hoverAmount * 0.55
        );

        const mobileScale = item.root.userData.mobileScale || 1.0;
        const scale = mobileScale * (1.0 + item.hoverAmount * 0.22);
        item.root.scale.setScalar(scale);

        // Gentle continuous rotation + lively hover spin
        const spinSpeed = m.spin + item.hoverAmount * (m.spin >= 0 ? 0.85 : -0.85);
        item.spinOffset += spinSpeed * dt;
        item.pivot.rotation.y = item.spec.tilt[1] + item.spinOffset;
        item.pivot.rotation.x = item.spec.tilt[0] + Math.sin(t * 0.8) * m.wobble;
        item.pivot.rotation.z = item.spec.tilt[2] + Math.cos(t * 0.7) * (m.wobble * 0.8);

        // Shadow & golden highlight halo
        item.shadowMesh.material.opacity = 0.48 - floatY * 0.25 + item.hoverAmount * 0.14;
        const shadowScale = 1.0 - floatY * 0.12 + item.hoverAmount * 0.15;
        item.shadowMesh.scale.setScalar(shadowScale);

        item.haloMesh.material.opacity = item.hoverAmount * 0.88;
        item.haloMesh.rotation.z = elapsed * 0.4;
      }

      if (activeId) this.syncHoverUI();
      this.renderer.render(this.scene, this.camera);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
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
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('scroll', this._onScroll);
    this.canvas.removeEventListener('pointermove', this._onPointerMove);
    this.canvas.removeEventListener('pointerleave', this._onPointerLeave);
    this.canvas.removeEventListener('click', this._onClick);
    this.scene?.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
      for (const m of mats) {
        if (m.map) m.map.dispose();
        if (m.normalMap) m.normalMap.dispose();
        if (m.roughnessMap) m.roughnessMap.dispose();
        if (m.metalnessMap) m.metalnessMap.dispose();
        m.dispose();
      }
    });
    this.shadowTex?.dispose();
    this.envRT?.dispose();
    this.renderer?.dispose();
  }
}

window.BossFood3D = { FloatingFoodStage };
window.dispatchEvent(new Event('boss-food-3d-ready'));

