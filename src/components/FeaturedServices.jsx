import Link from 'next/link'
import { Flame, ClipboardCheck, Settings, ArrowRight } from 'lucide-react'
import { servicePages } from '@/data/servicePages'

const iconMap = {
  flame: Flame,
  'clipboard-check': ClipboardCheck,
  settings: Settings,
}

// Os três serviços principais, logo abaixo do hero, cada um com sua página.
export default function FeaturedServices() {
  return (
    <section id="servicos" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">
            Principais serviços
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            Escolha o serviço para ver quando é exigido, como funciona e pedir o diagnóstico gratuito.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {servicePages.map((page) => {
            const Icon = iconMap[page.icon]
            return (
              <Link
                key={page.slug}
                id={page.anchor}
                href={`/${page.slug}/`}
                className="flex flex-col bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-[#C9A14A] group"
              >
                <div className="bg-gradient-to-br from-[#0A1F44] to-[#102A5C] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {Icon && <Icon className="text-[#C9A14A]" size={32} />}
                </div>
                <h3 className="text-2xl font-bold text-[#0A1F44] mb-3 leading-tight">{page.homeTitle || page.shortTitle}</h3>
                <p className="text-gray-600 leading-relaxed mb-6 flex-1">{page.cardSummary}</p>
                <span className="inline-flex items-center font-bold text-[#0A1F44] group-hover:text-[#C9A14A] transition-colors duration-300">
                  Ver como funciona
                  <ArrowRight className="ml-2" size={20} />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
