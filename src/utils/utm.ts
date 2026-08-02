export type Attribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  fbclid?: string;
  landingUrl: string;
  landingPath: string;
  referrer: string;
  timestamp: string;
};

const SESSION_KEY = 'fazenda_agua_vida_session_attribution';
const FIRST_KEY = 'fazenda_agua_vida_first_attribution';

const TRACKED_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
] as const;

function readAttributionFromUrl(): Attribution | null {
  const params = new URLSearchParams(window.location.search);
  const found: Partial<Attribution> = {};
  let hasAny = false;

  for (const key of TRACKED_PARAMS) {
    const value = params.get(key);
    if (value) {
      found[key] = value;
      hasAny = true;
    }
  }

  if (!hasAny) return null;

  return {
    ...found,
    landingUrl: window.location.href,
    landingPath: window.location.pathname,
    referrer: document.referrer || '',
    timestamp: new Date().toISOString(),
  };
}

function safeGet(storage: Storage, key: string): Attribution | null {
  try {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}

function safeSet(storage: Storage, key: string, value: Attribution): void {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // storage indisponível (modo privado, quota excedida etc.) — falha silenciosa
  }
}

export function captureAttribution(): void {
  if (typeof window === 'undefined') return;

  const fromUrl = readAttributionFromUrl();

  if (fromUrl && !safeGet(sessionStorage, SESSION_KEY)) {
    safeSet(sessionStorage, SESSION_KEY, fromUrl);
  }

  if (fromUrl && !safeGet(localStorage, FIRST_KEY)) {
    safeSet(localStorage, FIRST_KEY, fromUrl);
  }
}

export function getSessionAttribution(): Attribution | null {
  if (typeof window === 'undefined') return null;
  return safeGet(sessionStorage, SESSION_KEY);
}

export function getFirstAttribution(): Attribution | null {
  if (typeof window === 'undefined') return null;
  return safeGet(localStorage, FIRST_KEY);
}
