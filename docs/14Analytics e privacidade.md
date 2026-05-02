# 14Analytics e privacidade

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 14 — Analytics e Privacidade

## Objetivo deste documento

Este documento define como o aplicativo lidará com analytics, consentimento, privacidade e coleta de dados.

O objetivo é permitir que o produto gere informações úteis para desenvolvimento e marketing, sem comprometer a confiança do usuário nem coletar conteúdo privado das tarefas.

Este arquivo servirá como base para:

- analyticsService.ts;

- analyticsConsent.ts;

- analyticsQueue.ts;

- Tela ou modal de consentimento;

- Configurações de privacidade;

- Política de privacidade;

- Declaração de coleta de dados na loja;

- Eventos de produto;

- Regras internas de segurança de dados.

# 1. Visão geral

O app poderá usar analytics para entender como as pessoas usam o produto.

No entanto, o app deve preservar o princípio central:

O app pode entender comportamento de uso, mas não deve coletar o conteúdo privado do usuário.

Isso significa que o app pode registrar eventos como:

- Tarefa criada;

- Tarefa concluída;

- Tela Hoje aberta;

- Tema alterado;

- Avatar escolhido;

- Backup exportado.

Mas não deve registrar:

- Texto da tarefa;

- Nome da lista;

- Nome da tag;

- Observações;

- Conteúdo do backup.

# 2. Princípios de privacidade

## 2.1 Consentimento explícito

Analytics deve ser opcional.

O usuário deve poder aceitar ou recusar.

## 2.2 Uso sem analytics

O usuário deve conseguir usar o app normalmente mesmo recusando analytics.

Nenhuma funcionalidade principal do MVP pode depender de analytics.

## 2.3 Coleta mínima

Coletar apenas o necessário para entender uso do app.

Evitar payloads grandes ou detalhados demais.

## 2.4 Sem conteúdo privado

Nunca coletar conteúdo digitado pelo usuário em tarefas, listas, tags ou observações.

## 2.5 Transparência

O app deve explicar claramente:

- O que é coletado;

- O que não é coletado;

- Para que os dados são usados;

- Como desativar analytics;

- Que o app funciona sem analytics.

## 2.6 Controle do usuário

O usuário deve poder mudar a decisão depois nas configurações.

# 3. Objetivos do analytics

Analytics será usado para responder perguntas de produto, como:

- Usuários criam listas?

- Usuários criam tarefas?

- Usuários concluem tarefas?

- A tela Hoje é usada?

- A tela Foco é usada?

- A quebra de tarefas é aceita ou ignorada?

- Tarefas recorrentes são usadas?

- Backup manual é usado?

- Quais temas são mais escolhidos?

- Quais avatares são mais escolhidos?

- Em quais pontos ocorrem erros técnicos?

# 4. O que pode ser coletado

O app pode coletar eventos de uso sem conteúdo privado.

## Exemplos permitidos

- Nome do evento;

- Data/hora do evento;

- Tela acessada;

- Recurso utilizado;

- Tipo de ação;

- Quantidades agregadas;

- Faixas de quantidade;

- IDs internos de temas;

- IDs internos de avatares;

- Tipo de recorrência;

- Código de motivo de prioridade;

- Código de motivo de quebra;

- Status de sucesso ou erro.

# 5. O que nunca deve ser coletado

O app não deve coletar:

- Descrição da tarefa;

- Título da lista;

- Nome da tag;

- Observação da tarefa;

- Conteúdo do backup;

- Arquivos do usuário;

- Fotos;

- Contatos;

- Localização precisa;

- Dados de saúde;

- Dados financeiros;

- Dados sensíveis;

- Texto livre digitado pelo usuário;

- Conteúdo de notificações personalizadas baseado em tarefa.

# 6. Consentimento de analytics

## Quando pedir

O consentimento pode ser pedido durante o onboarding.

Também deve existir opção nas configurações para alterar a decisão.

## Texto recomendado do consentimento

