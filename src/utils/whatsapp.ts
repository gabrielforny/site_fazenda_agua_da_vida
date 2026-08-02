import { siteConfig } from '../config/site';
import { getSessionAttribution } from './utm';

export function buildWhatsappUrl(): string {
  const attribution = getSessionAttribution();
  let message: string = siteConfig.whatsappMessage;

  if (attribution?.utm_source || attribution?.utm_campaign) {
    const lines: string[] = [];
    if (attribution.utm_source) {
      const origin = attribution.utm_medium
        ? `${attribution.utm_source} / ${attribution.utm_medium}`
        : attribution.utm_source;
      lines.push(`Origem: ${origin}`);
    }
    if (attribution.utm_campaign) {
      lines.push(`Campanha: ${attribution.utm_campaign}`);
    }
    if (lines.length > 0) {
      message = `${message}\n\n${lines.join('\n')}`;
    }
  }

  const url = new URL('https://api.whatsapp.com/send');
  const params = new URLSearchParams({
    phone: siteConfig.whatsappNumber,
    text: message,
  });
  url.search = params.toString();
  return url.toString();
}
