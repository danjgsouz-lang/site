import QRCode from 'qrcode'
import WhatsAppButton from '@/components/WhatsAppButton'
import { whatsappLink, DEFAULT_MESSAGE } from '@/lib/whatsapp'

// Gera o QR code no servidor (no build) e entrega ao botão flutuante.
// O QR abre a conversa no WhatsApp já com a mensagem da página.
export default async function WhatsAppWidget({ message = DEFAULT_MESSAGE }) {
  const qrSvg = await QRCode.toString(whatsappLink(message), {
    type: 'svg',
    margin: 1,
    errorCorrectionLevel: 'M',
    color: { dark: '#0A1F44', light: '#FFFFFF' },
  })
  return <WhatsAppButton message={message} qrSvg={qrSvg} />
}
