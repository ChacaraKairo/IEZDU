# 7Banco de dados local

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 07 — Banco de Dados Local

## Objetivo deste documento

Este documento define a estrutura do banco de dados local do aplicativo.

O app será offline-first e usará SQLite como banco principal no MVP.

Este arquivo servirá como base para:

- Criação das migrations;

- Implementação dos repositories;

- Validação dos relacionamentos;

- Backup manual;

- Evolução futura para backend e sincronização.

# 1. Visão geral

O banco local precisa armazenar todos os dados essenciais do usuário no dispositivo.

No MVP, o banco local será responsável por:

- Listas;

- Tarefas;

- Tags;

- Relacionamento entre listas e tags;

- Grupos de tarefas;

- Tarefas recorrentes;

- Lembretes locais;

- Configurações;

- Tema ativo;

- Avatar ativo;

- Eventos de analytics pendentes;

- Controle de migrations.

# 2. Princípios do banco local

## 2.1 Offline-first

O banco local é a fonte principal dos dados no MVP.

O app não depende de backend para criar, editar, concluir ou excluir tarefas.

## 2.2 IDs locais estáveis

Todos os registros principais devem usar IDs em formato string, preferencialmente UUID.

Isso facilita futura sincronização com backend.

Exemplo:

9f87d7e2-4f5c-4e4c-94b5-0b92c7a43211

## 2.3 Datas em ISO 8601

Todas as datas devem ser armazenadas como texto em formato ISO 8601.

Exemplo:

2026-04-26T10:30:00.000Z

## 2.4 Campos de auditoria

Tabelas principais devem ter:

- created_at;

- updated_at;

- deleted_at, quando fizer sentido.

## 2.5 Exclusão lógica quando necessário

Para dados importantes, preferir deleted_at em vez de apagar imediatamente.

No MVP, a exclusão lógica ajuda em:

- Backup;

- Futuro sync;

- Possível restauração;

- Evitar perda acidental antes de confirmação.

## 2.6 SQL isolado em repositories

Nenhuma tela deve acessar SQLite diretamente.

Fluxo obrigatório:

Screen

→ Hook

→ Service

→ Repository

→ SQLite

# 3. Lista de tabelas do MVP

Tabelas principais:

- lists;

- tasks;

- tags;

- list_tags;

- task_groups;

- recurrence_rules;

- reminders;

- settings;

- theme_packs;

- avatar_packs;

- analytics_events_queue;

- schema_migrations.

# 4. Diagrama conceitual

lists 1 ─── N tasks

lists N ─── N tags

lists 1 ─── N task_groups

task_groups 1 ─── N tasks

tasks 1 ─── 0..1 recurrence_rules

tasks 1 ─── 0..1 reminders

settings guarda preferências globais

theme_packs guarda temas instalados

avatar_packs guarda avatares instalados

analytics_events_queue guarda eventos pendentes

schema_migrations controla versão do banco

# 5. Tabela schema_migrations

## Objetivo

Controlar quais migrations já foram aplicadas.

## SQL sugerido

CREATE TABLE IF NOT EXISTS schema_migrations (

version INTEGER PRIMARY KEY,

name TEXT NOT NULL,

applied_at TEXT NOT NULL

);

## Campos

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| version | INTEGER | Sim | Número da migration aplicada |
| name | TEXT | Sim | Nome descritivo da migration |
| applied_at | TEXT | Sim | Data em que foi aplicada |

# 6. Tabela lists

## Objetivo

Armazenar listas criadas pelo usuário.

## SQL sugerido

CREATE TABLE IF NOT EXISTS lists (

id TEXT PRIMARY KEY,

title TEXT NOT NULL,

default_date TEXT,

color TEXT,

icon TEXT,

archived_at TEXT,

created_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT

);

## Campos

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| id | TEXT | Sim | ID local da lista |
| title | TEXT | Sim | Título da lista |
| default_date | TEXT | Não | Data padrão herdada pelas tarefas |
| color | TEXT | Não | Cor visual da lista |
| icon | TEXT | Não | Ícone da lista |
| archived_at | TEXT | Não | Data de arquivamento |
| created_at | TEXT | Sim | Data de criação |
| updated_at | TEXT | Sim | Data da última alteração |
| deleted_at | TEXT | Não | Exclusão lógica |

