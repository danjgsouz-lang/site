// Recebe o formulário do site e cria o lead no Zoho CRM (Web-to-Lead).
// As chaves do formulário ficam em variáveis de ambiente da Vercel (nunca no repositório).
export const runtime = 'nodejs'

const ZOHO_URL = 'https://crm.zoho.com/crm/WebToLeadForm'

// valor do site -> valor da lista "Serviço de Interesse" do CRM
const SERVICES = {
  'projeto-ppci-avcb-clcb-natal': 'AVCB/CLCB',
  'inspecao-nr-13-vaso-de-pressao-natal': 'NR-13',
  'adequacao-nr-12-natal': 'NR-12',
  'nr13-compressor': 'NR-13',
  'estanqueidade': 'Teste Estanqueidade',
  'outro': 'Outro',
}

// limite simples por IP (best effort: a memória é por instância)
const hits = new Map()
function limited(ip) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000)
  list.push(now)
  hits.set(ip, list)
  return list.length > 5
}

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max)

export async function POST(request) {
  let body
  try { body = await request.json() } catch { return Response.json({ ok: false }, { status: 400 }) }

  // honeypot: robôs preenchem, pessoas não. Finge sucesso.
  if (body.website) return Response.json({ ok: true })

  const ip = (request.headers.get('x-forwarded-for') || 'x').split(',')[0].trim()
  if (limited(ip)) return Response.json({ ok: false }, { status: 429 })

  const name = clean(body.name, 80)
  const phone = clean(body.phone, 30)
  if (!name || !phone || !body.consent) return Response.json({ ok: false }, { status: 400 })

  const { ZOHO_FORM_XNQSJSDP: xnQsjsdp, ZOHO_FORM_XMIWTLD: xmIwtLD } = process.env
  if (!xnQsjsdp || !xmIwtLD) return Response.json({ ok: false }, { status: 500 })

  const d = new Date(Date.now() - 3 * 3600 * 1000) // America/Fortaleza (UTC-3)
  const today = `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`

  const form = new URLSearchParams({
    xnQsjsdp,
    xmIwtLD,
    actionType: 'TGVhZHM=',
    returnURL: 'https://www.sentinelengenharia.com.br/',
    'Last Name': '(CNPJ não informado)', // o campo Sobrenome é o "CNPJ" no CRM e é obrigatório
    'First Name': name,
    Company: clean(body.company, 100) || 'Não informada',
    Email: clean(body.email, 100),
    Phone: phone,
    Description: clean(body.message, 1500) + `\n\nOrigem: site (${clean(body.service, 60) || 'home'})`,
    'Lead Source': 'Pesquisa de Rede',
    LEADCF2: SERVICES[body.service] || '-None-',
    LEADCF3: 'Outros', // Segmento é obrigatório no formulário
    LEADCF52: today, // Próxima ação em (obrigatório)
  })

  try {
    const res = await fetch(ZOHO_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form,
      redirect: 'manual',
    })
    // o Zoho responde com redirecionamento (3xx) quando aceita
    const ok = res.status >= 200 && res.status < 400
    return Response.json({ ok }, { status: ok ? 200 : 502 })
  } catch {
    return Response.json({ ok: false }, { status: 502 })
  }
}
