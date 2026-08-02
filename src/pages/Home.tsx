import { lazy } from 'react';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Activities } from '../components/sections/Activities';
import { Events } from '../components/sections/Events';
import { LazySection } from '../components/ui/LazySection';
import { useSeo } from '../hooks/useSeo';

const Gallery = lazy(() =>
  import('../components/sections/Gallery').then((m) => ({ default: m.Gallery })),
);
const EventVideo = lazy(() =>
  import('../components/sections/EventVideo').then((m) => ({ default: m.EventVideo })),
);
const Reviews = lazy(() =>
  import('../components/sections/Reviews').then((m) => ({ default: m.Reviews })),
);
const Location = lazy(() =>
  import('../components/sections/Location').then((m) => ({ default: m.Location })),
);
const FinalCta = lazy(() =>
  import('../components/sections/FinalCta').then((m) => ({ default: m.FinalCta })),
);

export function Home() {
  useSeo({
    title: 'Espaço Água da Vida | Pousada e Local para Eventos no RJ',
    description:
      'Hospedagem, lazer, casamentos, retiros e eventos em meio à natureza, aos pés da Serra das Araras e a apenas 3 km da Rodovia Presidente Dutra.',
    path: '/',
  });

  return (
    <>
      <Hero />
      <About />
      <Activities />
      <Events />
      <LazySection component={Gallery} />
      <LazySection component={EventVideo} />
      <LazySection component={Reviews} />
      <LazySection component={Location} />
      <LazySection component={FinalCta} />
    </>
  );
}