## Índices sugeridos

CREATE INDEX IF NOT EXISTS idx_lists_deleted_at ON lists(deleted_at);

CREATE INDEX IF NOT EXISTS idx_lists_default_date ON lists(default_date);

## Regras

- title não pode ser vazio;

- Lista excluída não deve aparecer nas telas principais;

- Lista arquivada pode ficar oculta no MVP;

- default_date é opcional;

- Tarefas sem data própria podem herdar default_date.

# 7. Tabela tasks

## Objetivo

Armazenar tarefas comuns, tarefas geradas por recorrência e tarefas pertencentes a grupos.

## SQL sugerido

CREATE TABLE IF NOT EXISTS tasks (

id TEXT PRIMARY KEY,

list_id TEXT NOT NULL,

group_id TEXT,

recurrence_rule_id TEXT,

description TEXT NOT NULL,

note TEXT,

completed INTEGER NOT NULL DEFAULT 0,

completed_at TEXT,

specific_date TEXT,

priority TEXT,

estimated_minutes INTEGER,

manual_order INTEGER,

is_recurring_instance INTEGER NOT NULL DEFAULT 0,

recurrence_instance_date TEXT,

archived_at TEXT,

created_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT,

FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE,

FOREIGN KEY (group_id) REFERENCES task_groups(id) ON DELETE SET NULL,

FOREIGN KEY (recurrence_rule_id) REFERENCES recurrence_rules(id) ON DELETE SET NULL

);

## Campos

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| id | TEXT | Sim | ID local da tarefa |
| list_id | TEXT | Sim | Lista à qual a tarefa pertence |
| group_id | TEXT | Não | Grupo de tarefas, se existir |
| recurrence_rule_id | TEXT | Não | Regra de recorrência associada |
| description | TEXT | Sim | Texto da tarefa |
| note | TEXT | Não | Observação opcional |
| completed | INTEGER | Sim | 0 = pendente, 1 = concluída |
| completed_at | TEXT | Não | Data de conclusão |
| specific_date | TEXT | Não | Data própria da tarefa |
| priority | TEXT | Não | Prioridade manual |
| estimated_minutes | INTEGER | Não | Tempo estimado |
| manual_order | INTEGER | Não | Ordem manual |
| is_recurring_instance | INTEGER | Sim | Indica se é ocorrência recorrente |
| recurrence_instance_date | TEXT | Não | Data da ocorrência recorrente |
| archived_at | TEXT | Não | Data de arquivamento |
| created_at | TEXT | Sim | Data de criação |
| updated_at | TEXT | Sim | Data da última alteração |
| deleted_at | TEXT | Não | Exclusão lógica |

## Valores permitidos para priority

low

medium

high

Também pode ser NULL para tarefa sem prioridade.

## Índices sugeridos

CREATE INDEX IF NOT EXISTS idx_tasks_list_id ON tasks(list_id);

CREATE INDEX IF NOT EXISTS idx_tasks_group_id ON tasks(group_id);

CREATE INDEX IF NOT EXISTS idx_tasks_completed ON tasks(completed);

CREATE INDEX IF NOT EXISTS idx_tasks_specific_date ON tasks(specific_date);

CREATE INDEX IF NOT EXISTS idx_tasks_deleted_at ON tasks(deleted_at);

CREATE INDEX IF NOT EXISTS idx_tasks_recurrence_rule_id ON tasks(recurrence_rule_id);

## Regras

- description não pode ser vazia;

- completed deve ser 0 ou 1;

- Ao concluir, preencher completed_at;

- Ao desmarcar conclusão, limpar completed_at;

- Se specific_date existir, ela substitui a data da lista;

- Se specific_date não existir, a tarefa pode herdar lists.default_date;

- Tarefa excluída não deve aparecer nas telas principais;

- Tarefa concluída pode aparecer em seção separada.

# 8. Tabela tags

## Objetivo

Armazenar tags criadas pelo usuário.

## SQL sugerido

CREATE TABLE IF NOT EXISTS tags (

id TEXT PRIMARY KEY,

name TEXT NOT NULL,

color TEXT,

archived_at TEXT,

created_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT

);

