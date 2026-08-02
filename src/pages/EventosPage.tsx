import { PartyPopper, Users, Utensils } from 'lucide-react';
import { CampaignHero } from '../components/sections/CampaignHero';
import { WhatsappButton } from '../components/ui/WhatsappButton';
import { eventTypes } from '../data/events';
import styles from '../components/sections/PageSection.module.css';
import { useSeo } from '../hooks/useSeo';

export function EventosPage() {
  useSeo({
    title: 'Eventos e Confraternizações | Espaço Água da Vida',
    description:
      'Confraternizações, festas juninas e eventos familiares em um espaço flexível e acolhedor, cercado pela natureza da Serra das Araras.',
    path: '/eventos',
  });

  return (
    <>
      <CampaignHero
        imageId="mesa-com-pessoas-confraternizacao"
        imageAlt="Pessoas reunidas em confraternização na fazenda"
        title="Um espaço flexível para o seu evento"
        description="De confraternizações a festas juninas, a fazenda se adapta a diferentes formatos de encontro, sempre em contato com a natureza."
        ctaLocation="eventos_page"
        ctaText="Solicitar orçamento pelo WhatsApp"
      />

      <section className="section">
        <div className="container">
          <h2 className="section-heading">Eventos com a cara da sua celebração</h2>
          <div className={styles.textBlock}>
            <p>
              A estrutura do Espaço Água da Vida se adapta a diferentes
              formatos de eventos: confraternizações de empresa, festas
              juninas, encontros familiares e outras celebrações especiais,
              sempre com o cuidado necessário para que cada encontro seja
              único.
            </p>
          </div>

          <ul className={styles.cardsGrid}>
            {eventTypes.slice(2).map((type) => (
              <li key={type.id} className={styles.card}>
                <span className={styles.cardIcon}>
                  <PartyPopper size={20} aria-hidden="true" />
                </span>
                <p className={styles.cardTitle}>{type.title}</p>
              </li>
            ))}
          </ul>

          <ul className={styles.cardsGrid}>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Users size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Espaço para grupos</p>
              <p className={styles.cardText}>
                Áreas amplas para receber famílias, amigos e colegas de
                trabalho.
              </p>
            </li>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Utensils size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Área de convivência</p>
              <p className={styles.cardText}>
                Espaço de churrasco e convivência para reunir todo mundo.
              </p>
            </li>
          </ul>

          <div className={styles.ctaBand}>
            <h2 style={{ color: '#fff', marginBottom: 'var(--space-sm)' }}>
              Vamos planejar o seu evento?
            </h2>
            <p>Fale com a gente pelo WhatsApp e conte um pouco sobre a celebração que você imagina.</p>
            <WhatsappButton
              ctaLocation="eventos_page"
              ctaText="Solicitar orçamento pelo WhatsApp"
            />
          </div>
        </div>
      </section>
    </>
  );
}
