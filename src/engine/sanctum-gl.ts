import * as THREE from 'three';
import gsap from 'gsap';

type SceneMode = 'home' | 'work' | 'about' | 'notfound';

class SanctumScene {
  private container: HTMLElement | null = null;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private relicGroup: THREE.Group | null = null;
  private coreMesh: THREE.Mesh | null = null;
  private outerRing: THREE.Mesh | null = null;
  private midRing: THREE.Mesh | null = null;
  private innerRing: THREE.Mesh | null = null;
  private pulseRing: THREE.Mesh | null = null;
  private embers: THREE.Points | null = null;
  private emberPositions: Float32Array | null = null;
  private emberSpeeds: Float32Array | null = null;

  private pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  private scrollProgress = 0;
  private boostSpin = 0;
  private reducedMotion = false;
  private started = false;
  private time = 0;

  public mount(container: HTMLElement): void {
    if (this.started && this.container === container) return;
    this.container = container;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const isMobile = width < 768;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x09090b, 0.08);

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    this.camera.position.set(0, 0.12, isMobile ? 7.4 : 5.8);

    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;

    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    // Dramatic RPG Lighting
    const ambient = new THREE.AmbientLight(0x302820, 1.4);
    this.scene.add(ambient);

    const keyLight = new THREE.PointLight(0xf2ce82, 30, 22, 1.7);
    keyLight.position.set(3.4, 2.9, 4.4);
    this.scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x5b76a8, 16, 18, 2);
    rimLight.position.set(-4.2, -2.2, -2.5);
    this.scene.add(rimLight);

    const goldUnder = new THREE.PointLight(0xd4a853, 12, 14, 2);
    goldUnder.position.set(0, -3.5, 2.2);
    this.scene.add(goldUnder);

    // Relic Group
    this.relicGroup = new THREE.Group();
    this.scene.add(this.relicGroup);

    // Sculpted Obsidian Core
    const coreGeo = new THREE.IcosahedronGeometry(1.08, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x171411,
      metalness: 0.9,
      roughness: 0.22,
      flatShading: true,
    });
    this.coreMesh = new THREE.Mesh(coreGeo, coreMat);
    this.relicGroup.add(this.coreMesh);

    const wireEdges = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.16, 0));
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xf2ce82,
      transparent: true,
      opacity: 0.65,
    });
    this.coreMesh.add(new THREE.LineSegments(wireEdges, wireMat));

    // Nested Orbital Astrolabe Rings
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4a853,
      metalness: 0.94,
      roughness: 0.2,
    });
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0x8a6a31,
      metalness: 0.88,
      roughness: 0.3,
    });

    this.outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.02, 12, 96), goldMat);
    this.outerRing.rotation.set(Math.PI * 0.34, Math.PI * 0.14, 0);
    this.relicGroup.add(this.outerRing);

    this.midRing = new THREE.Mesh(new THREE.TorusGeometry(1.76, 0.016, 12, 84), bronzeMat);
    this.midRing.rotation.set(-Math.PI * 0.28, Math.PI * 0.32, 0.4);
    this.relicGroup.add(this.midRing);

    this.innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.012, 10, 64), goldMat);
    this.innerRing.rotation.set(Math.PI * 0.48, -Math.PI * 0.2, 0);
    this.relicGroup.add(this.innerRing);

    // Expanding 3D Shockwave Ring (fires on clicks & mission switches!)
    const pulseGeo = new THREE.RingGeometry(1.2, 1.28, 48);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xf2ce82,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    this.pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
    this.relicGroup.add(this.pulseRing);

    // Drifting Golden Embers
    const count = isMobile ? 100 : 240;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
      speeds[i] = 0.0025 + Math.random() * 0.006;
    }
    this.emberPositions = positions;
    this.emberSpeeds = speeds;

    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const emberMat = new THREE.PointsMaterial({
      color: 0xf2ce82,
      size: isMobile ? 0.048 : 0.04,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.embers = new THREE.Points(emberGeo, emberMat);
    this.scene.add(this.embers);

    window.addEventListener('resize', this.onResize, { passive: true });
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    window.addEventListener('pointerdown', this.onPointerDown, { passive: true });

    this.started = true;
    this.renderFrame();

    if (!this.reducedMotion) {
      gsap.ticker.add(this.tick);
    }
  }

  public setScrollProgress(progress: number): void {
    this.scrollProgress = progress;
  }

  /** Fires a dramatic 3D pulse & spin surge when switching missions or clicking */
  public triggerPulse(strength = 1): void {
    if (this.reducedMotion || !this.pulseRing) return;
    this.boostSpin = Math.min(0.18, this.boostSpin + 0.075 * strength);

    const mat = this.pulseRing.material as THREE.MeshBasicMaterial;
    gsap.killTweensOf(this.pulseRing.scale);
    gsap.killTweensOf(mat);

    this.pulseRing.scale.setScalar(0.85);
    mat.opacity = 0.75;

    gsap.to(this.pulseRing.scale, {
      x: 3.1,
      y: 3.1,
      z: 3.1,
      duration: 0.75,
      ease: 'power3.out',
    });
    gsap.to(mat, {
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out',
    });
  }

  /** Shifts camera angle smoothly when hovering AAA Main Menu items or switching Quests */
  public focusAngle(xOffset: number, yOffset: number, zDepth?: number): void {
    if (!this.relicGroup || !this.camera || this.reducedMotion) return;
    const isMobile = window.innerWidth < 768;
    gsap.to(this.relicGroup.position, {
      x: isMobile ? 0 : xOffset,
      y: yOffset,
      duration: 0.85,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    if (typeof zDepth === 'number') {
      gsap.to(this.camera.position, {
        z: isMobile ? zDepth + 1.4 : zDepth,
        duration: 0.85,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  }

  public setMode(mode: SceneMode): void {
    if (!this.relicGroup || !this.camera) return;
    const isMobile = window.innerWidth < 768;

    const presets: Record<SceneMode, { x: number; y: number; z: number; scale: number }> = {
      home: { x: isMobile ? 0 : 1.05, y: 0.05, z: isMobile ? 7.4 : 5.7, scale: 1.04 },
      work: { x: isMobile ? 0 : 1.9, y: 0.35, z: isMobile ? 8.4 : 7.1, scale: 0.88 },
      about: { x: isMobile ? 0 : -1.55, y: 0.1, z: isMobile ? 7.9 : 6.4, scale: 0.94 },
      notfound: { x: 0, y: 0, z: 6.2, scale: 1.06 },
    };

    const target = presets[mode];
    if (this.reducedMotion) {
      this.relicGroup.position.set(target.x, target.y, 0);
      this.relicGroup.scale.setScalar(target.scale);
      this.camera.position.z = target.z;
      this.renderFrame();
      return;
    }

    this.triggerPulse(1.2);
    gsap.to(this.relicGroup.position, {
      x: target.x,
      y: target.y,
      duration: 1.05,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    gsap.to(this.relicGroup.scale, {
      x: target.scale,
      y: target.scale,
      z: target.scale,
      duration: 1.05,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    gsap.to(this.camera.position, {
      z: target.z,
      duration: 1.05,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }

  private onPointerMove = (e: PointerEvent): void => {
    this.pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
    this.pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
  };

  private onPointerDown = (): void => {
    this.triggerPulse(0.7);
  };

  private onResize = (): void => {
    if (!this.camera || !this.renderer) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 768 ? 1.5 : 2));
    if (this.reducedMotion) this.renderFrame();
  };

  private tick = (_time: number, deltaTime: number): void => {
    if (document.hidden || !this.relicGroup || !this.coreMesh) return;
    const dt = Math.min(deltaTime / 16.667, 2);
    this.time += 0.0085 * dt;

    this.pointer.x += (this.pointer.targetX - this.pointer.x) * 0.06 * dt;
    this.pointer.y += (this.pointer.targetY - this.pointer.y) * 0.06 * dt;
    this.boostSpin *= 0.94;

    this.coreMesh.rotation.y += (0.0045 + this.boostSpin) * dt;
    this.coreMesh.rotation.x = Math.sin(this.time * 0.75) * 0.18 + this.scrollProgress * 0.95;

    if (this.outerRing) {
      this.outerRing.rotation.z += (0.0032 + this.boostSpin * 0.65) * dt;
      this.outerRing.rotation.x = Math.PI * 0.34 + this.scrollProgress * 0.5;
    }
    if (this.midRing) {
      this.midRing.rotation.y -= (0.004 + this.boostSpin * 0.5) * dt;
      this.midRing.rotation.z -= 0.0022 * dt;
    }
    if (this.innerRing) {
      this.innerRing.rotation.x += (0.005 + this.boostSpin * 0.8) * dt;
    }

    // Noticeable responsive 3D parallax tilt toward pointer
    this.relicGroup.rotation.y = this.pointer.x * 0.42 + this.scrollProgress * 0.7;
    this.relicGroup.rotation.x = -this.pointer.y * 0.28;

    if (this.embers && this.emberPositions && this.emberSpeeds) {
      const posAttr = this.embers.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < this.emberSpeeds.length; i++) {
        let y = this.emberPositions[i * 3 + 1] + (this.emberSpeeds[i] + this.boostSpin * 0.08) * dt;
        if (y > 5.4) y = -5.4;
        this.emberPositions[i * 3 + 1] = y;
        this.emberPositions[i * 3] += Math.sin(this.time + i) * 0.0014 * dt;
      }
      posAttr.needsUpdate = true;
      this.embers.rotation.y = this.pointer.x * 0.09;
    }

    this.renderFrame();
  };

  private renderFrame(): void {
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

export const sanctumScene = new SanctumScene();
