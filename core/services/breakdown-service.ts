import { BreakdownSuggestion, Priority } from '@/core/domain/types';

type BreakdownTemplate = {
  key: string;
  verbs: string[];
  items: string[];
};

const templates: BreakdownTemplate[] = [
  {
    key: 'criar',
    verbs: ['criar', 'montar', 'produzir'],
    items: ['Definir o objetivo', 'Rascunhar a primeira versao', 'Revisar o resultado', 'Finalizar e registrar o proximo passo'],
  },
  {
    key: 'desenvolver',
    verbs: ['desenvolver', 'programar', 'implementar', 'codar'],
    items: ['Definir requisitos', 'Quebrar em partes tecnicas', 'Implementar a primeira parte', 'Testar e ajustar'],
  },
  {
    key: 'estudar',
    verbs: ['estudar', 'aprender', 'revisar'],
    items: ['Separar o material', 'Ler ou assistir a primeira parte', 'Fazer anotacoes curtas', 'Praticar com um exercicio'],
  },
  {
    key: 'organizar',
    verbs: ['organizar', 'arrumar', 'limpar'],
    items: ['Separar o que precisa ser organizado', 'Remover o que nao serve', 'Agrupar por categoria', 'Guardar e revisar o resultado'],
  },
  {
    key: 'planejar',
    verbs: ['planejar', 'preparar', 'estruturar'],
    items: ['Definir o resultado esperado', 'Listar restricoes e recursos', 'Escolher a primeira acao', 'Marcar revisao do plano'],
  },
  {
    key: 'pesquisar',
    verbs: ['pesquisar', 'investigar', 'comparar'],
    items: ['Definir perguntas da pesquisa', 'Separar fontes confiaveis', 'Registrar achados principais', 'Escolher a melhor proxima acao'],
  },
  {
    key: 'campanha',
    verbs: ['campanha', 'lancamento', 'divulgacao'],
    items: ['Definir publico e mensagem', 'Listar canais de divulgacao', 'Criar os materiais principais', 'Agendar publicacao e acompanhamento'],
  },
];

const genericTemplate: BreakdownTemplate = {
  key: 'generico',
  verbs: [],
  items: ['Definir o resultado esperado', 'Separar materiais e informacoes', 'Executar o primeiro passo pequeno', 'Revisar e decidir o proximo passo'],
};

export function suggestBreakdown(input: {
  description: string;
  priority?: Priority | null;
  estimatedMinutes?: number | null;
}): BreakdownSuggestion {
  const text = normalize(input.description);
  const template = findTemplate(text);
  const hasBroadVerb = template.key !== 'generico';
  const hasMultipleActions = /,|;| e | depois | para | com /.test(` ${text} `);
  const isLong = text.length >= 72;
  const hasHighEstimate = (input.estimatedMinutes ?? 0) >= 60;
  const hasHighPriority = input.priority === 'high';

  let score = 0;
  if (isLong) score += 2;
  if (hasBroadVerb) score += 2;
  if (hasMultipleActions) score += 2;
  if (hasHighEstimate) score += 3;
  if (hasHighPriority) score += 1;

  const shouldSuggest = score >= 3;

  if (!shouldSuggest) {
    return { shouldSuggest: false, reason: null, items: [], template: template.key, score };
  }

  const reasons = [
    isLong ? 'descricao longa' : null,
    hasBroadVerb ? `verbo amplo: ${template.key}` : null,
    hasMultipleActions ? 'multiplas acoes' : null,
    hasHighEstimate ? 'tempo estimado alto' : null,
  ].filter(Boolean);

  return {
    shouldSuggest: true,
    reason: `A tarefa parece grande (${reasons.slice(0, 2).join(', ')}).`,
    items: template.items,
    template: template.key,
    score,
  };
}

function findTemplate(text: string) {
  return templates.find((template) => template.verbs.some((verb) => text.includes(verb))) ?? genericTemplate;
}

function normalize(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}