Ajude a melhorar o app

Podemos coletar dados anônimos de uso, como telas acessadas, recursos utilizados e erros técnicos.

Não coletamos o conteúdo das suas tarefas, listas, tags ou observações.

Você pode usar o app normalmente mesmo recusando, e pode alterar essa escolha depois nas configurações.

Botões:

Permitir analytics

Não permitir

## Resultado do consentimento

Salvar em settings:

analytics_enabled = true | false

# 7. Alterar consentimento depois

Na tela Configurações, o usuário deve poder:

- Ativar analytics;

- Desativar analytics.

## Se ativar depois

A partir daquele momento, novos eventos podem ser registrados.

Não é necessário recuperar eventos antigos que não foram registrados.

## Se desativar depois

A partir daquele momento:

- Não registrar novos eventos;

- Não enviar eventos pendentes;

- Opcionalmente marcar eventos pendentes como ignored;

- Não apagar dados principais do app.

# 8. Arquitetura de analytics

O app deve usar uma camada própria para analytics.

Caminho recomendado:

src/analytics/

analyticsService.ts

analyticsEvents.ts

analyticsQueue.ts

analyticsConsent.ts

analyticsTypes.ts

# 9. Regra arquitetural principal

Nenhuma tela deve chamar diretamente Firebase, PostHog ou qualquer ferramenta externa.

Fluxo correto:

Screen / Service

→ analyticsService.track

→ analyticsConsent verifica permissão

→ analyticsQueue salva ou envia

→ Provider externo, se configurado

Fluxo proibido:

Screen

→ Firebase diretamente

# 10. analyticsService.ts

Responsável por:

- Registrar eventos;

- Verificar consentimento;

- Sanitizar payloads;

- Enviar eventos;

- Salvar eventos offline;

- Ignorar eventos se analytics estiver desativado.

Interface conceitual:

type AnalyticsService = {

track: (eventName: AnalyticsEventName, payload?: AnalyticsPayload) => Promise<void>;

flush: () => Promise<void>;

};

# 11. analyticsEvents.ts

Responsável por centralizar nomes de eventos.

Exemplo:

export const AnalyticsEvents = {

APP_OPENED: "app_opened",

ONBOARDING_COMPLETED: "onboarding_completed",

LIST_CREATED: "list_created",

LIST_UPDATED: "list_updated",

LIST_DELETED: "list_deleted",

TASK_CREATED: "task_created",

TASK_UPDATED: "task_updated",

TASK_COMPLETED: "task_completed",

TASK_DELETED: "task_deleted",

TODAY_VIEW_OPENED: "today_view_opened",

FOCUS_VIEW_OPENED: "focus_view_opened",

PRIORITY_QUEUE_GENERATED: "priority_queue_generated",

RECOMMENDED_TASK_COMPLETED: "recommended_task_completed",

RECOMMENDED_TASK_SKIPPED: "recommended_task_skipped",

TASK_BREAKDOWN_SUGGESTED: "task_breakdown_suggested",

TASK_BREAKDOWN_ACCEPTED: "task_breakdown_accepted",

TASK_BREAKDOWN_DISMISSED: "task_breakdown_dismissed",

RECURRENCE_CREATED: "recurrence_created",

REMINDER_CREATED: "reminder_created",

THEME_SELECTED: "theme_selected",

AVATAR_SELECTED: "avatar_selected",

BACKUP_EXPORTED: "backup_exported",

BACKUP_IMPORTED: "backup_imported",

BACKUP_EXPORT_FAILED: "backup_export_failed",

BACKUP_IMPORT_FAILED: "backup_import_failed",

ERROR_OCCURRED: "error_occurred",

} as const;

# 12. analyticsConsent.ts

Responsável por:

- Buscar analytics_enabled;

- Salvar consentimento;

- Verificar se analytics pode registrar eventos;

- Desativar envio quando necessário.

# 13. analyticsQueue.ts

Responsável por fila offline de eventos.

Usa tabela:

