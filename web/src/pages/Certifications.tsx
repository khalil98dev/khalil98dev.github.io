import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useData } from '@/services/DataProvider';
import { Page } from '@/components/Page';
import { Reveal, ease } from '@/components/Reveal';
import { Icon } from '@/components/Icon';
import { FormationCard } from '@/components/FormationCard';
import { CertificateViewer } from '@/components/CertificateViewer';
import { Counter } from '@/components/Counter';
import { TiltCard } from '@/components/MotionPrimitives';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { Formation } from '@/types';

type Status = 'all' | 'certified' | 'progress';
type Sort = 'roadmap' | 'recent';

const DEFAULTS = { cat: 'all', status: 'all' as Status, sort: 'roadmap' as Sort, q: '' };

export default function Certifications() {
  const { formations } = useData();
  // Filters live in the URL so a filtered view can be bookmarked and shared.
  const [params, setParams] = useSearchParams();
  const [preview, setPreview] = useState<Formation | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const category = params.get('cat') ?? DEFAULTS.cat;
  const status = (params.get('status') as Status) ?? DEFAULTS.status;
  const sort = (params.get('sort') as Sort) ?? DEFAULTS.sort;
  const query = params.get('q') ?? DEFAULTS.q;

  useDocumentMeta({
    title: 'Certifications & Formations',
    description:
      'Every course Khalil Bachir completed along a structured software-engineering roadmap — C#, ASP.NET Core, databases, algorithms and secure APIs — each with an official, verifiable certificate.',
    path: '/certifications',
  });

  const setParam = useCallback(
    (key: string, value: string, fallback: string) => {
      const next = new URLSearchParams(params);
      if (value === fallback) next.delete(key);
      else next.set(key, value);
      setParams(next, { replace: true });
    },
    [params, setParams],
  );

  // "/" focuses search, Escape clears it — standard for a filterable index.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      const typing = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement;
      if (e.key === '/' && !typing) {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'Escape' && el === searchRef.current) {
        searchRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const all = useMemo(() => formations?.formations ?? [], [formations]);
  const categories = [{ id: 'all', label: 'All' }, ...(formations?.categories ?? [])];
  const catLabel = (id: string) => formations?.categories.find((c) => c.id === id)?.label;

  const countFor = useCallback((id: string) => (id === 'all' ? all.length : all.filter((f) => f.category === id).length), [all]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = all.filter((f) => {
      if (category !== 'all' && f.category !== category) return false;
      if (status === 'certified' && !f.certificate) return false;
      if (status === 'progress' && f.certificate) return false;
      if (q && !`${f.title} ${f.shortDescription} ${f.skills.join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (sort === 'recent') {
      return [...filtered].sort((a, b) => (b.certificate?.issuedDate ?? '0').localeCompare(a.certificate?.issuedDate ?? '0'));
    }
    return filtered;
  }, [all, category, status, sort, query]);

  const certifiedCount = all.filter((f) => f.certificate).length;
  const totalLectures = all.filter((f) => f.certificate).reduce((n, f) => n + f.lectures, 0);
  const isFiltered = category !== DEFAULTS.cat || status !== DEFAULTS.status || sort !== DEFAULTS.sort || query !== '';

  return (
    <Page>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Certifications & Formations</div>
            <h1 className="display">
              Always learning.
              <br />
              <span className="text-gradient">Verified at every step.</span>
            </h1>
            <p className="lead">
              Every course completed along a structured software-engineering roadmap — each with an official, verifiable certificate.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="stats stats--compact">
            <TiltCard intensity={5} className="stat">
              <div className="stat__value">
                <Counter value={String(certifiedCount)} />
              </div>
              <div className="stat__label">Certificates earned</div>
            </TiltCard>
            <TiltCard intensity={5} className="stat">
              <div className="stat__value">
                <Counter value={`${totalLectures}+`} />
              </div>
              <div className="stat__label">Lessons completed</div>
            </TiltCard>
            <TiltCard intensity={5} className="stat">
              <div className="stat__value">
                <Counter value={String(all.length - certifiedCount)} />
              </div>
              <div className="stat__label">In progress</div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      <section className="section section--flush">
        <div className="container">
          <div className="toolbar">
            <LayoutGroup id="cats">
              <div className="segmented" role="tablist" aria-label="Category">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={category === c.id}
                    className={`segmented__btn ${category === c.id ? 'is-active' : ''}`}
                    onClick={() => setParam('cat', c.id, DEFAULTS.cat)}
                  >
                    {category === c.id && (
                      <motion.span layoutId="seg-pill" className="segmented__pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                    )}
                    <span className="segmented__label">
                      {c.label}
                      <span className="segmented__count">{countFor(c.id)}</span>
                    </span>
                  </button>
                ))}
              </div>
            </LayoutGroup>

            <div className="toolbar__row">
              <label className="search">
                <Icon name="search" size={18} />
                <input
                  ref={searchRef}
                  type="search"
                  placeholder="Search courses or skills…"
                  value={query}
                  onChange={(e) => setParam('q', e.target.value, DEFAULTS.q)}
                  aria-label="Search courses or skills"
                />
                <kbd className="search__kbd" aria-hidden="true">
                  /
                </kbd>
              </label>
              <select
                className="select"
                value={status}
                onChange={(e) => setParam('status', e.target.value, DEFAULTS.status)}
                aria-label="Status"
              >
                <option value="all">All statuses</option>
                <option value="certified">Certified</option>
                <option value="progress">In progress</option>
              </select>
              <select className="select" value={sort} onChange={(e) => setParam('sort', e.target.value, DEFAULTS.sort)} aria-label="Sort">
                <option value="roadmap">Roadmap order</option>
                <option value="recent">Most recent</option>
              </select>
            </div>
          </div>

          <div className="results">
            <motion.p className="small muted" key={list.length} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, ease }}>
              {list.length} {list.length === 1 ? 'course' : 'courses'}
              {isFiltered ? ` of ${all.length}` : ''}
            </motion.p>
            {isFiltered && (
              <button type="button" className="link-btn" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
                <Icon name="close" size={14} /> Clear filters
              </button>
            )}
          </div>

          <motion.div layout className="grid-cards">
            <AnimatePresence mode="popLayout">
              {list.map((f) => (
                <FormationCard key={f.id} formation={f} categoryLabel={catLabel(f.category)} onPreview={setPreview} />
              ))}
            </AnimatePresence>
          </motion.div>

          {!list.length && (
            <div className="empty">
              <Icon name="search" size={28} />
              <p>No courses match your filters.</p>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      <CertificateViewer formation={preview} onClose={() => setPreview(null)} gallery={list} onNavigate={setPreview} />
    </Page>
  );
}
