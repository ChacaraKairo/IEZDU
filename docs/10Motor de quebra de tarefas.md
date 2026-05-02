# 10Motor de quebra de tarefas

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 10 — Motor de Quebra de Tarefas

## Objetivo deste documento

Este documento define como o motor de quebra de tarefas grandes deve funcionar.

O motor de quebra de tarefas será responsável por identificar quando uma tarefa parece grande demais e sugerir uma divisão em tarefas menores, mais claras e executáveis.

Este documento servirá como base para:

- breakdownEngine.ts;

- breakdownRules.ts;

- breakdownTemplates.ts;

- Modal de Quebra de Tarefa Grande;

- Criação de grupos de tarefas;

- Testes automatizados;

- Mensagens do avatar companion;

- Analytics de uso da funcionalidade.

# 1. Objetivo do motor

O motor deve responder à pergunta:

Essa tarefa parece grande demais? Se sim, como podemos quebrá-la em passos menores?

O objetivo não é substituir o usuário, mas ajudá-lo a transformar tarefas vagas ou grandes em ações mais fáceis de executar.

# 2. Princípios do motor

## 2.1 Local-first

O motor deve funcionar localmente no dispositivo.

No MVP, ele não deve depender de:

- Internet;

- Backend;

- IA online;

- Conta de usuário;

- Serviços pagos.

## 2.2 Sugestivo, não obrigatório

O app pode sugerir uma quebra, mas o usuário sempre decide.

O usuário deve poder:

- Aceitar sugestões;

- Editar sugestões;

- Remover sugestões;

- Adicionar sugestões;

- Ignorar a sugestão;

- Criar a tarefa original sem quebrar.

## 2.3 Simples e previsível

No MVP, o motor usará heurísticas e templates locais.

Não usar:

- IA generativa;

- Envio da descrição da tarefa para servidor;

- Aprendizado automático;

- Templates baixáveis.

## 2.4 Privacidade

O texto da tarefa pode ser analisado localmente, mas não deve ser enviado para analytics ou serviço externo.

# 3. Onde o motor será usado

O motor será usado principalmente em:

- Modal Criar Tarefa;

- Modal Editar Tarefa, se o usuário alterar a descrição;

- Tela Detalhes da Lista;

- Avatar companion;

- Futuro modo de planejamento.

# 4. Entrada do motor

O motor recebe os dados básicos da tarefa em criação ou edição.

## Tipo conceitual de entrada

type BreakdownInput = {

description: string;

estimatedMinutes?: number | null;

priority?: "low" | "medium" | "high" | null;

listTitle?: string | null;

hasSpecificDate?: boolean;

};

Observação:

listTitle pode ser usado localmente para contexto, mas não deve ser enviado para analytics.

# 5. Saída do motor

O motor deve informar se recomenda quebra e quais sugestões propõe.

## Tipo conceitual de saída

type BreakdownResult = {

shouldSuggest: boolean;

confidence: "low" | "medium" | "high";

reasons: BreakdownReason[];

templateId?: string;

suggestedTasks: SuggestedSubtask[];

};

type BreakdownReason = {

code: string;

label: string;

weight: number;

};

type SuggestedSubtask = {

title: string;

order: number;

estimatedMinutes?: number | null;

};

# 6. Critérios para sugerir quebra

O motor pode sugerir quebra quando detectar sinais de que a tarefa é grande, vaga ou composta por várias ações.

## Critérios principais

- Descrição longa;

- Verbo amplo;

- Múltiplas ações no texto;

- Tempo estimado alto;

- Prioridade alta com descrição ampla;

- Palavras que indicam projeto;

- Palavras que indicam planejamento;

- Palavras que indicam estudo ou pesquisa.

# 7. Sistema de pontuação de quebra

O motor pode calcular uma pontuação interna.

Fórmula conceitual:

breakdownScore = lengthScore

+ broadVerbScore

+ multiActionScore

+ estimatedTimeScore

+ priorityScore

+ projectKeywordScore

Se breakdownScore passar de um limite, o app sugere quebra.

# 8. Pesos iniciais do MVP

## 8.1 Tamanho da descrição

