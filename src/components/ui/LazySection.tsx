import { Suspense, useEffect, useRef, useState, type ComponentType, type LazyExoticComponent } from 'react';

type LazySectionProps = {
  component: LazyExoticComponent<ComponentType>;
  rootMargin?: string;
};

/**
 * Adia o download/montagem do chunk até a seção se aproximar da viewport.
 * Evita que código e scripts de terceiros (ex: widget do Elfsight) de seções
 * abaixo da dobra concorram com o carregamento inicial da página.
 */
export function LazySection({ component: Component, rootMargin = '150px' }: LazySectionProps) {
  const [visible, setVisible] = useState(false);
  const placeholderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = placeholderRef.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, visible]);

  if (!visible) {
    return <div ref={placeholderRef} aria-hidden="true" />;
  }

  return (
    <Suspense fallback={null}>
      <Component />
    </Suspense>
  );
}
