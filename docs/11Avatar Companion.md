# 11Avatar Companion

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 11 — Avatar Companion

## Objetivo deste documento

Este documento define o funcionamento do Avatar Companion do aplicativo.

O Avatar Companion será um personagem visual, baseado em imagens PNG, que acompanha o usuário durante o uso do app, oferecendo mensagens contextuais, incentivo e orientação leve.

Este documento servirá como base para:

- Design dos avatares;

- Organização dos assets PNG;

- Implementação do AvatarProvider;

- Implementação do AvatarCompanion;

- Mensagens contextuais;

- Integração com tela Hoje;

- Integração com tela Foco;

- Integração com tarefas atrasadas;

- Integração com quebra de tarefas grandes;

- Configurações de ativar/desativar avatar;

- Futuro catálogo de avatares.

# 1. Visão geral

O Avatar Companion é um recurso de personalização e orientação.

Ele não deve ser o centro do app, mas sim uma camada de apoio.

Objetivo principal:

Fazer o app parecer mais pessoal, amigável e orientado, sem atrapalhar a produtividade.

# 2. Papel do avatar no produto

O avatar deve ajudar o usuário a:

- Entender o que fazer hoje;

- Lidar com tarefas atrasadas;

- Começar pela próxima tarefa recomendada;

- Sentir progresso ao concluir tarefas;

- Perceber quando uma tarefa é grande demais;

- Lembrar de fazer backup;

- Personalizar a experiência do app.

# 3. Princípios do avatar

## 3.1 Opcional

O usuário deve poder desativar o avatar.

O app precisa funcionar completamente sem ele.

## 3.2 Não invasivo

O avatar não deve bloquear ações importantes.

Ele pode sugerir, mas não deve interromper o usuário excessivamente.

## 3.3 Leve

No MVP, o avatar será feito com PNGs, sem animações complexas.

## 3.4 Contextual

As mensagens devem ter relação com a situação atual do usuário.

Exemplos:

- Tarefas de hoje;

- Tarefas atrasadas;

- Fila de foco;

- Tarefa concluída;

- Tarefa grande detectada;

- Backup pendente.

## 3.5 Privacidade

O avatar pode usar dados locais para gerar contexto, mas não deve enviar conteúdo privado para analytics.

Não enviar:

- Descrição da tarefa;

- Nome da lista;

- Nome da tag;

- Observações;

- Conteúdo de backup.

# 4. Avatares iniciais do MVP

O MVP deve ter pelo menos um avatar padrão.

Recomendação ideal:

- Robô;

- Gato;

- Coruja.

## 4.1 Robô

Perfil:

- Tecnológico;

- Organizado;

- Neutro;

- Bom para usuários que gostam de produtividade e tecnologia.

## 4.2 Gato

Perfil:

- Amigável;

- Leve;

- Descontraído;

- Bom para tornar o app mais acolhedor.

## 4.3 Coruja

Perfil:

- Inteligente;

- Calma;

- Focada;

- Boa para estudo, planejamento e organização.

# 5. Estados visuais do avatar

No MVP, cada avatar precisa ter pelo menos 3 estados visuais.

## Estados obrigatórios

- idle;

- happy;

- warning.

## Estados pós-MVP

- thinking;

- celebrating;

- sleeping;

- focused;

- backup.

# 6. Descrição dos estados

## 6.1 idle

Estado padrão.

Usado quando:

- O usuário abre o app;

- Não há alerta específico;

- O avatar aparece em contexto neutro.

Exemplo de mensagem:

Vamos organizar seu dia?

## 6.2 happy

Estado positivo.

Usado quando:

- Usuário conclui uma tarefa;

- Usuário conclui todas as tarefas do dia;

- Usuário cria uma boa sequência de progresso.

Exemplo de mensagem:

Boa! Mais uma tarefa concluída.

## 6.3 warning

Estado de atenção.

Usado quando:

- Há tarefas atrasadas;

- Há lembrete importante;

- Backup está há muito tempo sem ser feito;

