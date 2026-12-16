'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'
import WhatsAppLink from '@/components/WhatsAppLink'
import { DEFAULT_MESSAGE } from '@/lib/whatsapp'

// Contato fixo na tela, acompanhando a rolagem:
//  - computador: cartão com QR code (aponte a câmera do celular) e botão; dá para minimizar
//  - celular: botão redondo e barra inferior (não faz sentido escanear a própria tela)
// Em páginas de serviço, recebe a mensagem do serviço para o lead já chegar identificado.
export default function WhatsAppButton({ message = DEFAULT_MESSAGE, qrSvg }) {
  const [isVisible, setIsVisible] = useState(false)
  const [qrOpen, setQrOpen] = useState(Boolean(qrSvg))

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 300)
    toggleVisibility()
    window.addEventListener('scroll', toggleVisibility, { passive: true })
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    <>
      {qrSvg && qrOpen && (
        <aside
          aria-label="Contato por WhatsApp"
          className="hidden lg:block fixed bottom-6 right-6 z-50 w-56 bg-white rounded-2xl shadow-2xl border-t-4 border-[#25D366] p-4"
        >
          <button
            type="button"
            onClick={() => setQrOpen(false)}
            aria-label="Minimizar"
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-700"
          >
            <X size={18} />
          </button>
          <p className="font-bold text-[#0A1F44] text-base pr-5">Fale no WhatsApp</p>
          <p className="text-gray-600 text-sm mb-3">Aponte a câmera do celular para o QR code.</p>
          <div
            className="w-36 h-36 mx-auto [&>svg]:w-full [&>svg]:h-full"
            role="img"
            aria-label="QR code para conversar no WhatsApp"
            dangerouslySetInnerHTML={{ __html: qrSvg }}
          />
          <WhatsAppLink
            message={message}
            location="qr-cartao"
            className="mt-3 flex items-center justify-center bg-[#25D366] hover:bg-[#20BD5C] text-white font-bold text-sm py-2 rounded-lg transition-colors duration-300"
          >
            <MessageCircle className="mr-2" size={18} />
            Ou abra aqui
          </WhatsAppLink>
        </aside>
      )}

      <WhatsAppLink
        message={message}
        location="flutuante"
        className={`fixed right-8 z-50 bg-[#25D366] hover:bg-[#20BD5C] text-white rounded-full p-5 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 group ${isVisible ? 'bottom-24 lg:bottom-8' : 'bottom-8'} ${qrSvg && qrOpen ? 'lg:hidden' : ''}`}
      >
        <span className="sr-only">Contato via WhatsApp</span>
        <MessageCircle size={32} className="group-hover:scale-110 transition-transform duration-300" />

        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-[#0A1F44] text-white px-5 py-3 rounded-xl text-base font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-xl">
          Fale conosco agora!
        </span>

        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30"></span>
      </WhatsAppLink>

      {isVisible && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-[#25D366] to-[#20BD5C] p-4 shadow-2xl lg:hidden">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <MessageCircle className="text-white" size={28} />
              <div className="text-white">
                <p className="font-bold text-base">Diagnóstico gratuito</p>
                <p className="text-sm">Fale agora no WhatsApp</p>
              </div>
            </div>
            <WhatsAppLink
              message={message}
              location="barra-mobile"
              className="bg-white text-[#25D366] px-8 py-3 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            >
              Abrir
            </WhatsAppLink>
          </div>
        </div>
      )}
    </>
  )
}