| Situação | Pontos | Motivo |
| --- | --- | --- |
| Até 30 caracteres | 0 | Descrição curta |
| 31 a 60 caracteres | +10 | Descrição moderada |
| 61 a 100 caracteres | +20 | Descrição longa |
| Mais de 100 caracteres | +30 | Descrição muito longa |

## 8.2 Verbos amplos

Verbos amplos costumam indicar tarefas grandes.

| Verbo encontrado | Pontos | Motivo |
| --- | --- | --- |
| criar | +20 | Parece criação |
| desenvolver | +25 | Parece desenvolvimento |
| planejar | +20 | Parece planejamento |
| organizar | +15 | Parece organização |
| estudar | +15 | Parece estudo |
| pesquisar | +15 | Parece pesquisa |
| implementar | +25 | Parece implementação |
| montar | +15 | Parece montagem |
| preparar | +15 | Parece preparação |
| lançar | +25 | Parece lançamento |
| revisar | +10 | Pode exigir etapas |

## 8.3 Múltiplas ações

| Sinal | Pontos | Motivo |
| --- | --- | --- |
| Contém “ e ” | +15 | Múltiplas ações |
| Contém vírgula | +10 | Pode conter partes |
| Contém ponto e vírgula | +15 | Múltiplas partes |
| Contém “depois” | +15 | Sequência de ações |
| Contém “para” | +5 | Pode indicar objetivo amplo |

## 8.4 Tempo estimado

| Tempo estimado | Pontos | Motivo |
| --- | --- | --- |
| Sem estimativa | 0 | Sem tempo estimado |
| Até 30 minutos | 0 | Tempo aceitável |
| 31 a 60 minutos | +10 | Pode ser dividida |
| 61 a 120 minutos | +20 | Tarefa longa |
| Mais de 120 minutos | +30 | Tarefa muito longa |

## 8.5 Prioridade

| Prioridade | Pontos | Motivo |
| --- | --- | --- |
| Baixa | 0 | Baixa prioridade |
| Média | +5 | Prioridade média |
| Alta | +10 | Prioridade alta |

A prioridade sozinha não deve forçar quebra. Ela apenas reforça outros sinais.

## 8.6 Palavras de projeto

| Palavra ou expressão | Pontos | Motivo |
| --- | --- | --- |
| projeto | +20 | Parece projeto |
| app | +15 | Pode ter várias etapas |
| campanha | +20 | Parece campanha |
| site | +15 | Pode ter várias etapas |
| trabalho | +10 | Pode exigir etapas |
| prova | +10 | Pode exigir preparação |
| apresentação | +15 | Pode exigir preparação |
| documentação | +15 | Pode exigir etapas |
| lançamento | +25 | Parece lançamento |

# 9. Limite de sugestão

## Recomendação inicial

breakdownScore >= 35 → sugerir quebra

## Confiança

| Score | Confiança |
| --- | --- |
| 0 a 24 | low |
| 25 a 34 | medium |
| 35+ | high |

Regra do MVP:

- Sugerir quebra apenas quando confiança for high;

- Confiança medium pode ser usada futuramente para uma sugestão mais discreta.

# 10. Motivos da sugestão

O motor deve retornar motivos claros.

## Códigos de motivos

LONG_DESCRIPTION

VERY_LONG_DESCRIPTION

BROAD_VERB

MULTIPLE_ACTIONS

LONG_ESTIMATE

VERY_LONG_ESTIMATE

HIGH_PRIORITY_COMPLEX_TASK

PROJECT_KEYWORD

PLANNING_TASK

STUDY_TASK

RESEARCH_TASK

DEVELOPMENT_TASK

## Exemplo de motivo

{

code: "BROAD_VERB",

label: "Parece uma tarefa ampla",

weight: 20,

}

# 11. Limite de motivos exibidos

Para a interface, exibir no máximo 2 motivos principais.

Exemplo:

Essa tarefa parece grande porque envolve criação e tem várias ações.

# 12. Templates locais

No MVP, sugestões serão geradas a partir de templates locais.

Cada template terá:

- ID;

- Nome;

- Gatilhos;

- Lista de subtarefas sugeridas.

## Tipo conceitual

type BreakdownTemplate = {

id: string;

name: string;

triggers: string[];

suggestedTasks: string[];

};

# 13. Templates iniciais recomendados

## 13.1 Template: criar

Gatilhos:

criar

