// Única fonte do número de contato do site (WhatsApp e telefone).
// Para trocar o número, altere só as duas linhas abaixo.
export const WHATSAPP_NUMBER = '5584921697615' // país + DDD + número, sem símbolos
export const WHATSAPP_DISPLAY = '(84) 92169-7615'
export const PHONE_SCHEMA = '+55 84 92169-7615' // formato usado nos dados estruturados do Google

export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const DEFAULT_MESSAGE =
  'Olá, vim pelo site e gostaria de um diagnóstico gratuito. Pode me ajudar?'
