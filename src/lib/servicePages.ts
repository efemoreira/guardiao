import { formatBRL, PLAN_ELIGIBILITY, services } from './catalog';

// Páginas de serviço indexáveis (SEO). Preços vêm do catálogo vigente; não inventar números aqui.
export type ServicePageKey =
  | '/recarga-de-extintores-fortaleza'
  | '/inspecao-e-manutencao-de-extintores'
  | '/certificado-de-conformidade-cbmce'
  | '/venda-de-extintores-fortaleza'
  | '/extintores-para-condominios-fortaleza';

export interface ServicePageContent {
  h1: string;
  intro: string;
  serviceName: string;
  serviceDescription: string;
  whatsappMessage: string;
  ctaText: string;
  trackingLocation: string;
  priceTitle?: string;
  prices?: { name: string; price: string }[];
  priceNote?: string;
  sections: { title: string; paragraphs?: string[]; items?: string[]; links?: { label: string; href: string }[] }[];
  faq: { q: string; a: string }[];
}

const price = (id: number) => {
  const s = services.find(item => item.id === id);
  if (!s) throw new Error(`Serviço ${id} não existe no catálogo`);
  return { name: s.name, price: s.price === 0 ? 'Grátis' : formatBRL(s.price) };
};

export const servicePages: Record<ServicePageKey, ServicePageContent> = {
  '/extintores-para-condominios-fortaleza': {
    h1: 'Manutenção de extintores para condomínios em Fortaleza',
    intro: 'Síndicos e administradoras podem reunir inspeção, recarga e controle de vencimentos em um único atendimento. A Guardião atende condomínios em Fortaleza e região metropolitana, com serviços avulsos ou planos conforme os equipamentos do imóvel.',
    serviceName: 'Extintores para condomínios',
    serviceDescription: 'Inspeção, gestão de vencimentos e coordenação de recarga de extintores para condomínios em Fortaleza e região metropolitana.',
    whatsappMessage: 'Olá! Sou responsável por um condomínio e quero uma proposta de manutenção de extintores. Cidade/bairro: . Quantidade aproximada: .',
    ctaText: 'Pedir proposta para condomínio',
    trackingLocation: 'seo_condominios',
    sections: [
      {
        title: 'O que enviar para receber a proposta',
        items: [
          'Cidade, bairro e nome do condomínio.',
          'Quantidade de extintores e fotos das etiquetas com tipo e capacidade, se disponíveis.',
          'Datas de vencimento e pendências já identificadas.',
          'Nome do responsável pelo acesso e disponibilidade para a inspeção.',
        ],
      },
      {
        title: 'Do inventário à aprovação do serviço',
        paragraphs: [
          'O atendimento começa pela identificação dos equipamentos: onde estão, tipo, capacidade e vencimento. A inspeção aponta as necessidades de recarga, itens de desgaste e sinalização. A visita gratuita com laudo depende da confirmação do local e da agenda.',
          'Com essas informações, você recebe o escopo para aprovação e pode comparar um serviço pontual com o acompanhamento por plano. A recarga é executada por empresa parceira registrada no INMETRO.',
        ],
      },
      {
        title: 'Serviço avulso ou plano para o condomínio?',
        paragraphs: [
          'O serviço avulso atende quem precisa resolver uma recarga ou uma pendência específica. O plano Vigia organiza lembretes e inclui uma inspeção visual anual, sem recarga. Essencial e Completo incluem duas inspeções por ano e uma recarga anual para cada equipamento elegível.',
          PLAN_ELIGIBILITY,
          'O orçamento confirma a quantidade, as condições de retirada e devolução e os serviços adicionais. Informe as necessidades de cobertura do condomínio durante a manutenção para que a equipe avalie o atendimento.',
        ],
      },
      {
        title: 'Documentos e acompanhamento pelo síndico',
        paragraphs: [
          'Mantenha o inventário e os comprovantes de cada serviço organizados para a administradora e para a troca de gestão. Na recarga, a Guardião coordena a entrega de selo, nota e laudo pelo parceiro executor.',
          'A adequação dos extintores é uma parte da segurança do imóvel. Caso precise de assessoria para o Certificado de Conformidade do CBMCE, informe isso ao solicitar a proposta para avaliar o escopo separadamente.',
        ],
      },
    ],
    faq: [
      { q: 'É preciso contratar um plano para atender o condomínio?', a: 'Não. É possível contratar inspeção, recarga e outros serviços de forma avulsa. O plano é uma opção para acompanhar vencimentos e os serviços previstos no escopo.' },
      { q: 'Qual é o preço para um condomínio?', a: 'Depende da quantidade, tipo e capacidade dos extintores e dos serviços necessários. Envie a relação dos equipamentos ou fotos das etiquetas para receber uma proposta. Os preços avulsos de recarga estão na página de recarga.' },
      { q: 'Atendem administradoras com mais de um condomínio?', a: 'Envie a lista dos imóveis, cidades e quantidades para a equipe avaliar cobertura, agenda e uma proposta para cada necessidade.' },
      { q: 'A recarga do plano inclui extintores de CO₂?', a: PLAN_ELIGIBILITY },
    ],
  },

  '/recarga-de-extintores-fortaleza': {
    h1: 'Recarga de extintores em Fortaleza',
    intro: 'Recarga de extintores ABC, BC, CO2 e água para empresas, condomínios e residências em Fortaleza e região metropolitana. A recarga é feita por empresa parceira registrada no INMETRO e você recebe o comprovante com selo, nota e laudo.',
    serviceName: 'Recarga de extintores',
    serviceDescription: 'Recarga de extintores ABC, BC, CO2 e água em Fortaleza e região metropolitana, executada por empresa parceira registrada no INMETRO.',
    whatsappMessage: 'Olá! Quero orçamento de recarga de extintores em Fortaleza.',
    ctaText: 'Pedir recarga pelo WhatsApp',
    trackingLocation: 'seo_recarga',
    priceTitle: 'Preços de recarga',
    prices: [1, 2, 3, 4, 5, 6, 7].map(price),
    priceNote: 'Valores por extintor. Retirada, devolução, deslocamento e prazo são confirmados no orçamento. Outras capacidades e Classe K têm orçamento específico.',
    sections: [
      {
        title: 'Como funciona a recarga',
        items: [
          'Você chama no WhatsApp e informa a quantidade e o tipo dos extintores (ABC, BC, CO2 ou água).',
          'Combinamos a retirada e a devolução dos equipamentos no seu endereço.',
          'A recarga é feita por empresa parceira registrada no INMETRO.',
          'O extintor volta com selo, nota e laudo, pronto para fiscalização.',
        ],
      },
      {
        title: 'Quando recarregar o extintor',
        paragraphs: [
          'O extintor precisa de recarga quando a validade da carga indicada na etiqueta vence, quando o ponteiro do manômetro sai da faixa verde, depois de qualquer uso (mesmo parcial) ou quando o lacre está rompido.',
          'Se não souber em que situação estão seus extintores, peça a inspeção gratuita: avaliamos os equipamentos e entregamos um laudo dizendo o que precisa de recarga.',
        ],
      },
      {
        title: 'Atendimento no seu endereço em Fortaleza e região',
        paragraphs: [
          'Informe cidade, bairro, quantidade e uma foto da etiqueta pelo WhatsApp. A equipe confirma a cobertura e combina a retirada e a devolução. Atendemos também demandas em Caucaia, Maracanaú, Eusébio, Aquiraz e Pacatuba mediante consulta.',
          'Antes de autorizar, confirme o valor total, o prazo, eventuais peças e as condições de retirada. Se você precisa manter a cobertura do imóvel durante o serviço, informe isso ao solicitar o orçamento.',
        ],
      },
      {
        title: 'Recarga inclusa nos planos',
        paragraphs: [
          `Nos planos Essencial e Completo, 1 recarga por ano já está inclusa, junto com 2 inspeções e o controle de vencimentos. ${PLAN_ELIGIBILITY}`,
        ],
      },
    ],
    faq: [
      { q: 'Quanto custa a recarga de extintor em Fortaleza?', a: `A recarga do extintor ABC de 4 kg custa ${formatBRL(100)} e a do ABC de 6 kg custa ${formatBRL(120)}. BC sai a partir de ${formatBRL(70)}, CO2 a partir de ${formatBRL(130)} e água 10 L por ${formatBRL(85)}.` },
      { q: 'Vocês retiram e devolvem os extintores?', a: 'A retirada e a devolução são combinadas no orçamento conforme cidade, bairro, quantidade e agenda. Envie o endereço e confirme prazo e deslocamento antes de contratar.' },
      { q: 'A recarga tem certificação?', a: 'Sim. A recarga é feita por empresa parceira registrada no INMETRO e o extintor volta com selo, nota e laudo.' },
      { q: 'Vocês atendem fora de Fortaleza?', a: 'Atendemos Fortaleza e a região metropolitana, como Caucaia, Maracanaú, Eusébio, Aquiraz e Pacatuba. Consulte pelo WhatsApp.' },
      { q: 'Preciso saber o tipo do extintor antes de pedir?', a: 'Não. Pode mandar uma foto da etiqueta pelo WhatsApp ou pedir a inspeção gratuita para identificarmos tipo, capacidade e validade.' },
    ],
  },
  '/inspecao-e-manutencao-de-extintores': {
    h1: 'Inspeção e manutenção de extintores em Fortaleza',
    intro: 'Inspeção gratuita com laudo para saber quais extintores estão vencidos, descarregados ou com peças danificadas. Depois, você decide o que fazer: recarga, troca de itens ou um plano de manutenção com controle de vencimentos.',
    serviceName: 'Inspeção e manutenção de extintores',
    serviceDescription: 'Inspeção de extintores com laudo e manutenção (recarga, troca de placa, lacre, suporte e mangote) em Fortaleza e região metropolitana.',
    whatsappMessage: 'Olá! Quero agendar a inspeção gratuita dos meus extintores.',
    ctaText: 'Agendar inspeção gratuita',
    trackingLocation: 'seo_inspecao',
    priceTitle: 'Serviços e preços',
    prices: [8, 9, 10].map(price),
    priceNote: 'A inspeção gratuita está sujeita à disponibilidade de agenda. Confirme pelo WhatsApp.',
    sections: [
      {
        title: 'O que verificamos na inspeção',
        items: [
          'Validade da carga e do equipamento na etiqueta',
          'Pressão no manômetro',
          'Lacre, pino de segurança, mangueira e mangote',
          'Suporte, altura de instalação e placa de sinalização',
          'Acesso livre ao extintor e demarcação de solo',
        ],
      },
      {
        title: 'Orçamento de manutenção por equipamento',
        paragraphs: [
          'Para cada extintor, registramos tipo, capacidade, localização e a necessidade identificada. Assim, o orçamento separa recarga, substituição de itens e eventual compra de equipamento novo para você aprovar o escopo.',
          'Envie quantidade, cidade, bairro e fotos das etiquetas. A inspeção gratuita com laudo depende da confirmação do local e da disponibilidade de agenda.',
        ],
      },
      {
        title: 'Manutenção depois da inspeção',
        paragraphs: [
          'O laudo lista o que precisa ser feito em cada extintor. Você pode contratar só o que precisa, como recarga ou placa de sinalização, ou escolher um plano com inspeção semestral, recarga anual inclusa e lembretes de vencimento.',
        ],
      },
    ],
    faq: [
      { q: 'A inspeção é mesmo gratuita?', a: 'Sim. A inspeção técnica com laudo não tem custo e não obriga a contratar nada. Ela depende da disponibilidade de agenda.' },
      { q: 'De quanto em quanto tempo o extintor deve ser inspecionado?', a: 'O ideal é verificar os extintores periodicamente e sempre antes do vencimento da carga. Nos planos Essencial e Completo fazemos 2 inspeções por ano.' },
      { q: 'O que acontece se o extintor estiver vencido?', a: 'Ele precisa de recarga antes de voltar ao uso. Extintor vencido pode gerar problema em vistoria do Corpo de Bombeiros.' },
    ],
  },
  '/certificado-de-conformidade-cbmce': {
    h1: 'Extintores para o Certificado de Conformidade do CBMCE',
    intro: 'Vai passar pela vistoria do Corpo de Bombeiros do Ceará (CBMCE)? Deixamos os extintores, a sinalização e a demarcação de solo em ordem e oferecemos assessoria para o Certificado de Conformidade.',
    serviceName: 'Assessoria de Certificado de Conformidade (CBMCE)',
    serviceDescription: 'Adequação de extintores, sinalização e demarcação de solo e assessoria para o Certificado de Conformidade do Corpo de Bombeiros Militar do Ceará.',
    whatsappMessage: 'Olá! Preciso deixar os extintores em ordem para o Certificado de Conformidade do CBMCE.',
    ctaText: 'Falar sobre o CBMCE no WhatsApp',
    trackingLocation: 'seo_cbmce',
    priceTitle: 'Serviços para a vistoria',
    prices: [11, 8, 9, 10, 1].map(price),
    priceNote: 'A assessoria não substitui o projeto de combate a incêndio quando ele é exigido. Consulte o seu caso.',
    sections: [
      {
        title: 'O que costuma reprovar na vistoria',
        items: [
          'Extintor com carga vencida ou sem pressão',
          'Lacre rompido ou etiqueta ilegível',
          'Falta de placa de sinalização sobre o extintor',
          'Falta de demarcação de solo ou acesso obstruído',
          'Quantidade ou tipo de extintor diferente do exigido para o local',
        ],
      },
      {
        title: 'Como ajudamos',
        paragraphs: [
          'Começamos com a inspeção gratuita para listar o que falta. Depois fazemos a recarga, instalamos placas e demarcação e orientamos sobre a documentação do Certificado de Conformidade. No plano Completo, o guia de regularização junto ao CBMCE já está incluso.',
        ],
      },
      {
        title: 'O que informar ao pedir assessoria',
        items: [
          'Cidade, endereço e tipo de uso do imóvel: condomínio, comércio, empresa ou outro.',
          'Se é uma primeira solicitação ou renovação e se já existe certificado anterior.',
          'Se há projeto ou relatório de vistoria com pendências para a equipe analisar.',
          'Quantidade de extintores, fotos das etiquetas e a necessidade de recarga ou sinalização.',
        ],
      },
      {
        title: 'Assessoria da Guardião e emissão pelo CBMCE',
        paragraphs: [
          'A Guardião presta assessoria de organização e acompanhamento e coordena os serviços de extintores contratados. A emissão do documento cabe ao CBMCE conforme o procedimento aplicável. A contratação não garante aprovação e não substitui projeto ou outros serviços técnicos exigidos para o imóvel.',
          'O enquadramento e os procedimentos devem ser confirmados nos canais oficiais. Consulte as orientações do Corpo de Bombeiros antes de iniciar uma solicitação.',
        ],
        links: [
          { label: 'Orientações oficiais do CBMCE sobre o Certificado de Conformidade', href: 'https://www.ce.gov.br/bombeiros/2023/03/15/o-que-e-o-certificado-de-conformidade-do-corpo-de-bombeiros-e-como-obte-lo/' },
        ],
      },
    ],
    faq: [
      { q: 'A Guardião emite o certificado do Corpo de Bombeiros?', a: 'Não. A Guardião presta assessoria e coordena a adequação dos extintores. O documento é emitido no âmbito do CBMCE, conforme o procedimento aplicável ao imóvel. Contratar a assessoria não garante aprovação.' },
      { q: 'O que é o Certificado de Conformidade do CBMCE?', a: 'É o documento emitido pelo Corpo de Bombeiros Militar do Ceará que atesta que o imóvel atende às exigências de segurança contra incêndio.' },
      { q: 'Quanto custa a assessoria?', a: `A assessoria de Certificado de Conformidade custa ${formatBRL(390)}. Recarga, placas e demarcação são cobradas à parte, conforme a necessidade.` },
      { q: 'Vocês atendem condomínios e empresas?', a: 'Sim. Atendemos condomínios, empresas, comércios e residências em Fortaleza e região metropolitana.' },
    ],
  },
  '/venda-de-extintores-fortaleza': {
    h1: 'Venda de extintores em Fortaleza',
    intro: 'Compre extintores novos para empresa, condomínio, comércio ou residência em Fortaleza e região metropolitana. Você diz o tipo de imóvel e a quantidade, e a equipe orienta sobre o tipo e a capacidade certos antes do orçamento.',
    serviceName: 'Venda de extintores',
    serviceDescription: 'Venda de extintores novos (ABC, BC, CO2 e água) com orientação sobre tipo e capacidade em Fortaleza e região metropolitana.',
    whatsappMessage: 'Olá! Quero um orçamento para comprar extintores novos em Fortaleza.',
    ctaText: 'Pedir orçamento pelo WhatsApp',
    trackingLocation: 'seo_venda',
    sections: [
      {
        title: 'Qual extintor escolher',
        items: [
          'ABC (pó químico): serve para madeira, papel e tecido (classe A), líquidos inflamáveis (classe B) e equipamentos elétricos energizados (classe C). É o mais usado em comércios, escritórios e condomínios.',
          'BC (pó químico): atende líquidos inflamáveis e equipamentos elétricos. Não é indicado para fogo em madeira ou papel.',
          'CO2 (gás carbônico): não deixa resíduo e é indicado para equipamentos elétricos e eletrônicos, como salas de servidores e quadros de energia.',
          'Água: atende apenas classe A (madeira, papel, tecido). Não use em líquidos inflamáveis nem em equipamentos elétricos ligados.',
        ],
      },
      {
        title: 'Quantos extintores e de qual capacidade',
        paragraphs: [
          'A quantidade, o tipo e a capacidade dependem da ocupação do imóvel, da área e do risco do local, e as exigências são definidas pelas normas e pelo Corpo de Bombeiros. Por isso, o orçamento começa por uma conversa rápida: tipo de imóvel, metragem aproximada e quantos equipamentos você já tem.',
          'Se já tiver extintores, vale pedir a inspeção gratuita antes de comprar: alguns só precisam de recarga, o que costuma custar menos que um equipamento novo.',
        ],
      },
      {
        title: 'Antes de comprar, confira',
        items: [
          'Selo de conformidade do INMETRO no corpo do extintor',
          'Tipo e capacidade compatíveis com o risco do local',
          'Manômetro na faixa verde e lacre intacto',
          'Placa de sinalização e suporte na altura correta (a Guardião também instala placas e faz a demarcação de solo)',
        ],
      },
    ],
    faq: [
      { q: 'Quanto custa um extintor novo?', a: 'O valor depende do tipo (ABC, BC, CO2 ou água), da capacidade e da quantidade. Mande essas informações pelo WhatsApp e a equipe passa o orçamento.' },
      { q: 'Qual extintor é o mais indicado para empresa ou comércio?', a: 'Em geral, o ABC atende bem a maioria dos ambientes. Locais com muitos equipamentos eletrônicos podem pedir CO2, e cozinhas industriais têm exigências próprias (classe K). A equipe confirma o melhor para o seu caso.' },
      { q: 'Preciso saber a quantidade antes de pedir?', a: 'Não. Informe o tipo de imóvel e uma metragem aproximada, ou peça a inspeção gratuita para avaliar o local.' },
      { q: 'Vocês fazem a recarga depois que o extintor vence?', a: 'Sim. A recarga é feita por empresa parceira registrada no INMETRO, e os planos Essencial e Completo incluem 1 recarga por ano com controle de vencimentos.' },
    ],
  },
};
