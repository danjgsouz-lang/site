// Conteúdo das páginas de serviço. Cada página cobre UM serviço.
// Para criar uma nova página, adicione um objeto aqui: a rota, o sitemap e os
// links internos são gerados a partir desta lista.

export const citiesServed = [
  'Natal',
  'Parnamirim',
  'São Gonçalo do Amarante',
  'Macaíba',
  'Extremoz',
  'Ceará-Mirim',
  'São José de Mipibu',
  'Nísia Floresta',
]

export const servicePages = [
  {
    slug: 'projeto-ppci-avcb-clcb-natal',
    anchor: 'incendio',
    icon: 'flame',
    shortTitle: 'Projeto PPCI, AVCB e CLCB',
    cardSummary:
      'Projeto de prevenção e combate a incêndio e processo no Corpo de Bombeiros do RN para obter o AVCB ou o CLCB.',
    metaTitle: 'Projeto PPCI, AVCB e CLCB em Natal',
    metaDescription:
      'Projeto de prevenção e combate a incêndio (PPCI) e regularização no Corpo de Bombeiros do RN (AVCB/CLCB) em Natal, Parnamirim e Grande Natal. Diagnóstico inicial gratuito.',
    h1: 'Projeto PPCI e regularização AVCB/CLCB em Natal e Grande Natal',
    intro:
      'O PPCI (projeto de prevenção e combate a incêndio) define as medidas de segurança que o imóvel precisa ter, como extintores, sinalização, iluminação de emergência, hidrantes e rotas de saída, conforme a classificação da edificação. Depois da análise e da vistoria do Corpo de Bombeiros Militar do RN (CBMRN), o imóvel recebe o AVCB (Auto de Vistoria do Corpo de Bombeiros) ou, nos casos de baixo risco, o CLCB (Certificado de Licença do Corpo de Bombeiros).',
    whatsappMessage:
      'Olá, vim pelo site e preciso de ajuda com projeto PPCI / AVCB / CLCB. Pode me atender?',
    whoNeedsTitle: 'Quando você precisa deste serviço',
    whoNeeds: [
      'Empresa, comércio ou indústria funcionando sem AVCB ou CLCB válido',
      'Escola, clínica, condomínio residencial ou comercial sem regularização no CBMRN',
      'Imóvel em reforma, ampliação ou mudança de uso',
      'Notificação do Corpo de Bombeiros para regularizar o estabelecimento',
      'Documento exigido para alvará de funcionamento, seguro ou contrato',
    ],
    stepsTitle: 'Como funciona',
    steps: [
      {
        title: 'Diagnóstico inicial gratuito',
        text: 'Levantamos uso, área e ocupação do imóvel e o que já existe de extintores, sinalização e iluminação de emergência.',
      },
      {
        title: 'Enquadramento',
        text: 'Identificamos se o imóvel segue pelo AVCB (análise do projeto e vistoria) ou pelo CLCB (baixo risco) e quais medidas de segurança as normas do CBMRN exigem.',
      },
      {
        title: 'Projeto PPCI',
        text: 'Elaboramos o projeto com plantas e memorial, com ART (Anotação de Responsabilidade Técnica) registrada no CREA-RN.',
      },
      {
        title: 'Processo no CBMRN',
        text: 'Protocolamos, acompanhamos a análise e respondemos às exigências do Corpo de Bombeiros.',
      },
      {
        title: 'Adequação em campo e vistoria',
        text: 'Indicamos o que instalar ou corrigir no imóvel e acompanhamos a vistoria até a emissão do AVCB ou do CLCB.',
      },
    ],
    deliverablesTitle: 'O que você recebe',
    deliverables: [
      'Diagnóstico da situação do imóvel',
      'Projeto PPCI (plantas e memorial) com ART',
      'Protocolo e acompanhamento do processo no CBMRN',
      'Lista objetiva do que adequar em campo',
      'Acompanhamento até a emissão do AVCB ou do CLCB',
    ],
    faq: [
      {
        q: 'Qual a diferença entre AVCB e CLCB?',
        a: 'O AVCB é o documento emitido pelo CBMRN depois da análise do projeto e da vistoria da edificação. O CLCB é o certificado de licença para edificações classificadas como de baixo risco de incêndio e pânico, com um processo mais simples. O enquadramento depende das características do imóvel e é definido no diagnóstico.',
      },
      {
        q: 'O diagnóstico é gratuito mesmo?',
        a: 'Sim. O diagnóstico inicial é gratuito e sem compromisso: avaliamos o imóvel e dizemos o que é exigido e o que falta. O orçamento do projeto e do processo vem depois, com escopo e prazo definidos.',
      },
      {
        q: 'Preciso de AVCB ou de CLCB para funcionar?',
        a: 'Em geral, estabelecimentos precisam estar regularizados no Corpo de Bombeiros para funcionar. Qual documento se aplica depende do risco da edificação. Informe o tipo de atividade e a área do imóvel e dizemos qual é o seu caso.',
      },
      {
        q: 'Quanto tempo leva para sair o AVCB ou o CLCB?',
        a: 'Depende do porte do imóvel, das adequações necessárias e do tempo de análise do CBMRN. No orçamento informamos uma estimativa realista.',
      },
      {
        q: 'Vocês atendem fora de Natal?',
        a: 'Atendemos Natal, Parnamirim e a Grande Natal. Para outras cidades do RN, consulte pelo WhatsApp.',
      },
    ],
  },
  {
    slug: 'inspecao-nr-13-vaso-de-pressao-natal',
    anchor: 'nr13',
    icon: 'clipboard-check',
    shortTitle: 'Inspeção NR-13 de vasos de pressão',
    homeTitle: 'NR-13: vasos de pressão e laudo de compressores',
    cardSummary:
      'Inspeção de vasos de pressão e laudo de compressores de ar conforme a NR-13, com ART. Também fazemos testes de estanqueidade.',
    metaTitle: 'Laudo NR-13 de Compressor e Vaso de Pressão',
    metaDescription:
      'Laudo de compressores de ar e inspeção de vasos de pressão conforme a NR-13, e teste de estanqueidade, em Natal, Parnamirim e Grande Natal. Diagnóstico inicial gratuito.',
    h1: 'Inspeção NR-13 de vasos de pressão e laudo de compressores em Natal e Grande Natal',
    intro:
      'A NR-13 exige que vasos de pressão sejam inspecionados por profissional habilitado e que a documentação do equipamento esteja em dia. Sem isso, a empresa fica sujeita a autuação e o equipamento pode ser interditado. A Sentinel faz a inspeção, emite o laudo e orienta as correções. Isso inclui o laudo de compressores de ar (o reservatório, ou pulmão, é um vaso de pressão), autoclaves, vasos separadores e outros equipamentos enquadrados na norma. Nosso escopo na NR-13 é vaso de pressão.',
    highlightsTitle: 'Mais pedidos pelos clientes',
    highlights: [
      {
        title: 'Laudo de compressores de ar',
        text: 'Inspeção do reservatório (pulmão) do compressor conforme a NR-13, com laudo assinado por engenheiro e ART.',
        whatsappMessage: 'Olá, vim pelo site e preciso de laudo de compressor de ar (reservatório). Pode me atender?',
      },
      {
        title: 'Teste de estanqueidade',
        text: 'Teste de estanqueidade em sistemas de gás de indústrias, condomínios e estabelecimentos comerciais, com laudo e ART.',
        whatsappMessage: 'Olá, vim pelo site e preciso de teste de estanqueidade. Pode me atender?',
      },
    ],
    whatsappMessage:
      'Olá, vim pelo site e preciso de laudo NR-13 (vaso de pressão ou compressor). Pode me atender?',
    whoNeedsTitle: 'Quando você precisa deste serviço',
    whoNeeds: [
      'Indústria, oficina ou comércio com compressor de ar e reservatório (pulmão)',
      'Empresa com autoclave, vaso separador ou outro equipamento que opera sob pressão',
      'Equipamento sem prontuário ou sem registro de segurança',
      'Inspeção periódica vencida ou nunca realizada',
      'Notificação ou fiscalização do trabalho sobre o equipamento',
    ],
    stepsTitle: 'Como funciona',
    steps: [
      {
        title: 'Diagnóstico inicial gratuito',
        text: 'Levantamos os vasos da empresa, os dados de placa e a documentação que já existe.',
      },
      {
        title: 'Inspeção em campo',
        text: 'Fazemos os exames e verificações que a NR-13 prevê para o tipo de inspeção: inicial, periódica ou extraordinária.',
      },
      {
        title: 'Laudo com ART',
        text: 'Emitimos o relatório de inspeção assinado por engenheiro, com ART (Anotação de Responsabilidade Técnica) registrada no CREA-RN e as recomendações técnicas.',
      },
      {
        title: 'Documentação do equipamento',
        text: 'Orientamos a regularização do prontuário e do registro de segurança do vaso.',
      },
      {
        title: 'Próxima inspeção',
        text: 'O relatório indica o prazo da próxima inspeção, para a empresa não perder o vencimento.',
      },
    ],
    deliverablesTitle: 'O que você recebe',
    deliverables: [
      'Relatório de inspeção assinado por engenheiro, com ART',
      'Lista de não conformidades e recomendações',
      'Orientação para regularizar prontuário e registro de segurança',
      'Prazo da próxima inspeção',
    ],
    faq: [
      {
        q: 'Qual a diferença entre inspeção inicial, periódica e extraordinária?',
        a: 'A inicial é feita antes de o vaso entrar em operação. A periódica acontece nos intervalos definidos pela NR-13, conforme o tipo e a categoria do vaso. A extraordinária é feita depois de reparo, alteração relevante ou situação que comprometa a segurança do equipamento.',
      },
      {
        q: 'Meu compressor com reservatório precisa de inspeção?',
        a: 'Na maioria dos casos o reservatório de ar comprimido é um vaso de pressão enquadrado na NR-13. A exigência depende da pressão e do volume. Envie a foto da placa do reservatório pelo WhatsApp e confirmamos o enquadramento.',
      },
      {
        q: 'Vocês fazem laudo de compressor de ar?',
        a: 'Sim. O reservatório (pulmão) do compressor é um vaso de pressão, e a inspeção e o laudo seguem a NR-13, com ART. Envie a foto da placa do reservatório pelo WhatsApp que informamos o enquadramento e o orçamento.',
      },
      {
        q: 'Vocês fazem teste de estanqueidade?',
        a: 'Sim. O teste de estanqueidade verifica se um sistema, como uma rede de gás, mantém a pressão sem vazamentos. Fazemos em sistemas de gás de indústrias, condomínios e estabelecimentos comerciais, com laudo e ART.',
      },
      {
        q: 'Vocês inspecionam caldeiras?',
        a: 'Não. Nosso escopo na NR-13 é vaso de pressão.',
      },
      {
        q: 'O diagnóstico é gratuito mesmo?',
        a: 'Sim. O diagnóstico inicial é gratuito e sem compromisso: identificamos o que está enquadrado e o que falta. O orçamento da inspeção vem depois, com escopo e prazo definidos.',
      },
      {
        q: 'Quem pode assinar o laudo?',
        a: 'O laudo deve ser assinado por profissional habilitado, com ART no CREA. O responsável técnico da Sentinel é engenheiro mecânico com certificação em inspeção NR-13.',
      },
    ],
  },
  {
    slug: 'adequacao-nr-12-natal',
    anchor: 'nr12',
    icon: 'settings',
    shortTitle: 'Adequação NR-12 de máquinas',
    cardSummary:
      'Apreciação de risco, plano de adequação e documentação técnica de máquinas e equipamentos conforme a NR-12.',
    metaTitle: 'Adequação NR-12 de Máquinas em Natal',
    metaDescription:
      'Adequação de máquinas e equipamentos à NR-12 em Natal, Parnamirim e Grande Natal: apreciação de risco, plano de adequação e documentação com ART. Diagnóstico inicial gratuito.',
    h1: 'Adequação NR-12 de máquinas e equipamentos em Natal e Grande Natal',
    intro:
      'A NR-12 define os requisitos de segurança para o projeto, a operação e a manutenção de máquinas e equipamentos. Máquina sem proteção, sem dispositivos de segurança ou sem documentação expõe o trabalhador a acidente grave e a empresa a autuação e interdição. A adequação começa com o inventário e a apreciação de risco e termina com a máquina protegida e a documentação em ordem.',
    whatsappMessage:
      'Olá, vim pelo site e preciso de adequação NR-12 de máquinas. Pode me atender?',
    whoNeedsTitle: 'Quando você precisa deste serviço',
    whoNeeds: [
      'Indústria ou oficina com prensas, serras, tornos, esteiras, misturadores ou máquinas similares',
      'Empresa que comprou máquina usada ou antiga sem proteções',
      'Notificação ou fiscalização do trabalho sobre máquinas',
      'Empresa sem inventário, apreciação de risco ou procedimentos das máquinas',
    ],
    stepsTitle: 'Como funciona',
    steps: [
      {
        title: 'Diagnóstico inicial gratuito',
        text: 'Visitamos a operação, vemos quais máquinas existem e qual o nível de proteção de cada uma.',
      },
      {
        title: 'Inventário e apreciação de risco',
        text: 'Listamos as máquinas e analisamos os perigos de cada uma, com base nas normas técnicas aplicáveis, como a ABNT NBR ISO 12100.',
      },
      {
        title: 'Plano de adequação',
        text: 'Definimos, por máquina, as proteções, os dispositivos de segurança e as intervenções necessárias, priorizadas pelo risco.',
      },
      {
        title: 'Documentação técnica',
        text: 'Emitimos laudo e documentação com ART (Anotação de Responsabilidade Técnica) registrada no CREA-RN e procedimentos de operação e manutenção.',
      },
      {
        title: 'Implantação',
        text: 'Orientamos a implantação das adequações com o seu fornecedor ou a sua equipe de manutenção.',
      },
    ],
    deliverablesTitle: 'O que você recebe',
    deliverables: [
      'Inventário de máquinas e equipamentos',
      'Apreciação de risco por máquina',
      'Plano de adequação priorizado',
      'Laudo e documentação técnica com ART',
      'Orientação sobre a capacitação dos operadores',
    ],
    faq: [
      {
        q: 'A NR-12 vale para qualquer máquina?',
        a: 'A NR-12 se aplica a máquinas e equipamentos de todas as atividades econômicas, com requisitos que variam conforme o tipo e o risco de cada máquina.',
      },
      {
        q: 'O que é apreciação de risco?',
        a: 'É a análise que identifica os perigos de cada máquina e define quais proteções e dispositivos de segurança são necessários. É o ponto de partida da adequação.',
      },
      {
        q: 'O diagnóstico é gratuito mesmo?',
        a: 'Sim. O diagnóstico inicial é gratuito e sem compromisso: avaliamos as máquinas e dizemos o que precisa ser feito. O orçamento da adequação vem depois, com escopo e prazo definidos.',
      },
      {
        q: 'Quanto tempo leva a adequação?',
        a: 'Depende da quantidade e da complexidade das máquinas. No orçamento informamos uma estimativa realista.',
      },
    ],
  },
]

export function getServicePage(slug) {
  return servicePages.find((p) => p.slug === slug)
}
