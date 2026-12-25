
'use client';

import { useEffect, useRef } from 'react';

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

export default function PortfolioEffects({ rootRef }) {
  const progressRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const bar = progressRef.current;
    const hero = root?.querySelector('#home');

    if (!root || !bar || !hero) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)');

    const sections = [...root.querySelectorAll(
      '#about, #about-details, #works, #services, #experience, #education, #contact'
    )];

    const moving = [...root.querySelectorAll(
      '.globe-bg, .band .bt, .project-visual.has-image, #about-details h2, #works-h, #services-h, #experience-heading, #education-heading, #contact-heading'
    )];

    const cards = [...root.querySelectorAll(
      '.pcard .pa, .skill-cat-card, #experience [class*="card__"], #education [class*="card__"], #education [class*="certCard__"], .case-disclosure, .srow a'
    )];

    const titles = [...root.querySelectorAll(
      '#about-details h2, #about-details h3[class*="sectionTitle"], #works-h, #services-h, #experience-heading, #education-heading, #education h3[class*="certTitle"], .stats h2, #contact-heading'
    )];

    const copy = [
      ...(root.querySelector('#about-details-heading')?.parentElement?.querySelectorAll('p') || []),
      ...root.querySelectorAll('#contact .contactHead p')
    ];

    const statement = root.querySelector('#about-h');
    const words = [...(statement?.querySelectorAll('.wd') || [])];

    titles.forEach(el => el.setAttribute('data-pe-title', ''));
    copy.forEach(el => el.setAttribute('data-pe-copy', ''));
    words.forEach(el => el.setAttribute('data-pe-word', ''));

    sections.forEach(el => el.setAttribute('data-pe-section', ''));
    moving.forEach(el => el.setAttribute('data-pe-motion', ''));
    cards.forEach(el => el.setAttribute('data-pe-card', ''));

    let frame = 0;
    let active = null;

    const clearCard = () => {
      if (!active) return;

      active.removeAttribute('data-pe-active');
      active.style.removeProperty('--pe-angle');

      active = null;
    };

    let scrollFrame = 0;
    let scrollTarget = null;
    let lastTime = 0;

    function stopScroll() {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = 0;
      scrollTarget = null;
    }

    function locked() {
      return document.documentElement.classList.contains('locked');
    }

    function maxScroll() {
      return Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
    }

    function nativeScrollArea(node) {
      if (!(node instanceof Element)) return false;

      if (
        node.closest(
          'input, textarea, select, [contenteditable="true"], [data-native-scroll]'
        )
      ) return true;

      for (
        let el = node;
        el && el !== document.body && el !== document.documentElement;
        el = el.parentElement
      ) {
        if (
          el.scrollHeight > el.clientHeight + 1 &&
          /auto|scroll|overlay/.test(getComputedStyle(el).overflowY)
        ) return true;
      }

      return false;
    }

    // SMOOTH SCROLLING

    function smoothTick(now) {
      if (scrollTarget === null || locked() || reduced.matches) {
        stopScroll();
        return;
      }

      const current = window.scrollY;

      scrollTarget = clamp(scrollTarget, 0, maxScroll());

      const distance = scrollTarget - current;

      if (Math.abs(distance) < 1.5) {
        window.scrollTo({
          top: scrollTarget,
          behavior: 'instant'
        });

        stopScroll();
        return;
      }

      const dt = clamp(now - lastTime, 1, 50);

      lastTime = now;

      const eased =
        current + distance * (1 - Math.exp(-dt / 115));

      const next = Math.abs(eased - current) < 1
        ? current + Math.sign(distance)
        : eased;

      window.scrollTo({
        top: next,
        behavior: 'instant'
      });

      scrollFrame = requestAnimationFrame(smoothTick);
    }

    function wheel(event) {
      if (
        reduced.matches ||
        !hover.matches ||
        locked() ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.defaultPrevented ||
        !event.cancelable ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
        nativeScrollArea(event.target)
      ) {
        stopScroll();
        return;
      }

      const multiplier =
        event.deltaMode === 1 ? 16 :
        event.deltaMode === 2 ? window.innerHeight : 1;

      const delta = event.deltaY * multiplier;

      if (!delta) return;

      const current = window.scrollY;

      const base =
        scrollTarget !== null &&
        Math.sign(scrollTarget - current) === Math.sign(delta)
          ? scrollTarget
          : current;

      const next = clamp(base + delta, 0, maxScroll());

      if (next === current && !scrollFrame) return;

      event.preventDefault();

      scrollTarget = next;

      if (!scrollFrame) {
        lastTime = performance.now();
        scrollFrame = requestAnimationFrame(smoothTick);
      }
    }

    // SCROLL-BASED ANIMATIONS

    function render() {
      frame = 0;

      const h = window.innerHeight;
      const y = window.scrollY;

      const heroBottom = hero.getBoundingClientRect().bottom + y;
      const start = Math.max(0, heroBottom - h * 0.75);
      const end = maxScroll();

      const p = clamp(
        (y - start) / Math.max(1, end - start),
        0,
        1
      );

      const reveal = el => reduced.matches ? 1 :
        clamp(
          (h * .92 - el.getBoundingClientRect().top) / (h * .44),
          0,
          1
        );

      const lines = sections.map(el => reduced.matches ? 1 :
        clamp(
          (h * .9 - el.getBoundingClientRect().top) / (h * .65),
          0,
          1
        )
      );

      const offsets = moving.map((el, i) => {
        if (reduced.matches) return 0;

        const rect = el.getBoundingClientRect();

        const old =
          parseFloat(el.style.getPropertyValue('--pe-y')) || 0;

        const center = rect.top + rect.height / 2 - old;

        const travel = clamp(
          (h / 2 - center) / (h / 2),
          -1,
          1
        );

        const amplitude =
          el.matches('.globe-bg') ? 45 :
          el.matches('.band .bt') ? (i % 2 ? 18 : -18) :
          el.matches('.project-visual') ? 12 : 14;

        return travel * amplitude;
      });

      const titleValues = titles.map(reveal);

      const copyValues = copy.map(el => {
        if (reduced.matches) return 1;

        const previous = parseFloat(
          el.style.getPropertyValue('--pe-text') || '1'
        );

        const top =
          el.getBoundingClientRect().top - 20 * (1 - previous);

        return clamp((h * .92 - top) / (h * .44), 0, 1);
      });

      // WORD-BY-WORD TEXT REVEAL

      const wordProgress =
        !statement || reduced.matches ? 1 :
        clamp(
          (h * .90 - statement.getBoundingClientRect().top) /
          (h * .69),
          0,
          1
        );

      bar.style.setProperty('--pe-page', p);

      bar.style.opacity = y > start ? '1' : '0';

      sections.forEach((el, i) =>
        el.style.setProperty('--pe-line', lines[i].toFixed(3))
      );

      moving.forEach((el, i) =>
        el.style.setProperty('--pe-y', offsets[i].toFixed(2) + 'px')
      );

      titles.forEach((el, i) =>
        el.style.setProperty('--pe-text', titleValues[i].toFixed(3))
      );

      copy.forEach((el, i) =>
        el.style.setProperty('--pe-text', copyValues[i].toFixed(3))
      );

      words.forEach((el, i) =>
        el.style.setProperty(
          '--pe-word',
          clamp(
            (wordProgress * (words.length + 4) - i) / 4,
            0,
            1
          ).toFixed(3)
        )
      );
    }

    function schedule() {
      if (!frame) {
        frame = requestAnimationFrame(render);
      }
    }

    // 3D CARD TILT & CURSOR SPOTLIGHT

    function pointerMove(event) {
      if (
        !hover.matches ||
        reduced.matches ||
        event.pointerType !== 'mouse'
      ) {
        clearCard();
        return;
      }

      const card = event.target.closest?.('[data-pe-card]');

      if (!card || !root.contains(card)) {
        clearCard();
        return;
      }

      if (active !== card) {
        clearCard();
        active = card;
        card.setAttribute('data-pe-active', '');
      }

      const rect = card.getBoundingClientRect();

      const x = clamp(
        (event.clientX - rect.left) / rect.width,
        0,
        1
      );

      const y = clamp(
        (event.clientY - rect.top) / rect.height,
        0,
        1
      );

      card.style.setProperty('--pe-x', x * 100 + '%');
      card.style.setProperty('--pe-light-y', y * 100 + '%');

      const dx = x - 0.5;
      const dy = y - 0.5;

      const angle = Math.min(4, Math.hypot(dx, dy) * 6);

      card.style.setProperty(
        '--pe-axis',
        Math.hypot(dx, dy) < 0.001
          ? '1 0 0'
          : dy + ' ' + -dx + ' 0'
      );

      card.style.setProperty(
        '--pe-angle',
        card.matches('.srow a, .case-disclosure')
          ? '0deg'
          : angle + 'deg'
      );
    }

    function preferencesChanged() {
      clearCard();
      stopScroll();
      schedule();
    }

    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('pointerdown', stopScroll, { passive: true });
    window.addEventListener('touchstart', stopScroll, { passive: true });
    window.addEventListener('keydown', stopScroll);
    window.addEventListener('hashchange', stopScroll);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    root.addEventListener('pointermove', pointerMove, { passive: true });
    root.addEventListener('pointerleave', clearCard);
    root.addEventListener('pointercancel', clearCard);

    reduced.addEventListener('change', preferencesChanged);
    hover.addEventListener('change', preferencesChanged);

    const observer = new ResizeObserver(schedule);

    observer.observe(root);

    schedule();

    return () => {
      cancelAnimationFrame(frame);
      stopScroll();
      observer.disconnect();

      window.removeEventListener('wheel', wheel);
      window.removeEventListener('pointerdown', stopScroll);
      window.removeEventListener('touchstart', stopScroll);
      window.removeEventListener('keydown', stopScroll);
      window.removeEventListener('hashchange', stopScroll);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);

      root.removeEventListener('pointermove', pointerMove);
      root.removeEventListener('pointerleave', clearCard);
      root.removeEventListener('pointercancel', clearCard);

      reduced.removeEventListener('change', preferencesChanged);
      hover.removeEventListener('change', preferencesChanged);

      clearCard();

      titles.forEach(el => {
        el.removeAttribute('data-pe-title');
        el.style.removeProperty('--pe-text');
      });

      copy.forEach(el => {
        el.removeAttribute('data-pe-copy');
        el.style.removeProperty('--pe-text');
      });

      words.forEach(el => {
        el.removeAttribute('data-pe-word');
        el.style.removeProperty('--pe-word');
      });

      sections.forEach(el => {
        el.removeAttribute('data-pe-section');
        el.style.removeProperty('--pe-line');
      });

      moving.forEach(el => {
        el.removeAttribute('data-pe-motion');
        el.style.removeProperty('--pe-y');
      });

      cards.forEach(el => {
        el.removeAttribute('data-pe-card');

        ['--pe-axis', '--pe-angle', '--pe-x', '--pe-light-y']
          .forEach(p => el.style.removeProperty(p));
      });
    };

  }, [rootRef]);

  return (
    <>
      <div
        className="pe-progress"
        ref={progressRef}
        aria-hidden="true"
      >
        <div />
      </div>

      <style jsx global>{`

        .pe-progress {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          z-index: 51;
          pointer-events: none;
          opacity: 0;
          transition: opacity .25s ease;
        }

        .pe-progress > div {
          height: 100%;
          width: 100%;
          background: linear-gradient(
            90deg,
            var(--accent, #b15f2c),
            #f5b77e
          );
          transform: scaleX(var(--pe-page, 0));
          transform-origin: left;
        }

        html.locked .pe-progress {
          display: none;
        }

        /* SECTION TRAVELLING LINES */

        [data-pe-section] {
          position: relative;
        }

        [data-pe-section]::after {
          content: '';
          pointer-events: none;
          position: absolute;
          left: 2rem;
          right: 2rem;
          top: 0;
          height: 2px;

          background: linear-gradient(
            90deg,
            var(--accent, #b15f2c),
            transparent
          );

          transform: scaleX(var(--pe-line, 0));
          transform-origin: left;
        }

        /* PARALLAX */

        [data-pe-motion] {
          translate: 0 var(--pe-y, 0px);
        }

        .pcard .project-visual.has-image[data-pe-motion] {
          scale: 1.1;
        }

        /* 3D TILT */

        [data-pe-card] {
          position: relative;
          rotate: var(--pe-axis, 1 0 0) var(--pe-angle, 0deg);

          transition:
            rotate .22s ease-out,
            transform .2s ease,
            box-shadow .25s ease,
            border-color .25s ease,
            background .25s ease,
            padding .35s ease;
        }

        /* CURSOR SPOTLIGHT */

        [data-pe-card]::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 2;
          border-radius: inherit;
          pointer-events: none;

          background: radial-gradient(
            400px circle at var(--pe-x, 50%) var(--pe-light-y, 50%),
            rgba(207, 128, 71, .18),
            transparent 70%
          );

          opacity: 0;
          transition: opacity .3s ease;
        }

        [data-pe-card][data-pe-active]::after {
          opacity: 1;
        }

        /* CINEMATIC HEADING REVEAL */

        [data-pe-title] {
          clip-path: inset(
            0 calc((1 - var(--pe-text, 1)) * 100%) 0 0
          );

          filter: blur(
            calc((1 - var(--pe-text, 1)) * 5px)
          );

          opacity: calc(.30 + .70 * var(--pe-text, 1));
        }

        /* PARAGRAPH REVEAL */

        [data-pe-copy] {
          translate: 0 calc((1 - var(--pe-text, 1)) * 20px);

          filter: blur(
            calc((1 - var(--pe-text, 1)) * 2px)
          );

          opacity: calc(.30 + .70 * var(--pe-text, 1));
        }

        /* WORD-BY-WORD REVEAL */

        .wr .wd[data-pe-word] {
          filter:
            opacity(calc(.20 + .80 * var(--pe-word, 1)))
            blur(calc((1 - var(--pe-word, 1)) * 1.8px));
        }

        [data-pe-title]:focus-within,
        [data-pe-copy]:focus-within {
          clip-path: none;
          opacity: 1;
          filter: none;
          translate: none;
        }

        /* MOBILE RESPONSIVE */

        @media (max-width: 640px) {
          [data-pe-section]::after {
            left: 1.25rem;
            right: 1.25rem;
          }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {

          [data-pe-title],
          [data-pe-copy],
          .wr .wd[data-pe-word] {
            clip-path: none;
            filter: none;
            opacity: 1;
            translate: none;
          }

          [data-pe-motion] {
            translate: none;
          }

          .pcard .project-visual.has-image[data-pe-motion] {
            scale: none;
          }

          [data-pe-card] {
            rotate: none;
          }

          [data-pe-card]::after {
            display: none;
          }
        }

      `}</style>
    </>
  );
}