## Campos

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| id | TEXT | Sim | ID local da tag |
| name | TEXT | Sim | Nome da tag |
| color | TEXT | Não | Cor da tag |
| archived_at | TEXT | Não | Data de arquivamento |
| created_at | TEXT | Sim | Data de criação |
| updated_at | TEXT | Sim | Data da última alteração |
| deleted_at | TEXT | Não | Exclusão lógica |

## Índices sugeridos

CREATE INDEX IF NOT EXISTS idx_tags_deleted_at ON tags(deleted_at);

CREATE INDEX IF NOT EXISTS idx_tags_name ON tags(name);

## Regras

- name não pode ser vazio;

- Tags excluídas não aparecem em filtros;

- No MVP, tags pertencem a listas, não diretamente a tarefas.

# 9. Tabela list_tags

## Objetivo

Representar o relacionamento muitos-para-muitos entre listas e tags.

## SQL sugerido

CREATE TABLE IF NOT EXISTS list_tags (

list_id TEXT NOT NULL,

tag_id TEXT NOT NULL,

created_at TEXT NOT NULL,

PRIMARY KEY (list_id, tag_id),

FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE,

FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE

);

## Campos

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| list_id | TEXT | Sim | ID da lista |
| tag_id | TEXT | Sim | ID da tag |
| created_at | TEXT | Sim | Data de associação |

## Índices sugeridos

CREATE INDEX IF NOT EXISTS idx_list_tags_tag_id ON list_tags(tag_id);

## Regras

- Uma mesma tag não deve ser associada duas vezes à mesma lista;

- Ao excluir lista, remover associações;

- Ao excluir tag, remover associações;

- Filtro por tag deve usar esta tabela.

# 10. Tabela task_groups

## Objetivo

Armazenar grupos de tarefas, principalmente criados pela quebra de tarefas grandes.

## SQL sugerido

CREATE TABLE IF NOT EXISTS task_groups (

id TEXT PRIMARY KEY,

list_id TEXT NOT NULL,

title TEXT NOT NULL,

source_task_id TEXT,

created_by TEXT NOT NULL DEFAULT 'breakdown',

created_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT,

FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE,

FOREIGN KEY (source_task_id) REFERENCES tasks(id) ON DELETE SET NULL

);

## Campos

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| id | TEXT | Sim | ID local do grupo |
| list_id | TEXT | Sim | Lista à qual o grupo pertence |
| title | TEXT | Sim | Nome do grupo |
| source_task_id | TEXT | Não | Tarefa original que originou o grupo |
| created_by | TEXT | Sim | Origem do grupo |
| created_at | TEXT | Sim | Data de criação |
| updated_at | TEXT | Sim | Data da última alteração |
| deleted_at | TEXT | Não | Exclusão lógica |

## Valores sugeridos para created_by

breakdown

manual

system

## Índices sugeridos

CREATE INDEX IF NOT EXISTS idx_task_groups_list_id ON task_groups(list_id);

CREATE INDEX IF NOT EXISTS idx_task_groups_deleted_at ON task_groups(deleted_at);

## Regras

- No MVP, grupos serão criados principalmente pelo motor de quebra;

- Um grupo pertence a uma lista;

- Tarefas podem pertencer a um grupo por tasks.group_id;

- Excluir grupo no MVP pode apenas desvincular tarefas ou ocultar grupo, conforme regra futura.

# 11. Tabela recurrence_rules

## Objetivo

Armazenar regras de recorrência simples para tarefas recorrentes.

## SQL sugerido

CREATE TABLE IF NOT EXISTS recurrence_rules (

id TEXT PRIMARY KEY,

task_id TEXT NOT NULL,

frequency TEXT NOT NULL,

interval_value INTEGER NOT NULL DEFAULT 1,

start_date TEXT NOT NULL,

next_occurrence_at TEXT NOT NULL,

time_of_day TEXT,

active INTEGER NOT NULL DEFAULT 1,

created_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT,

FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE

);

## Campos

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| id | TEXT | Sim | ID local da regra |
| task_id | TEXT | Sim | Tarefa modelo da recorrência |
| frequency | TEXT | Sim | Frequência da recorrência |
| interval_value | INTEGER | Sim | Intervalo entre ocorrências |
| start_date | TEXT | Sim | Data inicial |
| next_occurrence_at | TEXT | Sim | Próxima ocorrência |
| time_of_day | TEXT | Não | Horário opcional no formato HH:mm |
| active | INTEGER | Sim | 0 = inativa, 1 = ativa |
| created_at | TEXT | Sim | Data de criação |
| updated_at | TEXT | Sim | Data da última alteração |
| deleted_at | TEXT | Não | Exclusão lógica |

