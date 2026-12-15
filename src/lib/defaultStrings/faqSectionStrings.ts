import { formatBRL, services } from '../catalog';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSectionStrings {
  title: string;
  subtitle: string;
  items: FaqItem[];
}

export const faqSectionStrings: FaqSectionStrings = {
  title: "Perguntas frequentes sobre extintores",
  subtitle: "Tire Suas Dúvidas",
  items: [
    {
      question: "Quanto custa a recarga de extintores em Fortaleza?",
      answer: `A recarga de BC 4 kg custa ${formatBRL(services.find(s => s.id === 4)!.price)}, ABC 4 kg ${formatBRL(services.find(s => s.id === 2)!.price)} e ABC 6 kg ${formatBRL(services.find(s => s.id === 1)!.price)} por extintor. Outras capacidades, peças e deslocamento são confirmados no orçamento pelo WhatsApp. Também há planos com recarga para equipamentos elegíveis.`
    },
    {
      question: "Como agendar a inspeção gratuita?",
      answer: "Fale com a equipe pelo WhatsApp e informe sua cidade, bairro e a quantidade de extintores, se souber. A gratuidade depende da confirmação do local e da agenda."
    },
    {
      question: "Usei meu extintor. A recarga está inclusa no plano?",
      answer: "Sim. Nos planos Essencial e Completo, se o extintor for elegível e você ainda não tiver usado a recarga anual inclusa dele, pode solicitar a recarga após o uso. Essa recarga antecipa a que estava prevista para o fim do plano."
    },
    {
      question: "Vocês atendem extintores em toda a Região Metropolitana de Fortaleza e no Ceará?",
      answer: "Sim. Atendemos Fortaleza e a Região Metropolitana, e também atendemos demandas em outras cidades do Ceará mediante consulta. Basta chamar no WhatsApp informando sua localização."
    },
    {
      question: "Com que frequência preciso fazer a recarga do extintor?",
      answer: "O prazo depende do tipo, do estado do equipamento e das informações da etiqueta e da manutenção anterior. Envie uma foto para a equipe conferir a identificação e orientar o próximo atendimento. Não use um prazo genérico para decidir se o equipamento está apto."
    },
    {
      question: "A recarga tem certificação aceita pelo Corpo de Bombeiros (CBMCE)?",
      answer: "Sim. A recarga é executada por empresa parceira registrada no INMETRO, com a documentação necessária para a vistoria do Corpo de Bombeiros Militar do Ceará."
    },
    {
      question: "Vocês atendem apenas empresas ou também residências e condomínios?",
      answer: "Atendemos residências, condomínios, empresas, igrejas, colégios, faculdades e restaurantes em Fortaleza e no Ceará, com planos adaptados para cada tipo de estabelecimento."
    },
    {
      question: "Como funciona o lembrete de vencimento dos extintores?",
      answer: "Assim que assinamos um plano, cadastramos seus extintores e passamos a monitorar as datas de validade. Você recebe um aviso automático por WhatsApp antes do vencimento, sem precisar controlar isso manualmente."
    }
  ]
};
