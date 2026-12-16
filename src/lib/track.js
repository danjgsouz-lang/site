// Envia eventos ao GA4 (gtag é carregado em layout.js). Não faz nada se o gtag
// ainda não carregou ou foi bloqueado pelo navegador.
export function trackEvent(name, params = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, params)
  }
}