- O usuário está criando uma tarefa grande.

Exemplo de mensagem:

Tem algumas pendências. Vamos reorganizar?

## 6.4 thinking

Estado futuro.

Usado quando:

- App está sugerindo quebra de tarefa;

- App está montando fila de prioridade;

- Usuário está planejando.

## 6.5 celebrating

Estado futuro.

Usado quando:

- Todas as tarefas do dia foram concluídas;

- Usuário concluiu um grupo inteiro;

- Usuário terminou uma sequência importante.

## 6.6 sleeping

Estado futuro.

Usado quando:

- Não há tarefas para hoje;

- App está em estado leve;

- Usuário está sem pendências.

# 7. Estrutura de assets

Os avatares devem ficar em:

assets/avatars/

Estrutura sugerida:

assets/

avatars/

robot/

idle.png

happy.png

warning.png

preview.png

cat/

idle.png

happy.png

warning.png

preview.png

owl/

idle.png

happy.png

warning.png

preview.png

# 8. Requisitos dos PNGs

## MVP

- Formato PNG;

- Fundo transparente, preferencialmente;

- Tamanho otimizado;

- Visual consistente entre estados;

- Nome de arquivo padronizado;

- Preview para seleção.

## Recomendação de tamanho

Para evitar app pesado:

512x512 px para imagens principais

256x256 px para previews, se necessário

O tamanho final pode ser ajustado após testes.

# 9. Manifesto do avatar

Mesmo que os avatares sejam embutidos no MVP, usar um modelo de manifesto ajuda a preparar o app para avatares baixáveis no futuro.

## Exemplo

{

"id": "robot",

"name": "Robô",

"version": 1,

"author": "FlowTask",

"source": "bundled",

"assets": {

"idle": "robot/idle.png",

"happy": "robot/happy.png",

"warning": "robot/warning.png",

"preview": "robot/preview.png"

},

"supportedStates": ["idle", "happy", "warning"]

}

# 10. Tipo conceitual do avatar

type AvatarState =

| "idle"

| "happy"

| "warning"

| "thinking"

| "celebrating"

| "sleeping"

| "focused"

| "backup";

type AvatarPack = {

id: string;

name: string;

version: number;

author?: string;

source: "bundled" | "remote" | "imported";

assets: Partial<Record<AvatarState | "preview", string>>;

supportedStates: AvatarState[];

};

# 11. Configurações relacionadas ao avatar

As configurações devem ficar na tabela settings.

## Chaves necessárias

active_avatar_id

avatar_enabled

## Valores esperados

active_avatar_id = robot

avatar_enabled = true | false

# 12. Regras de ativação

## 12.1 Avatar ativado

Se avatar_enabled = true, o avatar pode aparecer nas telas previstas.

## 12.2 Avatar desativado

Se avatar_enabled = false:

- Não mostrar avatar;

- Não mostrar balão de fala;

- Não bloquear funcionalidades;

- Não apagar avatar ativo salvo.

# 13. Onde o avatar aparece no MVP

## Obrigatório no MVP

- Tela Hoje;

- Tela Foco;

- Modal de quebra de tarefa grande;

- Feedback após concluir tarefa.

## Opcional no MVP

- Onboarding;

- Configurações;

- Tela de backup.

## Pós-MVP

- Tela de recorrentes;

- Tela de estatísticas;

- Catálogo de avatares;

- Tela de planejamento semanal.

# 14. Avatar na tela Hoje

## Objetivo

Ajudar o usuário a entender o estado do dia.

## Possíveis contextos

- Sem tarefas hoje;

- Com poucas tarefas hoje;

- Com muitas tarefas hoje;

- Com tarefas atrasadas;

- Todas as tarefas concluídas.

## Regras

- Se há tarefas atrasadas, priorizar mensagem de atenção;

- Se não há tarefas hoje, usar mensagem leve;

- Se há tarefas hoje, sugerir começar com calma;

- Se tudo foi concluído, usar mensagem positiva.

