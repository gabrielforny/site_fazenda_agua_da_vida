export const siteConfig = {
  name: 'Espaço Água da Vida',
  domain: 'https://fazendaaguavida.com.br',
  whatsappNumber: '5521964712838',
  whatsappMessage:
    'Olá! Vim do site Espaço Água da Vida e gostaria de mais informações!',
  email: 'contato@fazendaaguavida.com.br',
  address:
    'Estrada da Floresta, 10.100 - Floresta, Paracambi - RJ, 26600-000',
  googleMapsUrl:
    'https://www.google.com/maps?cid=17564236978532264442&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF&hl=pt-BR&source=embed',
  // PREENCHER: crie um widget gratuito "Google Reviews" em elfsight.com,
  // conecte-o à ficha do Google Meu Negócio do Espaço Água da Vida e cole
  // aqui o ID do widget (formato: XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX).
  googleReviewsWidgetId: 'abc4e792-7e3d-4c1a-b0d7-03b94785ae8f',
  instagramUrl: 'https://www.instagram.com/espacofazendaaguadavida/',
  facebookUrl:
    'https://www.facebook.com/people/Espaço-Água-da-Vida/100063761929742/',
  mainVideoUrl: 'https://youtu.be/hkCbd_X2oAU',
  eventVideoUrl: 'https://youtu.be/32o6h5J-gDU',
  googleTagManagerId: 'GTM-NF63H2CD',
} as const;

// Manter false inicialmente caso o Pixel seja administrado pelo GTM.
// Alterar para true somente após confirmar que ele não está configurado dentro do contêiner GTM,
// para evitar disparo duplicado do mesmo Pixel (uma vez direto, outra vez via GTM).
export const trackingConfig = {
  googleTagManagerId: 'GTM-NF63H2CD',
  metaPixelId: '2818402995216040',
  enableDirectMetaPixel: false,
  enableTrackingInDevelopment: false,
} as const;