construir

montar

Sugestões:

Definir objetivo

Listar requisitos principais

Criar primeira versão

Revisar resultado

Finalizar

## 13.2 Template: desenvolver

Gatilhos:

desenvolver

implementar

programar

codar

Sugestões:

Definir o que precisa ser feito

Separar em partes menores

Implementar a primeira parte

Testar o funcionamento

Revisar e ajustar

## 13.3 Template: estudar

Gatilhos:

estudar

aprender

revisar prova

Sugestões:

Separar material de estudo

Ler o conteúdo principal

Fazer resumo

Praticar exercícios

Revisar pontos difíceis

## 13.4 Template: organizar

Gatilhos:

organizar

arrumar

limpar

separar

Sugestões:

Separar tudo que precisa ser organizado

Criar categorias

Descartar o que não é necessário

Organizar por prioridade

Revisar o resultado final

## 13.5 Template: planejar

Gatilhos:

planejar

preparar

estruturar

Sugestões:

Definir objetivo

Listar etapas necessárias

Definir prioridades

Estimar tempo de cada etapa

Criar plano de execução

## 13.6 Template: pesquisar

Gatilhos:

pesquisar

analisar

comparar

investigar

Sugestões:

Definir pergunta principal

Listar fontes de pesquisa

Coletar informações importantes

Comparar opções

Registrar conclusão

## 13.7 Template: campanha

Gatilhos:

campanha

divulgação

marketing

lançamento

Sugestões:

Definir objetivo da campanha

Escolher canais de divulgação

Criar textos de divulgação

Criar imagens ou materiais

Publicar primeira divulgação

Acompanhar resultado inicial

## 13.8 Template: apresentação

Gatilhos:

apresentação

slide

palestra

seminário

Sugestões:

Definir objetivo da apresentação

Criar estrutura dos tópicos

Preparar conteúdo principal

Revisar os slides ou materiais

Ensaiar apresentação

# 14. Escolha de template

O motor deve escolher o template com maior correspondência.

## Ordem de decisão

- Verificar gatilhos exatos no texto;

- Verificar palavras relacionadas;

- Verificar verbo principal;

- Usar template genérico se nenhum template específico for encontrado.

# 15. Template genérico

Quando a tarefa parece grande, mas nenhum template específico combina, usar template genérico.

Sugestões:

Definir o objetivo

Separar em etapas menores

Executar a primeira etapa

Revisar o progresso

Finalizar

# 16. Personalização das sugestões

No MVP, as sugestões podem ser genéricas.

Pós-MVP poderá adaptar sugestões com base em:

- Tipo de lista;

- Histórico do usuário;

- Templates criados pelo usuário;

- IA.

# 17. Fluxo ao criar tarefa

Usuário abre Criar Tarefa

→ Digita descrição

→ Define tempo ou prioridade opcionalmente

→ Toca em salvar

→ taskService chama breakdownEngine

→ Se shouldSuggest = true, abre Modal Quebra de Tarefa Grande

→ Usuário aceita, edita ou ignora

# 18. Fluxo quando usuário aceita a quebra

Usuário aceita sugestões

→ Criar task_group

→ Criar tarefas menores na mesma lista

→ Associar tarefas ao grupo

→ Decidir o que fazer com tarefa original

→ Atualizar tela da lista

→ Registrar analytics sem conteúdo privado

# 19. O que fazer com a tarefa original

Existem três opções.

## Opção A — Manter tarefa original

A tarefa original continua existindo e as subtarefas são adicionadas.

Vantagem:

- Preserva intenção original.

Desvantagem:

- Pode gerar duplicidade.

## Opção B — Substituir tarefa original

A tarefa original não é criada como tarefa comum. Apenas o grupo e as subtarefas são criados.

Vantagem:

- Evita duplicidade.

Desvantagem:

- Perde a tarefa original como item executável.

## Opção C — Criar grupo com título da tarefa original

A tarefa original vira o título do grupo, e apenas as subtarefas entram como tarefas.

Vantagem:

- Simples;

- Evita duplicidade;

- Mantém contexto.

Recomendação para o MVP:

Usar Opção C.

Fluxo:

Tarefa digitada: Criar campanha de divulgação do app

→ Grupo: Criar campanha de divulgação do app