## Exemplos de mensagens

### Sem tarefas hoje

Você não tem tarefas para hoje.

Tudo tranquilo por aqui hoje.

### Com tarefas hoje

Você tem algumas tarefas hoje. Vamos por partes?

Começar por uma tarefa pequena pode ajudar.

### Com tarefas atrasadas

Tem algumas tarefas atrasadas. Vamos reorganizar?

Nada de pânico. Vamos resolver uma pendência por vez.

### Tudo concluído

Tudo feito por hoje. Muito bom!

Você concluiu suas tarefas do dia.

# 15. Avatar na tela Foco

## Objetivo

Reforçar a recomendação do motor de prioridade.

## Contextos

- Há tarefa recomendada;

- Tarefa recomendada está atrasada;

- Tarefa recomendada é rápida;

- Tarefa recomendada é recorrente;

- Não há tarefas pendentes.

## Exemplos de mensagens

### Tarefa recomendada comum

Esta parece uma boa próxima tarefa.

### Tarefa atrasada

Essa está atrasada. Resolver agora pode aliviar sua lista.

### Tarefa rápida

Essa parece rápida. Boa para começar.

### Recorrência de hoje

Essa faz parte da sua rotina de hoje.

### Sem tarefas

Nenhuma tarefa pendente agora.

# 16. Avatar no modal de quebra de tarefa grande

## Objetivo

Ajudar o usuário a entender a sugestão de quebrar tarefa.

## Mensagens

Essa tarefa parece grande. Quer dividir em passos menores?

Tarefas menores costumam ser mais fáceis de começar.

Posso sugerir alguns passos para você revisar.

## Estado visual sugerido

- warning, se só houver 3 estados no MVP;

- thinking, quando existir no pós-MVP.

# 17. Avatar após concluir tarefa

## Objetivo

Dar feedback positivo.

## Mensagens

Boa! Mais uma concluída.

Ótimo progresso.

Você avançou mais um passo.

## Estado visual

- happy.

# 18. Avatar em tarefas atrasadas

## Objetivo

Avisar sem gerar culpa.

## Tom da mensagem

O avatar deve ser calmo e útil.

Evitar mensagens como:

Você está atrasado de novo.

Preferir:

Tem algumas pendências. Vamos reorganizar?

# 19. Avatar e backup

## MVP opcional

O avatar pode lembrar o usuário de fazer backup se não houver backup recente.

Regra sugerida:

- Se last_backup_at estiver vazio;

- Ou se último backup tiver mais de 7 dias;

- Mostrar lembrete discreto nas configurações ou tela Hoje.

Mensagem:

Faz um tempo que você não salva uma cópia dos seus dados.

# 20. Serviço de mensagens do avatar

O app deve ter um serviço responsável por escolher mensagens.

Caminho sugerido:

src/avatar/avatarMessageService.ts

## Entrada conceitual

type AvatarContext = {

screen: "today" | "focus" | "breakdown" | "backup" | "settings";

todayTasksCount?: number;

overdueTasksCount?: number;

completedTodayCount?: number;

allTodayTasksCompleted?: boolean;

topPriorityReason?: string;

hasRecommendedTask?: boolean;

backupOverdue?: boolean;

};

## Saída conceitual

type AvatarMessageResult = {

state: AvatarState;

message: string;

};

# 21. Regras de escolha de mensagem

## Prioridade de contexto na tela Hoje

- Todas as tarefas do dia concluídas;

- Existem tarefas atrasadas;

- Existem tarefas de hoje;

- Não existem tarefas de hoje;

- Backup atrasado, se habilitado.

## Prioridade de contexto na tela Foco

- Não há tarefas pendentes;

- Tarefa recomendada atrasada;

- Tarefa recomendada rápida;

- Tarefa recomendada recorrente;

- Tarefa recomendada comum.

# 22. Evitar repetição excessiva

O avatar não deve repetir a mesma mensagem muitas vezes em sequência.

## MVP

