import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import styles from './Lightbox.module.css';
import { useScrollLock } from '../../hooks/useScrollLock';
import type { GalleryImage } from '../../data/gallery';

type LightboxProps = {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const image = images[index];

  useScrollLock(true);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') {
        onNavigate((index + 1) % images.length);
      }
      if (event.key === 'ArrowLeft') {
        onNavigate((index - 1 + images.length) % images.length);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [index, images.length, onClose, onNavigate]);

  if (!image) return null;

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) {
      if (delta < 0) onNavigate((index + 1) % images.length);
      else onNavigate((index - 1 + images.length) % images.length);
    }
    touchStartX.current = null;
  }

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={`Foto ${index + 1} de ${images.length}`}
      onClick={onClose}
    >
      <figure
        className={styles.figure}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Fechar galeria"
        >
          <X size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`${styles.navButton} ${styles.prev}`}
          onClick={() => onNavigate((index - 1 + images.length) % images.length)}
          aria-label="Foto anterior"
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <div className={styles.imageWrapper}>
          <img
            src={`/images/optimized/${image.id}-1200.webp`}
            alt={image.alt}
            width={image.width}
            height={image.height}
          />
        </div>
        <button
          type="button"
          className={`${styles.navButton} ${styles.next}`}
          onClick={() => onNavigate((index + 1) % images.length)}
          aria-label="Próxima foto"
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
        <figcaption className={styles.caption}>{image.alt}</figcaption>
      </figure>
    </div>
  );
}
