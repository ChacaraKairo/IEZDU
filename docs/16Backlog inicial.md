# 16Backlog inicial

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 16 — Backlog Inicial

## Objetivo deste documento

Este documento transforma o roadmap em um backlog inicial de desenvolvimento.

A intenção é sair da visão estratégica e chegar em tarefas executáveis, organizadas por épicos, histórias, tarefas técnicas e critérios de aceite.

Este arquivo servirá como guia prático para iniciar a implementação do app.

# 1. Como usar este backlog

O backlog deve ser usado em ordem de prioridade.

Cada épico representa uma área grande do produto.

Cada história representa uma entrega de valor.

Cada checklist representa tarefas menores que podem ser executadas durante o desenvolvimento.

# 2. Prioridades

## P0 — Obrigatório para o MVP

Sem isso, o app não entrega o valor principal.

## P1 — Muito importante

Deve entrar no MVP se possível, mas pode ser simplificado.

## P2 — Importante, mas pode ficar para depois

Bom para o produto, mas não deve bloquear a primeira versão.

## P3 — Futuro

Não entra no MVP.

# 3. Épicos do MVP

## P0

- Setup técnico;

- Banco local;

- Listas;

- Tarefas;

- Datas flexíveis;

- Tela Hoje;

- Tela Detalhes da Lista;

- Tela Foco;

- Motor de prioridade;

- Backup manual;

- Configurações básicas;

- Testes mínimos;

- Publicação Android.

## P1

- Tags;

- Quebra de tarefas grandes;

- Grupos de tarefas;

- Recorrência simples;

- Lembretes locais;

- Analytics opcional;

- Política de privacidade;

- Termos de uso.

## P2

- Avatar companion básico;

- Temas básicos;

- Modo compacto;

- Onboarding;

- Polimento visual.

## P3

- Catálogo remoto;

- Backup em nuvem;

- Sync;

- IA;

- iOS;

- Compras internas;

- Estatísticas avançadas;

- Kanban;

- Calendário.

# 4. Backlog por épico

# Épico 1 — Setup Técnico

## Prioridade

P0

## Objetivo

Criar a base do projeto React Native com Expo, TypeScript e navegação inicial.

## História 1.1 — Criar projeto Expo

Como desenvolvedor, quero criar o projeto mobile para começar a implementação do aplicativo.

### Tarefas

- Criar projeto Expo;

- Configurar TypeScript;

- Rodar app no emulador ou dispositivo Android;

- Criar estrutura inicial de pastas;

- Criar README inicial;

- Inicializar Git.

### Critérios de aceite

- O app abre sem erro;

- O projeto usa TypeScript;

- O projeto roda no Android;

- Existe estrutura inicial de pastas;

- Existe README inicial.

## História 1.2 — Configurar navegação por abas

Como usuário, quero acessar as principais áreas do app por abas inferiores.

### Tarefas

- Instalar/configurar Expo Router;

- Criar layout principal;

- Criar abas Hoje, Listas, Foco, Visual e Ajustes;

- Criar telas placeholder;

- Testar troca entre abas.

### Critérios de aceite

- A barra de abas aparece;

- O usuário consegue trocar de aba;

- Cada aba abre uma tela placeholder;

- A navegação não gera erro.

## História 1.3 — Criar estrutura base de providers

Como desenvolvedor, quero uma estrutura de providers para carregar tema, avatar, banco e configurações.

### Tarefas

- Criar pasta src/app/providers;

- Criar AppProviders;

- Criar useAppReady placeholder;

- Preparar local para ThemeProvider;

- Preparar local para AvatarProvider.

### Critérios de aceite

- O app renderiza passando por AppProviders;

- Providers estão centralizados;

- A estrutura permite adicionar banco e settings depois.

# Épico 2 — Banco Local e Migrations

## Prioridade

P0

## Objetivo

Criar a infraestrutura de SQLite local, migrations e repositories.

## História 2.1 — Configurar SQLite

Como app offline-first, preciso salvar dados localmente no dispositivo.

### Tarefas

- Instalar/configurar expo-sqlite;

- Criar src/database/connection.ts;

- Habilitar PRAGMA foreign_keys = ON;

- Criar função para obter conexão;

- Testar criação de tabela simples.

### Critérios de aceite

- SQLite inicializa ao abrir app;

