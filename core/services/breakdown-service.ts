import { BreakdownSuggestion, Priority } from '@/core/domain/types';

const broadVerbs = ['criar', 'organizar', 'estudar', 'planejar', 'desenvolver', 'pesquisar', 'montar', 'preparar'];

export function suggestBreakdown(input: {
  description: string;
  priority?: Priority | null;
  estimatedMinutes?: number | null;
}): BreakdownSuggestion {
  const text = input.description.trim().toLowerCase();
  const hasBroadVerb = broadVerbs.some((verb) => text.includes(verb));
  const hasMultipleActions = /,| e | depois | para /.test(text);
  const isLong = text.length >= 56;
  const hasHighEstimate = (input.estimatedMinutes ?? 0) >= 60;
  const shouldSuggest = isLong || hasBroadVerb || hasMultipleActions || hasHighEstimate || input.priority === 'high';

  if (!shouldSuggest) {
    return { shouldSuggest: false, reason: null, items: [] };
  }

  return {
    shouldSuggest: true,
    reason: hasHighEstimate ? 'A tarefa parece longa.' : 'A tarefa parece ampla.',
    items: [
      `Definir o resultado esperado de "${input.description.trim()}"`,
      'Separar materiais e informações necessárias',
      'Executar o primeiro passo pequeno',
      'Revisar e marcar o próximo avanço',
    ],
  };
}
