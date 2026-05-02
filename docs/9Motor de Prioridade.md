# 9Motor de Prioridade

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 09 — Motor de Prioridade

## Objetivo deste documento

Este documento define como o motor de prioridade do aplicativo deve funcionar.

O motor de prioridade será responsável por montar a fila de foco e recomendar qual tarefa o usuário deve concluir primeiro.

Este documento servirá como base para:

- Tela Foco;

- priorityEngine.ts;

- taskScoring.ts;

- Testes automatizados;

- Mensagens do avatar companion;

- Analytics de uso da fila de prioridade.

# 1. Objetivo do motor de prioridade

O motor de prioridade deve responder à pergunta:

Qual tarefa faz mais sentido o usuário concluir agora?

Ele deve considerar fatores objetivos e simples, sem depender de IA ou internet no MVP.

# 2. Princípios do motor

## 2.1 Local-first

O cálculo deve rodar localmente no dispositivo.

O motor não deve depender de:

- Backend;

- Internet;

- IA externa;

- Conta de usuário;

- Serviços pagos.

## 2.2 Explicável

O usuário deve entender por que uma tarefa foi recomendada.

O motor não deve apenas ordenar tarefas; ele também deve retornar motivos.

Exemplos:

- “Está atrasada”;

- “É para hoje”;

- “Tem prioridade alta”;

- “É rápida”;

- “É uma recorrência de hoje”.

## 2.3 Simples no MVP

A primeira versão deve usar regras claras e previsíveis.

Não usar:

- Machine learning;

- IA online;

- Histórico comportamental complexo;

- Calendário externo;

- Localização;

- Dados sensíveis.

## 2.4 Ajustável no futuro

Mesmo que os pesos sejam fixos no MVP, a arquitetura deve permitir configurar pesos no futuro.

# 3. Onde o motor será usado

O motor será usado principalmente em:

- Tela Foco;

- Seção de recomendação na tela Hoje;

- Mensagens do avatar companion;

- Ordenação de tarefas prioritárias;

- Futuras estatísticas de produtividade.

# 4. Entrada do motor

O motor recebe uma lista de tarefas elegíveis com seus dados necessários.

## Tipo conceitual de entrada

type PriorityTaskInput = {

id: string;

listId: string;

groupId?: string | null;

description: string;

completed: boolean;

archivedAt?: string | null;

deletedAt?: string | null;

createdAt: string;

updatedAt: string;

specificDate?: string | null;

listDefaultDate?: string | null;

effectiveDate?: string | null;

priority?: "low" | "medium" | "high" | null;

estimatedMinutes?: number | null;

isRecurring?: boolean;

recurrenceNextOccurrenceAt?: string | null;

recurrenceInstanceDate?: string | null;

wasSkippedInSession?: boolean;

};

# 5. Saída do motor

O motor deve retornar a fila ordenada e explicada.

## Tipo conceitual de saída

type PriorityQueueItem = {

taskId: string;

score: number;

position: number;

reasons: PriorityReason[];

};

type PriorityReason = {

code: string;

label: string;

points: number;

};

type PriorityQueueResult = {

recommendedTask: PriorityQueueItem | null;

items: PriorityQueueItem[];

generatedAt: string;

};

# 6. Tarefas elegíveis

Uma tarefa pode entrar na fila de prioridade se:

- Está pendente;

- Não está excluída;

- Não está arquivada;

- Pertence a uma lista ativa;

- Não foi pulada temporariamente na sessão atual;

- É uma tarefa comum pendente ou uma ocorrência recorrente relevante.

# 7. Tarefas não elegíveis

Não entram na fila:

- Tarefas concluídas;

- Tarefas excluídas;

- Tarefas arquivadas;

- Tarefas de listas excluídas;

- Tarefas de listas arquivadas;

- Tarefas puladas na sessão, se a regra estiver ativa;

- Tarefas futuras muito distantes, caso essa regra seja ativada no futuro.

No MVP, tarefas futuras ainda podem entrar na fila, mas com pontuação menor.

# 8. Data efetiva

Antes do cálculo, o motor deve conhecer a data efetiva da tarefa.

Fórmula:

effectiveDate = task.specificDate ?? task.listDefaultDate

Regras:

- Se a tarefa tem data própria, usar specificDate;

- Se não tem data própria, usar data padrão da lista;

- Se nenhuma existir, a tarefa fica sem data;

- A comparação deve considerar o dia local do dispositivo.

# 9. Pontuação geral

A pontuação final será a soma de critérios.

