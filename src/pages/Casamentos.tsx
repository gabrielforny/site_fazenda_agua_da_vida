import { Flower2, Music, Sunset } from 'lucide-react';
import { CampaignHero } from '../components/sections/CampaignHero';
import { WhatsappButton } from '../components/ui/WhatsappButton';
import styles from '../components/sections/PageSection.module.css';
import { useSeo } from '../hooks/useSeo';

export function Casamentos() {
  useSeo({
    title: 'Casamentos no Espaço Água da Vida | Cerimônias em Meio à Natureza',
    description:
      'Celebre seu casamento cercado pela Mata Atlântica, aos pés da Serra das Araras. Consulte disponibilidade e solicite um orçamento pelo WhatsApp.',
    path: '/casamentos',
  });

  return (
    <>
      <CampaignHero
        imageId="casal-feliz-area-comum-decorada"
        imageAlt="Casal celebrando casamento na área comum decorada da fazenda"
        title="Casamentos em meio à natureza"
        description="Um cenário acolhedor, cercado por Mata Atlântica, para celebrar a união de vocês com quem vocês mais amam."
        ctaLocation="casamentos_page"
        ctaText="Solicitar orçamento pelo WhatsApp"
      />

      <section className="section">
        <div className="container">
          <h2 className="section-heading">Um cenário natural para o seu grande dia</h2>
          <div className={styles.textBlock}>
            <p>
              O Espaço Água da Vida oferece um cenário acolhedor para
              celebrações que merecem ser lembradas. Entre a Mata Atlântica e
              a Serra das Araras, o espaço reúne natureza, tranquilidade e
              estrutura para receber cerimônias e recepções especiais.
            </p>
            <p>
              Da preparação à celebração, a equipe está pronta para ajudar a
              tornar o dia mais especial de vocês em um ambiente tranquilo e
              acolhedor.
            </p>
          </div>

          <ul className={styles.cardsGrid}>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Flower2 size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Cenário natural</p>
              <p className={styles.cardText}>
                Áreas verdes e espaços ao ar livre para fotos e cerimônias
                inesquecíveis.
              </p>
            </li>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Sunset size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Tranquilidade da serra</p>
              <p className={styles.cardText}>
                Longe da agitação da cidade, um ambiente calmo para celebrar.
              </p>
            </li>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Music size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Espaço para celebrar</p>
              <p className={styles.cardText}>
                Estrutura pensada para receber convidados com conforto e
                acolhimento.
              </p>
            </li>
          </ul>

          <div className={styles.ctaBand}>
            <h2 style={{ color: '#fff', marginBottom: 'var(--space-sm)' }}>
              Vamos planejar seu casamento?
            </h2>
            <p>Consulte datas disponíveis e conte um pouco sobre a celebração que você imagina.</p>
            <WhatsappButton
              ctaLocation="casamentos_page"
              ctaText="Solicitar orçamento pelo WhatsApp"
            />
          </div>
        </div>
      </section>
    </>
  );
}
