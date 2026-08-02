import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';
import { siteConfig } from '../../config/site';
import { WhatsappButton } from '../ui/WhatsappButton';
import { Logo } from '../ui/Logo';
import { InstagramIcon, FacebookIcon } from '../ui/SocialIcons';
import { track } from '../../lib/tracking/track';

export function Footer() {
  const year = new Date().getFullYear();
  const phoneDisplay = siteConfig.whatsappNumber.replace(
    /^55(\d{2})(\d{5})(\d{4})$/,
    '($1) $2-$3',
  );

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.brand}>
              <Logo height={56} />
            </div>
            <div className={styles.info}>
              <a href={`tel:+${siteConfig.whatsappNumber}`}>
                <Phone size={14} aria-hidden="true" /> {phoneDisplay}
              </a>
              <a href={`mailto:${siteConfig.email}`}>
                <Mail size={14} aria-hidden="true" /> {siteConfig.email}
              </a>
              <span>
                <MapPin size={14} aria-hidden="true" /> {siteConfig.address}
              </span>
            </div>
            <div className={styles.social}>
              <a
                className={styles.socialLink}
                href={siteConfig.instagramUrl}
                aria-label="Instagram do Espaço Água da Vida"
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                className={styles.socialLink}
                href={siteConfig.facebookUrl}
                aria-label="Facebook do Espaço Água da Vida"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FacebookIcon size={18} />
              </a>
            </div>
          </div>

          <div>
            <p className={styles.heading}>Navegação</p>
            <ul className={styles.linkList}>
              <li>
                <a href="/#sobre" onClick={() => track({ event: 'navigation_click', menuItem: 'sobre', targetSection: 'sobre' })}>
                  Sobre
                </a>
              </li>
              <li>
                <a href="/#estrutura" onClick={() => track({ event: 'navigation_click', menuItem: 'estrutura', targetSection: 'estrutura' })}>
                  Estrutura
                </a>
              </li>
              <li>
                <a href="/#eventos" onClick={() => track({ event: 'navigation_click', menuItem: 'eventos', targetSection: 'eventos' })}>
                  Eventos
                </a>
              </li>
              <li>
                <a href="/#galeria" onClick={() => track({ event: 'navigation_click', menuItem: 'galeria', targetSection: 'galeria' })}>
                  Galeria
                </a>
              </li>
              <li>
                <a href="/#localizacao" onClick={() => track({ event: 'navigation_click', menuItem: 'localizacao', targetSection: 'localizacao' })}>
                  Localização
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className={styles.heading}>Contato</p>
            <WhatsappButton
              ctaLocation="footer"
              ctaText="Falar pelo WhatsApp"
              variant="ghost"
            />
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.linkList} style={{ flexDirection: 'row', gap: '1.5rem' }}>
            <Link to="/politica-de-privacidade">Política de Privacidade</Link>
            <Link to="/politica-de-cookies">Política de Cookies</Link>
          </div>
          <span>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </span>
          <button
            type="button"
            className={styles.backToTop}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUp size={16} aria-hidden="true" /> Voltar ao topo
          </button>
        </div>
      </div>
    </footer>
  );
}