## Valores permitidos para frequency no MVP

daily

weekly

monthly

## Índices sugeridos

CREATE INDEX IF NOT EXISTS idx_recurrence_rules_task_id ON recurrence_rules(task_id);

CREATE INDEX IF NOT EXISTS idx_recurrence_rules_next_occurrence_at ON recurrence_rules(next_occurrence_at);

CREATE INDEX IF NOT EXISTS idx_recurrence_rules_active ON recurrence_rules(active);

## Regras

- No MVP, usar apenas diária, semanal e mensal;

- interval_value será 1 no MVP, mas permite evolução futura;

- Ao concluir uma tarefa recorrente, calcular nova next_occurrence_at;

- Recorrência deve funcionar offline;

- Recorrência deve ser incluída no backup.

# 12. Tabela reminders

## Objetivo

Armazenar lembretes locais associados a tarefas.

## SQL sugerido

CREATE TABLE IF NOT EXISTS reminders (

id TEXT PRIMARY KEY,

task_id TEXT NOT NULL,

remind_at TEXT NOT NULL,

notification_id TEXT,

active INTEGER NOT NULL DEFAULT 1,

created_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT,

FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE

);

## Campos

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| id | TEXT | Sim | ID local do lembrete |
| task_id | TEXT | Sim | Tarefa associada |
| remind_at | TEXT | Sim | Data e hora do lembrete |
| notification_id | TEXT | Não | ID retornado pelo sistema de notificações |
| active | INTEGER | Sim | 0 = inativo, 1 = ativo |
| created_at | TEXT | Sim | Data de criação |
| updated_at | TEXT | Sim | Data da última alteração |
| deleted_at | TEXT | Não | Exclusão lógica |

## Índices sugeridos

CREATE INDEX IF NOT EXISTS idx_reminders_task_id ON reminders(task_id);

CREATE INDEX IF NOT EXISTS idx_reminders_remind_at ON reminders(remind_at);

CREATE INDEX IF NOT EXISTS idx_reminders_active ON reminders(active);

## Regras

- No MVP, uma tarefa terá no máximo um lembrete;

- Ao excluir tarefa, cancelar lembrete associado;

- Ao editar lembrete, reagendar notificação local;

- Se usuário negar permissão, o lembrete pode ser salvo, mas notificação não será agendada.

# 13. Tabela settings

## Objetivo

Armazenar preferências globais do usuário em formato chave-valor.

## SQL sugerido

CREATE TABLE IF NOT EXISTS settings (

key TEXT PRIMARY KEY,

value TEXT NOT NULL,

updated_at TEXT NOT NULL

);

## Campos

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| key | TEXT | Sim | Nome da configuração |
| value | TEXT | Sim | Valor salvo como string ou JSON |
| updated_at | TEXT | Sim | Data da última alteração |

## Chaves iniciais sugeridas

onboarding_completed

analytics_enabled

notifications_enabled

active_theme_id

active_avatar_id

avatar_enabled

default_view_mode

last_backup_at

last_import_at

priority_config

breakdown_suggestions_enabled

## Regras

- Valores booleanos podem ser salvos como true ou false em texto;

- Objetos devem ser salvos como JSON;

- Settings devem ser incluídas no backup;

- Settings devem ser carregadas na inicialização do app.

# 14. Tabela theme_packs

## Objetivo

Armazenar temas instalados ou embutidos no app.

No MVP, os temas podem ser embutidos no código. Esta tabela prepara o app para evolução futura com temas baixáveis.

## SQL sugerido

CREATE TABLE IF NOT EXISTS theme_packs (

id TEXT PRIMARY KEY,

name TEXT NOT NULL,

version INTEGER NOT NULL,

source TEXT NOT NULL,

theme_json TEXT NOT NULL,

installed_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT

);

