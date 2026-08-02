import { Church, Presentation, Users } from 'lucide-react';
import { CampaignHero } from '../components/sections/CampaignHero';
import { WhatsappButton } from '../components/ui/WhatsappButton';
import styles from '../components/sections/PageSection.module.css';
import { useSeo } from '../hooks/useSeo';

export function Retiros() {
  useSeo({
    title: 'Retiros de Igrejas no Espaço Água da Vida | Auditório e Hospedagem',
    description:
      'Espaço para retiros de igrejas com auditório, hospedagem e área de convivência em meio à natureza, próximo à Rodovia Presidente Dutra.',
    path: '/retiros',
  });

  return (
    <>
      <CampaignHero
        imageId="auditorio-vazio"
        imageAlt="Auditório da fazenda preparado para retiros e cultos"
        title="Retiros para igrejas e grupos"
        description="Estrutura com auditório, hospedagem e áreas de convivência para retiros espirituais em contato com a natureza."
        ctaLocation="retiros_page"
        ctaText="Consultar disponibilidade pelo WhatsApp"
      />

      <section className="section">
        <div className="container">
          <h2 className="section-heading">Espaço preparado para retiros</h2>
          <div className={styles.textBlock}>
            <p>
              O Espaço Água da Vida recebe igrejas e grupos para retiros
              espirituais em um ambiente tranquilo, cercado pela Mata
              Atlântica. O auditório comporta encontros, cultos e palestras,
              enquanto as suítes climatizadas garantem o descanso necessário
              entre as atividades.
            </p>
            <p>
              A estrutura também conta com áreas de convivência e lazer para
              momentos de integração do grupo fora da programação principal.
            </p>
          </div>

          <ul className={styles.cardsGrid}>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Presentation size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Auditório equipado</p>
              <p className={styles.cardText}>
                Espaço adequado para cultos, palestras e encontros do grupo.
              </p>
            </li>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Church size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Ambiente para reflexão</p>
              <p className={styles.cardText}>
                Natureza e tranquilidade para momentos de espiritualidade.
              </p>
            </li>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Users size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Integração de grupos</p>
              <p className={styles.cardText}>
                Áreas de convivência para fortalecer os laços entre os
                participantes.
              </p>
            </li>
          </ul>

          <div className={styles.ctaBand}>
            <h2 style={{ color: '#fff', marginBottom: 'var(--space-sm)' }}>
              Vamos organizar o retiro do seu grupo?
            </h2>
            <p>Consulte disponibilidade de datas e conte um pouco sobre o retiro que você está planejando.</p>
            <WhatsappButton
              ctaLocation="retiros_page"
              ctaText="Consultar disponibilidade pelo WhatsApp"
            />
          </div>
        </div>
      </section>
    </>
  );
}
