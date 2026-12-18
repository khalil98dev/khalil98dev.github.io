import { useEffect, useRef, useState } from 'react';
import { asset } from '@/services/api';
import { HOLD, MOVE, copy, scenes } from './content';
import { useLang } from './i18n';
import { foley } from './foleyInstance';
import { focusAt } from './focus';

/* ==========================================================================
   FilmStage — the scroll-scrubbed documentary.

   Timeline (in viewport heights):  H0 M0 H1 M1 H2 M2 H3 M3 H4 M4 H5
     H = hold on a scene (the clip is parked on its first/last frame)
     M = camera move, the clip scrubbed from 0 → duration
   Every clip starts on scene i and ends on scene i+1, so the hand-off
   between two clips is the same frame.

   Rendering is imperative: one rAF loop reads scrollY, smooths it, and
   writes currentTime / opacity / text straight into the DOM, so React
   never re-renders during scroll.
   ========================================================================== */

const N = scenes.length;
const CLIPS = N - 1;
const FPS = 24;
/** Seam dissolve width, in viewport heights of scroll. */
const XF = 0.12;

interface Seg {
  kind: 'hold' | 'move';
  i: number;
  start: number;
  end: number;
}

function buildTimeline(): { segs: Seg[]; total: number } {
  const segs: Seg[] = [];
  let at = 0;
  for (let i = 0; i < N; i++) {
    segs.push({ kind: 'hold', i, start: at, end: at + HOLD[i] });
    at += HOLD[i];
    if (i < CLIPS) {
      segs.push({ kind: 'move', i, start: at, end: at + MOVE[i] });
      at += MOVE[i];
    }
  }
  return { segs, total: at };
}

export const TIMELINE = buildTimeline();

/** Scroll offset (in vh units, from the top of the film) of the middle of scene i's hold. */
export function sceneUnit(i: number) {
  const s = TIMELINE.segs.find((x) => x.kind === 'hold' && x.i === i)!;
  return (s.start + s.end) / 2;
}

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x: number) => {
  x = clamp(x);
  return x * x * (3 - 2 * x);
};
const fmtClock = (m: number) => {
  const mm = Math.floor(m) % (24 * 60);
  return `${String(Math.floor(mm / 60)).padStart(2, '0')}:${String(mm % 60).padStart(2, '0')}`;
};

function isPhone() {
  return window.matchMedia('(hover: none) and (pointer: coarse)').matches || window.innerWidth <= 860;
}

// Tall screens get the native vertical (9:16) cut of the film instead of a crop.
// Chosen once per load, so the clips never swap mid-scroll.
const VERTICAL_MQ = '(max-aspect-ratio: 5/6)';
function isVertical() {
  return typeof window !== 'undefined' && window.matchMedia(VERTICAL_MQ).matches;
}

