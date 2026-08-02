import { trackingConfig } from '../../config/site';
import { getStoredConsent } from '../../utils/consent';

let initialized = false;

function isTrackingAllowed(): boolean {
  if (!trackingConfig.enableDirectMetaPixel) return false;
  if (import.meta.env.DEV && !trackingConfig.enableTrackingInDevelopment) {
    return false;
  }
  const consent = getStoredConsent();
  return Boolean(consent?.advertising);
}

type FbqInternal = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: FbqInternal;
  loaded: boolean;
  version: string;
};

// Snippet oficial da Meta (fbevents.js) — a estrutura exata é exigida pelo
// script carregado dinamicamente, que substitui window.fbq ao inicializar.
function injectPixelScript(): void {
  if (typeof window === 'undefined' || window.fbq) return;

  const fbq: FbqInternal = function (...args: unknown[]) {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      fbq.queue.push(args);
    }
  } as FbqInternal;

  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];

  window.fbq = fbq;
  window._fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);
}

/**
 * Inicializa o Meta Pixel diretamente no site.
 * Só executa quando enableDirectMetaPixel estiver true, houver consentimento
 * de publicidade e (fora de produção) enableTrackingInDevelopment estiver true.
 * Mantém-se desativado por padrão pois o Pixel pode já estar configurado
 * dentro do contêiner GTM — ativar os dois ao mesmo tempo duplicaria eventos.
 */
export function initMetaPixel(): void {
  if (initialized) return;
  if (!isTrackingAllowed()) return;

  injectPixelScript();
  window.fbq?.('init', trackingConfig.metaPixelId);
  window.fbq?.('track', 'PageView');
  initialized = true;
}

export function trackMetaPageView(): void {
  if (!initialized || !isTrackingAllowed()) return;
  window.fbq?.('track', 'PageView');
}

export function trackMetaEvent(
  eventName: string,
  parameters?: Record<string, string | number | boolean>,
  custom = false,
): void {
  if (!initialized || !isTrackingAllowed() || !window.fbq) return;
  window.fbq(custom ? 'trackCustom' : 'track', eventName, parameters);
}
