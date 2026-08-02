import { useState } from 'react';
import styles from './Gallery.module.css';
import { Button } from '../ui/Button';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import { Lightbox } from '../ui/Lightbox';
import { galleryImages, featuredGalleryImages } from '../../data/gallery';
import { track } from '../../lib/tracking/track';
import { useSectionView } from '../../hooks/useSectionView';

export function Gallery() {
  const [lightboxImages, setLightboxImages] = useState<typeof galleryImages | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ref = useSectionView<HTMLElement>('galeria');

  function openLightbox(images: typeof galleryImages, index: number) {
    setLightboxImages(images);
    setOpenIndex(index);
    track({ event: 'gallery_open', imageIndex: index });
  }

  return (
    <section id="galeria" className="section section--surface" ref={ref} aria-labelledby="galeria-heading">
      <div className="container">
        <h2 id="galeria-heading" className="section-heading">
          Galeria
        </h2>
        <p className="section-lead">
          Um pouco dos momentos vividos no Espaço Água da Vida.
        </p>

        <ul className={styles.grid}>
          {featuredGalleryImages.map((image, index) => (
            <li key={image.id}>
              <button
                type="button"
                className={styles.item}
                onClick={() => openLightbox(featuredGalleryImages, index)}
                aria-label={`Ampliar foto: ${image.alt}`}
              >
                <ResponsiveImage
                  id={image.id}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 960px) 23vw, (min-width: 640px) 30vw, 46vw"
                />
              </button>
            </li>
          ))}
        </ul>

        <div className={styles.footer}>
          <Button variant="secondary" onClick={() => openLightbox(galleryImages, 0)}>
            Ver todas as fotos
          </Button>
        </div>
      </div>

      {lightboxImages && openIndex !== null && (
        <Lightbox
          images={lightboxImages}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </section>
  );
}