- Foreign keys são habilitadas;

- O app consegue executar SQL básico;

- Nenhuma tela acessa SQLite diretamente.

## História 2.2 — Criar sistema de migrations

Como desenvolvedor, quero migrations para evoluir o banco sem perder dados.

### Tarefas

- Criar tabela schema_migrations;

- Criar migrations.ts;

- Criar lista de migrations versionadas;

- Executar migrations pendentes na inicialização;

- Registrar migrations aplicadas.

### Critérios de aceite

- Migrations rodam uma vez;

- Migrations aplicadas ficam registradas;

- Reabrir o app não duplica migrations;

- Erros de migration são tratados.

## História 2.3 — Criar tabelas principais

Como app de tarefas, preciso armazenar listas, tarefas e tags.

### Tarefas

- Criar tabela settings;

- Criar tabela lists;

- Criar tabela tasks;

- Criar tabela tags;

- Criar tabela list_tags;

- Criar índices principais.

### Critérios de aceite

- Tabelas existem no banco;

- Relações funcionam;

- Índices principais existem;

- O app inicializa sem erro.

## História 2.4 — Criar tabelas avançadas do MVP

Como app inteligente, preciso armazenar grupos, recorrência, lembretes, temas, avatares e analytics.

### Tarefas

- Criar tabela task_groups;

- Criar tabela recurrence_rules;

- Criar tabela reminders;

- Criar tabela theme_packs;

- Criar tabela avatar_packs;

- Criar tabela analytics_events_queue;

- Criar índices principais.

### Critérios de aceite

- Todas as tabelas do MVP existem;

- Relações estão configuradas;

- App inicializa com banco completo;

- Estrutura está pronta para repositories.

## História 2.5 — Criar repositories base

Como desenvolvedor, quero repositories para isolar acesso ao SQLite.

### Tarefas

- Criar pasta src/database/repositories;

- Criar settingsRepository;

- Criar listRepository;

- Criar taskRepository;

- Criar helpers de insert/update;

- Criar padrão de tratamento de erros.

### Critérios de aceite

- Services podem chamar repositories;

- SQL não fica nas telas;

- Repositories retornam objetos tipados;

- Erros são tratados de forma padronizada.

# Épico 3 — Listas

## Prioridade

P0

## Objetivo

Permitir que o usuário crie e gerencie listas.

## História 3.1 — Criar lista

Como usuário, quero criar uma lista para organizar minhas tarefas.

### Tarefas

- Criar listTypes;

- Criar listValidators;

- Criar listService.createList;

- Criar modal Criar Lista;

- Criar formulário com título;

- Salvar lista no SQLite;

- Atualizar tela Listas.

### Critérios de aceite

- Usuário cria lista com título;

- Lista aparece na tela Listas;

- Lista recebe created_at e updated_at;

- Título vazio é bloqueado.

## História 3.2 — Ver listas

Como usuário, quero ver todas as minhas listas.

### Tarefas

- Criar useLists;

- Criar tela Listas funcional;

- Criar componente ListCard;

- Exibir título da lista;

- Exibir quantidade de tarefas;

- Exibir progresso básico.

### Critérios de aceite

- Listas salvas aparecem;

- Lista excluída não aparece;

- Empty state aparece quando não há listas;

- Tocar em lista abre Detalhes da Lista.

## História 3.3 — Editar lista

Como usuário, quero editar uma lista existente.

### Tarefas

- Criar listService.updateList;

- Criar modal Editar Lista;

- Permitir alterar título;

- Permitir alterar data padrão;

- Salvar alterações;

- Atualizar updated_at.

### Critérios de aceite

- Usuário edita título;

- Usuário altera data padrão;

- Lista atualiza na interface;

- Título vazio é bloqueado.

## História 3.4 — Excluir lista

Como usuário, quero excluir uma lista que não uso mais.

### Tarefas

- Criar confirmação de exclusão;

- Criar listService.deleteList;

- Aplicar deleted_at;

- Ocultar lista excluída;

- Ocultar tarefas da lista excluída.

### Critérios de aceite

- App pede confirmação;

- Lista excluída some da tela;

- Tarefas da lista não aparecem nas visões;

- Tags não são excluídas automaticamente.

# Épico 4 — Tarefas

## Prioridade

P0

