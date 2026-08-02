import { Mountain, Navigation, Route } from 'lucide-react';
import styles from './Location.module.css';
import { Button } from '../ui/Button';
import { siteConfig } from '../../config/site';
import { track } from '../../lib/tracking/track';
import { useSectionView } from '../../hooks/useSectionView';

const MAP_EMBED_SRC =
  'https://maps.google.com/maps?cid=17564236978532264442&output=embed';

export function Location() {
  const ref = useSectionView<HTMLElement>('localizacao');

  return (
    <section
      id="localizacao"
      className="section"
      ref={ref}
      aria-labelledby="localizacao-heading"
    >
      <div className="container">
        <h2 id="localizacao-heading" className="section-heading">
          Localização
        </h2>
        <p className="section-lead">
          Fácil acesso, cercada pela natureza da Serra das Araras.
        </p>

        <div className={styles.card} style={{ marginTop: 'var(--space-xl)' }}>
          <div className={styles.mapWrapper}>
            <iframe
              className={styles.mapFrame}
              src={MAP_EMBED_SRC}
              title={`Mapa de localização — ${siteConfig.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className={styles.body}>
            <p style={{ fontWeight: 600, marginBottom: 'var(--space-xs)' }}>
              {siteConfig.name}
            </p>
            <p style={{ color: 'var(--color-text-secondary)' }}>{siteConfig.address}</p>

            <ul className={styles.list}>
              <li className={styles.listItem}>
                <Mountain size={18} aria-hidden="true" /> Região da Serra das Araras
              </li>
              <li className={styles.listItem}>
                <Route size={18} aria-hidden="true" /> Apenas 3 km da Rodovia Presidente Dutra
              </li>
              <li className={styles.listItem}>
                <Navigation size={18} aria-hidden="true" /> A aproximadamente 60 km do Centro do Rio
              </li>
            </ul>

            <Button
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track({ event: 'route_click', ctaLocation: 'location' })}
            >
              Traçar rota
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
