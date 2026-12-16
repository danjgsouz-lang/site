import Link from 'next/link'
import { Phone } from 'lucide-react'
import { contactInfo, engineer } from '@/data/content'
import { servicePages } from '@/data/servicePages'
import WhatsAppLink from '@/components/WhatsAppLink'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const linkClass = 'text-gray-300 hover:text-[#C9A14A] transition-colors duration-300'

  return (
    <footer className="bg-[#0A1F44] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <img
              src="https://customer-assets.emergentagent.com/job_f66a8976-6ebf-41ce-94b5-4024522eadf8/artifacts/79t1eo0r_Cart%C3%A3o%20nova%20logo%20%282%29.png"
              alt="Sentinel Engenharia"
              className="h-12 w-auto mb-6"
            />
            <p className="text-gray-300 leading-relaxed max-w-md mb-6">
              Projetos, laudos e consultoria em engenharia com foco em aprovação e conformidade regulatória. Regularize seu empreendimento com agilidade e eficiência.
            </p>
            <div className="space-y-2">
              <p className="text-[#C9A14A] font-semibold">{engineer.name}</p>
              <p className="text-gray-400 text-sm">{engineer.crea}</p>
            </div>
          </div>

          <div>
            <h3 className="text-[#C9A14A] font-bold text-lg mb-4">Serviços</h3>
            <ul className="space-y-3">
              {servicePages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/${page.slug}/`} className={linkClass}>
                    {page.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#outros-servicos" className={linkClass}>
                  Outros serviços
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#C9A14A] font-bold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-3">
              <li><Link href="/" className={linkClass}>Início</Link></li>
              <li><Link href="/#diferenciais" className={linkClass}>Diferenciais</Link></li>
              <li><Link href="/#processo" className={linkClass}>Como Funciona</Link></li>
              <li><Link href="#contato" className={linkClass}>Contato</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#C9A14A] font-bold text-lg mb-4">Contato</h3>
            <div className="space-y-4">
              <WhatsAppLink
                location="rodape"
                className="flex items-center space-x-3 text-gray-300 hover:text-[#C9A14A] transition-colors duration-300 group"
              >
                <Phone size={20} className="group-hover:scale-110 transition-transform duration-300" />
                <span>{contactInfo.whatsappDisplay}</span>
              </WhatsAppLink>
              <a href={`mailto:${contactInfo.email}`} data-location="rodape" className={`${linkClass} block break-all text-sm`}>
                {contactInfo.email}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Sentinel Engenharia. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-sm">
              Grande Natal/RN | Conformidade Regulatória
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
