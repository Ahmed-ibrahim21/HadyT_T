import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { sanctumScene } from './sanctum-gl';
import { sanctumAudio } from './audio';
import { gamePointerFX } from './pointer-fx';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let initialized = false;
let pageCtx: gsap.Context | null = null;
let navigating = false;
let pageAbort: AbortController | null = null;

function isReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function syncHtmlFlags(): void {
  document.documentElement.classList.add('js');
  if (!isReducedMotion()) {
    document.documentElement.classList.add('motion');
  } else {
    document.documentElement.classList.remove('motion');
  }
}

function detectSceneMode(): 'home' | 'work' | 'about' | 'notfound' {
  const path = window.location.pathname;
  if (path === '/' || path === '') return 'home';
  if (path.startsWith('/work/')) return 'work';
  if (path.startsWith('/about')) return 'about';
  return 'notfound';
}

/* ==========================================================================
   Explorer XP & Achievement Toast System
   ========================================================================== */
const XP_KEY = 'sanctum_xp_v1';
const UNLOCKS_KEY = 'sanctum_unlocks_v1';

function getXP(): number {
  return Number(sessionStorage.getItem(XP_KEY) || '100');
}

function getUnlocks(): string[] {
  try {
    return JSON.parse(sessionStorage.getItem(UNLOCKS_KEY) || '[]');
  } catch {
    return [];
  }
}

function updateXpHud(): void {
  const xp = getXP();
  const maxXp = 600;
  const pct = Math.min(100, Math.round((xp / maxXp) * 100));
  const rank =
    xp >= 500 ? 'CODEX MASTER' : xp >= 350 ? 'VANGUARD' : xp >= 200 ? 'SCOUT' : 'INITIATE';

  const bar = document.getElementById('hud-xp-fill');
  const val = document.getElementById('hud-xp-val');
  const rankEl = document.getElementById('hud-xp-rank');
  if (bar) bar.style.width = `${pct}%`;
  if (val) val.textContent = `${xp} / ${maxXp} XP`;
  if (rankEl) rankEl.textContent = rank;
}

function awardXP(id: string, title: string, amount: number): void {
  const unlocks = getUnlocks();
  if (unlocks.includes(id)) return;
  unlocks.push(id);
  sessionStorage.setItem(UNLOCKS_KEY, JSON.stringify(unlocks));
  const nextXp = getXP() + amount;
  sessionStorage.setItem(XP_KEY, String(nextXp));
  updateXpHud();
  showToast(title, `+${amount} XP`);
}

function showToast(title: string, badge: string): void {
  const host = document.getElementById('game-toast-host');
  if (!host) return;

  const toast = document.createElement('div');
  toast.className = 'game-toast';
  toast.innerHTML = `
    <span class="toast-diamond" aria-hidden="true"></span>
    <div class="toast-copy">
      <span class="toast-kicker font-mono">DISCOVERY UNLOCKED</span>
      <strong class="toast-title font-display">${title}</strong>
    </div>
    <span class="toast-xp font-mono">${badge}</span>
  `;
  host.appendChild(toast);

  if (isReducedMotion()) {
    window.setTimeout(() => toast.remove(), 2600);
    return;
  }

  gsap.fromTo(
    toast,
    { x: 90, autoAlpha: 0 },
    {
      x: 0,
      autoAlpha: 1,
      duration: 0.45,
      ease: 'power3.out',
      onComplete: () => {
        gsap.to(toast, {
          x: 90,
          autoAlpha: 0,
          duration: 0.4,
          delay: 2.3,
          ease: 'power2.in',
          onComplete: () => toast.remove(),
        });
      },
    }
  );
}

/* ==========================================================================
   Smooth Scroll (Single Clock)
   ========================================================================== */
function initScroll(): void {
  if (isReducedMotion() || lenis) return;
  lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  });

  lenis.on('scroll', (e: { progress: number }) => {
    ScrollTrigger.update();
    sanctumScene.setScrollProgress(e.progress || 0);
  });

  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
    gamePointerFX.tick();
  });
  gsap.ticker.lagSmoothing(0);
}

/* ==========================================================================
   Directional Sliding Blade / Shutter Page Transitions
   ========================================================================== */
