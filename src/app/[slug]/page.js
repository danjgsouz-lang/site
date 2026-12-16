import { notFound } from 'next/navigation'
import { servicePages, getServicePage } from '@/data/servicePages'
import ServicePage from '@/components/ServicePage'

// Só existem as páginas listadas em src/data/servicePages.js; qualquer outro endereço dá 404.
export const dynamicParams = false

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }) {
  const page = getServicePage(params.slug)
  if (!page) return {}
  const url = `/${page.slug}/`
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${page.metaTitle} | Sentinel Engenharia`,
      description: page.metaDescription,
      url,
      siteName: 'Sentinel Engenharia',
      locale: 'pt_BR',
      type: 'website',
    },
  }
}

export default function Page({ params }) {
  const page = getServicePage(params.slug)
  if (!page) notFound()
  return <ServicePage page={page} />
}