analytics_events_queue

Campos:

- id;

- event_name;

- payload_json;

- status;

- attempts;

- last_error;

- created_at;

- sent_at.

# 14. Estados de eventos

Eventos na fila podem ter status:

pending

sent

failed

ignored

## pending

Evento registrado, mas ainda não enviado.

## sent

Evento enviado com sucesso.

## failed

Evento tentou enviar e falhou.

## ignored

Evento não será enviado, por exemplo porque o usuário desativou analytics.

# 15. Estratégia offline

Se analytics estiver permitido e o usuário estiver offline:

- Salvar evento como pending;

- Tentar enviar depois;

- Incrementar attempts se falhar;

- Registrar last_error sem dados sensíveis.

Se analytics estiver desativado:

- Não salvar evento.

# 16. Estratégia de envio

No MVP, o envio pode acontecer:

- Ao abrir o app;

- Ao voltar para online;

- Periodicamente enquanto o app está aberto;

- Ao registrar um evento, se houver conexão.

Não precisa haver serviço em background no MVP.

# 17. Limpeza da fila

Eventos enviados podem ser removidos ou mantidos por pouco tempo.

Recomendação MVP:

- Remover eventos sent com mais de 7 dias;

- Remover eventos ignored com mais de 7 dias;

- Limitar quantidade máxima de eventos pendentes.

Limite inicial sugerido:

1000 eventos pendentes

Se passar disso, descartar os mais antigos.

# 18. Sanitização de payload

Antes de salvar ou enviar um evento, o payload deve ser sanitizado.

## Regras

- Não permitir campos como description, title, name, note, content, backupContent;

- Não permitir arrays de textos digitados pelo usuário;

- Preferir códigos, booleanos, contagens e faixas;

- Remover campos desconhecidos, se necessário.

# 19. Campos proibidos em payload

Bloquear ou evitar chaves como:

description

taskDescription

title

listTitle

listName

tagName

note

content

text

backupContent

fileContent

userInput

# 20. Payloads seguros por evento

## task_created

Permitido:

{

hasSpecificDate: true,

hasPriority: false,

hasEstimatedTime: true,

isRecurring: false,

hasReminder: false,

createdFrom: "list_detail"

}

Proibido:

{

description: "Pagar consulta médica"

}

## task_completed

Permitido:

{

source: "today",

wasRecommended: true,

hadSpecificDate: true,

wasRecurring: false

}

## list_created

Permitido:

{

hasDefaultDate: true,

tagsCount: 2

}

Proibido:

{

title: "Trabalho secreto"

}

## priority_queue_generated

Permitido:

{

queueSizeRange: "10_49",

topReason: "TODAY",

topScoreRange: "100_149"

}

## task_breakdown_suggested

Permitido:

{

confidence: "high",

reasonCodes: ["BROAD_VERB", "LONG_DESCRIPTION"],

templateId: "criar",

suggestionsCount: 5

}

Proibido:

{

originalTaskDescription: "Criar campanha de divulgação"

}

## backup_exported

Permitido:

{

listsCountRange: "4_9",

tasksCountRange: "50_99",

hasRecurringTasks: true,

hasReminders: true

}

## theme_selected

Permitido:

{

themeId: "default-dark"

}

## avatar_selected

Permitido:

{

avatarId: "robot"

}

# 21. Faixas recomendadas

Para evitar granularidade desnecessária, usar faixas.

## Quantidade de tarefas

0

1_9

10_49

50_99

100_249

250_plus

## Quantidade de listas

0

1_3

4_9

10_19

20_plus

## Score de prioridade

0_49

50_99

100_149

150_plus

# 22. Eventos do MVP

## App e onboarding

- app_opened;

- onboarding_started;

- onboarding_completed;

- analytics_consent_accepted;

- analytics_consent_declined.

## Listas

- list_created;

- list_updated;

- list_deleted.

## Tarefas

- task_created;

- task_updated;

- task_completed;

- task_uncompleted;

