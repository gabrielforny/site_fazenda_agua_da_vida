import { useEffect } from 'react';
import { siteConfig } from '../../config/site';

const SCRIPT_ID = 'ld-json-lodging-business';

export function StructuredData() {
  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'LodgingBusiness',
      name: siteConfig.name,
      description:
        'Hospedagem, lazer e espaço para eventos em meio à natureza, aos pés da Serra das Araras.',
      url: siteConfig.domain,
      telephone: `+${siteConfig.whatsappNumber}`,
      email: siteConfig.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Estrada da Floresta, 10.100 - Floresta',
        addressLocality: 'Paracambi',
        addressRegion: 'RJ',
        postalCode: '26600-000',
        addressCountry: 'BR',
      },
    };

    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }, []);

  return null;
}
