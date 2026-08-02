export type CtaLocation =
  | 'header'
  | 'hero'
  | 'about'
  | 'events'
  | 'location'
  | 'floating'
  | 'final_cta'
  | 'footer'
  | 'casamentos_page'
  | 'retiros_page'
  | 'eventos_page'
  | 'hospedagem_page';

export type SectionName =
  | 'sobre'
  | 'eventos'
  | 'galeria'
  | 'localizacao'
  | 'reservas';

export type VideoType = 'institutional' | 'event';

export type DataLayerEvent = {
  event: string;
  [key: string]: string | number | boolean | undefined;
};

export type ConsentCategory = 'necessary' | 'analytics' | 'advertising';

export type ConsentState = {
  necessary: true;
  analytics: boolean;
  advertising: boolean;
};

export type TrackPayload =
  | {
      event: 'whatsapp_click';
      category: 'contact';
      ctaLocation: CtaLocation;
      ctaText: string;
    }
  | {
      event: 'navigation_click';
      menuItem: string;
      targetSection: string;
    }
  | {
      event: 'video_play';
      videoType: VideoType;
    }
  | {
      event: 'gallery_open';
      imageIndex: number;
    }
  | {
      event: 'route_click';
      ctaLocation: 'location';
    }
  | {
      event: 'section_view';
      sectionName: SectionName;
    };

declare global {
  interface Window {
    dataLayer: unknown[];
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}