export function FilmStage() {
  const { t, lang } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [vertical] = useState(isVertical);
  const posterRefs = useRef<(HTMLImageElement | null)[]>([]);
  const heroRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);
  const commitRef = useRef<HTMLSpanElement>(null);
  const hashRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const bufRef = useRef<HTMLSpanElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const langRef = useRef(lang);
  langRef.current = lang;
  // Subtitle text depends on language; the loop reads it from here.
  const subsRef = useRef<string[]>([]);
  subsRef.current = scenes.map((s) => t(s.subtitle));

  useEffect(() => {
    const root = rootRef.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const { segs, total } = TIMELINE;

    let vh = window.innerHeight;
    let laidOutW = window.innerWidth;
    let top = 0;
    const layout = () => {
      vh = window.innerHeight;
      laidOutW = window.innerWidth;
      root.style.height = `${(total + 1) * vh}px`;
      top = root.getBoundingClientRect().top + window.scrollY;
    };
    layout();
    const onResize = () => {
      // Phones fire resize when the URL bar slides; only relayout on width changes.
      if (coarse && window.innerWidth === laidOutW) return;
      layout();
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', layout);
    const ro = new ResizeObserver(() => {
      top = root.getBoundingClientRect().top + window.scrollY;
    });
    ro.observe(document.body);

    /* ---------------- clip loading (as Blobs: always seekable) ---------------- */
    const ready: boolean[] = Array(CLIPS).fill(false);
    const painted: boolean[] = Array(CLIPS).fill(false);
    const urls: string[] = [];
    let cancelled = false;
    let loaded = 0;
    const phone = isPhone();
    const order = [0, 1, 2, 3, 4];
    async function loadAll() {
      if (reduce) return;
      for (const i of order) {
        if (cancelled) return;
        try {
          const src = asset(vertical ? `/film/v${i}.mp4` : `/film/c${i}${phone ? '-m' : ''}.mp4`);
          const r = await fetch(src);
          if (!r.ok) throw new Error(String(r.status));
          const blob = await r.blob();
          if (cancelled) return;
          const url = URL.createObjectURL(blob);
          urls.push(url);
          const v = videoRefs.current[i]!;
          v.addEventListener(
            'loadedmetadata',
            () => {
              ready[i] = true;
            },
            { once: true },
          );
          v.addEventListener(
            'seeked',
            () => {
              painted[i] = true;
            },
            { once: true },
          );
          v.src = url;
          v.load();
          loaded++;
          if (bufRef.current) bufRef.current.textContent = loaded < CLIPS ? `${loaded}/${CLIPS}` : '';
        } catch {
          /* keep the poster for this clip */
        }
      }
    }
    loadAll();

    // iOS will not paint a muted video until it has played once from a gesture.
    let primed = false;
    const prime = () => {
      if (primed) return;
      primed = true;
      videoRefs.current.forEach((v) => {
        if (!v || !v.src) return;
        const p = v.play();
        if (p) p.then(() => v.pause()).catch(() => {});
      });
    };
    window.addEventListener('touchstart', prime, { once: true, passive: true });
    window.addEventListener('pointerdown', prime, { once: true, passive: true });

    /* ---------------- the loop ---------------- */
    let uS = (window.scrollY - top) / vh; // smoothed timeline position
    let lastY = window.scrollY;
    let lastScene = -1;
    let lastTyped = -1;
    let lastSceneForSub = -1;
    let lastLang = '';
    let raf = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const y = window.scrollY;
      const velocity = y - lastY;
      lastY = y;
      const u = clamp((y - top) / vh, 0, total);
      // Momentum on top of Lenis: a soft follow so the camera eases into place.
      uS += (u - uS) * (reduce ? 1 : 0.2);
      if (Math.abs(u - uS) < 0.0005) uS = u;

      // Which segment, and where inside it?
      let seg = segs[0];
      for (const s of segs) if (uS >= s.start) seg = s;
      const local = clamp((uS - seg.start) / (seg.end - seg.start));
      const sceneFloat = seg.kind === 'hold' ? seg.i : seg.i + local;

      // Active clip and its time.
      let clip: number;
      let tt: number; // 0..1 inside the clip
      if (seg.kind === 'move') {
        clip = seg.i;
        tt = local;
      } else if (seg.i < CLIPS) {
        clip = seg.i;
        tt = 0;
      } else {
        clip = CLIPS - 1;
        tt = 1;
      }

      // Scrub the active clip; park the neighbours on their seam frames.
      for (let c = 0; c < CLIPS; c++) {
        const v = videoRefs.current[c];
        if (!v || !ready[c]) continue;
        const near = Math.abs(c - clip) <= 1;
        if (!near) continue;
        if (v.seeking) continue;
        const dur = v.duration || 5;
        const want = c === clip ? tt : c < clip ? 1 : 0;
        const time = clamp(want * dur, 0, dur - 0.5 / FPS);
        if (Math.abs(v.currentTime - time) > (phone ? 0.75 : 0.5) / FPS) {
          try {
            v.currentTime = time;
          } catch {
            /* not seekable yet */
          }
        }
      }
      // Seam: at the start of hold i, the previous clip (parked on its last frame)
      // dissolves into clip i's first frame over XF units. Both frames are the
      // same shot, so this only smooths codec / re-render differences.
      let prevOp = 0;
      if (seg.kind === 'hold' && seg.i > 0 && seg.i < CLIPS) {
        prevOp = 1 - smooth((uS - seg.start) / XF);
      }
      for (let c = 0; c < CLIPS; c++) {
        const v = videoRefs.current[c];
        if (!v) continue;
        const ok = ready[c] && painted[c];
        let op = 0;
        if (c === clip && ok) op = 1;
        if (c === clip - 1 && ok && prevOp > 0.001) op = prevOp;
        v.style.opacity = op.toFixed(3);
        v.style.zIndex = c === clip - 1 ? '2' : '1';
      }
      // Posters: the scene nearest the camera, under the video (shows while clips load).
      const nearScene = Math.round(sceneFloat);
      for (let p = 0; p < N; p++) {
        const img = posterRefs.current[p];
        if (img) img.style.opacity = p === nearScene ? '1' : '0';
      }

      // Keep the subject in frame on narrow screens: follow the hand-keyed track
      // of the clip on screen, and convert that point into the object-position
      // that centres it (the cover-scaled video is wider than the viewport).
      const fxNorm = focusAt(clip, tt);
      const vw = window.innerWidth;
      const shownW = Math.max(vw, vh * (16 / 9));
      const pos = !vertical && shownW - vw > 1 ? clamp((fxNorm * shownW - vw / 2) / (shownW - vw)) : 0.5;
      const f = sceneFloat - Math.floor(sceneFloat);
      stageRef.current!.style.setProperty('--fx', `${(pos * 100).toFixed(2)}%`);
      // A slow, global "breathing" push that never resets, so seams stay invisible.
      if (!reduce) stageRef.current!.style.setProperty('--push', (1.02 + (uS / total) * 0.05).toFixed(4));

      // Hero title card: present on landing, gone by the end of the first hold.
      const heroOp = 1 - smooth((uS - 0.08) / 0.38);
      heroRef.current!.style.opacity = heroOp.toFixed(3);
      heroRef.current!.style.transform = `translateY(${(-uS * 6).toFixed(2)}vh)`;
      heroRef.current!.style.visibility = heroOp < 0.01 ? 'hidden' : 'visible';
      hintRef.current!.style.opacity = clamp(1 - uS / 0.35).toFixed(3);

      // Caption: which scene's commit, how much of it is typed.
      const capScene = clamp(Math.round(sceneFloat), 0, N - 1);
      const s = scenes[capScene];
      let typed: number;
      if (capScene === 0) typed = clamp((uS - 0.5) / (HOLD[0] * 0.45));
      else typed = clamp((sceneFloat - (capScene - 0.5)) / 0.42);
      const n = Math.round(typed * s.commit.length);
      if (n !== lastTyped || capScene !== lastSceneForSub || lastLang !== langRef.current) {
        commitRef.current!.textContent = s.commit.slice(0, n);
        hashRef.current!.textContent = s.hash;
        capRef.current!.dataset.done = n >= s.commit.length ? '1' : '0';
        if (capScene !== lastSceneForSub || lastLang !== langRef.current) {
          subRef.current!.textContent = subsRef.current[capScene];
          lastSceneForSub = capScene;
          lastLang = langRef.current;
        }
        lastTyped = n;
      }
      // Subtitle fades in once the commit is typed, out as we leave the scene.
      const dist = Math.abs(sceneFloat - capScene);
      const subOp = smooth((typed - 0.55) / 0.35) * (1 - smooth((dist - 0.28) / 0.2));
      subRef.current!.style.opacity = subOp.toFixed(3);
      // On landing the title card owns the frame; the terminal appears as it fades.
      const capIn = capScene === 0 ? smooth((uS - 0.45) / 0.15) : 1;
      capRef.current!.style.opacity = ((1 - smooth((dist - 0.38) / 0.12)) * capIn).toFixed(3);

      // Documentary clock runs through the day.
      const c0 = scenes[Math.floor(sceneFloat)] ?? scenes[N - 1];
      const c1 = scenes[Math.min(N - 1, Math.floor(sceneFloat) + 1)];
      clockRef.current!.textContent = fmtClock(c0.clock + (c1.clock - c0.clock) * f);

      // End of film: dissolve to the page background.
      fadeRef.current!.style.opacity = smooth((uS - (total - 0.35)) / 0.35).toFixed(3);

      // Sound.
      foley.update(velocity, sceneFloat);
      const landed = Math.abs(sceneFloat - Math.round(sceneFloat)) < 0.08 ? Math.round(sceneFloat) : -1;
      if (landed >= 0 && landed !== lastScene) {
        if (lastScene !== -1) {
          foley.tick();
          const cue = scenes[landed].cue;
          if (cue) foley.cue(cue);
        }
        lastScene = landed;
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', layout);
      window.removeEventListener('touchstart', prime);
      window.removeEventListener('pointerdown', prime);
      ro.disconnect();
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  return (
    <section className="film" ref={rootRef} id="film" aria-label={t(copy.eyebrow)}>
      <div className="film__stage" ref={stageRef}>
        <div className="film__frame">
          {scenes.map((s, i) => (
            <img
              key={s.id}
              ref={(el) => (posterRefs.current[i] = el)}
              className="film__poster"
              src={asset(vertical ? `/film/pv${i}.webp` : `/film/p${i}.webp`)}
              alt=""
              decoding="async"
              {...{ fetchpriority: i === 0 ? 'high' : 'low' }}
              loading={i === 0 ? 'eager' : 'lazy'}
              style={{ opacity: i === 0 ? 1 : 0 }}
            />
          ))}
          {Array.from({ length: CLIPS }, (_, i) => (
            <video
              key={i}
              ref={(el) => (videoRefs.current[i] = el)}
              className="film__video"
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              style={{ opacity: 0 }}
            />
          ))}
        </div>
        <div className="film__grain" aria-hidden="true" />
        <div className="film__vignette" aria-hidden="true" />

        <div className="film__slate" aria-hidden="true">
          <span className="film__rec" />
          <span>SÉTIF · DZ</span>
          <span className="film__clock" ref={clockRef}>
            06:41
          </span>
          <span className="film__buf" ref={bufRef} />
        </div>

        <div className="film__hero" ref={heroRef}>
          <p className="film__eyebrow">{t(copy.eyebrow)}</p>
          <h1 className="film__title">{t(copy.name)}</h1>
          <p className="film__role">{t(copy.role)}</p>
        </div>

        <div className="film__hint" ref={hintRef} aria-hidden="true">
          <span>{t(copy.scrollToPlay)}</span>
          <i />
        </div>

        <div className="film__caption" ref={capRef} dir="ltr">
          <div className="film__term">
            <span className="film__prompt">khalil@setif</span>
            <span className="film__branch">(feature/your-project)</span>
            <span className="film__dollar">$</span>
            <span className="film__cmd">
              git commit -m "<span ref={commitRef} />
              <span className="film__cursor" />"
            </span>
            <span className="film__hash" ref={hashRef} />
          </div>
          <p className="film__sub" ref={subRef} dir={lang === 'ar' ? 'rtl' : 'ltr'} />
        </div>

        <div className="film__fade" ref={fadeRef} aria-hidden="true" />
      </div>
    </section>
  );
}