- task_deleted.

## Datas e visões

- today_view_opened;

- focus_view_opened;

- overdue_section_viewed;

- upcoming_section_viewed.

## Foco

- priority_queue_generated;

- recommended_task_completed;

- recommended_task_skipped.

## Quebra de tarefas

- task_breakdown_suggested;

- task_breakdown_accepted;

- task_breakdown_dismissed;

- task_breakdown_edited;

- task_group_created.

## Recorrência e lembretes

- recurrence_created;

- recurrence_completed;

- reminder_created;

- reminder_permission_requested;

- reminder_permission_granted;

- reminder_permission_denied.

## Personalização

- theme_selected;

- view_mode_selected;

- avatar_selected;

- avatar_enabled;

- avatar_disabled.

## Backup

- backup_exported;

- backup_imported;

- backup_export_failed;

- backup_import_failed.

## Erros

- error_occurred.

# 23. Eventos que devem ficar para pós-MVP

- avatar_message_shown;

- theme_preview_opened;

- avatar_preview_opened;

- visual_pack_downloaded;

- theme_downloaded;

- avatar_downloaded;

- backup_reminder_shown;

- search_used;

- filter_used;

- advanced_settings_changed.

# 24. Erros técnicos

O app pode registrar erros técnicos, se analytics estiver permitido.

## Payload permitido

{

area: "backup",

errorCode: "BACKUP_INVALID_FILE",

severity: "warning"

}

## Payload proibido

{

fileContent: "...",

taskDescription: "..."

}

# 25. Ferramenta de analytics

O projeto deve usar uma abstração interna para permitir trocar de ferramenta.

Possíveis ferramentas:

- Firebase Analytics;

- PostHog;

- Outra solução futura.

## Decisão recomendada para o MVP

Implementar a interface interna primeiro.

A ferramenta externa pode ser conectada depois, sem alterar o app inteiro.

# 26. Interface de provider

type AnalyticsProvider = {

sendEvent: (eventName: string, payload?: Record<string, unknown>) => Promise<void>;

};

Providers possíveis:

FirebaseAnalyticsProvider

PostHogAnalyticsProvider

ConsoleAnalyticsProvider

NoopAnalyticsProvider

# 27. Provider Noop

O NoopAnalyticsProvider não envia nada.

Usos:

- Analytics desativado;

- Ambiente de desenvolvimento;

- Testes;

- Usuário recusou consentimento.

# 28. Provider Console

O ConsoleAnalyticsProvider pode ser usado em desenvolvimento.

Ele apenas mostra eventos no console.

Nunca usar console provider para produção como fonte real de analytics.

# 29. Fluxo técnico de registro

Algum service chama analyticsService.track

→ analyticsConsent verifica se permitido

→ payload é sanitizado

→ evento é salvo ou enviado

→ se online, provider envia

→ se offline, analyticsQueue salva como pending

# 30. Quando registrar eventos

Eventos devem ser registrados principalmente em services, não em componentes visuais.

Exemplos:

- taskService.createTask registra task_created;

- taskService.completeTask registra task_completed;

- backupService.exportBackup registra backup_exported;

- themeService.setTheme registra theme_selected.

Telas podem registrar abertura de tela quando necessário:

- today_view_opened;

- focus_view_opened.

# 31. Evitar excesso de eventos

Não registrar eventos demais.

Evitar:

- Evento a cada renderização de tela;

- Evento a cada digitação;

- Evento a cada scroll;

- Evento a cada mensagem do avatar no MVP;

- Evento com payload muito detalhado.

# 32. Política de privacidade dentro do app

A política deve explicar em linguagem simples:

- O app funciona offline;

- O app salva dados principais no dispositivo;

- O app não exige conta no MVP;

- O app pode usar analytics opcional;

- Analytics não coleta conteúdo das tarefas;

- Backup manual é criado pelo usuário;

- O arquivo de backup pode conter dados privados;

- O usuário escolhe onde salvar o backup;

