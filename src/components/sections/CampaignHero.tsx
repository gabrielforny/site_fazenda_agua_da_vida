import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import styles from './CampaignHero.module.css';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import { WhatsappButton } from '../ui/WhatsappButton';
import type { CtaLocation } from '../../types/tracking';

type CampaignHeroProps = {
  imageId: string;
  imageAlt: string;
  title: string;
  description: string;
  ctaLocation: CtaLocation;
  ctaText: string;
};

export function CampaignHero({
  imageId,
  imageAlt,
  title,
  description,
  ctaLocation,
  ctaText,
}: CampaignHeroProps) {
  return (
    <section className={styles.hero} aria-label={title}>
      <div className={styles.imageWrapper}>
        <ResponsiveImage
          id={imageId}
          alt={imageAlt}
          width={3024}
          height={3780}
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className={styles.overlay} />
      <div className={`container ${styles.content}`}>
        <Link to="/" className={styles.breadcrumb}>
          <ArrowLeft size={14} aria-hidden="true" style={{ verticalAlign: 'middle' }} />{' '}
          Voltar para a página principal
        </Link>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        <WhatsappButton ctaLocation={ctaLocation} ctaText={ctaText} />
      </div>
    </section>
  );
}
