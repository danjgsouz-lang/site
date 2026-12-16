'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/track'

// Registra no GA4 os cliques que geram contato, em qualquer link do site:
//   WhatsApp (wa.me)  -> whatsapp_click
//   Telefone (tel:)   -> phone_click
//   E-mail (mailto:)  -> email_click
// page_path mostra de qual página (e portanto de qual serviço) veio o clique.
export default function Analytics() {
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest && event.target.closest('a[href]')
      if (!link) return
      const href = link.getAttribute('href') || ''
      const params = {
        page_path: window.location.pathname,
        link_location: link.dataset.location || 'site',
      }
      if (href.startsWith('https://wa.me/')) trackEvent('whatsapp_click', params)
      else if (href.startsWith('tel:')) trackEvent('phone_click', params)
      else if (href.startsWith('mailto:')) trackEvent('email_click', params)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