Fórmula geral:

score = dateScore

+ manualPriorityScore

+ estimatedTimeScore

+ ageScore

+ recurrenceScore

+ groupScore

+ skipPenalty

No MVP, groupScore e skipPenalty podem ser simples ou opcionais.

# 10. Pesos iniciais do MVP

## 10.1 Pontuação por data

| Situação | Pontos | Motivo |
| --- | --- | --- |
| Tarefa atrasada | +100 | Está atrasada |
| Tarefa para hoje | +80 | É para hoje |
| Tarefa para amanhã | +50 | É para amanhã |
| Tarefa nos próximos 7 dias | +30 | Está próxima |
| Tarefa futura distante | +10 | Tem data futura |
| Tarefa sem data | +5 | Sem data definida |

## 10.2 Pontuação por prioridade manual

| Prioridade | Pontos | Motivo |
| --- | --- | --- |
| Alta | +30 | Prioridade alta |
| Média | +15 | Prioridade média |
| Baixa | +5 | Prioridade baixa |
| Nenhuma | 0 | Sem prioridade definida |

## 10.3 Pontuação por tempo estimado

A ideia é valorizar tarefas rápidas, pois elas ajudam o usuário a destravar.

| Tempo estimado | Pontos | Motivo |
| --- | --- | --- |
| Até 5 minutos | +20 | Tarefa rápida |
| Até 15 minutos | +15 | Curta duração |
| Até 30 minutos | +10 | Duração moderada |
| Até 60 minutos | +5 | Duração razoável |
| Mais de 60 minutos | -10 | Tarefa longa |
| Sem estimativa | 0 | Sem tempo estimado |

## 10.4 Pontuação por idade da tarefa

A idade da tarefa evita que tarefas antigas fiquem esquecidas.

| Idade | Pontos | Motivo |
| --- | --- | --- |
| Criada há 0–6 dias | 0 | Recente |
| Criada há 7–13 dias | +10 | Pendente há alguns dias |
| Criada há 14–29 dias | +20 | Pendente há bastante tempo |
| Criada há 30+ dias | +30 | Muito antiga |

## 10.5 Pontuação por recorrência

| Situação | Pontos | Motivo |
| --- | --- | --- |
| Recorrência atrasada | +40 | Recorrência atrasada |
| Recorrência para hoje | +25 | Recorrência de hoje |
| Recorrência futura | 0 | Recorrência futura |
| Não recorrente | 0 | Não recorrente |

## 10.6 Pontuação por grupo

No MVP, a pontuação de grupo deve ser simples.

| Situação | Pontos | Motivo |
| --- | --- | --- |
| Primeira tarefa pendente de um grupo | +10 | Próximo passo de um grupo |
| Outra tarefa de grupo | 0 | Parte de grupo |
| Sem grupo | 0 | Sem grupo |

Se a implementação ficar complexa, groupScore pode ficar para pós-MVP.

## 10.7 Penalidade por pular tarefa

No MVP, pular uma tarefa pode remover temporariamente da sessão.

Alternativa simples:

| Situação | Pontos | Motivo |
| --- | --- | --- |
| Pulada na sessão | -999 | Pulada temporariamente |
| Não pulada | 0 | Normal |

Outra opção:

- Remover a tarefa da lista antes de calcular.

Recomendação inicial:

Remover tarefa pulada da fila durante a sessão atual.

# 11. Exemplo de cálculo 1

Tarefa:

Descrição: Revisar tela inicial

Data efetiva: hoje

Prioridade: alta

Tempo estimado: 15 minutos

Criada há 3 dias

Recorrente: não

Cálculo:

Hoje: +80

Prioridade alta: +30

Até 15 minutos: +15

Idade 0–6 dias: +0

Recorrência: +0

Total: 125

Motivos exibidos:

- É para hoje;

- Prioridade alta;

- Curta duração.

# 12. Exemplo de cálculo 2

Tarefa:

Descrição: Organizar documentos antigos

Data efetiva: atrasada

Prioridade: média

Tempo estimado: 90 minutos

Criada há 20 dias

Recorrente: não

Cálculo:

Atrasada: +100

Prioridade média: +15

Mais de 60 minutos: -10

Idade 14–29 dias: +20

Recorrência: +0

Total: 125

Motivos exibidos:

- Está atrasada;

- Prioridade média;

- Tarefa longa;

- Pendente há bastante tempo.

# 13. Exemplo de cálculo 3

Tarefa:

Descrição: Beber água

