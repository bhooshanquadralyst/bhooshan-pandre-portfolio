import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import barba from '@barba/core';

gsap.registerPlugin(ScrollTrigger);

export interface MotionController {
  setPaused: (paused: boolean) => void;
  scrollToSection: (targetId: string, options?: { transition?: boolean }) => void;
  animateSkillItems: () => void;
  animateProjectCards: () => void;
  destroy: () => void;
}

interface MotionOptions {
  onSectionChange: (sectionId: string) => void;
}

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
const SECTION_VEIL_META: Record<string, { index: string; title: string }> = {
  hero: { index: '00 / 05', title: 'Home' },
  about: { index: '01 / 05', title: 'About' },
  skills: { index: '02 / 05', title: 'Skills' },
  projects: { index: '03 / 05', title: 'Selected Work' },
  experience: { index: '04 / 05', title: 'Experience' },
  contact: { index: '05 / 05', title: 'Contact' },
};
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·/';

let barbaInitialized = false;

/**
 * TYSHA-inspired ("Architecture of Silence") motion orchestrator:
 * - Lenis weighted calm smooth scroll synced with GSAP ticker
 * - Barba.js wrapper/container lifecycle with minimal warm-ink veil transition
 * - GSAP ScrollTrigger blur-rise reveals, architectural clip-path image curtains,
 *   vertical 1px axis drawing, gentle float parallax, slow serif marquee, and hover scramble
 */