- O usuário pode apagar dados locais;

- O usuário pode desativar analytics.

# 33. Texto base para política de privacidade

Seus dados principais, como listas, tarefas, tags, recorrências e lembretes, ficam armazenados no seu dispositivo.

O app pode coletar dados de uso, se você permitir, para ajudar a melhorar o produto. Esses dados incluem eventos como telas acessadas, recursos utilizados e erros técnicos.

O app não coleta o conteúdo das suas tarefas, nomes de listas, nomes de tags ou observações.

Você pode desativar analytics a qualquer momento nas configurações.

O backup manual é gerado apenas quando você escolhe exportar seus dados. O arquivo de backup pode conter informações pessoais digitadas por você, por isso recomendamos salvá-lo em local seguro.

# 34. Declaração para loja

Antes de publicar, será necessário declarar com precisão quais dados o app coleta.

A declaração deve refletir a implementação real.

Se analytics estiver ativo, provavelmente será necessário declarar coleta de dados de uso e diagnósticos.

Não declarar coleta de conteúdo de tarefas se o app realmente não coletar esse conteúdo.

# 35. Termos que devem ser evitados no marketing

Evitar prometer:

- “100% privado” se usar analytics;

- “Sem nenhuma coleta” se analytics existir;

- “Backup automático” se não existir;

- “Nuvem segura” se não existir;

- “IA” se não houver IA real.

Preferir:

Seus dados principais ficam no seu dispositivo.

Analytics é opcional e não coleta o conteúdo das suas tarefas.

# 36. Configurações de privacidade

Na tela Configurações, incluir seção:

Privacidade

- Analytics: ativado/desativado

- Política de privacidade

- Apagar dados locais

Pós-MVP:

- Ver detalhes dos dados coletados

- Exportar todos os dados

- Limpar fila de analytics

# 37. Limpar dados locais

Essa função deve apagar dados principais do usuário.

Antes de executar, mostrar confirmação forte.

Texto recomendado:

Isso apagará suas listas, tarefas, tags, recorrências e configurações deste dispositivo.

Essa ação não pode ser desfeita, a menos que você tenha um backup.

Botões:

Apagar dados

Cancelar

# 38. Analytics e menores de idade

Como o app será publicado publicamente, a comunicação deve ser simples e cuidadosa.

Regras:

- Não coletar conteúdo pessoal sensível;

- Não usar linguagem enganosa;

- Não criar perfis baseados em conteúdo de tarefas;

- Não pedir dados desnecessários;

- Não solicitar localização, contatos ou arquivos pessoais sem necessidade.

# 39. Dados pessoais no backup

O backup pode conter dados pessoais porque inclui o que o usuário digitou.

Por isso:

- O app deve avisar o usuário;

- O app não deve enviar backup automaticamente;

- O app não deve anexar backup a analytics;

- O usuário decide onde salvar.

# 40. Segurança mínima

No MVP:

- Dados ficam no banco local do app;

- Backup JSON não será criptografado;

- App deve avisar para salvar backup em local seguro;

- Não solicitar permissões desnecessárias;

- Não acessar contatos;

- Não acessar localização;

- Não acessar fotos, exceto se o usuário selecionar arquivo de backup quando necessário.

# 41. Permissões do app

## Necessárias no MVP

- Notificações, se o usuário usar lembretes;

- Acesso a documentos/arquivos para importar backup;

- Compartilhamento/salvamento de arquivo para exportar backup.

## Não necessárias no MVP

- Localização;

- Contatos;

- Câmera;

- Microfone;

- Fotos;

- Calendário;

- Bluetooth;

- SMS;

- Telefone.

# 42. Regras para desenvolvimento

Todo novo evento de analytics deve responder a estas perguntas:

- Para que esse evento serve?

- Ele ajuda em decisão de produto ou marketing?

- Ele contém algum texto digitado pelo usuário?

- Ele pode ser representado por contagem, booleano ou código?

- Ele respeita o consentimento?

