'use client'

import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'
import { contactInfo } from '@/data/content'
import { whatsappLink } from '@/lib/whatsapp'
import { trackEvent } from '@/lib/track'

// Opções do seletor. As chaves casam com o mapa SERVICES de /api/lead.
const SERVICE_OPTIONS = [
  ['projeto-ppci-avcb-clcb-natal', 'Projeto PPCI, AVCB ou CLCB'],
  ['inspecao-nr-13-vaso-de-pressao-natal', 'NR-13: vaso de pressão'],
  ['nr13-compressor', 'NR-13: laudo de compressor de ar'],
  ['estanqueidade', 'Teste de estanqueidade em gás'],
  ['adequacao-nr-12-natal', 'NR-12: adequação de máquinas'],
  ['outro', 'Outro / não sei'],
]

// service / serviceLabel: preenchidos nas páginas de serviço, para saber a origem do lead.
export default function ContactForm({ service = 'home', serviceLabel = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    message: '',
    website: '', // honeypot
    consent: false,
    serviceChoice: SERVICE_OPTIONS.some(([k]) => k === service) ? service : '',
  })
  const [submitStatus, setSubmitStatus] = useState(null)
  const [waUrl, setWaUrl] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  // Envia o lead para o CRM (/api/lead) e abre o WhatsApp com os dados.
  // Se o CRM falhar, o WhatsApp continua funcionando: o pedido nunca se perde.
  const handleSubmit = async (e) => {
    e.preventDefault()

    const chosenLabel = (SERVICE_OPTIONS.find(([k]) => k === formData.serviceChoice) || [])[1] || serviceLabel
    const lines = [
      `Olá, sou ${formData.name}${formData.company ? ` (${formData.company})` : ''}.`,
      `Vim pelo site e gostaria de um diagnóstico gratuito${chosenLabel ? ` de ${chosenLabel}` : ''}.`,
      formData.message ? `Necessidade: ${formData.message}` : null,
      `Telefone: ${formData.phone}`,
      formData.email ? `E-mail: ${formData.email}` : null,
    ].filter(Boolean)
    const url = whatsappLink(lines.join('\n'))

    // abre a aba antes do await, senão o navegador bloqueia o pop-up
    const win = window.open('', '_blank')
    let crmOk = false
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, service: formData.serviceChoice || service }),
      })
      crmOk = res.ok
    } catch {}

    trackEvent('generate_lead', { method: 'form_crm_whatsapp', service, crm: crmOk ? 'ok' : 'fail' })
    if (win) { win.opener = null; win.location.href = url } else { window.open(url, '_blank', 'noopener,noreferrer') }
    setWaUrl(url)
    setSubmitStatus('success')
    setFormData({ name: '', phone: '', email: '', company: '', message: '', website: '', consent: false, serviceChoice: formData.serviceChoice })
  }

  return (
    <section id="contato" className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">
              Solicite seu diagnóstico técnico gratuito
            </h2>
            <p className="text-xl text-gray-600">
              Resposta em até 24 horas. Sem compromisso.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                    Nome Completo *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Seu nome"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#C9A14A] focus:ring-2 focus:ring-[#C9A14A] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                    Telefone *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(84) 99999-9999"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#C9A14A] focus:ring-2 focus:ring-[#C9A14A] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#C9A14A] focus:ring-2 focus:ring-[#C9A14A] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                    Empresa
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Nome da empresa"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#C9A14A] focus:ring-2 focus:ring-[#C9A14A] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="serviceChoice" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                    Serviço de interesse
                  </label>
                  <select
                    id="serviceChoice"
                    name="serviceChoice"
                    value={formData.serviceChoice}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:border-[#C9A14A] focus:ring-2 focus:ring-[#C9A14A] focus:outline-none"
                  >
                    <option value="">Selecione (opcional)</option>
                    {SERVICE_OPTIONS.map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Qual sua necessidade? (AVCB, NR, laudo técnico, etc.)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#C9A14A] focus:ring-2 focus:ring-[#C9A14A] focus:outline-none resize-none"
                  />
                </div>

                <input
                  type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
                  value={formData.website} onChange={handleChange}
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                <label className="flex items-start gap-3 text-sm text-gray-600">
                  <input
                    type="checkbox" name="consent" required checked={formData.consent} onChange={handleChange}
                    className="mt-1 h-4 w-4 accent-[#C9A14A]"
                  />
                  <span>Concordo que a Sentinel Engenharia use meus dados para responder a este pedido (LGPD — Lei Geral de Proteção de Dados).</span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-[#C9A14A] hover:bg-[#E0B85A] text-[#0A1F44] font-bold text-xl py-6 rounded-xl shadow-2xl hover:shadow-[#C9A14A]/50 transition-all duration-300 hover:scale-105 border-2 border-[#E0B85A] flex items-center justify-center"
                >
                  Solicitar Diagnóstico Gratuito
                  <Send className="ml-3" size={24} />
                </button>
                <p className="text-sm text-gray-500 text-center">
                  Ao enviar, abrimos o WhatsApp com os seus dados já preenchidos. É só tocar em enviar.
                </p>

                {submitStatus === 'success' && (
                  <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                    <p className="text-green-700">
                      Abrimos o WhatsApp com os seus dados. Envie a mensagem para concluir o pedido.{' '}
                      <a href={waUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                        Se não abriu, toque aqui.
                      </a>
                    </p>
                  </div>
                )}
              </form>
            </div>

            <div className="space-y-8">
              <div className="bg-gradient-to-br from-[#0A1F44] to-[#102A5C] p-8 rounded-2xl shadow-xl text-white">
                <h3 className="text-2xl font-bold mb-6">Contato Direto</h3>
                <div className="space-y-6">
                  <div>
                    <p className="text-[#C9A14A] font-semibold mb-2">WhatsApp</p>
                    <a 
                      href={contactInfo.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xl hover:text-[#C9A14A] transition-colors duration-300 flex items-center space-x-2"
                    >
                      <span>{contactInfo.whatsappDisplay}</span>
                    </a>
                    <p className="text-sm text-gray-300 mt-2">Resposta rápida garantida</p>
                  </div>

                  <div>
                    <p className="text-[#C9A14A] font-semibold mb-2">E-mail</p>
                    <a 
                      href={`mailto:${contactInfo.email}`}
                      className="text-lg hover:text-[#C9A14A] transition-colors duration-300 break-all"
                    >
                      {contactInfo.email}
                    </a>
                  </div>

                  <div>
                    <p className="text-[#C9A14A] font-semibold mb-2">Instagram</p>
                    <a 
                      href={contactInfo.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg hover:text-[#C9A14A] transition-colors duration-300"
                    >
                      {contactInfo.instagram}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-xl border-l-4 border-[#C9A14A]">
                <h3 className="text-2xl font-bold text-[#0A1F44] mb-6">
                  O Que Acontece Depois?
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-[#C9A14A] flex-shrink-0 mt-1" size={24} />
                    <p className="text-gray-700 text-lg">Resposta em até 24 horas</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-[#C9A14A] flex-shrink-0 mt-1" size={24} />
                    <p className="text-gray-700 text-lg">Diagnóstico claro da sua situação</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-[#C9A14A] flex-shrink-0 mt-1" size={24} />
                    <p className="text-gray-700 text-lg">Orçamento detalhado e prazo real</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