## Objetivo

Permitir que o usuário crie, edite, conclua e exclua tarefas.

## História 4.1 — Criar tarefa

Como usuário, quero criar tarefas dentro de uma lista.

### Tarefas

- Criar taskTypes;

- Criar taskValidators;

- Criar taskService.createTask;

- Criar modal Criar Tarefa;

- Campo descrição;

- Campo prioridade;

- Campo tempo estimado;

- Campo data específica;

- Salvar tarefa no SQLite.

### Critérios de aceite

- Usuário cria tarefa com descrição;

- Tarefa aparece na lista correta;

- Tarefa começa pendente;

- Descrição vazia é bloqueada.

## História 4.2 — Ver tarefas da lista

Como usuário, quero ver as tarefas dentro de uma lista.

### Tarefas

- Criar useTasks;

- Criar componente TaskItem;

- Exibir pendentes;

- Exibir concluídas em seção separada;

- Exibir data/prioridade/tempo quando existirem.

### Critérios de aceite

- Tarefas aparecem na lista correta;

- Concluídas ficam separadas ou identificadas;

- Tarefas excluídas não aparecem.

## História 4.3 — Editar tarefa

Como usuário, quero alterar os dados de uma tarefa.

### Tarefas

- Criar taskService.updateTask;

- Criar modal Editar Tarefa;

- Permitir alterar descrição;

- Permitir alterar data;

- Permitir alterar prioridade;

- Permitir alterar tempo estimado;

- Permitir mover para outra lista.

### Critérios de aceite

- Usuário edita tarefa;

- Alterações aparecem na interface;

- updated_at muda;

- Descrição vazia é bloqueada.

## História 4.4 — Concluir e desmarcar tarefa

Como usuário, quero marcar tarefas como concluídas e desfazer se necessário.

### Tarefas

- Criar taskService.completeTask;

- Criar taskService.uncompleteTask;

- Atualizar completed;

- Atualizar completed_at;

- Atualizar UI;

- Atualizar progresso da lista.

### Critérios de aceite

- Tarefa pendente vira concluída;

- completed_at é preenchido;

- Tarefa concluída pode voltar para pendente;

- completed_at é limpo ao desmarcar.

## História 4.5 — Excluir tarefa

Como usuário, quero excluir uma tarefa que não preciso mais.

### Tarefas

- Criar confirmação;

- Criar taskService.deleteTask;

- Aplicar deleted_at;

- Cancelar lembrete associado, se existir;

- Remover da UI.

### Critérios de aceite

- App pede confirmação;

- Tarefa excluída não aparece;

- Exclusão não apaga a lista.

# Épico 5 — Datas Flexíveis

## Prioridade

P0

## Objetivo

Implementar a regra central de data herdada da lista e data específica da tarefa.

## História 5.1 — Data padrão da lista

Como usuário, quero definir uma data padrão para uma lista.

### Tarefas

- Adicionar campo de data no modal de lista;

- Salvar default_date;

- Permitir remover data;

- Mostrar data padrão no ListCard e Detalhes da Lista.

### Critérios de aceite

- Lista pode ter data padrão;

- Lista pode ficar sem data;

- Data aparece na interface.

## História 5.2 — Data específica da tarefa

Como usuário, quero definir uma data própria para uma tarefa.

### Tarefas

- Criar modal Escolher Data;

- Permitir hoje, amanhã, próxima semana e personalizada;

- Salvar specific_date;

- Permitir remover data específica;

- Mostrar origem da data.

### Critérios de aceite

- Tarefa pode ter data própria;

- Data própria substitui data da lista;

- Data própria pode ser removida.

## História 5.3 — Calcular data efetiva

Como sistema, preciso calcular a data usada para organizar a tarefa.

### Tarefas

- Criar taskDateUtils;

- Implementar getEffectiveDate;

- Usar em views;

- Usar em Foco;

- Criar testes básicos.

### Critérios de aceite

- Tarefa com data própria usa data própria;

- Tarefa sem data própria usa data da lista;

- Tarefa sem nenhuma data é sem data.

# Épico 6 — Tela Hoje e Visões

## Prioridade

P0

## Objetivo

Mostrar ao usuário o que ele precisa fazer hoje.

## História 6.1 — Tela Hoje

Como usuário, quero ver minhas tarefas de hoje.