## Campos

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| id | TEXT | Sim | ID do tema |
| name | TEXT | Sim | Nome do tema |
| version | INTEGER | Sim | Versão do tema |
| source | TEXT | Sim | Origem do tema |
| theme_json | TEXT | Sim | Tokens do tema em JSON |
| installed_at | TEXT | Sim | Data de instalação |
| updated_at | TEXT | Sim | Data da última alteração |
| deleted_at | TEXT | Não | Remoção lógica |

## Valores sugeridos para source

bundled

remote

imported

## Regras

- No MVP, temas principais podem estar no código e/ou seedados nesta tabela;

- Tema ativo deve ser salvo em settings.active_theme_id;

- Tema precisa ser validado antes de aplicar;

- Backup deve salvar pelo menos o ID do tema ativo.

# 15. Tabela avatar_packs

## Objetivo

Armazenar avatares instalados ou embutidos no app.

No MVP, os avatares serão embutidos no app, mas a tabela prepara o projeto para avatares baixáveis no futuro.

## SQL sugerido

CREATE TABLE IF NOT EXISTS avatar_packs (

id TEXT PRIMARY KEY,

name TEXT NOT NULL,

version INTEGER NOT NULL,

source TEXT NOT NULL,

manifest_json TEXT NOT NULL,

installed_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT

);

## Campos

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| id | TEXT | Sim | ID do avatar |
| name | TEXT | Sim | Nome do avatar |
| version | INTEGER | Sim | Versão do avatar |
| source | TEXT | Sim | Origem do avatar |
| manifest_json | TEXT | Sim | Manifesto do avatar em JSON |
| installed_at | TEXT | Sim | Data de instalação |
| updated_at | TEXT | Sim | Data da última alteração |
| deleted_at | TEXT | Não | Remoção lógica |

## Valores sugeridos para source

bundled

remote

imported

## Regras

- Avatar ativo deve ser salvo em settings.active_avatar_id;

- Ativação/desativação deve ser salva em settings.avatar_enabled;

- Manifesto deve indicar imagens disponíveis;

- Backup deve salvar pelo menos o ID do avatar ativo.

# 16. Tabela analytics_events_queue

## Objetivo

Armazenar eventos de analytics ainda não enviados.

Isso permite registrar eventos offline e enviar depois, caso o usuário tenha permitido analytics.

## SQL sugerido

CREATE TABLE IF NOT EXISTS analytics_events_queue (

id TEXT PRIMARY KEY,

event_name TEXT NOT NULL,

payload_json TEXT,

status TEXT NOT NULL DEFAULT 'pending',

attempts INTEGER NOT NULL DEFAULT 0,

last_error TEXT,

created_at TEXT NOT NULL,

sent_at TEXT

);

## Campos

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| id | TEXT | Sim | ID local do evento |
| event_name | TEXT | Sim | Nome do evento |
| payload_json | TEXT | Não | Dados não sensíveis do evento |
| status | TEXT | Sim | Status de envio |
| attempts | INTEGER | Sim | Quantidade de tentativas |
| last_error | TEXT | Não | Último erro de envio |
| created_at | TEXT | Sim | Data de criação |
| sent_at | TEXT | Não | Data de envio |

## Valores permitidos para status

pending

sent

failed

ignored

## Índices sugeridos

CREATE INDEX IF NOT EXISTS idx_analytics_events_status ON analytics_events_queue(status);

CREATE INDEX IF NOT EXISTS idx_analytics_events_created_at ON analytics_events_queue(created_at);

## Regras

- Só registrar eventos se analytics estiver permitido;

- Nunca salvar conteúdo de tarefas, listas, tags ou observações;

- Eventos enviados podem ser limpos periodicamente;

- Eventos com erro podem ser retentados.

# 17. Regra de data efetiva

A data efetiva de uma tarefa é calculada em runtime.

Ela não precisa ser armazenada inicialmente.

## Fórmula

effective_date = tasks.specific_date ?? lists.default_date

## Regras

- Se tasks.specific_date existir, usar ela;

- Se não existir, usar lists.default_date;

- Se nenhuma existir, a tarefa é sem data;

- Tela Hoje usa data efetiva;

- Tela Atrasadas usa data efetiva;

- Tela Próximas usa data efetiva;

- Fila de prioridade usa data efetiva.

# 18. Estratégia para tarefas recorrentes

No MVP, a recorrência será simples.

## Estratégia recomendada

