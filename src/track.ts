// Tiny analytics helper. Pushes events to window.dataLayer so Google Tag Manager
// or GA4 can pick them up once the owner adds a container ID. No third-party
// script is loaded by this page.

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