Data efetiva: hoje

Prioridade: baixa

Tempo estimado: 5 minutos

Recorrente: sim, hoje

Criada há 1 dia

Cálculo:

Hoje: +80

Prioridade baixa: +5

Até 5 minutos: +20

Recorrência de hoje: +25

Idade: +0

Total: 130

Motivos exibidos:

- É para hoje;

- Tarefa rápida;

- Recorrência de hoje.

# 14. Exemplo de cálculo 4

Tarefa:

Descrição: Ideia solta para melhorar o app

Data efetiva: sem data

Prioridade: nenhuma

Tempo estimado: sem estimativa

Criada há 40 dias

Recorrente: não

Cálculo:

Sem data: +5

Sem prioridade: +0

Sem estimativa: +0

Muito antiga: +30

Recorrência: +0

Total: 35

Motivos exibidos:

- Sem data definida;

- Muito antiga.

# 15. Critérios de desempate

Se duas tarefas tiverem a mesma pontuação, usar critérios de desempate nesta ordem:

- Tarefa atrasada vem antes;

- Tarefa para hoje vem antes;

- Maior prioridade manual vem antes;

- Menor tempo estimado vem antes;

- Tarefa mais antiga vem antes;

- Ordem manual, se existir;

- Ordem alfabética da descrição, apenas como último recurso local.

Observação:

A descrição não deve ser enviada para analytics, mas pode ser usada localmente para ordenação.

# 16. Motivos da recomendação

Cada critério pode gerar um motivo.

## Códigos de motivos

OVERDUE

TODAY

TOMORROW

UPCOMING

FUTURE

NO_DATE

HIGH_PRIORITY

MEDIUM_PRIORITY

LOW_PRIORITY

QUICK_TASK

SHORT_TASK

MODERATE_TASK

LONG_TASK

OLD_TASK

VERY_OLD_TASK

RECURRING_OVERDUE

RECURRING_TODAY

GROUP_NEXT_STEP

## Exemplo de saída

[

{

code: "TODAY",

label: "É para hoje",

points: 80,

},

{

code: "HIGH_PRIORITY",

label: "Prioridade alta",

points: 30,

},

{

code: "SHORT_TASK",

label: "Curta duração",

points: 15,

},

]

# 17. Limite de motivos exibidos

Para não poluir a interface, a tela Foco deve exibir no máximo 3 motivos principais por tarefa.

Regras:

- Ordenar motivos por maior pontuação absoluta;

- Exibir os 3 mais relevantes;

- Motivos negativos podem aparecer se forem importantes, como “Tarefa longa”.

# 18. Configuração de pesos

No MVP, os pesos podem ser fixos.

Estrutura sugerida para permitir evolução:

type PriorityWeights = {

overdue: number;

today: number;

tomorrow: number;

upcoming: number;

future: number;

noDate: number;

highPriority: number;

mediumPriority: number;

lowPriority: number;

quickTask: number;

shortTask: number;

moderateTask: number;

longTaskPenalty: number;

oldTask: number;

veryOldTask: number;

recurringOverdue: number;

recurringToday: number;

groupNextStep: number;

};

No futuro, esses pesos poderão ser configuráveis.

# 19. Configuração padrão do MVP

export const DEFAULT_PRIORITY_WEIGHTS = {

overdue: 100,

today: 80,

tomorrow: 50,

upcoming: 30,

future: 10,

noDate: 5,

highPriority: 30,

mediumPriority: 15,

lowPriority: 5,

quickTask: 20,

shortTask: 15,

moderateTask: 10,

reasonableTask: 5,

longTaskPenalty: -10,

oldTask: 10,

olderTask: 20,

veryOldTask: 30,

recurringOverdue: 40,

recurringToday: 25,

groupNextStep: 10,

};

# 20. Estrutura técnica do módulo

Caminho recomendado:

src/intelligence/priority/

priorityEngine.ts

taskScoring.ts

priorityReasons.ts

priorityTypes.ts

priorityConfig.ts

priorityDateUtils.ts

## 20.1 priorityTypes.ts

Responsável por tipos:

- PriorityTaskInput;

- PriorityQueueItem;

- PriorityQueueResult;

- PriorityReason;

- PriorityWeights.

## 20.2 priorityConfig.ts

Responsável por:

- Pesos padrão;

- Configurações futuras;

- Limites de exibição.

## 20.3 priorityDateUtils.ts

Responsável por:

- Comparar se data é hoje;

- Verificar se está atrasada;

- Verificar se é amanhã;

