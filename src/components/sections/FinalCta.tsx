import styles from './FinalCta.module.css';
import { WhatsappButton } from '../ui/WhatsappButton';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import { useSectionView } from '../../hooks/useSectionView';

export function FinalCta() {
  const ref = useSectionView<HTMLElement>('reservas');

  return (
    <section
      id="reservas"
      className={styles.section}
      ref={ref}
      aria-labelledby="reservas-heading"
    >
      <div className={styles.imageWrapper}>
        <ResponsiveImage
          id="foto-do-grupo-no-campo"
          alt=""
          width={3024}
          height={3780}
          sizes="100vw"
          className={styles.image}
        />
      </div>
      <div className={styles.overlay} />
      <div className={`container ${styles.content}`}>
        <h2 id="reservas-heading" className={styles.title}>
          Sua próxima celebração pode acontecer aqui
        </h2>
        <p className={styles.description}>
          Consulte as datas disponíveis e conte um pouco sobre o evento ou
          estadia que você está planejando.
        </p>
        <WhatsappButton
          ctaLocation="final_cta"
          ctaText="Consultar disponibilidade pelo WhatsApp"
        />
      </div>
    </section>
  );
}
