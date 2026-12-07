import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Motion tokens for the page: slow, eased, slightly delayed. No bounce.
const ease = 'power4.out';
const revealStart = 'top 86%';

// On phones the address bar slides in and out while scrolling, which resizes
// the viewport. Re-measuring on every one of those would make pinned scenes jump.
ScrollTrigger.config({ ignoreMobileResize: true });

type Conditions = { motion: boolean; desktop: boolean; compact: boolean; fine: boolean };

/**
 * Owns all motion for the Disconnect to Reconnect page:
 * - Lenis is the single smooth-scroll engine and is driven by the GSAP ticker
 *   so ScrollTrigger stays in sync with it.
 * - GSAP + ScrollTrigger handle the hero intro, reveals, scrubbed text, the
 *   pinned story and the horizontal "faces" track.
 * Under prefers-reduced-motion nothing here runs: no smooth scroll, no pins,
 * and every element keeps its final, static state.
 */
export function useDtrMotion(root: RefObject<HTMLElement | null>, locale: string) {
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
          desktop: '(min-width: 1024px)',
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

          // Layout switches for pinned scenes are gated on these classes so the
          // page stays a plain stacked document whenever motion is off.
          el.classList.add('dtr-motion');
          if (pinned) el.classList.add('dtr-pinned');
          if (compact) el.classList.add('dtr-compact');
          cleanups.push(() => el.classList.remove('dtr-motion', 'dtr-pinned', 'dtr-compact'));

          // Generic reveals, applied one section at a time (in page order) so
          // ScrollTriggers after a pinned scene are measured with its spacing.
          // They rely on the default toggleActions (play once, never reverse)
          // rather than `once: true`: a trigger that kills itself while later
          // ones are still being created (e.g. when a breakpoint is crossed
          // mid-page) breaks ScrollTrigger's refresh pass.
          const revealWithin = (section: Element | undefined) => {
            if (!section) return;
            const within = gsap.utils.selector(section);

            within('[data-dtr-reveal]').forEach((node) => {
              gsap.from(node, {
                y: 28,
                autoAlpha: 0,
                duration: 0.95,
                ease,
                scrollTrigger: { trigger: node, start: revealStart },
              });
            });

            within('[data-dtr-words]').forEach((heading) => {
              gsap.from(heading.querySelectorAll('[data-dtr-word]'), {
                yPercent: 118,
                duration: 1.05,
                ease,
                stagger: 0.06,
                scrollTrigger: { trigger: heading, start: revealStart },
              });
            });

            within('[data-dtr-group]').forEach((group) => {
              gsap.from(group.querySelectorAll('[data-dtr-item]'), {
                y: 32,
                autoAlpha: 0,
                duration: 0.95,
                ease,
                stagger: 0.08,
                scrollTrigger: { trigger: group, start: revealStart },
              });
            });

            within('[data-dtr-image]').forEach((figure) => {
              const image = figure.querySelector('img');
              const timeline = gsap.timeline({ scrollTrigger: { trigger: figure, start: revealStart } });
              timeline.fromTo(
                figure,
                { clipPath: 'inset(0% 0% 100% 0%)' },
                { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease, clearProps: 'clipPath' },
              );
              if (image) timeline.fromTo(image, { scale: 1.14 }, { scale: 1, duration: 1.35, ease }, 0);
            });

            within('[data-dtr-parallax]').forEach((layer) => {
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

          // ── Hero ───────────────────────────────────────────────────────
          const hero = q('[data-hero]')[0] as HTMLElement | undefined;
          if (hero) {
            if (!hasPlayedIntro.current) {
              hasPlayedIntro.current = true;
              const chars = q('[data-hero-char]');
              const middle = (chars.length - 1) / 2;

              // "Disconnect" starts pulled apart and settles back together;
              // the gold thread underneath closes its gap at the same time.
              gsap
                .timeline({ defaults: { ease } })
                .fromTo(q('[data-hero-bg]'), { scale: 1.16 }, { scale: 1, duration: 2.4, ease: 'power3.out' }, 0)
                .from(q('[data-hero-top]'), { y: -14, opacity: 0, duration: 0.9 }, 0.15)
                .from(q('[data-hero-kicker]'), { y: 16, opacity: 0, duration: 0.9 }, 0.3)
                .from(
                  chars,
                  {
                    x: (index: number) => (index - middle) * 16,
                    opacity: 0,
                    filter: 'blur(10px)',
                    duration: 1.35,
                    stagger: { each: 0.03, from: 'center' },
                    clearProps: 'filter',
                  },
                  0.4,
                )
                .from(q('[data-hero-word]'), { yPercent: 118, duration: 1.1, stagger: 0.08 }, 0.85)
                .from(q('[data-thread-left]'), { scaleX: 0.6, opacity: 0, duration: 1.3 }, 1.0)
                .from(q('[data-thread-right]'), { scaleX: 0.6, opacity: 0, duration: 1.3 }, 1.0)
                .from(q('[data-hero-sub]'), { y: 20, opacity: 0, duration: 0.95 }, 1.2)
                .from(q('[data-hero-fact]'), { y: 18, opacity: 0, duration: 0.9, stagger: 0.08 }, 1.35)
                .from(q('[data-hero-cta]'), { y: 14, opacity: 0, duration: 0.8, stagger: 0.08 }, 1.5);
            }

            gsap.to(q('[data-hero-bg-wrap]'), {
              yPercent: 14,
              ease: 'none',
              scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
            });
            gsap.to(q('[data-hero-content]'), {
              y: -56,
              opacity: 0.15,
              ease: 'none',
              scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 25%', scrub: true },
            });

            const mover = q('[data-hero-mover]')[0];
            if (fine && mover) {
              const xTo = gsap.quickTo(mover, 'x', { duration: 0.9, ease: 'power3.out' });
              const yTo = gsap.quickTo(mover, 'y', { duration: 0.9, ease: 'power3.out' });
              const handleMove = (event: PointerEvent) => {
                const rect = hero.getBoundingClientRect();
                xTo(((event.clientX - rect.left) / rect.width - 0.5) * -22);
                yTo(((event.clientY - rect.top) / rect.height - 0.5) * -14);
              };
              const handleLeave = () => {
                xTo(0);
                yTo(0);
              };
              hero.addEventListener('pointermove', handleMove);
              hero.addEventListener('pointerleave', handleLeave);
              window.addEventListener('blur', handleLeave);
              cleanups.push(() => {
                hero.removeEventListener('pointermove', handleMove);
                hero.removeEventListener('pointerleave', handleLeave);
                window.removeEventListener('blur', handleLeave);
              });
            }
          }

          // ── Manifesto: words light up as the paragraph crosses the screen ──
          const manifesto = q('[data-manifesto]')[0];
          revealWithin(manifesto);
          if (manifesto) {
            gsap.fromTo(
              q('[data-manifesto-word]'),
              { opacity: 0.16 },
              {
                opacity: 1,
                ease: 'none',
                stagger: 0.4,
                scrollTrigger: { trigger: q('[data-manifesto-text]')[0], start: 'top 80%', end: 'bottom 52%', scrub: 0.9 },
              },
            );
          }

          // ── Story: one pinned frame, five chapters ─────────────────────
          const story = q('[data-story]')[0];
          revealWithin(q('[data-story-header]')[0]);
          if (story && pinned) {
            const steps = q('[data-story-step]');
            const shots = q('[data-story-shot]');
            const markers = q('[data-story-marker]');
            const last = steps.length - 1;

            // The text column sits under the photo on phones, so it travels less.
            const lift = compact ? 24 : 44;

            gsap.set(steps.slice(1), { autoAlpha: 0, y: lift });
            gsap.set(shots.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
            gsap.set(markers.slice(1), { opacity: 0.32 });

            const timeline = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: story,
                start: 'top top',
                end: () => `+=${(last + 0.5) * window.innerHeight * (compact ? 0.62 : 0.85)}`,
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            timeline.fromTo(q('[data-story-progress]'), { scaleX: 1 / steps.length }, { scaleX: 1, duration: last }, 0.0);

            steps.forEach((step, index) => {
              if (index === 0) return;
              const at = index - 1;
              const image = shots[index]?.querySelector('img');
              const previousImage = shots[index - 1]?.querySelector('img');

              // Each chapter is one unit of scroll: the change happens in the
              // first half, the second half is a rest so the text can be read.
              timeline
                .addLabel(`chapter-${index + 1}`, at)
                .to(steps[index - 1], { autoAlpha: 0, y: -lift, duration: 0.22 }, at)
                .to(shots[index], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5 }, at)
                .to(markers[index - 1], { opacity: 0.32, duration: 0.2 }, at + 0.18)
                .to(markers[index], { opacity: 1, duration: 0.2 }, at + 0.18)
                .to(step, { autoAlpha: 1, y: 0, duration: 0.26 }, at + 0.24);

              if (image) timeline.fromTo(image, { scale: 1.16 }, { scale: 1, duration: 0.55 }, at);
              if (previousImage) timeline.to(previousImage, { scale: 1.08, duration: 0.55 }, at);
            });

            // Start and end with a hold so the first and last chapters get
            // the same reading time as the ones in between.
            timeline.to({}, { duration: 0.5 });
          } else if (story) {
            revealWithin(q('[data-story-list]')[0]);
          }

          // ── Stage ──────────────────────────────────────────────────────
          revealWithin(q('[data-stage]')[0]);

          // ── Faces: vertical scroll drives a horizontal track ───────────
          const faces = q('[data-faces]')[0];
          const track = q('[data-faces-track]')[0];
          revealWithin(q('[data-faces-header]')[0]);
          const rail = q('[data-faces-rail]')[0];
          if (faces && track && rail && pinned) {
            const distance = () => Math.max(0, rail.scrollWidth - track.clientWidth);

            gsap.to(rail, {
              x: () => -distance(),
              ease: 'none',
              scrollTrigger: {
                trigger: faces,
                start: 'top top',
                // A thumb covers less ground per swipe than a wheel, so the
                // rail moves a little faster than the page on phones.
                end: () => `+=${distance() * (compact ? 0.8 : 1)}`,
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });
          }

          // ── Gallery (items reveal with CSS; see DtrGallery) ────────────
          revealWithin(q('[data-gallery-header]')[0]);

          // ── Closing: the group photo opens up to full bleed ────────────
          const closing = q('[data-closing]')[0];
          if (closing) {
            gsap.fromTo(
              q('[data-closing-media]'),
              { clipPath: 'inset(9% 7% 9% 7% round 18px)' },
              {
                clipPath: 'inset(0% 0% 0% 0% round 0px)',
                ease: 'none',
                scrollTrigger: { trigger: closing, start: 'top 88%', end: 'top 12%', scrub: 0.9 },
              },
            );
          }
          revealWithin(closing);
          revealWithin(q('[data-dtr-footer]')[0]);

          // ── Page thread: dashed (disconnected) fills solid as you scroll ──
          const threadFill = q('[data-page-thread]')[0];
          if (threadFill) {
            gsap.fromTo(
              threadFill,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: el,
                  start: 'top top',
                  end: 'bottom bottom',
                  scrub: 0.4,
                  refreshPriority: -1,
                },
              },
            );
          }

          // ── Magnetic buttons (fine pointers only) ──────────────────────
          if (fine) {
            (q('[data-dtr-magnetic]') as HTMLElement[]).forEach((button) => {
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