### Tarefas

- Criar todayService;

- Criar useTodayTasks;

- Criar tela Hoje funcional;

- Exibir tarefas de hoje;

- Exibir progresso do dia;

- Permitir concluir tarefas.

### Critérios de aceite

- Tarefas de hoje aparecem corretamente;

- Concluir tarefa atualiza tela;

- Empty state aparece quando não há tarefas.

## História 6.2 — Seção Atrasadas

Como usuário, quero ver tarefas atrasadas para reorganizar pendências.

### Tarefas

- Criar overdueService;

- Buscar tarefas atrasadas;

- Exibir seção Atrasadas na tela Hoje;

- Permitir abrir e concluir tarefas atrasadas.

### Critérios de aceite

- Tarefas atrasadas pendentes aparecem;

- Tarefas concluídas não aparecem como atrasadas;

- Tarefas sem data não aparecem como atrasadas.

## História 6.3 — Próximas tarefas

Como usuário, quero ver tarefas futuras próximas.

### Tarefas

- Criar upcomingService;

- Buscar tarefas futuras;

- Exibir seção simples de próximas;

- Limitar quantidade exibida no MVP.

### Critérios de aceite

- Tarefas futuras aparecem;

- Tarefas de hoje não aparecem como futuras;

- Tarefas atrasadas não aparecem como futuras.

# Épico 7 — Tags

## Prioridade

P1

## Objetivo

Permitir organização de listas por contexto.

## História 7.1 — Criar e editar tags

Como usuário, quero criar tags para classificar listas.

### Tarefas

- Criar tagRepository;

- Criar tagService;

- Criar formulário simples de tag;

- Permitir nome e cor;

- Validar nome.

### Critérios de aceite

- Usuário cria tag;

- Usuário edita tag;

- Tag aparece em seleção de lista;

- Nome vazio é bloqueado.

## História 7.2 — Associar tags a listas

Como usuário, quero vincular tags às minhas listas.

### Tarefas

- Criar listTagRepository;

- Adicionar seleção de tags no modal de lista;

- Salvar relações em list_tags;

- Mostrar tags no card da lista.

### Critérios de aceite

- Lista pode ter várias tags;

- Tag pode estar em várias listas;

- Não há associação duplicada.

## História 7.3 — Filtrar listas por tag

Como usuário, quero filtrar listas por tag.

### Tarefas

- Criar filtro na tela Listas;

- Buscar listas por tag;

- Permitir limpar filtro.

### Critérios de aceite

- Filtro mostra apenas listas da tag;

- Limpar filtro mostra todas as listas;

- Tags excluídas não aparecem.

# Épico 8 — Motor de Prioridade e Foco

## Prioridade

P0

## Objetivo

Criar fila de prioridade e recomendação de próxima tarefa.

## História 8.1 — Calcular score de prioridade

Como sistema, quero calcular a prioridade de cada tarefa.

### Tarefas

- Criar priorityTypes;

- Criar priorityConfig;

- Criar taskScoring;

- Implementar score por data;

- Implementar score por prioridade manual;

- Implementar score por tempo estimado;

- Implementar score por idade;

- Implementar motivos.

### Critérios de aceite

- Tarefa atrasada recebe mais pontos;

- Tarefa de hoje recebe pontos;

- Prioridade alta influencia;

- Tempo curto influencia;

- Motivos são retornados.

## História 8.2 — Montar fila de prioridade

Como usuário, quero ver uma fila com as tarefas mais importantes primeiro.

### Tarefas

- Criar priorityEngine;

- Filtrar tarefas elegíveis;

- Ordenar por score;

- Aplicar critérios de desempate;

- Retornar tarefa recomendada.

### Critérios de aceite

- Concluídas não entram;

- Excluídas não entram;

- Fila vem ordenada;

- Primeira tarefa é recomendada.

## História 8.3 — Criar Tela Foco

Como usuário, quero saber qual tarefa fazer agora.

### Tarefas

- Criar focusService;

- Criar useFocusQueue;

- Criar tela Foco;

- Exibir tarefa recomendada;

- Exibir motivos;

- Exibir fila;

- Criar botão concluir;

- Criar botão pular.

### Critérios de aceite

- Tela mostra recomendação;

- Usuário conclui tarefa recomendada;

