import Script from 'next/script'
import './globals.css'
import { Inter } from 'next/font/google'
import Analytics from '@/components/Analytics'
import { citiesServed } from '@/data/servicePages'
import { PHONE_SCHEMA } from '@/lib/whatsapp'
import { contactInfo } from '@/data/content'

const inter = Inter({ subsets: ['latin'] })

const SITE_URL = 'https://www.sentinelengenharia.com.br'

// Título e canonical de cada página são definidos nela mesma (page.js e [slug]/page.js).
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Sentinel Engenharia | PPCI/AVCB, NR-13 e NR-12 em Natal',
    template: '%s | Sentinel Engenharia',
  },
  description:
    'Projeto PPCI e AVCB/CLCB, inspeção NR-13 de vasos de pressão e adequação NR-12 em Natal, Parnamirim e Grande Natal. Diagnóstico inicial gratuito.',
  keywords:
    'NR-13 Natal, NR-12 Natal, inspeção vaso de pressão Natal, laudo playground Parnamirim, PMOC Grande Natal, conformidade regulatória RN, engenheiro mecânico Natal, AVCB Natal',
  openGraph: {
    siteName: 'Sentinel Engenharia',
    locale: 'pt_BR',
    type: 'website',
  },
  robots: { index: true, follow: true },
  // Verificação de propriedade no Google Search Console (método tag HTML)
  verification: { google: 'vgZOzNi3kI0TVm_h4FPQ6gUtmWCvEy3fDZLHtRogurs' },
}

// Dados estruturados do negócio local (ajudam o Google a entender empresa, região e contato).
const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Sentinel Engenharia',
  url: SITE_URL,
  telephone: PHONE_SCHEMA,
  email: contactInfo.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Parnamirim',
    addressRegion: 'RN',
    addressCountry: 'BR',
  },
  areaServed: citiesServed.map((name) => ({ '@type': 'City', name })),
  founder: {
    '@type': 'Person',
    name: 'Danilo J. Gomes de Souza',
    jobTitle: 'Engenheiro Mecânico e Engenheiro de Segurança do Trabalho',
  },
  sameAs: ['https://instagram.com/sentinelengenharia'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-Q4TCKK8Y33" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-Q4TCKK8Y33');
        `}</Script>
      </head>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Analytics />
        {children}
      </body>
    </html>
  )
}
