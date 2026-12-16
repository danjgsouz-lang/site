import { servicePages } from '@/data/servicePages'

const BASE = 'https://www.sentinelengenharia.com.br'

// Gera /sitemap.xml com a home e as páginas de serviço (urls reais, sem #âncoras).
export default function sitemap() {
  return [
    { url: `${BASE}/`, changeFrequency: 'monthly', priority: 1 },
    ...servicePages.map((p) => ({
      url: `${BASE}/${p.slug}/`,
      changeFrequency: 'monthly',
      priority: 0.9,
    })),
  ]
}
