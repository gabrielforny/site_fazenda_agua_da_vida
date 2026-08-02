import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { pushToDataLayer } from '../utils/tracking';
import { initMetaPixel, trackMetaPageView } from '../lib/tracking/metaPixel';

/**
 * Hook central de rastreamento de rota. Evita listeners de navegação
 * espalhados pelos componentes: qualquer mudança de rota do React Router
 * passa por aqui.
 */
export function usePageTracking(): void {
  const location = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      initMetaPixel();
      return;
    }

    pushToDataLayer({
      event: 'page_view',
      page_path: location.pathname,
      page_title: document.title,
    });
    trackMetaPageView();
  }, [location]);
}