- Verificar se está nos próximos 7 dias;

- Calcular idade da tarefa.

## 20.4 taskScoring.ts

Responsável por:

- Calcular dateScore;

- Calcular manualPriorityScore;

- Calcular estimatedTimeScore;

- Calcular ageScore;

- Calcular recurrenceScore;

- Calcular groupScore;

- Retornar score e motivos.

## 20.5 priorityReasons.ts

Responsável por:

- Padronizar códigos de motivos;

- Padronizar labels;

- Ordenar motivos;

- Limitar motivos exibidos.

## 20.6 priorityEngine.ts

Responsável por:

- Filtrar tarefas elegíveis;

- Calcular score de cada tarefa;

- Ordenar por score;

- Aplicar desempates;

- Retornar resultado final.

# 21. Fluxo do motor

focusService.getFocusQueue

→ taskRepository.findPendingTasksWithLists

→ priorityEngine.buildQueue

→ filterEligibleTasks

→ calculateTaskScore para cada tarefa

→ sortByScoreAndTieBreakers

→ limitReasons

→ return PriorityQueueResult

# 22. Pseudocódigo

export function buildPriorityQueue(

tasks: PriorityTaskInput[],

options: BuildPriorityQueueOptions

): PriorityQueueResult {

const today = options.today ?? new Date();

const weights = options.weights ?? DEFAULT_PRIORITY_WEIGHTS;

const eligibleTasks = tasks.filter(isTaskEligible);

const items = eligibleTasks.map((task) => {

const scoring = calculateTaskScore(task, today, weights);

return {

taskId: task.id,

score: scoring.score,

reasons: limitReasons(scoring.reasons),

};

});

const sortedItems = sortPriorityItems(items, tasks, today);

return {

recommendedTask: sortedItems[0] ?? null,

items: sortedItems.map((item, index) => ({

...item,

position: index + 1,

})),

generatedAt: new Date().toISOString(),

};

}

# 23. Interface com focusService

O motor não deve buscar dados diretamente no SQLite.

Quem busca dados é o service ou repository.

Fluxo:

focusService

→ taskRepository

→ priorityEngine

O motor deve receber dados prontos.

# 24. Interface com o avatar

O avatar pode usar a recomendação para gerar mensagens.

Exemplos:

## Se a primeira tarefa está atrasada

“Essa tarefa está atrasada. Vamos resolver ela primeiro?”

## Se a primeira tarefa é rápida

“Essa parece rápida. Boa para começar.”

## Se não há tarefas

“Tudo limpo por enquanto.”

Regra:

O avatar não deve revelar conteúdo privado em analytics. A mensagem pode usar contexto local, mas não enviar o texto da tarefa.

# 25. Interface com analytics

Eventos possíveis:

- focus_view_opened;

- priority_queue_generated;

- recommended_task_completed;

- recommended_task_skipped;

- priority_reason_shown.

Payload permitido:

{

queueSize: 8,

topReason: "TODAY",

topScoreRange: "100_150"

}

Payload proibido:

{

taskDescription: "Pagar consulta médica"

}

# 26. Faixas de score para analytics

Para evitar envio de dados detalhados desnecessários, usar faixas.

0_49

50_99

100_149

150_plus

# 27. Casos especiais

## 27.1 Nenhuma tarefa elegível

Se não houver tarefas elegíveis:

- recommendedTask deve ser null;

- items deve ser lista vazia;

- Tela Foco deve mostrar empty state;

- Avatar pode dizer que não há tarefas pendentes.

## 27.2 Tarefa sem data, sem prioridade e sem estimativa

Ela ainda pode entrar na fila com baixa pontuação.

Isso evita que tarefas sem metadados desapareçam.

## 27.3 Muitas tarefas atrasadas

Se houver muitas tarefas atrasadas, a fila deve priorizar dentro das atrasadas por:

- Prioridade manual;

- Menor tempo estimado;

- Maior idade;

- Ordem manual, se existir.

## 27.4 Tarefa longa e atrasada

Uma tarefa longa atrasada ainda pode ficar alta na fila por causa do atraso.

A penalidade por ser longa não deve impedir que pendências importantes apareçam.

## 27.5 Tarefas recorrentes

Tarefa recorrente de hoje deve receber bônus de recorrência.

Tarefa recorrente atrasada deve receber bônus maior.

# 28. Casos de teste

## Teste 1 — Tarefa de hoje vence tarefa sem data

Entrada:

- Tarefa A: hoje, sem prioridade;

