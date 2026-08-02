import { useEffect, useRef } from 'react';
import { track } from '../lib/tracking/track';
import type { SectionName } from '../types/tracking';

/** Dispara section_view uma única vez quando a seção entra na viewport. */
export function useSectionView<T extends HTMLElement>(sectionName: SectionName) {
  const ref = useRef<T | null>(null);
  const fired = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || fired.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !fired.current) {
          fired.current = true;
          track({ event: 'section_view', sectionName });
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [sectionName]);

  return ref;
}