- Usuário pula tarefa recomendada;

- Fila atualiza.

# Épico 9 — Quebra de Tarefas e Grupos

## Prioridade

P1

## Objetivo

Ajudar o usuário a quebrar tarefas grandes em passos menores.

## História 9.1 — Detectar tarefa grande

Como sistema, quero identificar tarefas que parecem grandes demais.

### Tarefas

- Criar breakdownTypes;

- Criar breakdownRules;

- Criar breakdownScoring;

- Detectar descrição longa;

- Detectar verbos amplos;

- Detectar múltiplas ações;

- Considerar tempo estimado.

### Critérios de aceite

- Tarefa simples não sugere quebra;

- Tarefa longa sugere quebra;

- Tarefa com múltiplas ações sugere quebra;

- Resultado traz motivos.

## História 9.2 — Gerar sugestões por template

Como usuário, quero receber passos sugeridos para uma tarefa grande.

### Tarefas

- Criar breakdownTemplates;

- Criar templates criar, estudar, organizar, planejar, pesquisar e campanha;

- Selecionar melhor template;

- Retornar sugestões ordenadas.

### Critérios de aceite

- Tarefa de estudo usa template estudo;

- Tarefa de campanha usa template campanha;

- Sem template específico usa genérico.

## História 9.3 — Modal de quebra

Como usuário, quero revisar sugestões antes de criar tarefas menores.

### Tarefas

- Criar modal Quebra de Tarefa Grande;

- Exibir sugestões;

- Permitir editar;

- Permitir remover;

- Permitir adicionar;

- Permitir aceitar;

- Permitir ignorar.

### Critérios de aceite

- Usuário edita sugestões;

- Usuário aceita sugestões;

- Usuário ignora sugestões;

- Não permite aceitar sem sugestões válidas.

## História 9.4 — Criar grupo e subtarefas

Como usuário, quero transformar uma tarefa grande em um grupo com passos menores.

### Tarefas

- Criar groupRepository;

- Criar groupService;

- Criar transação de grupo + tarefas;

- Usar título original como grupo;

- Criar subtarefas com group_id;

- Exibir grupo na lista.

### Critérios de aceite

- Aceitar quebra cria grupo;

- Subtarefas aparecem dentro da lista;

- Ignorar cria tarefa normal;

- Falha faz rollback.

# Épico 10 — Recorrência

## Prioridade

P1

## Objetivo

Permitir tarefas programadas que se repetem.

## História 10.1 — Criar regra de recorrência

Como usuário, quero criar tarefas recorrentes para rotinas.

### Tarefas

- Criar recurrenceTypes;

- Criar recurrenceRepository;

- Criar recurrenceService;

- Criar modal Configurar Recorrência;

- Permitir diária;

- Permitir semanal;

- Permitir mensal;

- Definir data de início;

- Definir horário opcional.

### Critérios de aceite

- Usuário cria recorrência diária;

- Usuário cria recorrência semanal;

- Usuário cria recorrência mensal;

- Regra é salva localmente.

## História 10.2 — Calcular próxima ocorrência

Como sistema, quero calcular quando a tarefa recorrente aparece novamente.

### Tarefas

- Criar recurrenceCalculator;

- Calcular próxima diária;

- Calcular próxima semanal;

- Calcular próxima mensal;

- Tratar mês com menos dias;

- Criar testes básicos.

### Critérios de aceite

- Diária soma 1 dia;

- Semanal soma 1 semana;

- Mensal soma 1 mês;

- Dia 31 ajusta para último dia válido.

## História 10.3 — Concluir recorrência

Como usuário, quero concluir uma tarefa recorrente e ver a próxima ocorrência.

### Tarefas

- Integrar conclusão com recurrenceService;

- Atualizar next_occurrence_at;

- Atualizar Hoje, Próximas e Foco;

- Reagendar lembrete, se existir.

### Critérios de aceite

- Concluir recorrente gera próxima ocorrência;

- Próxima ocorrência aparece na data correta;

- Recorrência não duplica indevidamente.

# Épico 11 — Lembretes e Notificações

## Prioridade

P1

## Objetivo

Permitir lembretes locais como alarmes simples.

## História 11.1 — Permissão de notificações

Como usuário, quero entender por que o app pede permissão de notificações.

### Tarefas