Pode usar escolha aleatória simples entre mensagens do mesmo contexto.

## Pós-MVP

Salvar última mensagem exibida em memória ou settings temporário para evitar repetição.

# 23. Componente AvatarCompanion

Caminho sugerido:

src/avatar/AvatarCompanion.tsx

## Props conceituais

type AvatarCompanionProps = {

state: AvatarState;

message?: string;

size?: "small" | "medium" | "large";

showBubble?: boolean;

};

## Responsabilidades

- Exibir imagem do avatar ativo;

- Exibir balão de fala, se houver mensagem;

- Respeitar tema ativo;

- Respeitar configuração avatar_enabled;

- Ajustar tamanho conforme tela.

# 24. Tamanhos recomendados

## Small

Uso:

- Linha compacta;

- Feedback curto;

- Configurações.

Tamanho aproximado:

48px a 64px

## Medium

Uso:

- Tela Hoje;

- Tela Foco.

Tamanho aproximado:

80px a 120px

## Large

Uso:

- Onboarding;

- Tela de escolha de avatar;

- Futuras telas especiais.

Tamanho aproximado:

140px a 180px

# 25. Balão de fala

## Regras

- Texto curto;

- Boa legibilidade;

- Contraste adequado;

- Não ocupar espaço excessivo;

- Deve quebrar linha corretamente;

- Deve funcionar em telas pequenas.

## Tamanho de mensagem recomendado

Máximo ideal: 80 caracteres

Máximo aceitável: 120 caracteres

# 26. AvatarProvider

Caminho sugerido:

src/avatar/AvatarProvider.tsx

## Responsabilidades

- Carregar avatar ativo;

- Carregar configuração avatar_enabled;

- Fornecer avatar para componentes;

- Permitir troca de avatar;

- Permitir ativar/desativar avatar.

# 27. Hook useAvatar

Caminho sugerido:

src/avatar/useAvatar.ts

## Retorno conceitual

type UseAvatarResult = {

activeAvatar: AvatarPack;

avatarEnabled: boolean;

setActiveAvatar: (avatarId: string) => Promise<void>;

setAvatarEnabled: (enabled: boolean) => Promise<void>;

getMessage: (context: AvatarContext) => AvatarMessageResult;

};

# 28. AvatarService

Caminho sugerido:

src/avatar/avatarService.ts

## Responsabilidades

- Buscar avatares disponíveis;

- Buscar avatar ativo;

- Alterar avatar ativo;

- Ativar/desativar avatar;

- Validar manifesto do avatar;

- Preparar futura instalação de avatares remotos.

# 29. Integração com personalização

A tela Personalizar deve permitir:

- Ver avatares disponíveis;

- Ver preview de cada avatar;

- Selecionar avatar;

- Ativar/desativar avatar;

- Restaurar avatar padrão.

No MVP, todos os avatares serão embutidos.

# 30. Integração com settings

Ao selecionar avatar:

settings.active_avatar_id = avatarId

Ao ativar/desativar:

settings.avatar_enabled = true | false

# 31. Integração com backup

O backup deve incluir:

- Avatar ativo;

- Avatar ativado/desativado.

No MVP, não é obrigatório incluir os PNGs dos avatares, porque eles são embutidos no app.

No futuro, se houver avatares baixados, decidir se backup inclui:

- Apenas IDs;

- Manifestos;

- Assets baixados.

# 32. Integração com analytics

Eventos possíveis:

- avatar_selected;

- avatar_enabled;

- avatar_disabled;

- avatar_message_shown.

## Payload permitido

{

avatarId: "robot",

context: "focus",

state: "happy"

}

## Payload proibido

{

taskDescription: "Pagar consulta médica",

listName: "Vida pessoal"

}

# 33. Evitar excesso de analytics

Não registrar cada mensagem se isso gerar ruído demais.

Recomendação para MVP:

Registrar apenas:

- Avatar selecionado;

- Avatar ativado/desativado.

avatar_message_shown pode ficar para pós-MVP.

# 34. Regras de fallback

