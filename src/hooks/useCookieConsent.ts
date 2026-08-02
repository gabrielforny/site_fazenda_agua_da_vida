import { useCallback, useState } from 'react';
import type { ConsentState } from '../types/tracking';
import {
  CONSENT_ALL,
  CONSENT_ESSENTIAL_ONLY,
  getStoredConsent,
  storeConsent,
} from '../utils/consent';

export function useCookieConsent() {
  const [consent, setConsent] = useState<ConsentState | null>(() =>
    getStoredConsent(),
  );

  const acceptAll = useCallback(() => {
    storeConsent(CONSENT_ALL);
    setConsent(CONSENT_ALL);
  }, []);

  const rejectNonEssential = useCallback(() => {
    storeConsent(CONSENT_ESSENTIAL_ONLY);
    setConsent(CONSENT_ESSENTIAL_ONLY);
  }, []);

  const savePreferences = useCallback(
    (partial: { analytics: boolean; advertising: boolean }) => {
      const next: ConsentState = { necessary: true, ...partial };
      storeConsent(next);
      setConsent(next);
    },
    [],
  );

  return {
    consent,
    showBanner: consent === null,
    acceptAll,
    rejectNonEssential,
    savePreferences,
  };
}
