import { BedDouble, Trees, Waves } from 'lucide-react';
import { CampaignHero } from '../components/sections/CampaignHero';
import { WhatsappButton } from '../components/ui/WhatsappButton';
import styles from '../components/sections/PageSection.module.css';
import { useSeo } from '../hooks/useSeo';

export function Hospedagem() {
  useSeo({
    title: 'Hospedagem no Espaço Água da Vida | Descanso em Meio à Natureza',
    description:
      'Suítes climatizadas, piscina e lazer para um final de semana em família no Espaço Água da Vida, próxima à Rodovia Presidente Dutra.',
    path: '/hospedagem',
  });

  return (
    <>
      <CampaignHero
        imageId="visao-piscina-pousada"
        imageAlt="Vista da piscina da pousada do Espaço Água da Vida"
        title="Descanso em meio à natureza"
        description="Suítes confortáveis e climatizadas, piscina e lazer para dias de descanso em família, longe da rotina da cidade."
        ctaLocation="hospedagem_page"
        ctaText="Consultar disponibilidade pelo WhatsApp"
      />

      <section className="section">
        <div className="container">
          <h2 className="section-heading">Um final de semana diferente</h2>
          <div className={styles.textBlock}>
            <p>
              As suítes do Espaço Água da Vida são confortáveis, silenciosas
              e equipadas com ar-condicionado, proporcionando o descanso
              necessário depois de um dia de lazer. A piscina e as áreas
              verdes completam a experiência de estar perto da natureza sem
              abrir mão do conforto.
            </p>
          </div>

          <ul className={styles.cardsGrid}>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <BedDouble size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Suítes climatizadas</p>
              <p className={styles.cardText}>
                Quartos confortáveis e silenciosos, com ar-condicionado.
              </p>
            </li>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Waves size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Piscina e lazer</p>
              <p className={styles.cardText}>
                Espaço para relaxar e aproveitar os dias de hospedagem.
              </p>
            </li>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Trees size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Contato com a natureza</p>
              <p className={styles.cardText}>
                Cercada pela Mata Atlântica, aos pés da Serra das Araras.
              </p>
            </li>
          </ul>

          <div className={styles.ctaBand}>
            <h2 style={{ color: '#fff', marginBottom: 'var(--space-sm)' }}>
              Vamos planejar sua estadia?
            </h2>
            <p>Consulte disponibilidade de datas pelo WhatsApp.</p>
            <WhatsappButton
              ctaLocation="hospedagem_page"
              ctaText="Consultar disponibilidade pelo WhatsApp"
            />
          </div>
        </div>
      </section>
    </>
  );
}