export function initPortfolioMotion(options: MotionOptions): MotionController {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lenis: Lenis | null = null;
  const cleanups: Array<() => void> = [];

  // 1. Lenis Smooth Scroll
  if (!prefersReducedMotion) {
    lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.25,
    });
  }

  const updateScrollState = (scrollY: number) => {
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
    document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));

    const offsetScroll = scrollY + 180;
    for (let i = SECTION_IDS.length - 1; i >= 0; i -= 1) {
      const id = SECTION_IDS[i];
      const el = document.getElementById(id);
      if (el && offsetScroll >= el.offsetTop) {
        options.onSectionChange(id);
        break;
      }
    }
  };

  const marqueeTweens: gsap.core.Tween[] = [];

  if (lenis) {
    lenis.on('scroll', ({ scroll, velocity }: { scroll: number; velocity: number }) => {
      ScrollTrigger.update();
      updateScrollState(scroll);
      const speed = 1 + Math.min(3.5, Math.abs(velocity) * 0.12);
      marqueeTweens.forEach((tw) => {
        gsap.to(tw, { timeScale: speed, duration: 0.25, overwrite: 'auto' });
      });
    });

    const tickerFn = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);
    cleanups.push(() => gsap.ticker.remove(tickerFn));
  } else {
    const nativeScroll = () => updateScrollState(window.scrollY);
    window.addEventListener('scroll', nativeScroll, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', nativeScroll));
  }

  updateScrollState(window.scrollY);

  let navVeilTl: gsap.core.Timeline | null = null;

  const getVeilNodes = () => {
    const veil = document.querySelector('[data-tysha-veil]') as HTMLElement | null;
    if (!veil) return null;
    return {
      veil,
      inner: veil.querySelector('[data-veil-inner]') as HTMLElement | null,
      indexEl: veil.querySelector('[data-veil-index]') as HTMLElement | null,
      titleEl: veil.querySelector('[data-veil-title]') as HTMLElement | null,
      ruleEl: veil.querySelector('[data-veil-rule]') as HTMLElement | null,
    };
  };

  const populateVeilLabel = (sectionId?: string) => {
    const nodes = getVeilNodes();
    if (!nodes) return;
    const meta = (sectionId && SECTION_VEIL_META[sectionId]) || {
      index: 'BP',
      title: 'Portfolio',
    };
    if (nodes.indexEl) nodes.indexEl.textContent = meta.index;
    if (nodes.titleEl) nodes.titleEl.textContent = meta.title;
  };

  const animateVeilLeave = (sectionId?: string) => {
    const nodes = getVeilNodes();
    const tl = gsap.timeline();
    if (!nodes) return tl;

    populateVeilLabel(sectionId);

    tl.set(nodes.veil, { pointerEvents: 'auto', opacity: 1 })
      .fromTo(
        nodes.veil,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.42, ease: 'power4.inOut' },
        0
      );

    if (nodes.inner) {
      tl.fromTo(
        nodes.inner,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' },
        0.16
      );
    }

    if (nodes.ruleEl) {
      tl.fromTo(
        nodes.ruleEl,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.28, ease: 'power3.out' },
        0.2
      );
    }

    return tl;
  };

  const animateVeilEnter = (container?: HTMLElement | null) => {
    const nodes = getVeilNodes();
    const tl = gsap.timeline({
      onComplete: () => {
        if (nodes) {
          gsap.set(nodes.veil, {
            pointerEvents: 'none',
            opacity: 0,
            clipPath: 'inset(100% 0% 0% 0%)',
          });
          if (nodes.ruleEl) gsap.set(nodes.ruleEl, { scaleX: 0 });
        }
        ScrollTrigger.refresh();
      },
    });

    if (container) {
      tl.fromTo(
        container,
        { opacity: 0.88 },
        { opacity: 1, duration: 0.36, ease: 'power2.out', clearProps: 'opacity' },
        0
      );
    }

    if (!nodes) return tl;

    if (nodes.inner) {
      tl.to(nodes.inner, { y: -14, opacity: 0, duration: 0.2, ease: 'power2.in' }, 0);
    }

    tl.to(
      nodes.veil,
      { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.48, ease: 'power4.inOut' },
      0.06
    );

    return tl;
  };

  const jumpToSectionImmediate = (cleanId: string) => {
    const target = document.getElementById(cleanId);
    if (!target) return;

    if (lenis) {
      // Resume Lenis before scrollTo because Lenis ignores scrollTo calls while stopped
      lenis.start();
      lenis.scrollTo(cleanId === 'hero' ? 0 : target, { offset: 0, immediate: true });
    } else if (cleanId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      target.scrollIntoView({ behavior: 'auto' });
    }

    ScrollTrigger.update();
    updateScrollState(window.scrollY);
    options.onSectionChange?.(cleanId);
    ScrollTrigger.refresh();
  };

  const navigateWithBarbaVeil = (cleanId: string) => {
    const target = document.getElementById(cleanId);
    const nodes = getVeilNodes();
    if (!target) return;

    if (prefersReducedMotion || !nodes) {
      jumpToSectionImmediate(cleanId);
      return;
    }

    navVeilTl?.kill();
    gsap.killTweensOf('[data-tysha-veil], [data-veil-inner], [data-veil-rule]');
    lenis?.stop();

    const container = document.querySelector('[data-barba="container"]') as HTMLElement | null;

    navVeilTl = gsap
      .timeline({
        onComplete: () => {
          lenis?.start();
          ScrollTrigger.refresh();
          navVeilTl = null;
        },
      })
      .add(animateVeilLeave(cleanId))
      .add(() => {
        jumpToSectionImmediate(cleanId);
      }, '+=0.05')
      .add(animateVeilEnter(container), '+=0.02');
  };

  const scrollToSection = (targetId: string, scrollOptions?: { transition?: boolean }) => {
    const cleanId = targetId.replace(/^#/, '');
    const target = document.getElementById(cleanId);
    if (!target) return;

    if (scrollOptions?.transition) {
      navigateWithBarbaVeil(cleanId);
      return;
    }

    if (lenis && !prefersReducedMotion) {
      lenis.scrollTo(cleanId === 'hero' ? 0 : target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleAnchorClick = (event: MouseEvent) => {
    const anchor = (event.target as HTMLElement | null)?.closest('a[href^="#"]') as
      | HTMLAnchorElement
      | null;
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();

    // Mobile drawer links trigger scrollToSection via handleMobileNavClick after drawer close
    if (anchor.closest('.mobile-drawer')) return;

    const isNavbarLink = Boolean(anchor.closest('.site-header'));
    scrollToSection(href, { transition: isNavbarLink });
  };
  document.addEventListener('click', handleAnchorClick);
  cleanups.push(() => document.removeEventListener('click', handleAnchorClick));

  // 2. TYSHA Architectural Slab-and-Cut Preloader + Shutter Open + Hero Entrance
  let preloaderTl: gsap.core.Timeline | null = null;

  const runHeroEntrance = () => {
    const pre = document.querySelector('.tysha-pre') as HTMLElement | null;
    const heroWm = document.querySelector('.hero-wm') as HTMLElement | null;

    if (prefersReducedMotion || !pre || !heroWm) {
      if (pre) pre.style.display = 'none';
      return;
    }

    const preWm = pre.querySelector('.pre-wm') as SVGSVGElement | null;
    const preBuild = pre.querySelector('.pre-build') as SVGGElement | null;
    const preFinal = pre.querySelector('.pre-final') as SVGUseElement | null;
    const preSlabs = pre.querySelectorAll('.pre-slab');
    const preCuts = pre.querySelectorAll<SVGElement>('.pre-cut');
    const preCaps = pre.querySelectorAll('.pre-cap');
    const shutL = pre.querySelector('.pre-shut-l');
    const shutR = pre.querySelector('.pre-shut-r');
    const pctEl = pre.querySelector('[data-pre-pct]') as HTMLElement | null;

    if (!preWm || !preBuild || !preFinal || !shutL || !shutR) {
      pre.style.display = 'none';
      return;
    }

    // Center .pre-wm initially using fixed base dimensions (zero dependency on hero font layout yet)
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const baseW = vw * (vw <= 760 ? 0.84 : 0.44);
    const baseH = (baseW * 240) / 1698;
    const baseLeft = (vw - baseW) / 2;
    const baseTop = (vh - baseH) / 2;

    gsap.set(preWm, {
      left: baseLeft,
      top: baseTop,
      width: baseW,
      height: baseH,
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      color: '#eae6de',
    });

    // Reset preloader AND hide hero reveal elements upfront so they never flash/snap later
    gsap.set(pre, { display: 'block', opacity: 1 });
    gsap.set([shutL, shutR], { xPercent: 0 });
    gsap.set(preCaps, { opacity: 0 });
    gsap.set(preBuild, { opacity: 1 });
    gsap.set(preFinal, { opacity: 0 });
    gsap.set(preSlabs, { y: 36, opacity: 0 });
    gsap.set('.hero-reveal', { y: 28, opacity: 0, filter: 'blur(6px)' });
    gsap.set(heroWm, { opacity: 0 });
    preCuts.forEach((cut) => {
      const axis = cut.dataset.axis;
      if (axis === 'x') gsap.set(cut, { scaleX: 0 });
      else if (axis === 'y') gsap.set(cut, { scaleY: 0 });
      else gsap.set(cut, { scale: 0 });
    });

    if (lenis) lenis.stop();

    const finishPreloader = () => {
      removeSkipListeners();
      pre.style.display = 'none';
      gsap.set('.hero-reveal', { clearProps: 'transform,opacity,filter' });
      gsap.set(heroWm, { clearProps: 'opacity' });
      if (lenis) lenis.start();
      ScrollTrigger.refresh();
    };

    let skipped = false;
    const skipPreloader = () => {
      if (skipped) return;
      skipped = true;
      removeSkipListeners();
      preloaderTl?.kill();
      gsap.to('.hero-reveal', {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.4,
        ease: 'power2.out',
        clearProps: 'transform,opacity,filter',
      });
      gsap.to(heroWm, { opacity: 0.14, duration: 0.35, clearProps: 'opacity' });
      gsap.to(pre, {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.out',
        onComplete: finishPreloader,
      });
    };

    const skipEvents = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
    const removeSkipListeners = () => {
      skipEvents.forEach((ev) => window.removeEventListener(ev, skipPreloader, true));
    };
    skipEvents.forEach((ev) =>
      window.addEventListener(ev, skipPreloader, { capture: true, passive: true })
    );
    cleanups.push(removeSkipListeners);

    // Phase 1: Editorial captions + rising slabs + complete carving + 000 -> 100 counter
    const counter = { val: 0 };
    const tl = gsap.timeline();
    preloaderTl = tl;

    tl.to(preCaps, { opacity: 1, duration: 0.28, ease: 'sine.inOut' }, 0)
      .to(
        counter,
        {
          val: 100,
          duration: 1.05,
          ease: 'power1.inOut',
          onUpdate: () => {
            if (pctEl) pctEl.textContent = String(Math.round(counter.val)).padStart(3, '0');
          },
        },
        0
      )
      .to(
        preSlabs,
        {
          y: 0,
          opacity: 1,
          duration: 0.3,
          stagger: 0.055,
          ease: 'power2.out',
        },
        0.06
      )
      .addLabel('carve', 0.5);

    preCuts.forEach((cut, idx) => {
      const axis = cut.dataset.axis;
      const props: gsap.TweenVars =
        axis === 'x'
          ? { scaleX: 1 }
          : axis === 'y'
            ? { scaleY: 1 }
            : { scale: 1 };
      tl.to(
        cut,
        { ...props, duration: 0.42, ease: 'power2.inOut' },
        `carve+=${idx * 0.01}`
      );
    });

    // Wait for Phase 1 AND document.fonts.ready (capped so it never stalls) before measuring heroWm
    const waitFonts = Promise.race([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise<void>((res) => window.setTimeout(res, 500)),
    ]);

    tl.call(
      () => {
        tl.pause();
        waitFonts.then(() => {
          if (skipped || !document.body.contains(pre)) return;

          // Measure final post-font .hero-wm coordinates cleanly
          const endRect = heroWm.getBoundingClientRect();
          const endX = endRect.left - baseLeft;
          const endY = endRect.top - baseTop;
          const endScale = baseW > 0 ? endRect.width / baseW : 1;
          const heroInk = getComputedStyle(heroWm).color || '#eae6de';

          const revealTl = gsap.timeline({ onComplete: finishPreloader });
          preloaderTl = revealTl;

          revealTl
            .set(preFinal, { opacity: 1 }, 0)
            .set(preBuild, { opacity: 0 }, 0)
            .to(shutL, { xPercent: -102, duration: 0.65, ease: 'power3.inOut' }, 0)
            .to(shutR, { xPercent: 102, duration: 0.65, ease: 'power3.inOut' }, 0)
            .to(preCaps, { opacity: 0, duration: 0.28, ease: 'power2.out' }, 0.12)
            .to(
              preWm,
              {
                x: endX,
                y: endY,
                scale: endScale,
                color: heroInk,
                opacity: 0.14,
                duration: 0.78,
                ease: 'power3.inOut',
              },
              0.22
            )
            .to(
              '.hero-reveal',
              {
                y: 0,
                opacity: 1,
                filter: 'blur(0px)',
                duration: 0.85,
                stagger: 0.075,
                ease: 'power3.out',
                clearProps: 'transform,opacity,filter',
              },
              0.32
            )
            .set(heroWm, { opacity: 0.14 }, 1.0)
            .set(preWm, { opacity: 0 }, 1.0)
            .to(
              pre,
              {
                opacity: 0,
                duration: 0.25,
                ease: 'sine.out',
              },
              1.0
            );
        });
      },
      [],
      '+=0.06'
    );
  };

  // 3. Barba.js Initialization (Warm-Ink Architectural Veil Transition)
  const wrapperEl = document.querySelector('[data-barba="wrapper"]');
  if (wrapperEl && !barbaInitialized) {
    barbaInitialized = true;
    try {
      barba.init({
        prevent: ({ el, href }) => {
          if (!href) return true;
          if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
            return true;
          }
          if (el.hasAttribute('download') || el.getAttribute('target') === '_blank') {
            return true;
          }
          return el.hasAttribute('data-barba-prevent');
        },
        transitions: [
          {
            name: 'tysha-silence-veil',
            once() {
              runHeroEntrance();
            },
            leave(data) {
              const veil = document.querySelector('[data-tysha-veil]') as HTMLElement | null;
              if (prefersReducedMotion || !veil) {
                return gsap.to(data.current.container, { opacity: 0, duration: 0.3 });
              }
              return animateVeilLeave();
            },
            enter(data) {
              const veil = document.querySelector('[data-tysha-veil]') as HTMLElement | null;
              if (prefersReducedMotion || !veil) {
                return gsap.from(data.next.container, { opacity: 0, duration: 0.3 });
              }
              return animateVeilEnter(data.next.container);
            },
          },
        ],
      });
    } catch {
      runHeroEntrance();
    }
  } else {
    runHeroEntrance();
  }

  // 4. GSAP ScrollTrigger & Multi-Layer Parallax Choreography
  let projectParallaxTriggers: ScrollTrigger[] = [];
  let skillsScrollTriggers: ScrollTrigger[] = [];

  const setupSkillsScrollMotion = () => {
    skillsScrollTriggers.forEach((st) => st.kill());
    skillsScrollTriggers = [];
    if (prefersReducedMotion) return;

    const grid = document.querySelector<HTMLElement>('.skills-icon-grid');
    if (!grid) return;

    const items = Array.from(grid.querySelectorAll<HTMLElement>('.skill-item'));
    if (items.length === 0) return;

    const cols = window.innerWidth >= 1200 ? 5 : window.innerWidth >= 640 ? 4 : 3;
    const rows = Math.ceil(items.length / cols);
    const midCol = (cols - 1) / 2;
    const midRow = (rows - 1) / 2;

    // 1. Edge-to-center diagonal matrix convergence scrubbed by scroll
    const matrixTl = gsap.timeline({
      scrollTrigger: {
        trigger: grid,
        start: 'top 92%',
        end: 'top 32%',
        scrub: 0.75,
      },
    });
    if (matrixTl.scrollTrigger) skillsScrollTriggers.push(matrixTl.scrollTrigger);

    items.forEach((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const offsetX = (col - midCol) * 24;
      const offsetY = (row - midRow) * 24;
      const distRatio =
        (Math.abs(col - midCol) + Math.abs(row - midRow)) / Math.max(1, midCol + midRow);
      const staggerPos = (1 - distRatio) * 0.22;

      matrixTl.fromTo(
        item,
        {
          x: offsetX,
          y: offsetY,
          scale: 0.82,
          opacity: 0.15,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          ease: 'power2.out',
        },
        staggerPos
      );

      const icon = item.querySelector<HTMLElement>('.skill-icon-container');
      if (icon) {
        matrixTl.fromTo(
          icon,
          {
            rotation: idx % 2 === 0 ? -16 : 16,
            scale: 0.62,
          },
          {
            rotation: 0,
            scale: 1,
            duration: 0.75,
            ease: 'power2.out',
          },
          staggerPos
        );
      }

      const num = item.querySelector<HTMLElement>('.skill-item-num');
      if (num) {
        matrixTl.fromTo(
          num,
          { opacity: 0, x: -6 },
          { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' },
          staggerPos + 0.15
        );
      }
    });

    // 2. Continuous alternating-column icon counter-drift across the full scroll pass
    items.forEach((item, idx) => {
      const col = idx % cols;
      const icon = item.querySelector<HTMLElement>('.skill-icon-container');
      if (!icon) return;
      const drift = col % 2 === 0 ? -9 : 9;
      const driftTween = gsap.fromTo(
        icon,
        { y: drift },
        {
          y: -drift,
          ease: 'none',
          scrollTrigger: {
            trigger: grid,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
      if (driftTween.scrollTrigger) skillsScrollTriggers.push(driftTween.scrollTrigger);
    });
  };

  const setupProjectParallax = () => {
    projectParallaxTriggers.forEach((st) => st.kill());
    projectParallaxTriggers = [];
    if (prefersReducedMotion) return;

    const isDesktop = window.matchMedia('(min-width: 960px)').matches;

    // 1. Featured Spotlight Card (stationary .featured-showcase-wrap trigger -> zero self-trigger jitter)
    const featuredWrap = document.querySelector<HTMLElement>('.featured-showcase-wrap');
    const featuredCard = featuredWrap?.querySelector<HTMLElement>('.featured-project-card');
    if (featuredWrap && featuredCard) {
      const featTween = gsap.fromTo(
        featuredCard,
        {
          y: 36,
          scale: 0.96,
          opacity: 0.45,
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: featuredWrap,
            start: 'top 94%',
            end: 'top 44%',
            scrub: true,
          },
        }
      );
      if (featTween.scrollTrigger) projectParallaxTriggers.push(featTween.scrollTrigger);

      const featLine = featuredCard.querySelector('.project-card-scroll-line');
      if (featLine) {
        const lineTween = gsap.fromTo(
          featLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: featuredWrap,
              start: 'top 90%',
              end: 'top 35%',
              scrub: true,
            },
          }
        );
        if (lineTween.scrollTrigger) projectParallaxTriggers.push(lineTween.scrollTrigger);
      }

      const featImg = featuredCard.querySelector<HTMLImageElement>('.featured-preview-img');
      if (featImg) {
        const imgTween = gsap.fromTo(
          featImg,
          { scale: 1.12, yPercent: -5 },
          {
            scale: 1.12,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: featuredWrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
        if (imgTween.scrollTrigger) projectParallaxTriggers.push(imgTween.scrollTrigger);
      }
    }

    // 2. Editorial Project Cards (stationary .project-card-slot trigger + GPU-only 60fps transforms)
    document.querySelectorAll<HTMLElement>('.editorial-grid .project-card-slot').forEach((slot, idx) => {
      const card = slot.querySelector<HTMLElement>('.project-card');
      if (!card) return;

      const isRightCol = idx % 2 === 1;
      const offsetDir = isRightCol ? 1 : -1;

      // Smooth architectural settle from subtle diagonal offset & scale
      const settleTween = gsap.fromTo(
        card,
        {
          x: isDesktop ? 18 * offsetDir : 0,
          scale: 0.94,
          opacity: 0.4,
        },
        {
          x: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: slot,
            start: 'top 95%',
            end: 'top 46%',
            scrub: true,
          },
        }
      );
      if (settleTween.scrollTrigger) projectParallaxTriggers.push(settleTween.scrollTrigger);

      // Horizontal top hairline draw
      const line = card.querySelector('.project-card-scroll-line');
      if (line) {
        const lineTween = gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: slot,
              start: 'top 90%',
              end: 'top 36%',
              scrub: true,
            },
          }
        );
        if (lineTween.scrollTrigger) projectParallaxTriggers.push(lineTween.scrollTrigger);
      }

      // Column depth parallax driven by stationary slot
      if (isDesktop && slot.hasAttribute('data-float')) {
        const delta = Number(slot.dataset.float || '28');
        const floatTween = gsap.fromTo(
          card,
          { y: delta * 0.65 },
          {
            y: -delta * 0.65,
            ease: 'none',
            scrollTrigger: {
              trigger: slot,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
        if (floatTween.scrollTrigger) projectParallaxTriggers.push(floatTween.scrollTrigger);
      }

      // Pure GPU inner image parallax (zero filter repaints)
      const img = card.querySelector<HTMLImageElement>('.project-preview-img');
      if (img) {
        const imgTween = gsap.fromTo(
          img,
          { scale: 1.12, yPercent: -5 },
          {
            scale: 1.12,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: slot,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
        if (imgTween.scrollTrigger) projectParallaxTriggers.push(imgTween.scrollTrigger);
      }
    });
  };

  const ctx = gsap.context(() => {
    if (prefersReducedMotion) return;

    const isDesktop = window.matchMedia('(min-width: 960px)').matches;

    // Continuous slow Instrument Serif Marquee (accelerates smoothly with Lenis scroll velocity)
    document.querySelectorAll<HTMLElement>('[data-marquee-track]').forEach((track) => {
      const tw = gsap.to(track, {
        xPercent: -50,
        duration: 42,
        repeat: -1,
        ease: 'none',
      });
      marqueeTweens.push(tw);
    });

    // Hero Multi-Plane Scroll Parallax
    const heroEl = document.getElementById('hero');
    if (heroEl) {
      gsap.to('.hero-atmosphere', {
        yPercent: 24,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-wm', {
        y: 44,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      if (isDesktop) {
        gsap.to('.hero-title-col', {
          y: -42,
          ease: 'none',
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap.to('.hero-content', {
          y: -78,
          ease: 'none',
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }

    // About Dual-Layer Portrait & Content Parallax
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      gsap.fromTo(
        '.about-photo-backdrop',
        { y: 26 },
        {
          y: -34,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-photo-card',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.about-photo-frame',
        { y: -12 },
        {
          y: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-photo-card',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.about-real-img',
        { scale: 1.15, yPercent: -7 },
        {
          scale: 1.15,
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-photo-frame',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      if (isDesktop) {
        gsap.fromTo(
          '.about-content',
          { y: 32 },
          {
            y: -32,
            ease: 'none',
            scrollTrigger: {
              trigger: aboutEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }

    // Skills, Experience & Contact Asymmetric Column Parallax (Desktop)
    if (isDesktop) {
      const parallaxPairs: Array<{ trigger: string; left: string; right: string }> = [
        { trigger: '#skills', left: '.skills-intro-col', right: '.skills-grid-col' },
        { trigger: '#experience', left: '.exp-intro-col', right: '.timeline' },
        { trigger: '#contact', left: '.cta-left-col', right: '.cta-right-col' },
      ];

      parallaxPairs.forEach(({ trigger, left, right }) => {
        const sectionEl = document.querySelector(trigger);
        if (!sectionEl) return;
        gsap.fromTo(
          left,
          { y: 24 },
          {
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
        gsap.fromTo(
          right,
          { y: 46 },
          {
            y: -22,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }

    // Blur-fade editorial reveals (.rv-blur) — keeps y free for scrub parallax
    gsap.utils.toArray<HTMLElement>('.rv-blur').forEach((block) => {
      gsap.from(block, {
        opacity: 0,
        filter: 'blur(8px)',
        duration: 1.0,
        ease: 'power3.out',
        clearProps: 'opacity,filter',
        scrollTrigger: {
          trigger: block,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // Image curtain clip-path reveals (.rv-img)
    gsap.utils.toArray<HTMLElement>('.rv-img').forEach((wrap) => {
      gsap.fromTo(
        wrap,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.25,
          ease: 'power4.inOut',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 84%',
            once: true,
          },
        }
      );
    });

    // About wrapper subtle float parallax on desktop
    if (isDesktop) {
      gsap.utils.toArray<HTMLElement>('.about-photo-wrapper[data-float]').forEach((el) => {
        const delta = Number(el.dataset.float || '36');
        gsap.fromTo(
          el,
          { y: delta * 0.55 },
          {
            y: -delta * 0.55,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }

    setupSkillsScrollMotion();
    setupProjectParallax();

    // About checklist rows gentle stagger
    gsap.from('.checklist-item', {
      y: 22,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.about-checklist',
        start: 'top 88%',
        once: true,
      },
    });

    // Experience timeline rows
    gsap.utils.toArray<HTMLElement>('.timeline-card').forEach((card, idx) => {
      gsap.from(card, {
        y: 32,
        opacity: 0,
        duration: 0.85,
        delay: idx * 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          once: true,
        },
      });
    });

    // Footer monumental mark parallax reveal
    const footWm = document.querySelector('.foot-wm');
    if (footWm) {
      gsap.fromTo(
        footWm,
        { y: -48, opacity: 0.25 },
        {
          y: 0,
          opacity: 0.92,
          ease: 'none',
          scrollTrigger: {
            trigger: '.site-footer',
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    }
  });

  // 5. Restrained Monospace Hover Scramble (TYSHA [data-scramble] pattern)
  if (!prefersReducedMotion) {
    const scrambleEls = document.querySelectorAll<HTMLElement>('[data-scramble]');
    scrambleEls.forEach((el) => {
      const targetText = el.dataset.scrambleText || el.textContent || '';
      if (!targetText) return;
      el.dataset.scrambleText = targetText;
      let frameId: number | null = null;

      const onEnter = () => {
        if (frameId !== null) cancelAnimationFrame(frameId);
        let iteration = 0;
        const total = targetText.length;

        const tick = () => {
          el.textContent = targetText
            .split('')
            .map((char, idx) => {
              if (char === ' ') return ' ';
              if (idx < iteration) return targetText[idx];
              return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
            })
            .join('');

          iteration += 0.6;
          if (iteration < total) {
            frameId = requestAnimationFrame(tick);
          } else {
            el.textContent = targetText;
            frameId = null;
          }
        };
        frameId = requestAnimationFrame(tick);
      };

      const onLeave = () => {
        if (frameId !== null) cancelAnimationFrame(frameId);
        el.textContent = targetText;
      };

      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        if (frameId !== null) cancelAnimationFrame(frameId);
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    });
  }

  return {
    setPaused: (paused: boolean) => {
      if (!lenis) return;
      if (paused) lenis.stop();
      else lenis.start();
    },
    scrollToSection,
    animateSkillItems: () => {
      if (prefersReducedMotion) return;
      requestAnimationFrame(() => {
        setupSkillsScrollMotion();
        ScrollTrigger.refresh();
        gsap.fromTo(
          '.skills-icon-grid .skill-item',
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.45,
            stagger: { amount: 0.25, from: 'center' },
            ease: 'power3.out',
            clearProps: 'opacity,scale',
          }
        );
      });
    },
    animateProjectCards: () => {
      if (prefersReducedMotion) return;
      requestAnimationFrame(() => {
        setupProjectParallax();
        ScrollTrigger.refresh();
        gsap.fromTo(
          '.editorial-grid .project-card, .featured-project-card',
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'opacity',
          }
        );
      });
    },
    destroy: () => {
      navVeilTl?.kill();
      navVeilTl = null;
      preloaderTl?.kill();
      projectParallaxTriggers.forEach((st) => st.kill());
      projectParallaxTriggers = [];
      skillsScrollTriggers.forEach((st) => st.kill());
      skillsScrollTriggers = [];
      gsap.killTweensOf(
        '.tysha-pre, .pre-shut-l, .pre-shut-r, .pre-wm, .pre-slab, .pre-cut, .pre-cap, .hero-reveal, .hero-wm, [data-tysha-veil], [data-veil-inner], [data-veil-rule]'
      );
      cleanups.forEach((fn) => fn());
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    },
  };
}