function leaveTransition(): Promise<void> {
  const curtain = document.getElementById('curtain');
  const leftBlade = curtain?.querySelector<HTMLElement>('.curtain-blade-left');
  const rightBlade = curtain?.querySelector<HTMLElement>('.curtain-blade-right');
  const sigil = curtain?.querySelector<HTMLElement>('.curtain-sigil');

  if (!curtain || !leftBlade || !rightBlade || isReducedMotion()) return Promise.resolve();

  sanctumAudio.playWarp();
  return new Promise((resolve) => {
    gsap.killTweensOf([curtain, leftBlade, rightBlade, sigil]);
    gsap.set(curtain, { autoAlpha: 1 });
    gsap.set(leftBlade, { xPercent: -102 });
    gsap.set(rightBlade, { xPercent: 102 });
    if (sigil) gsap.set(sigil, { autoAlpha: 0, scale: 0.92 });

    const tl = gsap.timeline({ onComplete: () => resolve() });
    tl.to([leftBlade, rightBlade], {
      xPercent: 0,
      duration: 0.42,
      ease: 'power4.inOut',
    });
    if (sigil) {
      tl.to(sigil, { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'power2.out' }, '-=0.14');
    }
  });
}

function enterTransition(): void {
  const curtain = document.getElementById('curtain');
  const leftBlade = curtain?.querySelector<HTMLElement>('.curtain-blade-left');
  const rightBlade = curtain?.querySelector<HTMLElement>('.curtain-blade-right');
  const sigil = curtain?.querySelector<HTMLElement>('.curtain-sigil');

  if (!curtain || !leftBlade || !rightBlade) return;
  if (isReducedMotion()) {
    gsap.set(curtain, { autoAlpha: 0 });
    return;
  }

  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(curtain, { autoAlpha: 0 });
    },
  });
  if (sigil) {
    tl.to(sigil, { autoAlpha: 0, scale: 1.06, duration: 0.18, ease: 'power2.in' });
  }
  tl.to(
    leftBlade,
    { xPercent: -102, duration: 0.54, ease: 'power4.inOut' },
    sigil ? '-=0.04' : 0
  );
  tl.to(rightBlade, { xPercent: 102, duration: 0.54, ease: 'power4.inOut' }, '<');
}

function cleanupPage(): void {
  pageCtx?.revert();
  pageCtx = null;
  pageAbort?.abort();
  pageAbort = null;
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

/* ==========================================================================
   AAA Main Menu Stack (Hero Interactive Selector)
   ========================================================================== */
function setupMainMenuStack(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-menu-option]');
  const previewTitle = document.getElementById('menu-intel-title');
  const previewDesc = document.getElementById('menu-intel-desc');
  const previewTag = document.getElementById('menu-intel-tag');
  if (!items.length) return;

  const activate = (el: HTMLElement) => {
    items.forEach((i) => i.classList.toggle('is-focused', i === el));
    if (previewTitle) previewTitle.textContent = el.dataset.intelTitle || '';
    if (previewDesc) previewDesc.textContent = el.dataset.intelDesc || '';
    if (previewTag) previewTag.textContent = el.dataset.intelTag || '';

    const angleX = Number(el.dataset.camX || 1.05);
    const angleY = Number(el.dataset.camY || 0.05);
    const angleZ = Number(el.dataset.camZ || 5.7);
    sanctumScene.focusAngle(angleX, angleY, angleZ);

    if (!isReducedMotion() && previewTitle && previewDesc) {
      gsap.fromTo(
        [previewTag, previewTitle, previewDesc],
        { x: -16, autoAlpha: 0.25 },
        { x: 0, autoAlpha: 1, duration: 0.34, stagger: 0.04, ease: 'power3.out', overwrite: 'auto' }
      );
    }
  };

  items.forEach((item) => {
    item.addEventListener('pointerenter', () => {
      sanctumAudio.playHover();
      activate(item);
    });
    item.addEventListener('focus', () => activate(item));
  });
}

/* ==========================================================================
   Interactive Horizontal Sliding Mission Select Deck
   ========================================================================== */
