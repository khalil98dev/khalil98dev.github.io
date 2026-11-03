import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Formation } from '@/types';
import { Icon } from './Icon';
import { formatDate } from '@/utils/format';
import { TiltCard } from './MotionPrimitives';

interface CertificateViewerProps {
  formation: Formation | null;
  onClose: () => void;
  /**
   * Optional set the viewer can page through with ← / → or the arrow buttons.
   * Only entries holding a certificate are used.
   */
  gallery?: Formation[];
  onNavigate?: (f: Formation) => void;
}

/** Full-screen certificate lightbox with paging, zoom, download & verification links. */
export function CertificateViewer({ formation, onClose, gallery, onNavigate }: CertificateViewerProps) {
  const [zoomed, setZoomed] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusTo = useRef<HTMLElement | null>(null);

  const items = (gallery ?? []).filter((f) => f.certificate);
  const index = formation ? items.findIndex((f) => f.id === formation.id) : -1;
  const canPage = Boolean(onNavigate) && index >= 0 && items.length > 1;

  const go = useCallback(
    (step: number) => {
      if (!canPage || !onNavigate) return;
      const next = items[(index + step + items.length) % items.length];
      if (next) {
        setZoomed(false);
        onNavigate(next);
      }
    },
    [canPage, index, items, onNavigate],
  );

  const isOpen = Boolean(formation?.certificate);

  // Scroll lock + focus handling run only on open/close, never on a re-render
  // caused by paging — otherwise the cleanup would yank focus out of the dialog.
  useEffect(() => {
    if (!isOpen) return;
    restoreFocusTo.current = document.activeElement as HTMLElement | null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Move focus into the dialog so screen readers and the keyboard follow it.
    const t = setTimeout(() => panelRef.current?.focus(), 40);

    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      restoreFocusTo.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, go]);

  useEffect(() => {
    if (!formation) setZoomed(false);
  }, [formation]);

  return (
    <AnimatePresence>
      {formation?.certificate && (
        <motion.div
          className="lightbox"
          initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          animate={{ opacity: 1, backdropFilter: 'blur(18px)' }}
          exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            className="lightbox__panel"
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate — ${formation.title}`}
            tabIndex={-1}
            initial={{ opacity: 0, y: 48, scale: 0.92, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 32, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <motion.button
              className="icon-btn lightbox__close"
              onClick={onClose}
              aria-label="Close"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.92 }}
            >
              <Icon name="close" />
            </motion.button>

            {canPage && (
              <>
                <button className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous certificate">
                  <Icon name="arrowLeft" size={20} />
                </button>
                <button className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next certificate">
                  <Icon name="arrowRight" size={20} />
                </button>
              </>
            )}

            <TiltCard
              intensity={zoomed ? 0 : 3}
              spotlight={false}
              className={`lightbox__image ${zoomed ? 'is-zoomed' : ''}`}
            >
              <motion.img
                key={formation.id}
                src={formation.certificate.image}
                alt={`Certificate of completion — ${formation.title}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                onClick={() => setZoomed((z) => !z)}
                title={zoomed ? 'Click to zoom out' : 'Click to zoom in'}
              />
            </TiltCard>

            <motion.div
              className="lightbox__meta"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.4 }}
            >
              <div>
                <div className="eyebrow">
                  {formation.provider}
                  {canPage && (
                    <span className="lightbox__counter">
                      {index + 1} / {items.length}
                    </span>
                  )}
                </div>
                <h3 className="lightbox__title">{formation.title}</h3>
                <p className="muted small">
                  Issued {formatDate(formation.certificate.issuedDate)} · Serial <code>{formation.certificate.serialNumber}</code>
                </p>
              </div>
              <div className="lightbox__actions">
                <a className="btn btn--ghost btn--sm" href={formation.certificate.verifyUrl} target="_blank" rel="noreferrer">
                  Verify <Icon name="arrowUpRight" size={16} />
                </a>
                <a className="btn btn--primary btn--sm" href={formation.certificate.pdf} download>
                  <Icon name="download" size={16} /> Download PDF
                </a>
              </div>
            </motion.div>
            {canPage && <p className="lightbox__hint small muted">Use ← → to browse · Esc to close</p>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
