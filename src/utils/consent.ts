import type { ConsentState } from '../types/tracking';

const CONSENT_STORAGE_KEY = 'fazenda_agua_vida_cookie_consent';

function gtag(...args: unknown[]): void {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(args as unknown as Record<string, unknown>);
}

/**
 * Deve ser chamado antes de injetar o script do GTM, conforme o Google
 * Consent Mode v2. Define o estado padrão como negado até o visitante decidir.
 */
export function setDefaultConsent(): void {
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500,
  });
}

export function updateConsent(state: ConsentState): void {
  gtag('consent', 'update', {
    analytics_storage: state.analytics ? 'granted' : 'denied',
    ad_storage: state.advertising ? 'granted' : 'denied',
    ad_user_data: state.advertising ? 'granted' : 'denied',
    ad_personalization: state.advertising ? 'granted' : 'denied',
  });
}

export function getStoredConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ConsentState) : null;
  } catch {
    return null;
  }
}

export function storeConsent(state: ConsentState): void {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage indisponível — falha silenciosa
  }
  updateConsent(state);
}

export const CONSENT_ALL: ConsentState = {
  necessary: true,
  analytics: true,
  advertising: true,
};

export const CONSENT_ESSENTIAL_ONLY: ConsentState = {
  necessary: true,
  analytics: false,
  advertising: false,
};