function setupMissionDeck(signal: AbortSignal): void {
  const deck = document.getElementById('mission-deck');
  if (!deck) return;

  const track = deck.querySelector<HTMLElement>('[data-deck-track]');
  const slides = Array.from(deck.querySelectorAll<HTMLElement>('[data-mission-slide]'));
  const prevBtn = document.querySelector<HTMLButtonElement>('[data-deck-prev]');
  const nextBtn = document.querySelector<HTMLButtonElement>('[data-deck-next]');
  const dots = Array.from(deck.querySelectorAll<HTMLButtonElement>('[data-deck-dot]'));
  const counter = document.getElementById('deck-counter');

  // Briefing panel elements
  const briefCode = document.getElementById('brief-code');
  const briefTitle = document.getElementById('brief-title');
  const briefSub = document.getElementById('brief-sub');
  const briefClient = document.getElementById('brief-client');
  const briefTools = document.getElementById('brief-tools');
  const briefLink = document.getElementById('brief-launch') as HTMLAnchorElement | null;

  if (!track || !slides.length) return;

  let current = 0;

  const goTo = (index: number, triggerFeedback = true) => {
    current = (index + slides.length) % slides.length;
    const activeSlide = slides[current];

    // Calculate centered horizontal offset
    const viewportWidth = deck.querySelector<HTMLElement>('.deck-viewport')?.clientWidth || 1000;
    const slideWidth = activeSlide.offsetWidth;
    const gap = 24;
    const centerOffset = (viewportWidth - slideWidth) / 2;
    const targetX = centerOffset - current * (slideWidth + gap);

    slides.forEach((s, idx) => {
      s.classList.toggle('is-active', idx === current);
      s.setAttribute('aria-current', idx === current ? 'true' : 'false');
    });

    dots.forEach((d, idx) => {
      d.classList.toggle('is-active', idx === current);
      d.setAttribute('aria-pressed', String(idx === current));
    });

    if (counter) {
      counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    }

    if (isReducedMotion()) {
      track.style.transform = `translate3d(${targetX}px, 0, 0)`;
    } else {
      gsap.to(track, {
        x: targetX,
        duration: 0.68,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    // Update live Mission Briefing panel with slide animation
    if (briefCode) briefCode.textContent = `${activeSlide.dataset.code} · ${activeSlide.dataset.category} · ${activeSlide.dataset.year}`;
    if (briefTitle) briefTitle.textContent = activeSlide.dataset.title || '';
    if (briefSub) briefSub.textContent = activeSlide.dataset.summary || '';
    if (briefClient) briefClient.textContent = activeSlide.dataset.client || '';
    if (briefTools) briefTools.textContent = activeSlide.dataset.tools || '';
    if (briefLink && activeSlide.dataset.href) {
      briefLink.href = activeSlide.dataset.href;
    }

    if (triggerFeedback) {
      sanctumAudio.playClick();
      sanctumScene.triggerPulse(0.95);
      sanctumScene.focusAngle(current % 2 === 0 ? 1.15 : -0.95, 0.12, 5.9);
      awardXP('mission_deck_browse', 'Mission Deck Navigated', 100);

      if (!isReducedMotion() && briefTitle && briefSub) {
        gsap.fromTo(
          [briefCode, briefTitle, briefSub],
          { x: 24, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 0.42, stagger: 0.04, ease: 'power3.out', overwrite: 'auto' }
        );
      }
    }
  };

  prevBtn?.addEventListener('click', () => goTo(current - 1), { signal });
  nextBtn?.addEventListener('click', () => goTo(current + 1), { signal });
  dots.forEach((d, idx) => d.addEventListener('click', () => goTo(idx), { signal }));
  slides.forEach((s, idx) => {
    s.addEventListener(
      'click',
      (e) => {
        if (idx !== current) {
          e.preventDefault();
          goTo(idx);
        }
      },
      { signal }
    );
  });

  // Keyboard Arrow / A-D navigation
  window.addEventListener(
    'keydown',
    (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        goTo(current + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        goTo(current - 1);
      }
    },
    { signal }
  );

  // Touch swipe navigation on mobile for the Quest Deck
  let touchStartX = 0;
  let touchStartY = 0;
  const viewport = deck.querySelector<HTMLElement>('.deck-viewport');
  viewport?.addEventListener(
    'touchstart',
    (e: TouchEvent) => {
      if (!e.touches[0]) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true, signal }
  );
  viewport?.addEventListener(
    'touchend',
    (e: TouchEvent) => {
      if (!e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        goTo(dx < 0 ? current + 1 : current - 1);
      }
    },
    { passive: true, signal }
  );

  // Recenter on resize
  window.addEventListener('resize', () => goTo(current, false), { passive: true, signal });
  requestAnimationFrame(() => goTo(0, false));
}

function setupMobileMenu(signal: AbortSignal): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-mobile-menu-toggle]');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggle || !drawer) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    drawer.hidden = !open;
  };

  toggle.addEventListener(
    'click',
    () => {
      sanctumAudio.playClick();
      setOpen(drawer.hidden);
    },
    { signal }
  );

  drawer.querySelectorAll<HTMLAnchorElement>('[data-mobile-nav-link]').forEach((link) => {
    link.addEventListener(
      'click',
      () => {
        sanctumAudio.playClick();
        setOpen(false);
      },
      { signal }
    );
  });
}

/* ==========================================================================
   3D Tilt Cards, Filters, Audio Bindings
   ========================================================================== */
