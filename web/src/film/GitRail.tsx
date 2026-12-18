import { useEffect, useRef, useState } from 'react';
import { useLenis } from '@/components/SmoothScroll';
import type { L10n } from './i18n';
import { useLang } from './i18n';

/* ==========================================================================
   GitRail — the page's scrollbar, drawn as a git branch.
   `feature/your-project` forks off `main` at the top, every scene and
   section is a commit, and the branch merges back into `main` at the
   contact section. HEAD rides along with your scroll position.
   ========================================================================== */

export interface RailCommit {
  id: string;
  hash: string;
  commit: string;
  label: L10n;
  /** Absolute scroll position (px) this commit stands for. */
  y: number;
}

const W = 46;
const MAIN_X = 12;
const BRANCH_X = 32;

export function GitRail({ commits, filmCount }: { commits: RailCommit[]; filmCount: number }) {
  const { t } = useLang();
  const lenis = useLenis();
  const svgRef = useRef<SVGSVGElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const fillRef = useRef<SVGPathElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(SVGCircleElement | null)[]>([]);
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [h, setH] = useState(400);
  const maxRef = useRef(1);
  const [active, setActive] = useState(-1);
  const activeRef = useRef(-1);

  // Rail height follows the viewport.
  useEffect(() => {
    const measure = () => setH(Math.round(window.innerHeight * (window.innerWidth <= 860 ? 0.5 : 0.62)));
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const pad = 18;
  const span = h - pad * 2;
  const max = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const yOf = (scrollY: number) => pad + (Math.min(1, Math.max(0, scrollY / maxRef.current)) * span);

  useEffect(() => {
    let raf = 0;
    let shown = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      maxRef.current = max();
      const p = Math.min(1, Math.max(0, window.scrollY / maxRef.current));
      shown += (p - shown) * 0.25;
      const py = pad + shown * span;
      if (fillRef.current) {
        const len = fillRef.current.getTotalLength?.() ?? span;
        fillRef.current.style.strokeDasharray = `${len}`;
        fillRef.current.style.strokeDashoffset = `${len * (1 - shown)}`;
      }
      if (headRef.current) headRef.current.style.transform = `translateY(${py.toFixed(1)}px)`;
      // Active commit = the last one whose position HEAD has reached.
      let a = -1;
      commits.forEach((c, i) => {
        const node = nodeRefs.current[i];
        // Film commits switch when the caption starts typing (mid camera move);
        // section commits when the section header comes into view.
        const lead = i < filmCount ? 0.75 : 0.4;
        const passed = window.scrollY >= c.y - window.innerHeight * lead;
        if (passed) a = i;
        if (node) node.classList.toggle('is-passed', passed);
      });
      // Labels speak during the film; after it, the sections carry their own headers.
      navRef.current?.classList.toggle('is-film', a < filmCount);
      if (a !== activeRef.current) {
        activeRef.current = a;
        setActive(a);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [commits, span, filmCount]);

  const go = (c: RailCommit) => {
    if (lenis) lenis.scrollTo(c.y, { duration: 1.6 });
    else window.scrollTo({ top: c.y, behavior: 'smooth' });
  };

  // Branch path: fork from main near the top, run down, merge back at the bottom.
  const forkY = pad;
  const mergeY = pad + span;
  const branch = `M ${MAIN_X} ${forkY - 8} C ${MAIN_X} ${forkY + 10}, ${BRANCH_X} ${forkY + 4}, ${BRANCH_X} ${forkY + 22} L ${BRANCH_X} ${mergeY - 22} C ${BRANCH_X} ${mergeY - 4}, ${MAIN_X} ${mergeY - 10}, ${MAIN_X} ${mergeY + 8}`;

  maxRef.current = typeof document !== 'undefined' ? max() : 1;

  return (
    <nav className="rail" ref={navRef} aria-label="Page timeline" style={{ height: h }}>
      <svg ref={svgRef} className="rail__svg" width={W} height={h} viewBox={`0 0 ${W} ${h}`} aria-hidden="true">
        <line className="rail__main" x1={MAIN_X} y1={0} x2={MAIN_X} y2={h} />
        <path className="rail__branch" d={branch} />
        <path className="rail__fill" ref={fillRef} d={branch} />
        {commits.map((c, i) => {
          const last = i === commits.length - 1;
          return (
            <circle
              key={c.id}
              ref={(el) => (nodeRefs.current[i] = el)}
              className={`rail__node${last ? ' rail__node--merge' : ''}`}
              cx={last ? MAIN_X : BRANCH_X}
              cy={last ? mergeY + 8 : yOf(c.y)}
              r={last ? 6 : 4.5}
            />
          );
        })}
      </svg>
      <div className="rail__head" ref={headRef} aria-hidden="true">
        <span>HEAD</span>
      </div>
      <ol className="rail__labels">
        {commits.map((c, i) => {
          const last = i === commits.length - 1;
          return (
            <li key={c.id} style={{ top: last ? mergeY + 8 : yOf(c.y) }}>
              <button
                ref={(el) => (labelRefs.current[i] = el)}
                className={`rail__label${i === active ? ' is-active' : ''}`}
                onClick={() => go(c)}
                aria-current={i === active ? 'step' : undefined}
              >
                <code>{c.hash}</code>
                <span className="rail__msg">{c.commit}</span>
                <span className="rail__human">{t(c.label)}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
