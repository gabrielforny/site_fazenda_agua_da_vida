import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X } from 'lucide-react';
import styles from './Header.module.css';
import { WhatsappButton } from '../ui/WhatsappButton';
import { Logo } from '../ui/Logo';
import { track } from '../../lib/tracking/track';
import { useScrollLock } from '../../hooks/useScrollLock';

const NAV_ITEMS = [
  { label: 'Início', target: 'inicio' },
  { label: 'Sobre', target: 'sobre' },
  { label: 'Estrutura', target: 'estrutura' },
  { label: 'Eventos', target: 'eventos' },
  { label: 'Galeria', target: 'galeria' },
  { label: 'Localização', target: 'localizacao' },
];

function trackNav(target: string) {
  track({ event: 'navigation_click', menuItem: target, targetSection: target });
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useScrollLock(menuOpen);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="/#inicio" className={styles.logo} onClick={() => trackNav('inicio')}>
          <Logo />
        </a>

        <nav className={styles.nav} aria-label="Navegação principal">
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.target}>
                <a
                  href={`/#${item.target}`}
                  className={styles.navLink}
                  onClick={() => trackNav(item.target)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <div className={styles.desktopCta}>
            <WhatsappButton ctaLocation="header" ctaText="Reservar uma data" />
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen &&
        createPortal(
          <>
            <div className={styles.mobileOverlay} onClick={() => setMenuOpen(false)} />
            <div
              id="mobile-menu"
              className={styles.mobilePanel}
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu de navegação"
            >
              <div className={styles.mobilePanelHeader}>
                <Logo height={36} />
                <button
                  type="button"
                  className={styles.closeButton}
                  aria-label="Fechar menu"
                  onClick={() => setMenuOpen(false)}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <ul className={styles.mobileNavList}>
                {NAV_ITEMS.map((item) => (
                  <li key={item.target}>
                    <a
                      href={`/#${item.target}`}
                      className={styles.mobileNavLink}
                      onClick={() => {
                        trackNav(item.target);
                        setMenuOpen(false);
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <WhatsappButton
                ctaLocation="header"
                ctaText="Reservar uma data"
                fullWidth
                onClick={() => setMenuOpen(false)}
              />
            </div>
          </>,
          document.body,
        )}
    </header>
  );
}
