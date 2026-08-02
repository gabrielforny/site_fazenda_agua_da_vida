import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { trackingConfig } from './src/config/site.ts';

function gtmPlugin(): Plugin {
  return {
    name: 'inject-gtm',
    transformIndexHtml(html, ctx) {
      const shouldInject =
        ctx.server === undefined || trackingConfig.enableTrackingInDevelopment;

      if (!shouldInject) return html;

      const id = trackingConfig.googleTagManagerId;

      // Carrega o GTM (e as tags que ele dispara, ex: Google Ads, Meta Pixel)
      // somente na primeira interação do usuário ou após alguns segundos —
      // o que vier primeiro. Isso tira esses scripts de terceiros do caminho
      // crítico de renderização/LCP sem perder eventos: o dataLayer.push
      // continua enfileirando normalmente até o GTM carregar de fato.
      const headScript = `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});function bootstrap(){if(w.__gtmLoaded)return;w.__gtmLoaded=true;var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);}['pointerdown','touchstart','scroll','keydown'].forEach(function(evt){w.addEventListener(evt,bootstrap,{once:true,passive:true});});if(d.readyState==='complete'){setTimeout(bootstrap,3500);}else{w.addEventListener('load',function(){setTimeout(bootstrap,3500);});}})(window,document,'script','dataLayer','${id}');</script>`;

      const noscript = `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${id}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`;

      return html
        .replace('</head>', `${headScript}</head>`)
        .replace('<body>', `<body>\n    ${noscript}`);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), gtmPlugin()],
  build: {
    target: 'es2020',
  },
});