→ Tarefas menores:

- Definir objetivo da campanha

- Escolher canais de divulgação

- Criar textos de divulgação

- Criar imagens ou materiais

- Publicar primeira divulgação

# 20. Fluxo quando usuário ignora a quebra

Usuário ignora

→ Criar tarefa original normalmente

→ Não criar grupo

→ Não criar subtarefas

→ Registrar analytics de rejeição, se permitido

# 21. Fluxo quando usuário edita sugestões

Usuário edita sugestões

→ Pode alterar texto das subtarefas

→ Pode remover sugestões

→ Pode adicionar novas sugestões

→ Ao confirmar, criar grupo e tarefas com a versão editada

Regras:

- Subtarefas vazias não devem ser criadas;

- Deve haver pelo menos uma subtarefa válida para aceitar;

- A ordem das sugestões deve ser mantida.

# 22. Regras para criação das tarefas menores

Ao aceitar a quebra:

- Todas as tarefas menores pertencem à mesma lista da tarefa original;

- Todas recebem group_id do novo grupo;

- Todas começam como pendentes;

- Datas podem seguir a regra definida abaixo;

- Prioridade pode seguir a regra definida abaixo;

- Tempo estimado pode ser vazio ou distribuído.

# 23. Regra de datas nas tarefas menores

No MVP, as tarefas menores não precisam receber data própria.

Recomendação:

- Se a tarefa original teria data específica, aplicar a mesma data às subtarefas;

- Se não havia data específica, deixar subtarefas herdarem a data da lista;

- Não distribuir datas automaticamente no MVP.

# 24. Regra de prioridade nas tarefas menores

Recomendação para o MVP:

- Se a tarefa original tinha prioridade, aplicar a mesma prioridade às subtarefas;

- Caso contrário, deixar sem prioridade.

# 25. Regra de tempo estimado nas tarefas menores

No MVP, existem duas opções.

## Opção A — Deixar vazio

Mais simples.

## Opção B — Distribuir tempo total entre subtarefas

Mais útil, porém pode ser impreciso.

Recomendação para o MVP:

Deixar tempo estimado vazio nas subtarefas, exceto se o template trouxer valores padrão futuramente.

# 26. Mensagens do modal

## Título

Essa tarefa parece grande

## Texto

Quer quebrar em passos menores?

## Mensagem alternativa

Tarefas menores costumam ser mais fáceis de começar e concluir.

## Botões

Criar passos menores

Editar sugestões

Ignorar

# 27. Avatar companion

O avatar pode reforçar a sugestão.

Exemplos:

“Essa parece uma tarefa grande. Posso te ajudar a dividir?”

“Quebrar em passos menores pode deixar isso mais fácil.”

Regras:

- O avatar não deve forçar a quebra;

- A mensagem deve ser curta;

- Se o avatar estiver desativado, a funcionalidade continua normal.

# 28. Analytics

Eventos possíveis:

- task_breakdown_suggested;

- task_breakdown_accepted;

- task_breakdown_dismissed;

- task_breakdown_edited;

- task_group_created.

# 29. Payload permitido para analytics

Permitido:

{

confidence: "high",

reasonCodes: ["BROAD_VERB", "LONG_DESCRIPTION"],

templateId: "criar",

suggestionsCount: 5

}

Proibido:

{

originalTaskDescription: "Criar campanha de divulgação do app",

suggestedTasks: ["Definir objetivo da campanha"]

}

# 30. Privacidade

A análise do texto deve acontecer localmente.

Não enviar para fora do dispositivo:

- Descrição original;

- Sugestões editadas pelo usuário;

- Nome da lista;

- Observações;

- Conteúdo do grupo.

# 31. Estrutura técnica do módulo

Caminho recomendado:

src/intelligence/breakdown/

breakdownEngine.ts

breakdownRules.ts

breakdownTemplates.ts

breakdownTypes.ts

breakdownScoring.ts

breakdownTextUtils.ts

## 31.1 breakdownTypes.ts

Responsável por tipos:

- BreakdownInput;

- BreakdownResult;

- BreakdownReason;

- SuggestedSubtask;

- BreakdownTemplate;

- BreakdownConfig.

## 31.2 breakdownRules.ts

Responsável por:

- Lista de verbos amplos;