## 34.1 Avatar ativo não encontrado

Se o avatar ativo não existir:

- Usar avatar padrão;

- Atualizar settings para avatar padrão.

## 34.2 Estado não suportado

Se o avatar não tiver imagem para o estado solicitado:

- Usar idle.

## 34.3 Imagem falha ao carregar

Se imagem falhar:

- Ocultar avatar ou usar placeholder simples;

- Não quebrar a tela.

# 35. Regras de UX

## 35.1 O avatar não deve ocupar espaço demais

Principalmente em dispositivos pequenos.

## 35.2 O avatar não deve aparecer em toda tela

No MVP, limitar a:

- Hoje;

- Foco;

- Quebra de tarefa;

- Feedback de conclusão.

## 35.3 O avatar deve ser desativável

Usuários que preferem interface limpa precisam ter essa opção.

## 35.4 O tom deve ser respeitoso

Evitar mensagens de culpa, cobrança ou infantilização excessiva.

## 35.5 O avatar não deve prometer IA

No MVP, ele é um assistente visual com mensagens contextuais, não uma IA conversacional.

# 36. Textos recomendados por contexto

## Hoje — tarefas pendentes

Vamos organizar seu dia por partes?

Você tem algumas tarefas hoje. Começar pequeno ajuda.

## Hoje — sem tarefas

Nada planejado para hoje.

Tudo tranquilo por enquanto.

## Hoje — atrasadas

Tem pendências acumuladas. Vamos escolher uma para resolver?

Uma tarefa por vez. Dá para reorganizar.

## Foco — recomendação

Esta é uma boa próxima tarefa.

Eu começaria por aqui.

## Foco — tarefa rápida

Essa parece rápida. Boa para ganhar ritmo.

## Foco — sem tarefas

Nenhuma tarefa pendente agora.

## Quebra de tarefa

Essa tarefa parece grande. Quer transformar em passos menores?

## Conclusão

Boa! Mais uma concluída.

Ótimo progresso.

## Backup

Faz tempo que você não salva uma cópia dos seus dados.

# 37. Estrutura técnica do módulo

Caminho recomendado:

src/avatar/

AvatarProvider.tsx

AvatarCompanion.tsx

avatarTypes.ts

avatarService.ts

avatarMessageService.ts

avatarMessages.ts

defaultAvatars.ts

useAvatar.ts

## 37.1 avatarTypes.ts

Responsável por tipos:

- AvatarState;

- AvatarPack;

- AvatarContext;

- AvatarMessageResult.

## 37.2 defaultAvatars.ts

Responsável por:

- Registrar avatares embutidos;

- Definir avatar padrão;

- Mapear assets locais.

## 37.3 avatarMessages.ts

Responsável por:

- Listas de mensagens por contexto;

- Mensagens padrão;

- Mensagens de fallback.

## 37.4 avatarMessageService.ts

Responsável por:

- Escolher mensagem;

- Escolher estado visual;

- Resolver prioridade de contexto;

- Evitar repetição no futuro.

## 37.5 avatarService.ts

Responsável por:

- Buscar avatar ativo;

- Alterar avatar ativo;

- Ativar/desativar avatar;

- Validar avatares;

- Integrar com settings.

## 37.6 AvatarProvider.tsx

Responsável por:

- Disponibilizar avatar no app;

- Carregar configurações iniciais;

- Atualizar estado global do avatar.

## 37.7 AvatarCompanion.tsx

Responsável por:

- Renderizar imagem;

- Renderizar balão;

- Adaptar tamanho;

- Respeitar tema.

# 38. Pseudocódigo de mensagem

