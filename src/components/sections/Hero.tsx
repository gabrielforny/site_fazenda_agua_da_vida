import { Compass, MapPin, PartyPopper } from 'lucide-react';
import styles from './Hero.module.css';
import { WhatsappButton } from '../ui/WhatsappButton';
import { Button } from '../ui/Button';
import { ResponsiveImage } from '../ui/ResponsiveImage';

export function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-label="Apresentação">
      <div className={styles.imageWrapper}>
        <ResponsiveImage
          id="visao-piscina-pousada"
          alt="Vista externa da pousada: piscina e dormitórios do Espaço Água da Vida"
          width={3024}
          height={3780}
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className={styles.overlay} />

      <div className={`container ${styles.content}`}>
        <h1 className={styles.title}>
          Seu refúgio de paz e natureza aos pés da Serra das Araras
        </h1>
        <p className={styles.description}>
          Hospedagem, lazer e uma estrutura acolhedora para casamentos,
          retiros, confraternizações e finais de semana inesquecíveis em
          família.
        </p>
        <div className={styles.ctaRow}>
          <WhatsappButton ctaLocation="hero" ctaText="Consultar disponibilidade" />
          <Button href="/#sobre" variant="ghost">
            Conhecer o espaço
          </Button>
        </div>
        <div className={styles.highlights}>
          <span className={styles.highlight}>
            <PartyPopper size={16} aria-hidden="true" /> Mais de 100 eventos realizados
          </span>
          <span className={styles.highlight}>
            <MapPin size={16} aria-hidden="true" /> A aprox. 60 km do Centro do Rio
          </span>
          <span className={styles.highlight}>
            <Compass size={16} aria-hidden="true" /> Apenas 3 km da Rodovia Presidente Dutra
          </span>
        </div>
      </div>
    </section>
  );
}
