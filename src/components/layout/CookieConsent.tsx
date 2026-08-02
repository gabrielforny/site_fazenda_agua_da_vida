import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './CookieConsent.module.css';
import { Button } from '../ui/Button';
import { useCookieConsent } from '../../hooks/useCookieConsent';

export function CookieConsent() {
  const { showBanner, acceptAll, rejectNonEssential, savePreferences } =
    useCookieConsent();
  const [managing, setManaging] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);

  if (!showBanner) return null;

  return (
    <div
      className={styles.banner}
      role="dialog"
      aria-modal="false"
      aria-label="Preferências de cookies"
    >
      {!managing ? (
        <>
          <p className={styles.text}>
            Usamos cookies para melhorar sua experiência e entender como o
            site é utilizado. Você pode aceitar todos os cookies, rejeitar os
            não essenciais ou gerenciar suas preferências. Saiba mais na{' '}
            <Link to="/politica-de-cookies">Política de Cookies</Link>.
          </p>
          <div className={styles.actions}>
            <Button onClick={acceptAll}>Aceitar todos</Button>
            <Button variant="secondary" onClick={rejectNonEssential}>
              Rejeitar não essenciais
            </Button>
            <button
              type="button"
              className={styles.linkButton}
              onClick={() => setManaging(true)}
            >
              Gerenciar preferências
            </button>
          </div>
        </>
      ) : (
        <>
          <div className={styles.preferences}>
            <div className={styles.preferenceRow}>
              <span className={styles.preferenceLabel}>
                <span className={styles.preferenceTitle}>Necessários</span>
                Essenciais para o funcionamento do site. Sempre ativos.
              </span>
              <input type="checkbox" checked disabled aria-label="Cookies necessários (sempre ativos)" />
            </div>
            <div className={styles.preferenceRow}>
              <span className={styles.preferenceLabel}>
                <span className={styles.preferenceTitle}>Análise</span>
                Nos ajuda a entender como o site é utilizado.
              </span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                aria-label="Cookies de análise"
              />
            </div>
            <div className={styles.preferenceRow}>
              <span className={styles.preferenceLabel}>
                <span className={styles.preferenceTitle}>Publicidade</span>
                Usado para mensurar e personalizar anúncios.
              </span>
              <input
                type="checkbox"
                checked={advertising}
                onChange={(e) => setAdvertising(e.target.checked)}
                aria-label="Cookies de publicidade"
              />
            </div>
          </div>
          <div className={styles.actions}>
            <Button onClick={() => savePreferences({ analytics, advertising })}>
              Salvar preferências
            </Button>
            <button
              type="button"
              className={styles.linkButton}
              onClick={() => setManaging(false)}
            >
              Voltar
            </button>
          </div>
        </>
      )}
    </div>
  );
}