- Ele é necessário no MVP?

Se houver dúvida, não coletar.

# 43. Checklist para novo evento

Antes de adicionar evento, verificar:

[ ] Nome está em analyticsEvents.ts

[ ] Payload não contém texto privado

[ ] Payload usa códigos ou faixas

[ ] Evento respeita analytics_enabled

[ ] Evento não dispara em excesso

[ ] Evento tem finalidade clara

[ ] Evento não depende de internet para o app funcionar

# 44. Testes necessários

## Teste 1 — Usuário recusa analytics

Entrada:

- analytics_enabled = false.

Resultado esperado:

- Nenhum evento novo é salvo;

- Nenhum evento é enviado.

## Teste 2 — Usuário aceita analytics

Entrada:

- analytics_enabled = true.

Resultado esperado:

- Eventos permitidos são registrados.

## Teste 3 — Payload proibido é removido

Entrada:

analytics.track("task_created", {

description: "Pagar consulta médica",

hasDate: true,

});

Resultado esperado:

- description é removido ou evento é rejeitado;

- hasDate pode permanecer.

## Teste 4 — Evento offline fica pendente

Entrada:

- Analytics ativado;

- Sem internet;

- Criar tarefa.

Resultado esperado:

- Evento salvo como pending.

## Teste 5 — Eventos pendentes são enviados

Entrada:

- Eventos pending;

- Conexão disponível.

Resultado esperado:

- Eventos enviados;

- Status atualizado para sent ou removido.

## Teste 6 — Desativar analytics ignora pendentes

Entrada:

- Eventos pendentes;

- Usuário desativa analytics.

Resultado esperado:

- Não enviar pendentes;

- Marcar como ignored ou limpar fila.

## Teste 7 — Backup não envia conteúdo para analytics

Entrada:

- Exportar backup.

Resultado esperado:

- Evento pode registrar contagens/faixas;

- Não envia conteúdo do backup.

## Teste 8 — Erro técnico não envia conteúdo privado

Entrada:

- Erro ao criar tarefa.

Resultado esperado:

- Evento de erro contém área e código;

- Não contém descrição da tarefa.

# 45. Critérios de pronto do módulo

O módulo de analytics e privacidade estará pronto quando:

- Existir consentimento claro;

- Usuário puder aceitar analytics;

- Usuário puder recusar analytics;

- Usuário puder mudar decisão nas configurações;

- analyticsService.track respeitar consentimento;

- Eventos forem centralizados;

- Payloads forem sanitizados;

- Fila offline funcionar;

- Conteúdo privado não for coletado;

- Política de privacidade estiver acessível;

- Backup não for enviado automaticamente;

- Permissões desnecessárias não forem solicitadas;

- Testes principais forem realizados.

# 46. Limitações do MVP

O MVP não terá:

- Dashboard próprio de analytics;

- Experimentos A/B;

- Feature flags remotas;

- Identificação pessoal;

- Conta de usuário;

- Segmentação avançada;

- Coleta de conteúdo digitado;

- Coleta de localização;

- Coleta de contatos;

- Perfil comportamental complexo.

# 47. Evolução futura

## Pós-MVP

- Feature flags simples;

- Eventos de catálogo visual;

- Analytics de retenção mais avançado;

- Tela de detalhes de privacidade;

- Exportação completa dos dados do usuário;

- Limpeza manual da fila de analytics.

## Futuro

- Dashboard próprio;

- Experimentos A/B;

- Segmentação de usuários sem dados sensíveis;

- Métricas de funil;

- Métricas de retenção;

- Análise de conversão;

- Integração com backend próprio;

- Consentimento granular por categoria.

# 48. Próximo documento

O próximo documento recomendado é:

15-roadmap-de-desenvolvimento.md

Ele deverá organizar:

- Fases do projeto;

- Ordem de implementação;

- Sprints;

- Entregáveis por etapa;

- Critérios de pronto;

- Versões MVP, pós-MVP e futuras.
