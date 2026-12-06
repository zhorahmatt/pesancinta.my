import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);
// A phone's address bar sliding in and out must not re-measure pinned scenes.
ScrollTrigger.config({ ignoreMobileResize: true });

// Motion tokens: slow, eased, slightly delayed. No bounce.
const ease = 'power4.out';
const revealStart = 'top 86%';

type Conditions = { motion: boolean; desktop: boolean; compact: boolean; fine: boolean };

/**
 * Owns all motion for the Pesan Cinta home page and its section pages:
 * - Lenis is the single smooth-scroll engine, driven by the GSAP ticker so
 *   ScrollTrigger stays in sync with it.
 * - GSAP + ScrollTrigger handle the hero intro, the pinned doorway, the letter
 *   that darkens as it is read, the team fan and the pinned missions.
 * The pinned scenes come in two layouts: "desktop" for wide screens and
 * "compact" for phones and portrait tablets. Screens that fit neither (short
 * or landscape phones) keep the plain stacked page with simple reveals.
 * Every scene looks up its own elements, so a page that renders a single
 * section simply skips the others. Under prefers-reduced-motion nothing here
 * runs: no smooth scroll, no pins, and every element keeps its final state.
 */
export function useHomeMotion(root: RefObject<HTMLElement | null>, locale: string) {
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
          // device-height does not change when the address bar moves, so a
          // phone never flips between layouts in the middle of a scroll.
          compact:
            '(max-width: 1023.98px) and (orientation: portrait) and (min-height: 560px) and (min-device-height: 700px)',
          fine: '(hover: hover) and (pointer: fine)',
        },
        (context) => {
          const { motion, desktop, compact, fine } = context.conditions as Conditions;
          if (!motion) return;

          const pinned = desktop || compact;

          const cleanups: (() => void)[] = [];

          // Pinned layouts are gated on these classes so the page stays a
          // plain stacked document whenever motion is off.
          el.classList.add('pc-motion');
          if (pinned) el.classList.add('pc-pinned');
          if (compact) el.classList.add('pc-compact');
          cleanups.push(() => el.classList.remove('pc-motion', 'pc-pinned', 'pc-compact'));

          // Generic reveals, applied one section at a time in page order so
          // triggers after a pinned scene are measured with its spacing. They
          // use the default toggleActions (play once) instead of `once: true`:
          // a trigger that kills itself while later ones are still being
          // created breaks ScrollTrigger's refresh pass.
          const revealWithin = (section: Element | undefined) => {
            if (!section) return;
            const within = gsap.utils.selector(section);

            within('[data-pc-reveal]').forEach((node) => {
              gsap.from(node, {
                y: 28,
                autoAlpha: 0,
                duration: 0.95,
                ease,
                scrollTrigger: { trigger: node, start: revealStart },
              });
            });

            within('[data-pc-words]').forEach((heading) => {
              gsap.from(heading.querySelectorAll('[data-pc-word]'), {
                yPercent: 118,
                duration: 1.05,
                ease,
                stagger: 0.055,
                scrollTrigger: { trigger: heading, start: revealStart },
              });
            });

            within('[data-pc-group]').forEach((group) => {
              gsap.from(group.querySelectorAll('[data-pc-item]'), {
                y: 30,
                autoAlpha: 0,
                duration: 0.95,
                ease,
                stagger: 0.07,
                scrollTrigger: { trigger: group, start: revealStart },
              });
            });

            within('[data-pc-parallax]').forEach((layer) => {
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

          // ── Header: steps aside while reading down, returns on the way up ──
          const header = q('[data-header]')[0];
          if (header) {
            ScrollTrigger.create({
              start: 0,
              end: 'max',
              onUpdate: (self) => {
                header.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > window.innerHeight * 0.6);
              },
            });
            cleanups.push(() => header.classList.remove('is-hidden'));
          }

          // ── Hero: the doorway ─────────────────────────────────────────
          const stage = q('[data-hero-stage]')[0] as HTMLElement | undefined;
          if (stage) {
            const copy = q('[data-hero-copy]')[0];
            const doorMedia = q('[data-door-media]')[0];
            const doorImage = q('[data-door-img]')[0];
            const heroCards = q('[data-hero-card]');
            const hint = q('[data-hero-hint]')[0];
            const manifesto = q('[data-manifesto]')[0];
            const manifestoLabel = q('[data-manifesto-label]')[0];
            const manifestoWords = q('[data-manifesto-word]');

            if (compact && copy) {
              // The arch starts right under the headline block, wherever that
              // ends on this screen. The photo is scaled down and centred in
              // the visible part of the arch, large enough to cover all of it.
              const measureDoor = () => {
                const height = stage.offsetHeight;
                const gap = parseFloat(getComputedStyle(el).fontSize) * 1.75;
                const top = Math.min((copy as HTMLElement).offsetHeight + gap, height * 0.84);
                const centre = (top + Math.min(window.innerHeight, height)) / 2;
                const scale = gsap.utils.clamp(0.4, 1, (2 * (height - centre)) / height + 0.08);
                stage.style.setProperty('--door-t', `${top}px`);
                stage.style.setProperty('--door-lift', `${centre - height / 2}px`);
                stage.style.setProperty('--door-zoom', `${scale - 1}`);
              };
              measureDoor();
              ScrollTrigger.addEventListener('refreshInit', measureDoor);
              cleanups.push(() => {
                ScrollTrigger.removeEventListener('refreshInit', measureDoor);
                ['--door-t', '--door-lift', '--door-zoom'].forEach((name) => stage.style.removeProperty(name));
              });
            }

            if (!hasPlayedIntro.current) {
              hasPlayedIntro.current = true;

              const intro = gsap.timeline({ defaults: { ease } });
              // The bar inside the header is animated, never the header itself:
              // its own transform belongs to the CSS hide/show state.
              intro.from(q('.pc-header-bar'), { yPercent: -160, duration: 1.1 }, 0.1);
              if (pinned) {
                // The door rises out of the floor while the photo settles.
                intro
                  .fromTo(stage, { '--rise': 1 }, { '--rise': 0, duration: 1.7, ease: 'power3.inOut' }, 0)
                  .fromTo(stage, { '--zoom': 0.2 }, { '--zoom': 0, duration: 2.6, ease: 'power3.out' }, 0);
              } else {
                intro
                  .from(doorMedia, { y: 48, autoAlpha: 0, duration: 1.2 }, 0.5)
                  .fromTo(doorImage, { scale: 1.16 }, { scale: 1, duration: 2.2, ease: 'power3.out' }, 0.5);
              }
              intro
                .from(q('[data-hero-item]'), { y: 22, autoAlpha: 0, duration: 0.95, stagger: 0.14 }, 0.35)
                .from(q('[data-hero-word]'), { yPercent: 118, duration: 1.1, stagger: 0.06 }, 0.45)
                .from(heroCards, { y: 54, scale: 0.86, autoAlpha: 0, duration: 1.2, stagger: 0.14 }, pinned ? 1 : 0.9);
              if (hint) intro.from(hint, { autoAlpha: 0, duration: 0.8 }, 1.6);
            }

            if (pinned) {
              // Scrolling opens the door until the room fills the screen,
              // then the statement is read over it.
              const scene = gsap.timeline({
                defaults: { ease: 'none' },
                scrollTrigger: {
                  trigger: stage,
                  start: 'top top',
                  end: () => `+=${window.innerHeight * (compact ? 1.4 : 1.55)}`,
                  scrub: 0.9,
                  pin: true,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                },
              });

              scene
                .to(copy, { y: -72, autoAlpha: 0, duration: 0.26 }, 0)
                .to(heroCards[0] ?? [], { xPercent: -70, yPercent: 46, autoAlpha: 0, duration: 0.3 }, 0.02)
                .to(heroCards[1] ?? [], { xPercent: 70, yPercent: -46, autoAlpha: 0, duration: 0.3 }, 0.02)
                .fromTo(stage, { '--open': 0 }, { '--open': 1, duration: 0.52, ease: 'power2.inOut' }, 0.06)
                .to(q('[data-door-shade]'), { opacity: 1, duration: 0.22 }, 0.4)
                .fromTo(manifesto, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06 }, 0.54)
                .fromTo(manifestoLabel, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.08 }, 0.56)
                .fromTo(manifestoWords, { opacity: 0.14 }, { opacity: 1, duration: 0.06, stagger: 0.026 }, 0.6)
                .to({}, { duration: 0.08 });
              if (hint) scene.to(hint, { autoAlpha: 0, duration: 0.1 }, 0);
            } else {
              gsap.fromTo(
                manifestoWords,
                { opacity: 0.16 },
                {
                  opacity: 1,
                  ease: 'none',
                  stagger: 0.08,
                  scrollTrigger: { trigger: manifesto, start: 'top 82%', end: 'top 38%', scrub: 0.6 },
                },
              );
            }

            // The postcards lean a little towards the pointer and settle
            // back when it leaves or the window loses focus.
            if (fine && desktop) {
              const layers = (q('[data-hero-card-inner]') as HTMLElement[]).map((layer, index) => ({
                depth: index === 0 ? 22 : -16,
                xTo: gsap.quickTo(layer, 'x', { duration: 0.9, ease: 'power3.out' }),
                yTo: gsap.quickTo(layer, 'y', { duration: 0.9, ease: 'power3.out' }),
              }));
              const handleMove = (event: PointerEvent) => {
                const rect = stage.getBoundingClientRect();
                const px = (event.clientX - rect.left) / rect.width - 0.5;
                const py = (event.clientY - rect.top) / rect.height - 0.5;
                layers.forEach(({ depth, xTo, yTo }) => {
                  xTo(px * depth);
                  yTo(py * depth);
                });
              };
              const handleLeave = () => layers.forEach(({ xTo, yTo }) => (xTo(0), yTo(0)));

              stage.addEventListener('pointermove', handleMove);
              stage.addEventListener('pointerleave', handleLeave);
              window.addEventListener('blur', handleLeave);
              cleanups.push(() => {
                stage.removeEventListener('pointermove', handleMove);
                stage.removeEventListener('pointerleave', handleLeave);
                window.removeEventListener('blur', handleLeave);
              });
            }
          }

          // ── About: the letter darkens as it is read ───────────────────
          const about = q('[data-about]')[0];
          if (about) {
            revealWithin(about);

            const letter = q('[data-letter]')[0];
            if (letter) {
              gsap.fromTo(
                q('[data-letter-word]'),
                { opacity: 0.16 },
                {
                  opacity: 1,
                  ease: 'none',
                  stagger: 0.05,
                  scrollTrigger: { trigger: letter, start: 'top 80%', end: 'bottom 55%', scrub: 0.6 },
                },
              );
            }

            const founders = q('[data-founders]')[0];
            if (founders) {
              gsap.fromTo(
                q('[data-founder]'),
                { yPercent: (index) => 12 + index * 6 },
                {
                  yPercent: 0,
                  ease: 'none',
                  scrollTrigger: { trigger: founders, start: 'top 95%', end: 'top 35%', scrub: 0.9 },
                },
              );
            }
          }

          // ── Team: a loose stack of posters spreads into a row ─────────
          const team = q('[data-team]')[0];
          if (team) {
            revealWithin(team);

            const row = q('[data-team-row]')[0];
            const posters = q('[data-team-card]');
            const middle = (posters.length - 1) / 2;
            if (desktop) {
              gsap.fromTo(
                posters,
                {
                  xPercent: (index) => (middle - index) * 58,
                  y: (index) => 70 + Math.abs(index - middle) * 34,
                  rotation: (index) => (index - middle) * 7,
                  scale: 0.9,
                },
                {
                  xPercent: 0,
                  y: 0,
                  rotation: 0,
                  scale: 1,
                  ease: 'none',
                  scrollTrigger: { trigger: row, start: 'top 94%', end: 'top 36%', scrub: 0.9 },
                },
              );
            } else if (posters.length > 1) {
              // In the scroller the posters start gathered behind the first
              // one and slide out to their own places, which also shows that
              // the row continues sideways.
              const first = posters[0] as HTMLElement;
              gsap.fromTo(
                posters,
                {
                  x: (index, poster: HTMLElement) => first.offsetLeft - poster.offsetLeft + index * 18,
                  y: (index) => index * 8,
                  rotation: (index) => (index === 0 ? -3 : index * 4),
                  scale: (index) => 0.94 - index * 0.03,
                },
                {
                  x: 0,
                  y: 0,
                  rotation: 0,
                  scale: 1,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: row,
                    start: 'top 90%',
                    end: 'top 28%',
                    scrub: 0.9,
                    invalidateOnRefresh: true,
                  },
                },
              );
            }
          }

          // ── Missions: one at a time while the section holds still ─────
          const missions = q('[data-missions]')[0];
          if (missions) {
            revealWithin(missions);

            const missionStage = q('[data-missions-stage]')[0];
            const copies = q('[data-mission]');
            const medias = q('[data-mission-media]');

            if (pinned && missionStage && copies.length > 1) {
              const steps = copies.length;

              if (compact) {
                // One text at a time; the next postcard slides in from the
                // side onto the pile, clear of the text below it.
                gsap.set(copies.slice(1), { opacity: 0, y: 22 });
                gsap.set(medias.slice(1), { xPercent: 64, yPercent: 5, rotation: 10, opacity: 0 });
              } else {
                gsap.set(copies.slice(1), { opacity: 0.28 });
                gsap.set(medias.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
              }

              const timeline = gsap.timeline({
                defaults: { ease: 'none' },
                scrollTrigger: {
                  trigger: missionStage,
                  start: 'top top',
                  end: () => `+=${steps * window.innerHeight * (compact ? 0.62 : 0.7)}`,
                  scrub: 0.8,
                  pin: true,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                },
              });

              const progressAxis = compact ? 'scaleX' : 'scaleY';
              timeline.fromTo(
                q('[data-missions-progress]'),
                { [progressAxis]: 1 / steps },
                { [progressAxis]: 1, duration: steps - 1 },
                0.25,
              );

              // Each mission holds for the first part of its unit, then
              // hands over: the text dims and the next postcard slides up.
              copies.forEach((item, index) => {
                if (index === 0) return;
                const at = index - 1 + 0.35;
                const media = medias[index];
                if (compact) {
                  timeline
                    .to(copies[index - 1], { opacity: 0, y: -18, duration: 0.2 }, at)
                    .to(item, { opacity: 1, y: 0, duration: 0.26 }, at + 0.14);
                  if (media) {
                    timeline.to(
                      media,
                      { xPercent: 0, yPercent: 0, rotation: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
                      at - 0.08,
                    );
                  }
                  return;
                }
                timeline
                  .to(copies[index - 1], { opacity: 0.28, duration: 0.3 }, at)
                  .to(item, { opacity: 1, duration: 0.3 }, at);
                if (media) {
                  timeline
                    .to(media, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power2.inOut' }, at - 0.08)
                    .fromTo(media.querySelector('img'), { scale: 1.2 }, { scale: 1, duration: 0.62 }, at - 0.08);
                }
              });

              timeline.to({}, { duration: 0.6 });
            } else {
              q('.pc-mission').forEach((mission) => {
                gsap.from(mission.children, {
                  y: 34,
                  autoAlpha: 0,
                  duration: 1,
                  ease,
                  stagger: 0.1,
                  scrollTrigger: { trigger: mission, start: revealStart },
                });
              });
            }
          }

          // ── Activities ────────────────────────────────────────────────
          const activities = q('[data-activities]')[0];
          if (activities) {
            revealWithin(activities);

            const recaps = q('[data-recap]');
            if (recaps.length) {
              gsap.from(recaps, {
                y: 56,
                autoAlpha: 0,
                duration: 1.1,
                ease,
                stagger: 0.12,
                scrollTrigger: { trigger: recaps[0], start: revealStart },
              });
            }

            q('[data-event-flyer]').forEach((flyer) => {
              const timeline = gsap.timeline({ scrollTrigger: { trigger: flyer, start: revealStart } });
              timeline
                .fromTo(
                  flyer,
                  { clipPath: 'inset(100% 0% 0% 0%)' },
                  { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease, clearProps: 'clipPath' },
                )
                .fromTo(flyer.querySelector('img'), { scale: 1.12 }, { scale: 1, duration: 1.35, ease }, 0);
            });
          }

          revealWithin(q('[data-footer]')[0]);

          // ── Magnetic buttons (fine pointers only) ─────────────────────
          if (fine) {
            (q('[data-pc-magnetic]') as HTMLElement[]).forEach((button) => {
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