- A tarefa original funciona como modelo;

- A regra fica em recurrence_rules;

- Ao concluir uma ocorrência, o app atualiza next_occurrence_at;

- O app pode exibir a próxima ocorrência com base na regra;

- Se necessário, pode criar uma nova tarefa-instância com is_recurring_instance = 1.

## Decisão inicial recomendada

Para simplificar o MVP:

Usar uma tarefa modelo + regra de recorrência, sem pré-gerar muitas ocorrências futuras.

Isso evita criar muitos registros desnecessários.

# 19. Estratégia para lembretes

No MVP:

- Uma tarefa pode ter no máximo um lembrete;

- O lembrete fica em reminders;

- notification_id guarda o ID retornado pelo sistema;

- Ao editar lembrete, cancelar e reagendar notificação;

- Ao excluir tarefa, cancelar notificação.

# 20. Estratégia para grupos

Grupos serão usados principalmente na quebra de tarefas grandes.

Fluxo:

Usuário cria tarefa grande

→ App sugere quebra

→ Usuário aceita

→ Criar task_group

→ Criar tarefas menores com group_id

No MVP, grupos aparecem dentro da tela de detalhes da lista.

# 21. Dados incluídos no backup

O backup deve incluir:

- lists;

- tasks;

- tags;

- list_tags;

- task_groups;

- recurrence_rules;

- reminders;

- settings;

- Tema ativo;

- Avatar ativo;

- Versão do backup;

- Data de exportação.

No MVP, não é obrigatório incluir:

- analytics_events_queue;

- Logs internos;

- Migrations;

- Cache futuro;

- Catálogos remotos.

# 22. Formato conceitual do backup

{

"app": "FlowTask",

"backupVersion": 1,

"exportedAt": "2026-04-26T10:30:00.000Z",

"data": {

"lists": [],

"tasks": [],

"tags": [],

"listTags": [],

"taskGroups": [],

"recurrenceRules": [],

"reminders": [],

"settings": []

}

}

# 23. Estratégia de importação de backup

## MVP

A importação substituirá os dados atuais.

Fluxo:

Selecionar arquivo

→ Validar JSON

→ Validar versão

→ Mostrar resumo

→ Confirmar

→ Apagar dados atuais das tabelas principais

→ Inserir dados do backup

→ Atualizar configurações

→ Recarregar app

## Pós-MVP

Poderá existir:

- Mesclar backup com dados atuais;

- Resolver conflitos;

- Restaurar apenas listas selecionadas;

- Restaurar apenas configurações.

# 24. Ordem sugerida das migrations

## Migration 1 — Estrutura base

Criar:

- schema_migrations;

- settings.

## Migration 2 — Organização principal

Criar:

- lists;

- tasks.

## Migration 3 — Tags

Criar:

- tags;

- list_tags.

## Migration 4 — Grupos

Criar:

- task_groups;

- adicionar group_id em tasks, se necessário.

## Migration 5 — Recorrência

Criar:

- recurrence_rules;

- adicionar campos de recorrência em tasks, se necessário.

## Migration 6 — Lembretes

Criar:

- reminders.

## Migration 7 — Personalização

Criar:

- theme_packs;

- avatar_packs.

## Migration 8 — Analytics

Criar:

- analytics_events_queue.

# 25. SQL consolidado inicial

Este SQL representa uma visão consolidada do schema inicial.

Na implementação real, ele deve ser dividido em migrations.

CREATE TABLE IF NOT EXISTS schema_migrations (

version INTEGER PRIMARY KEY,

name TEXT NOT NULL,

applied_at TEXT NOT NULL

);

CREATE TABLE IF NOT EXISTS settings (

key TEXT PRIMARY KEY,

value TEXT NOT NULL,

updated_at TEXT NOT NULL

);

CREATE TABLE IF NOT EXISTS lists (

id TEXT PRIMARY KEY,

title TEXT NOT NULL,

default_date TEXT,

color TEXT,

icon TEXT,

archived_at TEXT,

created_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT

);

CREATE TABLE IF NOT EXISTS task_groups (

id TEXT PRIMARY KEY,

list_id TEXT NOT NULL,

title TEXT NOT NULL,

source_task_id TEXT,

created_by TEXT NOT NULL DEFAULT 'breakdown',

created_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT,

FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE

);