- Tarefa B: sem data, prioridade baixa.

Resultado esperado:

- Tarefa A vem antes.

## Teste 2 — Tarefa atrasada vence tarefa de hoje

Entrada:

- Tarefa A: atrasada;

- Tarefa B: hoje.

Resultado esperado:

- Tarefa A vem antes.

## Teste 3 — Tarefa concluída não entra

Entrada:

- Tarefa A: hoje, concluída;

- Tarefa B: hoje, pendente.

Resultado esperado:

- Apenas Tarefa B aparece.

## Teste 4 — Prioridade alta influencia ordenação

Entrada:

- Tarefa A: hoje, prioridade baixa;

- Tarefa B: hoje, prioridade alta.

Resultado esperado:

- Tarefa B vem antes.

## Teste 5 — Tarefa rápida pode vencer tarefa longa com mesma data

Entrada:

- Tarefa A: hoje, 5 min;

- Tarefa B: hoje, 90 min.

Resultado esperado:

- Tarefa A vem antes, se demais critérios forem iguais.

## Teste 6 — Tarefa antiga ganha pontos

Entrada:

- Tarefa A: sem data, criada hoje;

- Tarefa B: sem data, criada há 30 dias.

Resultado esperado:

- Tarefa B vem antes.

## Teste 7 — Recorrência de hoje ganha bônus

Entrada:

- Tarefa A: hoje, não recorrente;

- Tarefa B: hoje, recorrente de hoje.

Resultado esperado:

- Tarefa B pode vir antes se demais critérios forem semelhantes.

## Teste 8 — Tarefa excluída não entra

Entrada:

- Tarefa A: hoje, deletedAt preenchido;

- Tarefa B: hoje, deletedAt nulo.

Resultado esperado:

- Apenas Tarefa B aparece.

## Teste 9 — Desempate por prioridade manual

Entrada:

- Duas tarefas com mesmo score base;

- Uma com prioridade alta;

- Outra com prioridade média.

Resultado esperado:

- Prioridade alta vem antes.

## Teste 10 — Nenhuma tarefa elegível

Entrada:

- Lista vazia;

- Ou todas as tarefas concluídas.

Resultado esperado:

- recommendedTask = null;

- items = [].

# 29. Regras para interface da Tela Foco

A Tela Foco deve mostrar:

- Tarefa recomendada;

- Motivos principais;

- Ação de concluir;

- Ação de pular;

- Lista das próximas tarefas.

## Empty state

Quando não houver tarefas:

Nenhuma tarefa pendente agora.

Mensagem alternativa com avatar:

Tudo limpo por enquanto. Você pode criar uma nova tarefa ou revisar suas listas.

# 30. Regras de segurança e privacidade

O motor pode usar dados privados localmente, como descrição da tarefa, apenas para ordenação ou exibição local.

Mas não pode enviar para analytics:

- Descrição;

- Nome da lista;

- Nome da tag;

- Observação;

- Conteúdo de tarefa.

# 31. Evoluções futuras

## Pós-MVP

- Pesos configuráveis;

- Modo “tarefas rápidas”;

- Modo “resolver atrasadas”;

- Modo “planejamento leve”;

- Histórico de tarefas puladas;

- Ajuste de prioridade com base em uso.

## Futuro

- IA para priorização;

- Sugestões baseadas em rotina;

- Integração com calendário;

- Ajuste automático por horário do dia;

- Perfil de energia do usuário;

- Aprendizado local;

- Recomendações personalizadas.

# 32. Critérios de pronto do motor

O motor de prioridade estará pronto quando:

- Filtrar tarefas elegíveis corretamente;

- Remover concluídas, excluídas e arquivadas;

- Calcular score por data;

- Calcular score por prioridade manual;

- Calcular score por tempo estimado;

- Calcular score por idade;

- Calcular bônus de recorrência;

- Ordenar tarefas corretamente;

- Retornar motivos explicáveis;

- Retornar tarefa recomendada;

- Lidar com lista vazia;

- Possuir testes dos casos principais;

- Integrar com a Tela Foco;

- Integrar com o avatar;

- Não enviar conteúdo privado para analytics.

# 33. Próximo documento

O próximo documento recomendado é:

10-motor-de-quebra-de-tarefas.md

Ele deverá detalhar:

- Como detectar tarefas grandes;

- Templates locais;

- Sugestões de subtarefas;

- Fluxo de aceite ou rejeição;

- Criação de grupos;

- Casos de teste;

- Estrutura técnica do módulo.
