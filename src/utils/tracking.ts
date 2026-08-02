import type { DataLayerEvent } from '../types/tracking';

export function pushToDataLayer(data: DataLayerEvent): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(data);
}