CREATE TABLE IF NOT EXISTS tasks (

id TEXT PRIMARY KEY,

list_id TEXT NOT NULL,

group_id TEXT,

recurrence_rule_id TEXT,

description TEXT NOT NULL,

note TEXT,

completed INTEGER NOT NULL DEFAULT 0,

completed_at TEXT,

specific_date TEXT,

priority TEXT,

estimated_minutes INTEGER,

manual_order INTEGER,

is_recurring_instance INTEGER NOT NULL DEFAULT 0,

recurrence_instance_date TEXT,

archived_at TEXT,

created_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT,

FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE,

FOREIGN KEY (group_id) REFERENCES task_groups(id) ON DELETE SET NULL

);

CREATE TABLE IF NOT EXISTS tags (

id TEXT PRIMARY KEY,

name TEXT NOT NULL,

color TEXT,

archived_at TEXT,

created_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT

);

CREATE TABLE IF NOT EXISTS list_tags (

list_id TEXT NOT NULL,

tag_id TEXT NOT NULL,

created_at TEXT NOT NULL,

PRIMARY KEY (list_id, tag_id),

FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE,

FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE

);

CREATE TABLE IF NOT EXISTS recurrence_rules (

id TEXT PRIMARY KEY,

task_id TEXT NOT NULL,

frequency TEXT NOT NULL,

interval_value INTEGER NOT NULL DEFAULT 1,

start_date TEXT NOT NULL,

next_occurrence_at TEXT NOT NULL,

time_of_day TEXT,

active INTEGER NOT NULL DEFAULT 1,

created_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT,

FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE

);

CREATE TABLE IF NOT EXISTS reminders (

id TEXT PRIMARY KEY,

task_id TEXT NOT NULL,

remind_at TEXT NOT NULL,

notification_id TEXT,

active INTEGER NOT NULL DEFAULT 1,

created_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT,

FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE

);

CREATE TABLE IF NOT EXISTS theme_packs (

id TEXT PRIMARY KEY,

name TEXT NOT NULL,

version INTEGER NOT NULL,

source TEXT NOT NULL,

theme_json TEXT NOT NULL,

installed_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT

);

CREATE TABLE IF NOT EXISTS avatar_packs (

id TEXT PRIMARY KEY,

name TEXT NOT NULL,

version INTEGER NOT NULL,

source TEXT NOT NULL,

manifest_json TEXT NOT NULL,

installed_at TEXT NOT NULL,

updated_at TEXT NOT NULL,

deleted_at TEXT

);

CREATE TABLE IF NOT EXISTS analytics_events_queue (

id TEXT PRIMARY KEY,

event_name TEXT NOT NULL,

payload_json TEXT,

status TEXT NOT NULL DEFAULT 'pending',

attempts INTEGER NOT NULL DEFAULT 0,

last_error TEXT,

created_at TEXT NOT NULL,

sent_at TEXT

);

# 26. Índices consolidados sugeridos

CREATE INDEX IF NOT EXISTS idx_lists_deleted_at ON lists(deleted_at);

CREATE INDEX IF NOT EXISTS idx_lists_default_date ON lists(default_date);

CREATE INDEX IF NOT EXISTS idx_tasks_list_id ON tasks(list_id);

CREATE INDEX IF NOT EXISTS idx_tasks_group_id ON tasks(group_id);

CREATE INDEX IF NOT EXISTS idx_tasks_completed ON tasks(completed);

CREATE INDEX IF NOT EXISTS idx_tasks_specific_date ON tasks(specific_date);

CREATE INDEX IF NOT EXISTS idx_tasks_deleted_at ON tasks(deleted_at);

CREATE INDEX IF NOT EXISTS idx_tasks_recurrence_rule_id ON tasks(recurrence_rule_id);

CREATE INDEX IF NOT EXISTS idx_tags_deleted_at ON tags(deleted_at);

CREATE INDEX IF NOT EXISTS idx_tags_name ON tags(name);

CREATE INDEX IF NOT EXISTS idx_list_tags_tag_id ON list_tags(tag_id);

CREATE INDEX IF NOT EXISTS idx_task_groups_list_id ON task_groups(list_id);

CREATE INDEX IF NOT EXISTS idx_task_groups_deleted_at ON task_groups(deleted_at);

