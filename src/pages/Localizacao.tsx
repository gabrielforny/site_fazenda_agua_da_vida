import { Mountain, Navigation, Route } from 'lucide-react';
import { CampaignHero } from '../components/sections/CampaignHero';
import { Button } from '../components/ui/Button';
import { WhatsappButton } from '../components/ui/WhatsappButton';
import { siteConfig } from '../config/site';
import { track } from '../lib/tracking/track';
import styles from '../components/sections/PageSection.module.css';
import { useSeo } from '../hooks/useSeo';

export function Localizacao() {
  useSeo({
    title: 'Como Chegar ao Espaço Água da Vida | Paracambi - RJ',
    description:
      'Espaço Água da Vida: região da Serra das Araras, a 3 km da Rodovia Presidente Dutra e a aproximadamente 60 km do Centro do Rio. Trace sua rota.',
    path: '/localizacao',
  });

  return (
    <>
      <CampaignHero
        imageId="entrada-pousada-enfeitada"
        imageAlt="Entrada do Espaço Água da Vida"
        title="Fácil acesso, cercada pela natureza"
        description="O Espaço Água da Vida fica na região da Serra das Araras, entre Paracambi e Piraí, a poucos minutos da Rodovia Presidente Dutra."
        ctaLocation="hospedagem_page"
        ctaText="Falar pelo WhatsApp"
      />

      <section className="section">
        <div className="container">
          <h2 className="section-heading">Endereço e acesso</h2>
          <div className={styles.textBlock}>
            <p>{siteConfig.address}</p>
          </div>

          <ul className={styles.cardsGrid}>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Mountain size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Serra das Araras</p>
              <p className={styles.cardText}>
                Localizada na região da Serra das Araras, entre Paracambi e
                Piraí.
              </p>
            </li>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Route size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Rodovia Presidente Dutra</p>
              <p className={styles.cardText}>
                Apenas 3 km de distância, facilitando o acesso de quem vem de
                fora.
              </p>
            </li>
            <li className={styles.card}>
              <span className={styles.cardIcon}>
                <Navigation size={20} aria-hidden="true" />
              </span>
              <p className={styles.cardTitle}>Centro do Rio</p>
              <p className={styles.cardText}>
                A aproximadamente 60 km de distância do Centro do Rio de
                Janeiro.
              </p>
            </li>
          </ul>

          <div className={styles.ctaBand}>
            <h2 style={{ color: '#fff', marginBottom: 'var(--space-sm)' }}>
              Pronto para vir até aqui?
            </h2>
            <p>Trace sua rota ou fale com a gente pelo WhatsApp para tirar dúvidas.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track({ event: 'route_click', ctaLocation: 'location' })}
              >
                Traçar rota
              </Button>
              <WhatsappButton ctaLocation="hospedagem_page" ctaText="Falar pelo WhatsApp" variant="ghost" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
