export const WHATSAPP_NUMBER = '5584994438083'

export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const DEFAULT_MESSAGE =
  'Olá, vim pelo site e gostaria de um diagnóstico gratuito. Pode me ajudar?'
