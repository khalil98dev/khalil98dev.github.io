import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { asset } from '@/services/api';
import { EMAIL, copy, services, stack, tailCommits, whatsappLink, work, type WorkItem } from './content';
import { useLang } from './i18n';

/** Adds `.is-in` once the element scrolls into view (CSS does the motion). */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    el.querySelectorAll('.rv').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

function CommitHead({ id, n }: { id: string; n: number }) {
  const c = tailCommits.find((x) => x.id === id)!;
  return (
    <p className="sec__commit rv" dir="ltr">
      <span className="sec__dot" />
      <code>{c.hash}</code> {c.commit}
      <span className="sec__n">{String(n).padStart(2, '0')}</span>
    </p>
  );
}

function Section({ id, n, title, children, lead }: { id: string; n: number; title: string; lead?: string; children: ReactNode }) {
  const ref = useReveal<HTMLElement>();
  return (
    <section className={`sec sec--${id}`} id={id} ref={ref}>
      <div className="sec__inner">
        <CommitHead id={id} n={n} />
        <h2 className="sec__title rv">{title}</h2>
        {lead && <p className="sec__lead rv">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

/* ------------------------------ About ------------------------------ */

export function About() {
  const { t } = useLang();
  return (
    <Section id="readme" n={7} title={t(copy.aboutTitle)}>
      <div className="about">
        <figure className="about__photo rv">
          <img src={asset('/film/portrait.webp')} alt={t(copy.name)} loading="lazy" decoding="async" />
          <figcaption dir="ltr">
            <span>KHALIL BACHIR</span>
            <span>SÉTIF · 36.19°N 5.41°E</span>
          </figcaption>
        </figure>
        <div className="about__text">
          {copy.aboutBody.map((p, i) => (
            <p key={i} className="rv">
              {t(p)}
            </p>
          ))}
          <dl className="about__stats rv">
            {copy.stats.map((s) => (
              <div key={s.value}>
                <dt dir="ltr">{s.value}</dt>
                <dd>{t(s.label)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <ul className="promises">
        {copy.promises.map((p, i) => (
          <li key={i} className="rv" style={{ transitionDelay: `${i * 80}ms` }}>
            <span className="promises__i" dir="ltr">
              0{i + 1}
            </span>
            <h3>{t(p.title)}</h3>
            <p>{t(p.body)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------ Work ------------------------------ */

function WorkCard({ w, i }: { w: WorkItem; i: number }) {
  const { t } = useLang();
  const [img, setImg] = useState(Boolean(w.image));
  return (
    <article className={`work rv${i === 0 ? ' work--feature' : ''}`} style={{ ['--wa' as string]: w.accent }}>
      <div className="work__media">
        {img && w.image ? (
          <img src={asset(w.image)} alt="" loading="lazy" decoding="async" onError={() => setImg(false)} />
        ) : (
          <div className="work__ph" aria-hidden="true">
            <span className="work__ph-name">{w.name}</span>
            <span className="work__ph-stack" dir="ltr">
              {w.stack.slice(0, 3).join(' · ')}
            </span>
          </div>
        )}
      </div>
      <div className="work__body">
        <p className="work__tag">{t(w.tag)}</p>
        <h3 className="work__name">{w.name}</h3>
        <p className="work__sum">{t(w.summary)}</p>
        <ul className="work__stack" dir="ltr">
          {w.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {w.url ? (
          <a className="work__link" href={w.url} target="_blank" rel="noreferrer">
            {t(copy.visit)} <span aria-hidden="true">↗</span>
          </a>
        ) : w.confidential ? (
          <p className="work__nda">{t(copy.confidential)}</p>
        ) : null}
      </div>
    </article>
  );
}

export function Work() {
  const { t } = useLang();
  return (
    <Section id="work" n={8} title={t(copy.workTitle)} lead={t(copy.workLead)}>
      <div className="works">
        {work.map((w, i) => (
          <WorkCard key={w.id} w={w} i={i} />
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------ Stack ------------------------------ */

export function Stack() {
  const { t } = useLang();
  return (
    <Section id="stack" n={9} title={t(copy.stackTitle)}>
      <h3 className="sub rv">{t(copy.servicesTitle)}</h3>
      <ul className="services">
        {services.map((s, i) => (
          <li key={i} className="rv" style={{ transitionDelay: `${i * 70}ms` }}>
            <h4>{t(s.title)}</h4>
            <p>{t(s.body)}</p>
          </li>
        ))}
      </ul>
      <div className="deps rv" dir="ltr">
        <p className="deps__file">
          <span>package</span>.json <span className="deps__c">// khalil-bachir</span>
        </p>
        {stack.map((g) => (
          <div className="deps__row" key={g.group.en}>
            <span className="deps__k">"{t(g.group)}"</span>
            <span className="deps__colon">:</span>
            <ul>
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link className="certs-link rv" to="/certifications">
        {t(copy.certsLink)} <span aria-hidden="true">→</span>
      </Link>
    </Section>
  );
}

/* ------------------------------ Contact ------------------------------ */

export function Contact() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLElement>();
  return (
    <section className="cta" id="contact" ref={ref}>
      <div className="cta__inner">
        <p className="cta__eyebrow rv" dir="ltr">
          <span className="cta__ps">$</span> {t(copy.ctaEyebrow)}
        </p>
        <h2 className="cta__title rv">{t(copy.ctaTitle)}</h2>
        <p className="cta__body rv">{t(copy.ctaBody)}</p>
        <div className="cta__actions rv">
          <a className="cta__btn" href={whatsappLink(lang)} target="_blank" rel="noreferrer">
            <WhatsAppGlyph />
            <span>{t(copy.ctaButton)}</span>
            <span className="cta__merge" dir="ltr">
              git merge
            </span>
          </a>
          <a className="cta__alt" href={`mailto:${EMAIL}`}>
            {t(copy.ctaAlt)} <span dir="ltr">{EMAIL}</span>
          </a>
        </div>
        <p className="cta__num rv" dir="ltr">
          +213 771 27 88 44
        </p>
      </div>
    </section>
  );
}

export function FilmFooter() {
  const { t } = useLang();
  return (
    <footer className="ffoot">
      <p>{t(copy.footer)}</p>
      <nav dir="ltr">
        <a href="https://github.com/khalil98dev" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://linkedin.com/in/khalilbachir" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <Link to="/certifications">Certifications</Link>
      </nav>
      <p className="ffoot__c" dir="ltr">
        © {new Date().getFullYear()} Khalil Bachir
      </p>
    </footer>
  );
}

export function WhatsAppGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}
