'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone } from 'lucide-react'
import { contactInfo } from '@/data/content'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  // Fora da home, os links de seção apontam para a home ("/#servicos").
  // O contato existe em todas as páginas (formulário), então fica local.
  const base = pathname === '/' ? '' : '/'
  const menuItems = [
    { label: 'Início', href: '/' },
    { label: 'Serviços', href: `${base}#servicos` },
    { label: 'Diferenciais', href: `${base}#diferenciais` },
    { label: 'Como Funciona', href: `${base}#processo` },
    { label: 'Contato', href: '#contato' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A1F44] shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex-shrink-0" aria-label="Sentinel Engenharia - página inicial">
            <img
              src="https://customer-assets.emergentagent.com/job_f66a8976-6ebf-41ce-94b5-4024522eadf8/artifacts/79t1eo0r_Cart%C3%A3o%20nova%20logo%20%282%29.png"
              alt="Sentinel Engenharia"
              className="h-14 w-auto"
            />
          </Link>

          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-white hover:text-[#C9A14A] transition-colors duration-300 font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-6">
            <a
              href={`tel:+${contactInfo.whatsapp}`}
              data-location="header"
              className="flex items-center space-x-2 text-white hover:text-[#C9A14A] transition-colors duration-300"
            >
              <Phone size={18} />
              <span className="text-sm font-medium">{contactInfo.whatsappDisplay}</span>
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white hover:text-[#C9A14A] transition-colors duration-300"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#102A5C]">
            <nav className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-white hover:text-[#C9A14A] transition-colors duration-300 font-medium text-left"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