function setupTiltCards(): void {
  if (isReducedMotion() || window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    const onMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        rotateY: px * 11,
        rotateX: -py * 11,
        transformPerspective: 900,
        duration: 0.32,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };
    const onLeave = () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.52,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', onLeave);
  });
}

function setupQuestFilters(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-quest-filter]');
  const cards = document.querySelectorAll<HTMLElement>('[data-quest-card]');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.questFilter || 'all';
      sanctumAudio.playClick();
      sanctumScene.triggerPulse(0.6);

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      cards.forEach((card, i) => {
        const match = filter === 'all' || card.dataset.category === filter;
        if (match) {
          card.hidden = false;
          if (!isReducedMotion()) {
            gsap.fromTo(
              card,
              { autoAlpha: 0, x: i % 2 === 0 ? -36 : 36 },
              { autoAlpha: 1, x: 0, duration: 0.48, ease: 'power3.out', overwrite: 'auto' }
            );
          }
        } else {
          card.hidden = true;
        }
      });

      ScrollTrigger.refresh();
    });
  });
}

function setupAudioBindings(): void {
  sanctumAudio.syncButtons();

  document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]').forEach((btn) => {
    btn.onclick = () => {
      const enabled = sanctumAudio.toggle();
      if (enabled) {
        awardXP('sfx_linked', 'Sanctum Audio Linked', 50);
      }
    };
  });

  document
    .querySelectorAll<HTMLElement>('[data-sfx="hover"], .btn, .hud-link, .quest-card, .vault-card')
    .forEach((el) => {
      el.addEventListener('pointerenter', () => sanctumAudio.playHover(), { passive: true });
    });

  document.querySelectorAll<HTMLElement>('[data-sfx="click"], .btn, .hud-link').forEach((el) => {
    el.addEventListener('click', () => sanctumAudio.playClick(), { passive: true });
  });
}

/* ==========================================================================
   Page Initialization
   ========================================================================== */
function initPage(): void {
  cleanupPage();
  syncHtmlFlags();
  updateXpHud();

  const mode = detectSceneMode();
  sanctumScene.setMode(mode);

  if (mode === 'about') {
    awardXP('char_sheet_opened', 'Character Sheet Inspected', 120);
  } else if (mode === 'work') {
    awardXP(`quest_${window.location.pathname}`, 'Quest Briefing Opened', 150);
  }

  pageAbort = new AbortController();
  setupAudioBindings();
  setupMobileMenu(pageAbort.signal);
  setupMainMenuStack();
  setupMissionDeck(pageAbort.signal);
  setupQuestFilters();
  setupTiltCards();

  if (isReducedMotion()) {
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.clipPath = 'none';
    });
    return;
  }

  pageCtx = gsap.context(() => {
    // Dramatic horizontal sliding Hero intro
    const introEls = document.querySelectorAll<HTMLElement>('[data-intro]');
    if (introEls.length) {
      gsap.fromTo(
        introEls,
        { autoAlpha: 0, x: -38 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.78,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }

    // Directional Sliding Blade Reveals (left / right / up)
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      const dir = el.dataset.reveal || 'up';
      const delay = Number(el.dataset.delay || 0);
      const fromVars: gsap.TweenVars = { autoAlpha: 0 };

      if (dir === 'left') {
        fromVars.x = -56;
        fromVars.clipPath = 'inset(0 100% 0 0)';
      } else if (dir === 'right') {
        fromVars.x = 56;
        fromVars.clipPath = 'inset(0 0 0 100%)';
      } else {
        fromVars.y = 32;
      }

      gsap.fromTo(el, fromVars, {
        autoAlpha: 1,
        x: 0,
        y: 0,
        clipPath: 'inset(0 0% 0 0%)',
        duration: 0.76,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,clipPath',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });
  });

  ScrollTrigger.refresh();
}

export function startSanctumRuntime(): void {
  if (initialized) return;
  initialized = true;

  syncHtmlFlags();
  initScroll();
  gamePointerFX.mount();

  const glHost = document.getElementById('sanctum-gl');
  if (glHost) {
    sanctumScene.mount(glHost);
  }

  initPage();

  document.addEventListener('astro:before-preparation', (event) => {
    navigating = true;
    const e = event as unknown as { loader: () => Promise<void> };
    const origLoader = e.loader;
    e.loader = async () => {
      await Promise.all([leaveTransition(), origLoader()]);
    };
  });

  document.addEventListener('astro:before-swap', () => {
    cleanupPage();
  });

  document.addEventListener('astro:after-swap', () => {
    syncHtmlFlags();
  });

  document.addEventListener('astro:page-load', () => {
    if (!navigating) return;
    navigating = false;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    initPage();
    enterTransition();
  });
}