- Configurar expo-notifications;

- Criar modal Permissão de Notificações;

- Solicitar permissão;

- Salvar preferência;

- Tratar recusa.

### Critérios de aceite

- Usuário pode permitir;

- Usuário pode recusar;

- App funciona sem permissão.

## História 11.2 — Criar lembrete

Como usuário, quero receber lembrete de uma tarefa.

### Tarefas

- Criar reminderRepository;

- Criar reminderService;

- Criar modal Configurar Lembrete;

- Definir data/hora;

- Agendar notificação local;

- Salvar notification_id.

### Critérios de aceite

- Usuário cria lembrete;

- Notificação é agendada;

- Lembrete aparece nos detalhes da tarefa.

## História 11.3 — Editar e remover lembrete

Como usuário, quero alterar ou remover um lembrete.

### Tarefas

- Cancelar notificação anterior;

- Atualizar horário;

- Reagendar notificação;

- Remover lembrete;

- Cancelar notificação ao excluir tarefa.

### Critérios de aceite

- Editar lembrete reagenda;

- Remover lembrete cancela notificação;

- Excluir tarefa cancela lembrete.

# Épico 12 — Temas, Visual e Avatar

## Prioridade

P2

## Objetivo

Permitir personalização básica da experiência.

## História 12.1 — Sistema de temas

Como usuário, quero escolher o tema visual do app.

### Tarefas

- Criar themeTypes;

- Criar defaultThemes;

- Criar ThemeProvider;

- Criar useTheme;

- Criar themeService;

- Salvar active_theme_id;

- Aplicar tokens nos componentes principais.

### Critérios de aceite

- Usuário escolhe tema claro;

- Usuário escolhe tema escuro;

- Tema persiste ao reabrir app;

- Fallback usa tema padrão.

## História 12.2 — Modos de visualização

Como usuário, quero escolher como as tarefas aparecem.

### Tarefas

- Criar modo lista padrão;

- Criar modo compacto;

- Criar viewModeService;

- Salvar default_view_mode;

- Aplicar nas listas de tarefas.

### Critérios de aceite

- Usuário escolhe modo lista;

- Usuário escolhe modo compacto;

- Escolha persiste.

## História 12.3 — Avatar Companion

Como usuário, quero escolher um avatar que acompanhe minha organização.

### Tarefas

- Adicionar assets de avatar;

- Criar defaultAvatars;

- Criar AvatarProvider;

- Criar useAvatar;

- Criar AvatarCompanion;

- Criar mensagens contextuais;

- Salvar active_avatar_id;

- Salvar avatar_enabled.

### Critérios de aceite

- Avatar aparece na tela Hoje;

- Avatar aparece na tela Foco;

- Usuário troca avatar;

- Usuário desativa avatar;

- Avatar tem fallback.

## História 12.4 — Tela Visual

Como usuário, quero configurar tema, avatar e visualização em uma tela.

### Tarefas

- Criar tela Visual;

- Listar temas;

- Listar avatares;

- Listar modos de visualização;

- Criar cards de opção;

- Aplicar preferências.

### Critérios de aceite

- Tela Visual centraliza personalização;

- Mudanças refletem no app;

- Preferências persistem.

# Épico 13 — Backup Manual

## Prioridade

P0

## Objetivo

Permitir que o usuário proteja e restaure seus dados.

## História 13.1 — Exportar backup

Como usuário, quero exportar meus dados para um arquivo.

### Tarefas

- Criar backupTypes;

- Criar backupService.exportBackup;

- Buscar dados nos repositories;

- Montar JSON;

- Validar estrutura;

- Criar arquivo;

- Permitir salvar/compartilhar;

- Atualizar last_backup_at.

### Critérios de aceite

- Backup JSON é gerado;

- Contém dados principais;

- Não contém analytics;

- Arquivo pode ser salvo;

- Último backup é atualizado.

## História 13.2 — Validar backup

Como sistema, quero validar backup antes de importar.

### Tarefas

- Criar backupValidator;

- Validar app;

- Validar backupVersion;

- Validar arrays principais;

- Validar relações;

- Criar mensagens de erro.

### Critérios de aceite

- Backup válido passa;

- Backup inválido é bloqueado;

- Dados atuais não são alterados.

## História 13.3 — Importar backup

