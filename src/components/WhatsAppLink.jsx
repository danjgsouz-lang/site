import { whatsappLink, DEFAULT_MESSAGE } from '@/lib/whatsapp'

// Link de WhatsApp com mensagem própria. O clique é registrado no GA4 pelo
// componente Analytics (delegação de eventos), que lê data-location.
export default function WhatsAppLink({
  message = DEFAULT_MESSAGE,
  location = 'site',
  className = '',
  children,
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-location={location}
      className={className}
    >
      {children}
    </a>
  )
}