CREATE INDEX IF NOT EXISTS idx_recurrence_rules_task_id ON recurrence_rules(task_id);

CREATE INDEX IF NOT EXISTS idx_recurrence_rules_next_occurrence_at ON recurrence_rules(next_occurrence_at);

CREATE INDEX IF NOT EXISTS idx_recurrence_rules_active ON recurrence_rules(active);

CREATE INDEX IF NOT EXISTS idx_reminders_task_id ON reminders(task_id);

CREATE INDEX IF NOT EXISTS idx_reminders_remind_at ON reminders(remind_at);

CREATE INDEX IF NOT EXISTS idx_reminders_active ON reminders(active);

CREATE INDEX IF NOT EXISTS idx_analytics_events_status ON analytics_events_queue(status);

CREATE INDEX IF NOT EXISTS idx_analytics_events_created_at ON analytics_events_queue(created_at);

# 27. Regras de integridade

## Listas

- Não permitir lista sem título;

- Ao excluir lista, tarefas relacionadas podem ser excluídas logicamente pelo service;

- No banco, ON DELETE CASCADE é permitido, mas o app deve confirmar antes.

## Tarefas

- Não permitir tarefa sem descrição;

- Tarefa precisa pertencer a uma lista;

- Tarefa concluída deve ter completed_at;

- Tarefa pendente não deve ter completed_at;

- Prioridade deve ser low, medium, high ou NULL.

## Tags

- Não permitir tag sem nome;

- Não permitir duplicidade exata de tag se possível;

- Tags excluídas não devem aparecer em filtros.

## Recorrência

- Regra de recorrência deve pertencer a uma tarefa;

- Frequência deve ser daily, weekly ou monthly no MVP;

- next_occurrence_at deve ser recalculado ao concluir.

## Lembretes

- Lembrete deve pertencer a uma tarefa;

- No MVP, uma tarefa deve ter no máximo um lembrete ativo;

- Lembrete removido deve cancelar notificação local.

# 28. Observações sobre SQLite e chaves estrangeiras

SQLite precisa estar com foreign keys habilitadas.

Ao abrir conexão, executar:

PRAGMA foreign_keys = ON;

Sem isso, regras de relacionamento podem não funcionar corretamente.

# 29. Pontos de atenção

## 29.1 Ciclo entre tasks e recurrence_rules

Existe uma referência de tasks.recurrence_rule_id para recurrence_rules.id e também recurrence_rules.task_id para tasks.id.

Isso pode complicar a criação inicial.

Alternativa mais simples:

- Remover tasks.recurrence_rule_id;

- Manter apenas recurrence_rules.task_id;

- Buscar recorrência pela tabela recurrence_rules.

Recomendação para implementação:

Usar apenas recurrence_rules.task_id no MVP para evitar ciclo desnecessário.

## 29.2 Excluir lista com tarefas

Mesmo com ON DELETE CASCADE, o service deve controlar a exclusão.

Recomendação:

- Confirmar exclusão;

- Aplicar deleted_at na lista;

- Aplicar deleted_at nas tarefas relacionadas, se necessário;

- Não apagar fisicamente no primeiro momento.

## 29.3 Data efetiva não armazenada

A data efetiva é derivada.

Não armazenar inicialmente para evitar inconsistência.

Se performance exigir no futuro, poderá ser criado um campo cache.

# 30. Versão recomendada do schema para implementação

Apesar do SQL consolidado listar tasks.recurrence_rule_id, a versão recomendada para implementação inicial deve evitar ciclo.

## Ajuste recomendado

Na tabela tasks, remover:

recurrence_rule_id TEXT

E remover índice:

idx_tasks_recurrence_rule_id

A recorrência será encontrada por:

SELECT * FROM recurrence_rules WHERE task_id = ? AND deleted_at IS NULL;

Esta será a abordagem preferida no código.

# 31. Próximo documento

O próximo documento recomendado é:

08-regras-de-negocio.md

Ele deverá definir:

- Regras de listas;

- Regras de tarefas;

- Regra de data efetiva;

- Regras de recorrência;

- Regras de prioridade;

- Regras de quebra de tarefas;

- Regras de backup;

- Regras de analytics;

- Regras de exclusão;

- Regras de notificações.
