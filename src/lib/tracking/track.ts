import type { TrackPayload } from '../../types/tracking';
import { pushToDataLayer } from '../../utils/tracking';
import { getSessionAttribution } from '../../utils/utm';
import { trackMetaEvent } from './metaPixel';

function baseFields() {
  const attribution = getSessionAttribution();
  return {
    page_path: window.location.pathname,
    page_title: document.title,
    utm_source: attribution?.utm_source,
    utm_medium: attribution?.utm_medium,
    utm_campaign: attribution?.utm_campaign,
    utm_content: attribution?.utm_content,
    utm_term: attribution?.utm_term,
    gclid_present: Boolean(
      attribution?.gclid || attribution?.gbraid || attribution?.wbraid,
    ),
    fbclid_present: Boolean(attribution?.fbclid),
  };
}

/**
 * Ponto único de disparo de eventos: encaminha para o dataLayer (GTM) e,
 * quando habilitado, para o Meta Pixel direto. Os componentes nunca devem
 * chamar window.dataLayer.push ou window.fbq diretamente.
 */
export function track(payload: TrackPayload): void {
  if (typeof window === 'undefined') return;
  const base = baseFields();

  switch (payload.event) {
    case 'whatsapp_click':
      pushToDataLayer({
        event: 'whatsapp_click',
        event_category: 'contact',
        cta_location: payload.ctaLocation,
        cta_text: payload.ctaText,
        ...base,
      });
      trackMetaEvent('Contact', {
        content_name: 'WhatsApp',
        content_category: 'Contato',
        cta_location: payload.ctaLocation,
      });
      break;

    case 'navigation_click':
      pushToDataLayer({
        event: 'navigation_click',
        menu_item: payload.menuItem,
        target_section: payload.targetSection,
        ...base,
      });
      break;

    case 'video_play':
      pushToDataLayer({
        event: 'video_play',
        video_type: payload.videoType,
        video_provider: 'youtube',
        ...base,
      });
      trackMetaEvent('VideoPlay', { video_type: payload.videoType }, true);
      break;

    case 'gallery_open':
      pushToDataLayer({
        event: 'gallery_open',
        image_index: payload.imageIndex,
        ...base,
      });
      break;

    case 'route_click':
      pushToDataLayer({
        event: 'route_click',
        cta_location: payload.ctaLocation,
        ...base,
      });
      trackMetaEvent('RouteClick', { cta_location: payload.ctaLocation }, true);
      break;

    case 'section_view':
      pushToDataLayer({
        event: 'section_view',
        section_name: payload.sectionName,
        ...base,
      });
      if (payload.sectionName === 'eventos') {
        trackMetaEvent('ViewContent', {
          content_name: 'Eventos',
          content_category: 'Espaço para eventos',
        });
      }
      break;
  }
}
