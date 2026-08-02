import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsapp } from './components/layout/FloatingWhatsapp';
import { CookieConsent } from './components/layout/CookieConsent';
import { StructuredData } from './components/tracking/StructuredData';
import { Home } from './pages/Home';
import { usePageTracking } from './hooks/usePageTracking';
import { useScrollToHash } from './hooks/useScrollToHash';

const Casamentos = lazy(() =>
  import('./pages/Casamentos').then((m) => ({ default: m.Casamentos })),
);
const Retiros = lazy(() =>
  import('./pages/Retiros').then((m) => ({ default: m.Retiros })),
);
const EventosPage = lazy(() =>
  import('./pages/EventosPage').then((m) => ({ default: m.EventosPage })),
);
const Hospedagem = lazy(() =>
  import('./pages/Hospedagem').then((m) => ({ default: m.Hospedagem })),
);
const Localizacao = lazy(() =>
  import('./pages/Localizacao').then((m) => ({ default: m.Localizacao })),
);
const PoliticaPrivacidade = lazy(() =>
  import('./pages/PoliticaPrivacidade').then((m) => ({
    default: m.PoliticaPrivacidade,
  })),
);
const PoliticaCookies = lazy(() =>
  import('./pages/PoliticaCookies').then((m) => ({ default: m.PoliticaCookies })),
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((m) => ({ default: m.NotFound })),
);

export function App() {
  usePageTracking();
  useScrollToHash();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo
      </a>
      <StructuredData />
      <Header />
      <main id="main-content">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/casamentos" element={<Casamentos />} />
            <Route path="/retiros" element={<Retiros />} />
            <Route path="/eventos" element={<EventosPage />} />
            <Route path="/hospedagem" element={<Hospedagem />} />
            <Route path="/localizacao" element={<Localizacao />} />
            <Route
              path="/politica-de-privacidade"
              element={<PoliticaPrivacidade />}
            />
            <Route path="/politica-de-cookies" element={<PoliticaCookies />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsapp />
      <CookieConsent />
    </>
  );
}