Como usuário, quero restaurar dados de um backup.

### Tarefas

- Criar modal Importar Backup;

- Selecionar arquivo;

- Ler JSON;

- Mostrar resumo;

- Pedir confirmação;

- Restaurar em transação;

- Atualizar last_import_at;

- Recarregar app.

### Critérios de aceite

- Backup válido restaura dados;

- Importação substitui dados atuais;

- Falha faz rollback;

- Mensagem de sucesso aparece.

# Épico 14 — Analytics e Privacidade

## Prioridade

P1

## Objetivo

Coletar eventos úteis sem coletar conteúdo privado.

## História 14.1 — Consentimento de analytics

Como usuário, quero escolher se permito analytics.

### Tarefas

- Criar modal de consentimento;

- Criar analyticsConsent;

- Salvar analytics_enabled;

- Permitir alterar nas configurações.

### Critérios de aceite

- Usuário aceita;

- Usuário recusa;

- App respeita decisão;

- App funciona sem analytics.

## História 14.2 — AnalyticsService

Como desenvolvedor, quero uma camada única para eventos.

### Tarefas

- Criar analyticsEvents;

- Criar analyticsService;

- Criar provider noop;

- Criar provider console para dev;

- Criar sanitização de payload.

### Critérios de aceite

- Eventos passam por analyticsService;

- Payload proibido é removido/rejeitado;

- Nenhuma tela chama provider externo diretamente.

## História 14.3 — Fila offline de analytics

Como sistema, quero guardar eventos pendentes quando não houver internet.

### Tarefas

- Criar analyticsQueue;

- Salvar eventos pending;

- Implementar flush simples;

- Marcar enviados;

- Marcar ignored ao desativar analytics.

### Critérios de aceite

- Evento offline fica pendente;

- Evento pendente pode ser enviado depois;

- Desativar analytics impede envio.

# Épico 15 — Configurações, Onboarding e Legal

## Prioridade

P1

## Objetivo

Preparar o app para uso real e publicação.

## História 15.1 — Tela Ajustes

Como usuário, quero controlar preferências do app.

### Tarefas

- Criar seções de Ajustes;

- Adicionar backup;

- Adicionar privacidade;

- Adicionar notificações;

- Adicionar sobre o app;

- Adicionar limpar dados locais.

### Critérios de aceite

- Usuário encontra backup;

- Usuário encontra privacidade;

- Usuário pode limpar dados com confirmação;

- Versão do app aparece.

## História 15.2 — Onboarding

Como novo usuário, quero entender o app rapidamente.

### Tarefas

- Criar tela Onboarding;

- Explicar proposta;

- Explicar listas/tarefas;

- Explicar Foco;

- Explicar backup;

- Pedir consentimento;

- Salvar onboarding_completed.

### Critérios de aceite

- Onboarding aparece no primeiro uso;

- Usuário pode pular;

- Ao concluir, vai para Hoje;

- Não aparece novamente após concluído.

## História 15.3 — Política de Privacidade

Como usuário, quero entender como meus dados são tratados.

### Tarefas

- Criar tela Política de Privacidade;

- Explicar dados locais;

- Explicar analytics opcional;

- Explicar backup;

- Linkar em Ajustes.

### Critérios de aceite

- Política é acessível;

- Texto é coerente com implementação;

- Não promete algo falso.

## História 15.4 — Termos de Uso

Como usuário, quero acessar as condições de uso do app.

### Tarefas

- Criar tela Termos de Uso;

- Explicar limitações;

- Explicar responsabilidade pelo backup;

- Linkar em Ajustes.

### Critérios de aceite

- Termos são acessíveis;

- Texto é simples;

- Não contradiz o app.

# Épico 16 — Polimento e Testes

## Prioridade

P0

## Objetivo

Deixar o app estável, compreensível e pronto para teste fechado.

## História 16.1 — Estados vazios, loading e erros

Como usuário, quero entender o que está acontecendo mesmo quando não há dados ou ocorre erro.

### Tarefas

- Criar EmptyState;

- Criar mensagens para lista vazia;

- Criar mensagens para Hoje vazio;

- Criar mensagens para Foco vazio;

- Criar mensagens de erro amigáveis;

- Criar loading básico.

### Critérios de aceite

- Nenhuma tela importante fica vazia sem explicação;

