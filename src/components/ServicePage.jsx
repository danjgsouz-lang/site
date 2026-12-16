import Link from 'next/link'
import { CheckCircle, MessageCircle, ArrowRight, ChevronDown, MapPin } from 'lucide-react'
import Header from '@/components/Header'
import Authority from '@/components/Authority'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import WhatsAppWidget from '@/components/WhatsAppWidget'
import WhatsAppLink from '@/components/WhatsAppLink'
import { engineer } from '@/data/content'
import { servicePages, citiesServed } from '@/data/servicePages'

const SITE_URL = 'https://www.sentinelengenharia.com.br'

export default function ServicePage({ page }) {
  const others = servicePages.filter((p) => p.slug !== page.slug)

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.shortTitle,
    serviceType: page.shortTitle,
    description: page.metaDescription,
    url: `${SITE_URL}/${page.slug}/`,
    provider: { '@type': 'ProfessionalService', name: 'Sentinel Engenharia', url: SITE_URL },
    areaServed: citiesServed.map((name) => ({ '@type': 'City', name })),
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <Header />

      {/* Topo */}
      <section className="pt-28 pb-16 lg:pt-32 lg:pb-20 bg-gradient-to-br from-[#0A1F44] via-[#102A5C] to-[#0A1F44] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <nav aria-label="Você está em" className="text-sm text-gray-300 mb-6">
              <Link href="/" className="hover:text-[#C9A14A]">Início</Link>
              <span className="mx-2">/</span>
              <span className="text-[#C9A14A]">{page.shortTitle}</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">{page.h1}</h1>
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-8">{page.intro}</p>

            {page.highlights && (
              <div className="mb-8">
                <p className="text-[#C9A14A] font-bold mb-3">{page.highlightsTitle}</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {page.highlights.map((h) => (
                    <div key={h.title} className="bg-white/10 border border-white/20 rounded-2xl p-5">
                      <h2 className="text-xl font-bold text-white mb-1">{h.title}</h2>
                      <p className="text-gray-200 text-base leading-relaxed mb-3">{h.text}</p>
                      <WhatsAppLink
                        message={h.whatsappMessage}
                        location="destaque-servico"
                        className="inline-flex items-center font-bold text-[#C9A14A] hover:text-[#E0B85A]"
                      >
                        Falar no WhatsApp
                        <ArrowRight className="ml-2" size={18} />
                      </WhatsAppLink>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <WhatsAppLink
                message={page.whatsappMessage}
                location="topo-servico"
                className="bg-[#C9A14A] hover:bg-[#E0B85A] text-[#0A1F44] font-bold text-xl px-8 py-5 rounded-xl shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-[#E0B85A] flex items-center justify-center"
              >
                <MessageCircle className="mr-3" size={24} />
                Diagnóstico gratuito no WhatsApp
              </WhatsAppLink>
              <a
                href="#contato"
                className="bg-white/10 hover:bg-white/20 text-white border-2 border-white font-bold text-xl px-8 py-5 rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 flex items-center justify-center"
              >
                Preencher formulário
                <ArrowRight className="ml-3" size={24} />
              </a>
            </div>

            <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-3 text-gray-300">
              <li className="flex items-center"><CheckCircle className="text-[#C9A14A] mr-2 flex-shrink-0" size={20} />Diagnóstico inicial gratuito</li>
              <li className="flex items-center"><CheckCircle className="text-[#C9A14A] mr-2 flex-shrink-0" size={20} />Engenheiro responsável, {engineer.crea}</li>
              <li className="flex items-center"><CheckCircle className="text-[#C9A14A] mr-2 flex-shrink-0" size={20} />Natal, Parnamirim e Grande Natal</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quando precisa + o que recebe */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg border-t-4 border-[#C9A14A]">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0A1F44] mb-6">{page.whoNeedsTitle}</h2>
              <ul className="space-y-4">
                {page.whoNeeds.map((item) => (
                  <li key={item} className="flex items-start">
                    <CheckCircle className="text-[#C9A14A] mr-3 mt-1 flex-shrink-0" size={22} />
                    <span className="text-gray-700 text-lg leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg border-t-4 border-[#C9A14A]">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0A1F44] mb-6">{page.deliverablesTitle}</h2>
              <ul className="space-y-4">
                {page.deliverables.map((item) => (
                  <li key={item} className="flex items-start">
                    <CheckCircle className="text-[#C9A14A] mr-3 mt-1 flex-shrink-0" size={22} />
                    <span className="text-gray-700 text-lg leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] text-center mb-12">{page.stepsTitle}</h2>
          <ol className="max-w-4xl mx-auto space-y-6">
            {page.steps.map((step, index) => (
              <li key={step.title} className="flex items-start bg-white p-6 rounded-2xl shadow-md">
                <span className="flex-shrink-0 w-12 h-12 rounded-full bg-[#0A1F44] text-[#C9A14A] font-bold text-xl flex items-center justify-center mr-5">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[#0A1F44] mb-1">{step.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section id="perguntas" className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] text-center mb-12">Perguntas frequentes</h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {page.faq.map((item) => (
              <details key={item.q} className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-md border border-gray-200">
                <summary className="flex items-center justify-between cursor-pointer list-none p-6 text-lg md:text-xl font-bold text-[#0A1F44]">
                  {item.q}
                  <ChevronDown className="ml-4 flex-shrink-0 text-[#C9A14A] transition-transform duration-300 group-open:rotate-180" size={24} />
                </summary>
                <p className="px-6 pb-6 text-gray-700 text-lg leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Cidades atendidas */}
      <section className="py-12 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0A1F44] mb-4">Onde atendemos</h2>
            <p className="text-gray-700 text-lg flex items-start justify-center">
              <MapPin className="text-[#C9A14A] mr-2 mt-1 flex-shrink-0" size={22} />
              <span>{citiesServed.join(', ')} e demais cidades da Grande Natal.</span>
            </p>
          </div>
        </div>
      </section>

      <Authority message={page.whatsappMessage} />

      {/* Outros serviços */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0A1F44] text-center mb-8">Outros serviços da Sentinel</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {others.map((p) => (
              <Link
                key={p.slug}
                href={`/${p.slug}/`}
                className="flex items-center justify-between bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-[#C9A14A] group"
              >
                <span className="text-lg font-bold text-[#0A1F44]">{p.shortTitle}</span>
                <ArrowRight className="text-[#C9A14A] group-hover:translate-x-1 transition-transform duration-300" size={22} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactForm service={page.slug} serviceLabel={page.shortTitle} />
      <Footer />
      <WhatsAppWidget message={page.whatsappMessage} />
    </main>
  )
}