export function getAvatarMessage(context: AvatarContext): AvatarMessageResult {

if (context.screen === "today") {

if (context.allTodayTasksCompleted) {

return {

state: "happy",

message: pickMessage("todayAllDone"),

};

}

if ((context.overdueTasksCount ?? 0) > 0) {

return {

state: "warning",

message: pickMessage("todayOverdue"),

};

}

if ((context.todayTasksCount ?? 0) > 0) {

return {

state: "idle",

message: pickMessage("todayPending"),

};

}

return {

state: "idle",

message: pickMessage("todayEmpty"),

};

}

if (context.screen === "focus") {

if (!context.hasRecommendedTask) {

return {

state: "happy",

message: pickMessage("focusEmpty"),

};

}

if (context.topPriorityReason === "OVERDUE") {

return {

state: "warning",

message: pickMessage("focusOverdue"),

};

}

if (context.topPriorityReason === "QUICK_TASK") {

return {

state: "idle",

message: pickMessage("focusQuick"),

};

}

return {

state: "idle",

message: pickMessage("focusDefault"),

};

}

return {

state: "idle",

message: pickMessage("default"),

};

}

# 39. Testes necessários

## Teste 1 — Avatar desativado

Entrada:

- avatar_enabled = false.

Resultado esperado:

- Avatar não renderiza;

- Balão não renderiza;

- Tela continua funcionando.

## Teste 2 — Avatar ativo não encontrado

Entrada:

- active_avatar_id = unknown.

Resultado esperado:

- App usa avatar padrão;

- Não quebra a tela.

## Teste 3 — Estado não suportado

Entrada:

- Avatar sem imagem warning;

- Contexto pede warning.

Resultado esperado:

- Usar imagem idle.

## Teste 4 — Tela Hoje com atrasadas

Entrada:

- overdueTasksCount > 0.

Resultado esperado:

- Estado warning;

- Mensagem sobre pendências.

## Teste 5 — Tela Hoje com tudo concluído

Entrada:

- allTodayTasksCompleted = true.

Resultado esperado:

- Estado happy;

- Mensagem positiva.

## Teste 6 — Tela Foco sem tarefas

Entrada:

- hasRecommendedTask = false.

Resultado esperado:

- Mensagem informando que não há pendências.

## Teste 7 — Quebra de tarefa grande

Entrada:

- Contexto breakdown.

Resultado esperado:

- Mensagem sugerindo passos menores;

- Estado warning ou thinking.

## Teste 8 — Troca de avatar

Entrada:

- Usuário escolhe novo avatar.

Resultado esperado:

- active_avatar_id atualizado;

- UI passa a usar novo avatar;

- Evento de analytics registrado, se permitido.

# 40. Critérios de pronto do módulo

O Avatar Companion estará pronto quando:

- Existir pelo menos um avatar padrão;

- Existirem estados idle, happy e warning;

- O usuário puder ativar/desativar avatar;

- O usuário puder escolher avatar;

- Avatar aparecer na tela Hoje;

- Avatar aparecer na tela Foco;

- Avatar aparecer na quebra de tarefa grande;

- Avatar reagir à conclusão de tarefa;

- Mensagens forem contextuais;

- Avatar respeitar tema ativo;

- Avatar não quebrar se asset faltar;

- Avatar ativo for incluído no backup;

- Analytics não coletar conteúdo privado;

- Módulo funcionar offline.

# 41. Evoluções futuras

## Pós-MVP

- Mais estados visuais;

- Mais mensagens;

- Avatar no onboarding;

- Avatar lembrando backup;

- Avatar reagindo a tarefas recorrentes;

- Prévia de avatar melhorada;

- Evitar repetição de mensagens;

- Catálogo local mais amplo.

## Futuro

- Download de avatares;

- Catálogo remoto via GitHub Pages;

- Avatares premium;

- Pacotes combinados de tema + avatar;

- Animações simples;

- Voz;

- Personalidade do avatar;

- IA conversacional opcional;

- Avatar com rotinas configuráveis.

# 42. Próximo documento

O próximo documento recomendado é:

12-temas-e-personalizacao.md

Ele deverá detalhar:

- Sistema de temas;

- Design tokens;

- Temas do MVP;

- Modos de visualização;

- Tela Personalizar;

- Estrutura futura de pacotes visuais;

- Catálogo remoto futuro.
