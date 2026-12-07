import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Motion tokens: slow, eased, slightly delayed. No bounce.
const ease = 'power4.out';
const revealStart = 'top 86%';

// Resting position of the hero spotlight: the lit stage screen in the photo.
const spotlightHome = { x: 50, y: 34 };

// On phones the address bar slides in and out while scrolling, which resizes
// the viewport. Re-measuring on every one of those would make pinned scenes jump.
ScrollTrigger.config({ ignoreMobileResize: true });

type Conditions = { motion: boolean; desktop: boolean; compact: boolean; fine: boolean };

/**
 * Owns all motion for the "Tuhan, Kenapa Saya?" page:
 * - Lenis is the single smooth-scroll engine, driven by the GSAP ticker so
 *   ScrollTrigger stays in sync with it.
 * - GSAP + ScrollTrigger handle the hero spotlight intro, reveals, the pinned
 *   questions scene and the stacking chapter cards.
 * Under prefers-reduced-motion nothing here runs: no smooth scroll, no pins,
 * and every element keeps its final, static state.
 */
export function useTksMotion(root: RefObject<HTMLElement | null>, locale: string) {
  const lenisRef = useRef<Lenis | null>(null);
  const hasPlayedIntro = useRef(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);

    const start = () => {
      if (reducedMotion.matches || lenis) return;
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95, anchors: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenisRef.current = lenis;
    };

    const stop = () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis?.destroy();
      lenis = null;
      lenisRef.current = null;
    };

    const handleChange = () => (reducedMotion.matches ? stop() : start());

    start();
    reducedMotion.addEventListener('change', handleChange);

    return () => {
      reducedMotion.removeEventListener('change', handleChange);
      stop();
    };
  }, []);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          desktop: '(min-width: 1024px) and (min-height: 640px)',
          // Phones and portrait tablets get the pinned scenes too, in a
          // one-column layout. `device-height` does not change when the
          // address bar moves, so a phone never flips layouts mid-scroll;
          // very short screens and landscape phones keep the stacked page.
          compact: '(max-width: 1023.98px) and (orientation: portrait) and (min-height: 560px) and (min-device-height: 700px)',
          fine: '(hover: hover) and (pointer: fine)',
        },
        (context) => {
          const { motion, desktop, compact, fine } = context.conditions as Conditions;
          const pinned = desktop || compact;
          if (!motion) return;

          const cleanups: (() => void)[] = [];

          // Pinned and stacked layouts are gated on these classes so the page
          // stays a plain stacked document whenever motion is off.
          el.classList.add('tks-motion');
          if (pinned) el.classList.add('tks-pinned');
          if (compact) el.classList.add('tks-compact');
          cleanups.push(() => el.classList.remove('tks-motion', 'tks-pinned', 'tks-compact'));

          // Generic reveals, applied one section at a time in page order so
          // triggers after a pinned scene are measured with its spacing. They
          // use the default toggleActions (play once) instead of `once: true`:
          // a trigger that kills itself while later ones are still being
          // created breaks ScrollTrigger's refresh pass.
          const revealWithin = (section: Element | undefined) => {
            if (!section) return;
            const within = gsap.utils.selector(section);

            within('[data-tks-reveal]').forEach((node) => {
              gsap.from(node, {
                y: 28,
                autoAlpha: 0,
                duration: 0.95,
                ease,
                scrollTrigger: { trigger: node, start: revealStart },
              });
            });

            within('[data-tks-words]').forEach((heading) => {
              gsap.from(heading.querySelectorAll('[data-tks-word]'), {
                yPercent: 118,
                duration: 1.05,
                ease,
                stagger: 0.06,
                scrollTrigger: { trigger: heading, start: revealStart },
              });
            });

            within('[data-tks-group]').forEach((group) => {
              gsap.from(group.querySelectorAll('[data-tks-item]'), {
                y: 32,
                autoAlpha: 0,
                duration: 0.95,
                ease,
                stagger: 0.08,
                scrollTrigger: { trigger: group, start: revealStart },
              });
            });

            within('[data-tks-image]').forEach((figure) => {
              const image = figure.querySelector('img');
              const timeline = gsap.timeline({ scrollTrigger: { trigger: figure, start: revealStart } });
              timeline.fromTo(
                figure,
                { clipPath: 'inset(100% 0% 0% 0%)' },
                { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease, clearProps: 'clipPath' },
              );
              if (image) timeline.fromTo(image, { scale: 1.14 }, { scale: 1, duration: 1.35, ease }, 0);
            });

            within('[data-tks-parallax]').forEach((layer) => {
              gsap.fromTo(
                layer,
                { yPercent: -6 },
                {
                  yPercent: 6,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: layer.parentElement ?? layer,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.1,
                  },
                },
              );
            });
          };

          // ── Hero: a spotlight opens on the stage screen ────────────────
          const hero = q('[data-hero]')[0] as HTMLElement | undefined;
          const dark = q('[data-hero-dark]')[0] as HTMLElement | undefined;
          if (hero) {
            if (!hasPlayedIntro.current) {
              hasPlayedIntro.current = true;

              const intro = gsap.timeline({ defaults: { ease } });
              if (dark) intro.fromTo(dark, { '--sr': 5 }, { '--sr': 46, duration: 2.6, ease: 'power2.out' }, 0);
              intro
                .fromTo(q('[data-hero-img]'), { scale: 1.14 }, { scale: 1, duration: 2.8, ease: 'power3.out' }, 0)
                .from(q('[data-hero-top]'), { y: -14, opacity: 0, duration: 0.9 }, 0.2)
                .from(q('[data-hero-kicker]'), { y: 16, opacity: 0, duration: 0.9 }, 0.45)
                .from(q('[data-hero-word]'), { yPercent: 118, duration: 1.15, stagger: 0.09 }, 0.6)
                .from(
                  q('[data-hero-mark]'),
                  { opacity: 0, yPercent: 36, rotate: -16, scale: 0.7, duration: 1.3, ease: 'power3.out' },
                  1.15,
                )
                .from(q('[data-hero-sub]'), { y: 20, opacity: 0, duration: 0.95 }, 1.35)
                .from(q('[data-hero-fact]'), { y: 18, opacity: 0, duration: 0.9, stagger: 0.08 }, 1.5)
                .from(q('[data-hero-cta]'), { y: 14, opacity: 0, duration: 0.8, stagger: 0.08 }, 1.65);
            }

            gsap.to(q('[data-hero-media]'), {
              yPercent: 12,
              ease: 'none',
              scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
            });
            gsap.to(q('[data-hero-content]'), {
              y: -56,
              opacity: 0.15,
              ease: 'none',
              scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 25%', scrub: true },
            });

            // The spotlight leans towards the pointer and returns home when
            // the pointer leaves or the window loses focus.
            if (fine && dark) {
              const position = { ...spotlightHome };
              const apply = () => {
                dark.style.setProperty('--sx', `${position.x}%`);
                dark.style.setProperty('--sy', `${position.y}%`);
              };
              const moveTo = (x: number, y: number) =>
                gsap.to(position, { x, y, duration: 1.1, ease: 'power3.out', overwrite: true, onUpdate: apply });
              const handleMove = (event: PointerEvent) => {
                const rect = hero.getBoundingClientRect();
                const px = (event.clientX - rect.left) / rect.width - 0.5;
                const py = (event.clientY - rect.top) / rect.height - 0.5;
                moveTo(spotlightHome.x + px * 38, spotlightHome.y + py * 30);
              };
              const handleLeave = () => moveTo(spotlightHome.x, spotlightHome.y);

              hero.addEventListener('pointermove', handleMove);
              hero.addEventListener('pointerleave', handleLeave);
              window.addEventListener('blur', handleLeave);
              cleanups.push(() => {
                hero.removeEventListener('pointermove', handleMove);
                hero.removeEventListener('pointerleave', handleLeave);
                window.removeEventListener('blur', handleLeave);
                gsap.killTweensOf(position);
                dark.style.removeProperty('--sx');
                dark.style.removeProperty('--sy');
              });
            }
          }

          // ── Questions: asked one at a time in the dark, then answered ──
          const questions = q('[data-questions]')[0];
          if (questions && pinned) {
            const items = q('[data-question]');
            const answer = q('[data-questions-answer]')[0];
            const note = q('[data-questions-note]')[0];
            const last = items.length - 1;

            // Large type is blurred only where there is GPU headroom for it;
            // on phones the questions simply fade and lift.
            const away = compact ? {} : { filter: 'blur(8px)' };
            const near = compact ? {} : { filter: 'blur(0px)' };
            const lift = compact ? 26 : 36;

            gsap.set(items.slice(1), { autoAlpha: 0, y: lift, ...away });
            gsap.set([answer, note], { autoAlpha: 0, y: lift });

            const timeline = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: questions,
                start: 'top top',
                end: () => `+=${(items.length + 0.9) * window.innerHeight * (compact ? 0.5 : 0.62)}`,
                scrub: 0.9,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            // Each question holds for the first part of its unit, then hands
            // over to the next one.
            items.forEach((item, index) => {
              if (index === 0) return;
              const at = index - 1;
              timeline
                .to(items[index - 1], { autoAlpha: 0, y: -lift, ...away, duration: 0.3 }, at + 0.35)
                .to(item, { autoAlpha: 1, y: 0, ...near, duration: 0.35 }, at + 0.6);
            });

            timeline
              .to(items[last], { autoAlpha: 0, y: -lift, ...away, duration: 0.3 }, last + 0.35)
              .to(answer, { autoAlpha: 1, y: 0, duration: 0.4 }, last + 0.6)
              .to(note, { autoAlpha: 1, y: 0, duration: 0.3 }, last + 1.05)
              // The hall gets a little brighter as the answer arrives.
              .fromTo(q('[data-questions-shade]'), { opacity: 1 }, { opacity: 0.72, duration: last + 1.35 }, 0)
              .fromTo(q('[data-questions-img]'), { scale: 1.12 }, { scale: 1, duration: last + 1.35 }, 0)
              .to({}, { duration: 0.45 });
          } else {
            revealWithin(questions);
          }

          // ── Night: chapter cards stack on top of each other ────────────
          revealWithin(q('[data-night-header]')[0]);
          const cards = q('[data-card]');
          if (cards.length && pinned) {
            cards.forEach((card, index) => {
              const next = cards[index + 1];
              if (!next) return;

              const inner = card.querySelector('[data-card-inner]');
              const dim = card.querySelector('[data-card-dim]');
              const scrollTrigger = { trigger: next, start: 'top bottom', end: 'top 18%', scrub: true };

              // The covered card sinks back slightly and dims as the next
              // one slides over it.
              if (inner) gsap.to(inner, { scale: 0.94, ease: 'none', scrollTrigger });
              if (dim) gsap.to(dim, { opacity: 0.6, ease: 'none', scrollTrigger: { ...scrollTrigger } });
            });
          } else {
            cards.forEach((card) => {
              gsap.from(card, { y: 40, autoAlpha: 0, duration: 1, ease, scrollTrigger: { trigger: card, start: revealStart } });
            });
          }

          // ── Stage, floor, crew, gallery header ─────────────────────────
          revealWithin(q('[data-stage]')[0]);
          revealWithin(q('[data-floor]')[0]);
          revealWithin(q('[data-crew]')[0]);
          revealWithin(q('[data-gallery-header]')[0]);

          // ── Closing: the group photo rises into the morning light ──────
          const closing = q('[data-closing]')[0];
          if (closing) {
            gsap.fromTo(
              q('[data-closing-media]'),
              { y: 90, scale: 0.92 },
              {
                y: 0,
                scale: 1,
                ease: 'none',
                scrollTrigger: { trigger: closing, start: 'top 88%', end: 'top 18%', scrub: 0.9 },
              },
            );
          }
          revealWithin(closing);
          revealWithin(q('[data-tks-footer]')[0]);

          // ── Magnetic buttons (fine pointers only) ──────────────────────
          if (fine) {
            (q('[data-tks-magnetic]') as HTMLElement[]).forEach((button) => {
              const xTo = gsap.quickTo(button, 'x', { duration: 0.45, ease: 'power3.out' });
              const yTo = gsap.quickTo(button, 'y', { duration: 0.45, ease: 'power3.out' });
              const handleMove = (event: PointerEvent) => {
                const rect = button.getBoundingClientRect();
                xTo((event.clientX - rect.left - rect.width / 2) * 0.16);
                yTo((event.clientY - rect.top - rect.height / 2) * 0.16);
              };
              const handleLeave = () => {
                xTo(0);
                yTo(0);
              };
              button.addEventListener('pointermove', handleMove);
              button.addEventListener('pointerleave', handleLeave);
              cleanups.push(() => {
                button.removeEventListener('pointermove', handleMove);
                button.removeEventListener('pointerleave', handleLeave);
              });
            });
          }

          return () => cleanups.forEach((cleanup) => cleanup());
        },
      );

      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh).catch(() => undefined);
      window.addEventListener('load', refresh);

      return () => {
        window.removeEventListener('load', refresh);
        mm.revert();
      };
    },
    { scope: root, dependencies: [locale], revertOnUpdate: true },
  );

  return lenisRef;
}