- Erros técnicos não aparecem crus para o usuário.

## História 16.2 — Testar fluxos principais

Como desenvolvedor, quero validar todos os fluxos críticos.

### Tarefas

- Testar criação de lista;

- Testar criação de tarefa;

- Testar datas;

- Testar Hoje;

- Testar Foco;

- Testar quebra;

- Testar recorrência;

- Testar lembrete;

- Testar backup;

- Testar importação;

- Testar offline.

### Critérios de aceite

- Fluxos principais funcionam;

- Bugs críticos corrigidos;

- App não trava em uso comum.

## História 16.3 — Preparar identidade básica

Como produto, o app precisa parecer minimamente pronto.

### Tarefas

- Definir nome final ou provisório;

- Criar ícone;

- Criar splash screen;

- Revisar textos principais;

- Revisar cores iniciais;

- Testar em tela pequena.

### Critérios de aceite

- App tem ícone;

- App tem splash;

- Interface parece consistente;

- Textos principais estão revisados.

# Épico 17 — Publicação Android

## Prioridade

P0

## Objetivo

Preparar o app para teste fechado e publicação inicial na Google Play.

## História 17.1 — Preparar build Android

Como desenvolvedor, quero gerar uma build Android testável.

### Tarefas

- Configurar app.json/app.config;

- Configurar nome do app;

- Configurar ícone;

- Configurar splash;

- Gerar build AAB/APK;

- Instalar build em Android real.

### Critérios de aceite

- Build é gerada;

- Build instala em Android;

- App abre na build instalada.

## História 17.2 — Preparar página da loja

Como criador do app, quero preparar a apresentação na Google Play.

### Tarefas

- Criar descrição curta;

- Criar descrição completa;

- Criar screenshots;

- Preparar política de privacidade;

- Preparar declaração de dados;

- Definir preço inicial;

- Definir categoria.

### Critérios de aceite

- Materiais da loja estão prontos;

- Textos não prometem recursos inexistentes;

- Declaração de dados condiz com app.

## História 17.3 — Teste fechado

Como responsável pelo produto, quero testar antes de publicar.

### Tarefas

- Criar teste fechado;

- Adicionar testadores;

- Enviar build;

- Coletar feedback;

- Corrigir bugs críticos.

### Critérios de aceite

- Testadores conseguem instalar;

- Fluxos principais funcionam;

- Bugs críticos corrigidos antes da produção.

# 5. Ordem inicial recomendada de execução

A ordem inicial deve ser:

1. Setup técnico

2. Navegação base

3. SQLite e migrations

4. Tabelas principais

5. Repositories base

6. Listas

7. Tarefas

8. Datas flexíveis

9. Tela Hoje

10. Tela Foco

11. Backup mínimo

Somente depois disso avançar para:

12. Tags

13. Quebra de tarefas

14. Recorrência

15. Lembretes

16. Temas

17. Avatar

18. Analytics

19. Onboarding

20. Publicação

# 6. MVP mínimo absoluto

Se for necessário reduzir muito o escopo, o MVP mínimo absoluto deve conter:

- Setup Expo;

- SQLite;

- Listas;

- Tarefas;

- Datas flexíveis;

- Tela Hoje;

- Tela Foco simples;

- Backup manual;

- Configurações básicas;

- Política de privacidade.

Ficam para depois, se necessário:

- Tags;

- Quebra de tarefas;

- Recorrência;

- Lembretes;

- Avatar;

- Temas;

- Analytics.

# 7. Definition of Done geral

Uma história só deve ser considerada pronta quando:

[ ] Funciona no app

[ ] Dados persistem no SQLite, se aplicável

[ ] Não quebra fluxo offline

[ ] Trata erro básico

[ ] Tem estado vazio, se aplicável

[ ] Não coleta conteúdo privado

[ ] Atualiza UI corretamente

[ ] Foi testada manualmente

[ ] Não cria dívida técnica óbvia

# 8. Próximo documento

O próximo documento recomendado é:

17-plano-de-publicacao.md

Ele deverá detalhar:

- Preparação para Google Play;

- Conta de desenvolvedor;

- Build Android;

- Descrição da loja;

- Screenshots;

- Política de privacidade;

- Declaração de dados;

- Teste fechado;

- Precificação;

- Checklist de publicação.
