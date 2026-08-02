import { useEffect, useRef } from 'react';

const SCRIPT_ID = 'elfsight-platform-script';
let scriptInjected = false;

function injectElfsightScript() {
  if (scriptInjected || document.getElementById(SCRIPT_ID)) return;
  const script = document.createElement('script');
  script.id = SCRIPT_ID;
  script.src = 'https://elfsightcdn.com/platform.js';
  script.async = true;
  document.body.appendChild(script);
  scriptInjected = true;
}

const BRAND_LINK_SELECTOR = 'a[href*="elfsight.com/google-reviews-widget"]';

/**
 * O Elfsight renderiza o selo "Free Google Reviews Widget" dentro de uma
 * shadow root aberta, fora do container do widget — CSS do documento
 * principal não alcança esse conteúdo. Por isso escondemos o link via JS,
 * percorrendo recursivamente qualquer shadow root encontrada.
 *
 * Importante: apenas ocultamos (display: none), nunca remove()/removeChild.
 * O widget tem seu próprio reconciliador interno que espera encontrar esse
 * nó no DOM; removê-lo causa "NotFoundError: insertBefore" quando o widget
 * tenta atualizá-lo depois (ex: paginação das fotos de uma avaliação).
 */
function hideBrandingBadges(root: Document | ShadowRoot | Element): void {
  root.querySelectorAll<HTMLElement>(BRAND_LINK_SELECTOR).forEach((el) => {
    el.style.setProperty('display', 'none', 'important');
  });

  root.querySelectorAll('*').forEach((el) => {
    if (el.shadowRoot) {
      hideBrandingBadges(el.shadowRoot);
    }
  });
}

type ElfsightWidgetProps = {
  widgetId: string;
};

/** Widget de avaliações do Google via Elfsight (plano gratuito). */
export function ElfsightWidget({ widgetId }: ElfsightWidgetProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    injectElfsightScript();

    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const sweep = () => hideBrandingBadges(wrapper);

    sweep();
    const observer = new MutationObserver(sweep);
    observer.observe(wrapper, { childList: true, subtree: true });

    const interval = window.setInterval(sweep, 500);
    const timeout = window.setTimeout(() => window.clearInterval(interval), 15000);

    return () => {
      observer.disconnect();
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="elfsight-widget-wrapper" ref={wrapperRef}>
      <div className={`elfsight-app-${widgetId}`} data-elfsight-app-lazy />
    </div>
  );
}
