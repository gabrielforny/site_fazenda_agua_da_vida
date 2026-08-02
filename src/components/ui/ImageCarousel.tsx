import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './ImageCarousel.module.css';
import { ResponsiveImage } from './ResponsiveImage';

type CarouselImage = {
  id: string;
  alt: string;
  width: number;
  height: number;
};

type ImageCarouselProps = {
  images: CarouselImage[];
};

export function ImageCarousel({ images }: ImageCarouselProps) {
  const [index, setIndex] = useState(0);

  function goTo(next: number) {
    setIndex((next + images.length) % images.length);
  }

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Fotos de eventos realizados"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goTo(index - 1);
        if (e.key === 'ArrowRight') goTo(index + 1);
      }}
    >
      <div
        className={styles.track}
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((image, i) => {
          const isNear = Math.abs(i - index) <= 1 || Math.abs(i - index) >= images.length - 1;
          return (
            <div
              className={styles.slide}
              key={image.id}
              aria-hidden={i !== index}
            >
              {isNear && (
                <ResponsiveImage
                  id={image.id}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 900px) 40vw, 90vw"
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              )}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className={`${styles.navButton} ${styles.prev}`}
        onClick={() => goTo(index - 1)}
        aria-label="Foto anterior"
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`${styles.navButton} ${styles.next}`}
        onClick={() => goTo(index + 1)}
        aria-label="Próxima foto"
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>

      <div className={styles.dots}>
        {images.map((image, i) => (
          <button
            key={image.id}
            type="button"
            className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
            aria-label={`Ir para foto ${i + 1}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