- Lista de palavras de projeto;

- Lista de conectivos de múltiplas ações;

- Regras de detecção.

## 31.3 breakdownTemplates.ts

Responsável por:

- Templates locais;

- Gatilhos;

- Sugestões padrão.

## 31.4 breakdownScoring.ts

Responsável por:

- Calcular pontuação de quebra;

- Gerar motivos;

- Definir confiança.

## 31.5 breakdownTextUtils.ts

Responsável por:

- Normalizar texto;

- Remover espaços extras;

- Converter para minúsculas;

- Verificar palavras;

- Detectar múltiplas ações.

## 31.6 breakdownEngine.ts

Responsável por:

- Receber input;

- Calcular score;

- Escolher template;

- Gerar resultado final;

- Retornar sugestões.

# 32. Pseudocódigo

export function analyzeTaskForBreakdown(input: BreakdownInput): BreakdownResult {

const normalizedText = normalizeText(input.description);

const scoring = calculateBreakdownScore({

text: normalizedText,

estimatedMinutes: input.estimatedMinutes,

priority: input.priority,

});

const confidence = getConfidence(scoring.score);

const shouldSuggest = confidence === "high";

if (!shouldSuggest) {

return {

shouldSuggest: false,

confidence,

reasons: scoring.reasons,

suggestedTasks: [],

};

}

const template = selectBestTemplate(normalizedText);

return {

shouldSuggest: true,

confidence,

reasons: limitReasons(scoring.reasons),

templateId: template.id,

suggestedTasks: template.suggestedTasks.map((title, index) => ({

title,

order: index + 1,

})),

};

}

# 33. Interface com taskService

O motor não cria tarefas diretamente.

Ele apenas analisa e sugere.

Quem cria grupos e tarefas é o service.

Fluxo correto:

taskService

→ breakdownEngine.analyzeTaskForBreakdown

→ UI mostra modal

→ taskService.createTasksFromBreakdown

→ groupRepository

→ taskRepository

# 34. Interface com repositories

Repositories envolvidos:

- groupRepository;

- taskRepository.

Ao aceitar quebra:

create group

create subtasks with group_id

commit transaction

Deve ser feito em transação.

Se uma tarefa menor falhar, o grupo não deve ficar criado sozinho.

# 35. Transação obrigatória

Criar grupo e subtarefas deve ser atômico.

Regra:

Ou cria o grupo e todas as tarefas, ou não cria nada.

Fluxo:

BEGIN TRANSACTION

INSERT task_group

INSERT task 1

INSERT task 2

INSERT task 3

COMMIT

Se falhar:

ROLLBACK

# 36. Casos especiais

## 36.1 Tarefa curta com verbo amplo

Exemplo:

Criar logo

Pode ter verbo amplo, mas é curta.

Resultado esperado:

- Não sugerir quebra, a menos que tempo estimado seja alto.

## 36.2 Tarefa longa sem verbo amplo

Exemplo:

Resolver as pendências da documentação, revisar os arquivos e separar o que falta

Resultado esperado:

- Sugerir quebra por múltiplas ações e descrição longa.

## 36.3 Tarefa com tempo alto

Exemplo:

Estudar React Native

Tempo: 180 minutos

Resultado esperado:

- Sugerir quebra.

## 36.4 Usuário ignora sugestão

Resultado esperado:

- Criar tarefa original normalmente;

- Não criar grupo;

- Não criar subtarefas.

## 36.5 Usuário remove todas as sugestões

Resultado esperado:

- Não permitir confirmar até existir pelo menos uma sugestão válida;

- Ou voltar para criação da tarefa original.

## 36.6 Sugestões duplicadas

Resultado esperado:

- Evitar criar subtarefas duplicadas se possível;

- Remover duplicadas antes de salvar.

# 37. Casos de teste

## Teste 1 — Tarefa simples não sugere quebra

Entrada:

Comprar pão

Resultado esperado:

- shouldSuggest = false.

## Teste 2 — Tarefa com verbo amplo e descrição longa sugere quebra

Entrada:

Criar campanha de divulgação do aplicativo para lançamento

Resultado esperado:

- shouldSuggest = true;

- Template provável: campanha ou criar.

## Teste 3 — Tarefa de estudo sugere template de estudo

Entrada:

Estudar matemática para prova

Resultado esperado:

- Template: estudar;

- Sugestões relacionadas a material, leitura, resumo, exercícios e revisão.

## Teste 4 — Tarefa de organização sugere template de organização

Entrada:

Organizar documentos do computador

Resultado esperado:

- Template: organizar.

## Teste 5 — Tarefa com múltiplas ações sugere quebra

Entrada:

Revisar textos, ajustar imagens e publicar post

Resultado esperado:

- shouldSuggest = true;

- Motivo inclui múltiplas ações.

## Teste 6 — Tempo estimado alto sugere quebra

Entrada:

Pesquisar fornecedores

Tempo estimado: 180 minutos

Resultado esperado:

- shouldSuggest = true.

## Teste 7 — Aceitar quebra cria grupo e subtarefas

Entrada:

- Tarefa original grande;

- Sugestões aceitas.

Resultado esperado:

- Criar task_group;

- Criar tarefas menores com group_id;

- Não criar tarefa original como tarefa comum, se usando Opção C.

## Teste 8 — Ignorar quebra cria tarefa normal

Entrada:

- Tarefa original grande;

- Usuário ignora.

Resultado esperado:

- Criar tarefa original;

- Não criar grupo;

- Não criar subtarefas.

## Teste 9 — Sugestões editadas são usadas

Entrada:

- Usuário altera textos das sugestões.

Resultado esperado:

- Criar tarefas com textos editados;

- Não usar textos antigos.

## Teste 10 — Falha em uma subtarefa cancela transação

Entrada:

- Erro ao salvar uma das subtarefas.

Resultado esperado:

- Não criar grupo;

- Não criar subtarefas parciais;

- Mostrar erro amigável.

# 38. Regras de UX

## 38.1 Não interromper demais

O modal de quebra só deve aparecer quando houver confiança alta.

Não exibir para toda tarefa com verbo amplo.

## 38.2 O usuário mantém controle

Sempre oferecer opção clara de ignorar.

## 38.3 Sugestões editáveis

O usuário deve poder editar os passos antes de criar.

## 38.4 Linguagem simples

Evitar termos técnicos como “decomposição”.

Usar:

Quebrar em passos menores

# 39. Textos recomendados para UI

## Quando sugerir

Essa tarefa parece grande.

Quer quebrar em passos menores?

## Explicação curta

Tarefas menores costumam ser mais fáceis de começar e concluir.

## Botão principal

Criar passos menores

## Botão secundário

Editar sugestões

## Botão de rejeição

Ignorar

# 40. Critérios de pronto do motor

O motor estará pronto quando:

- Detectar tarefas grandes por descrição longa;

- Detectar tarefas grandes por verbo amplo;

- Detectar múltiplas ações;

- Considerar tempo estimado alto;

- Considerar prioridade como reforço;

- Escolher template local adequado;

- Gerar sugestões ordenadas;

- Permitir editar sugestões;

- Permitir aceitar sugestões;

- Permitir ignorar sugestões;

- Criar grupo e subtarefas em transação;

- Não criar dados parciais em caso de erro;

- Integrar com modal de criação de tarefa;

- Integrar com avatar;

- Registrar analytics sem conteúdo privado;

- Possuir testes principais.

# 41. Evoluções futuras

## Pós-MVP

- Templates editáveis pelo usuário;

- Templates por categoria de lista;

- Histórico de sugestões aceitas;

- Ativar/desativar sugestões por configuração;

- Sugestões mais discretas para confiança média;

- Distribuição automática de tempo estimado;

- Divisão automática de datas.

## Futuro

- IA online para gerar subtarefas;

- IA local, se viável;

- Templates baixáveis;

- Marketplace de templates;

- Sugestões baseadas no comportamento do usuário;

- Quebra de tarefas por voz;

- Recomposição de tarefas em projeto maior;

- Dependências automáticas entre subtarefas.

# 42. Próximo documento

O próximo documento recomendado é:

11-avatar-companion.md

Ele deverá detalhar:

- Estados do avatar;

- Estrutura dos assets PNG;

- Mensagens contextuais;

- Regras de exibição;

- Integração com tarefas, foco, atraso e quebra;

- Configuração de ativar/desativar;

- Futuro catálogo de avatares.
