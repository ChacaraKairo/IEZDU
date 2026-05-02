# 15Road map Desenvolvimento

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 15 — Roadmap de Desenvolvimento

## Objetivo deste documento

Este documento organiza o desenvolvimento do aplicativo em fases, sprints e entregáveis.

A intenção é transformar a ideia do produto em um plano prático de execução, evitando atropelar etapas e reduzindo o risco de escopo grande demais.

Este arquivo servirá como guia para:

- Planejamento semanal;

- Priorização;

- Organização do backlog;

- Acompanhamento de progresso;

- Definição de entregáveis;

- Testes;

- Publicação inicial;

- Evolução pós-MVP.

# 1. Estratégia geral

O desenvolvimento será dividido em grandes fases:

- Fundação do projeto;

- Banco local;

- Núcleo de listas e tarefas;

- Datas e visões inteligentes;

- Fila de prioridade;

- Quebra de tarefas grandes;

- Recorrência e lembretes;

- Personalização visual e avatar;

- Backup manual;

- Analytics e privacidade;

- Onboarding e configurações;

- Polimento;

- Testes;

- Publicação Android;

- Pós-MVP.

# 2. Princípios do roadmap

## 2.1 Não começar pelo visual avançado

Antes de temas, avatar e personalização, o app precisa funcionar como organizador de tarefas.

## 2.2 Não começar por backend

O MVP não terá backend.

A prioridade é o app local funcionando bem.

## 2.3 Fazer entregas pequenas

Cada sprint deve terminar com algo testável.

## 2.4 Testar desde o início

As regras críticas devem ser testadas cedo:

- Data efetiva;

- Tarefas atrasadas;

- Prioridade;

- Recorrência;

- Backup.

## 2.5 Evitar escopo extra no MVP

Ideias novas devem ir para backlog, não interromper a sprint atual.

# 3. Marcos principais

## Marco 1 — App local funcional

O usuário consegue:

- Criar listas;

- Criar tarefas;

- Concluir tarefas;

- Usar datas flexíveis.

## Marco 2 — App inteligente

O usuário consegue:

- Ver tela Hoje;

- Ver fila Foco;

- Receber recomendação de próxima tarefa;

- Quebrar tarefas grandes em passos menores.

## Marco 3 — App de rotina

O usuário consegue:

- Criar tarefas recorrentes;

- Criar lembretes;

- Receber notificações locais.

## Marco 4 — App personalizável

O usuário consegue:

- Trocar tema;

- Escolher avatar;

- Alterar modo de visualização.

## Marco 5 — App seguro para MVP

O usuário consegue:

- Exportar backup;

- Importar backup;

- Controlar analytics;

- Usar o app com política de privacidade clara.

## Marco 6 — App pronto para teste fechado

O app está:

- Testável;

- Estável;

- Com fluxos principais completos;

- Com ícone e splash;

- Com textos legais;

- Pronto para Google Play teste fechado.

# 4. Fase 0 — Documentação e planejamento

## Objetivo

Criar base sólida antes do código.

## Entregáveis

- 01-visao-do-produto.md;

- 02-mvp.md;

- 03-funcionalidades.md;

- 04-telas-e-navegacao.md;

- 05-requisitos-tecnicos.md;

- 06-arquitetura-do-app.md;

- 07-banco-de-dados-local.md;

- 08-regras-de-negocio.md;

- 09-motor-de-prioridade.md;

- 10-motor-de-quebra-de-tarefas.md;

- 11-avatar-companion.md;

- 12-temas-e-personalizacao.md;

- 13-backup.md;

- 14-analytics-e-privacidade.md;

- 15-roadmap-de-desenvolvimento.md;

- 16-backlog-inicial.md;

- 17-plano-de-publicacao.md.

## Critério de pronto

- Documentos principais criados;

- Escopo do MVP definido;

- Funcionalidades futuras separadas;

- Próxima fase técnica clara.

# 5. Fase 1 — Setup técnico

## Objetivo

Criar a base do projeto mobile.

## Entregáveis

- Projeto Expo criado;

- TypeScript configurado;

- Expo Router configurado;

- Estrutura de pastas inicial criada;

- ESLint/Prettier configurados, se possível;

- Git inicializado;

- Tela inicial simples funcionando;

- Navegação por abas criada.

## Sprints sugeridas

### Sprint 1.1 — Criar projeto

Tarefas:

- Criar app Expo;

- Configurar TypeScript;

- Testar execução no Android;

- Criar estrutura inicial de pastas;

- Criar README inicial.

Critério de pronto:

- App abre no dispositivo/emulador;

- Tela inicial aparece;

- Projeto roda sem erro.

### Sprint 1.2 — Navegação base

Tarefas:

- Configurar Expo Router;

- Criar abas Hoje, Listas, Foco, Visual e Ajustes;

- Criar telas placeholder;

- Criar layout base.

Critério de pronto:

- Usuário consegue alternar entre abas;

- Todas as telas placeholder carregam.

# 6. Fase 2 — Banco local e migrations

## Objetivo

Criar infraestrutura SQLite e migrations.

## Entregáveis

- Conexão SQLite;

- schema_migrations;

- Sistema de migrations;

- Tabelas principais;

- Repositories iniciais;

- Seed inicial de settings.

## Sprints sugeridas

### Sprint 2.1 — SQLite e migrations

Tarefas:

- Instalar/configurar expo-sqlite;

- Criar connection.ts;

- Criar migrations.ts;

- Criar tabela schema_migrations;

- Criar execução automática de migrations.

Critério de pronto:

- Banco inicializa ao abrir app;

- Migrations rodam uma única vez;

- Versão do banco é registrada.

### Sprint 2.2 — Tabelas principais

Tarefas:

- Criar tabela settings;

- Criar tabela lists;

- Criar tabela tasks;

- Criar tabela tags;

- Criar tabela list_tags.

Critério de pronto:

- Tabelas criadas corretamente;

- App abre sem erro após reinstalar;

- Banco aceita inserts manuais via repository/teste.

### Sprint 2.3 — Tabelas avançadas do MVP

Tarefas:

- Criar task_groups;

- Criar recurrence_rules;

- Criar reminders;

- Criar theme_packs;

- Criar avatar_packs;

- Criar analytics_events_queue.

Critério de pronto:

- Todas as tabelas do MVP existem;

- Foreign keys ativadas;

- Índices principais criados.

# 7. Fase 3 — Listas e tarefas básicas

## Objetivo

Permitir organização básica do usuário.

## Entregáveis

- Criar lista;

- Editar lista;

- Excluir lista;

- Ver listas;

- Criar tarefa;

- Editar tarefa;

- Excluir tarefa;

- Concluir tarefa;

- Desmarcar tarefa.

## Sprints sugeridas

### Sprint 3.1 — Módulo Lists

Tarefas:

- Criar listRepository;

- Criar listService;

- Criar useLists;

- Criar tela Listas funcional;

- Criar modal Criar Lista;

- Criar modal Editar Lista.

Critério de pronto:

- Usuário cria lista;

- Lista aparece na tela;

- Usuário edita lista;

- Usuário exclui lista.

### Sprint 3.2 — Detalhes da Lista

Tarefas:

- Criar rota listas/[id];

- Exibir dados da lista;

- Exibir tarefas da lista;

- Exibir progresso básico;

- Botão Nova Tarefa.

Critério de pronto:

- Usuário acessa detalhes de uma lista;

- Tela mostra lista correta;

- Tarefas da lista aparecem.

### Sprint 3.3 — Módulo Tasks

Tarefas:

- Criar taskRepository;

- Criar taskService;

- Criar useTasks;

- Criar modal Criar Tarefa;

- Criar modal Editar Tarefa;

- Criar modal Detalhes da Tarefa;

- Implementar concluir/desmarcar.

Critério de pronto:

- Usuário cria tarefa;

- Usuário edita tarefa;

- Usuário conclui tarefa;

- Usuário desmarca tarefa;

- Usuário exclui tarefa.

# 8. Fase 4 — Datas flexíveis e visões

## Objetivo

Implementar a lógica central de datas.

## Entregáveis

- Data padrão da lista;

- Data específica da tarefa;

- Data efetiva;

- Tela Hoje;

- Seção Atrasadas;

- Seção Próximas.

## Sprints sugeridas

### Sprint 4.1 — Datas de listas e tarefas

Tarefas:

- Adicionar data padrão na lista;

- Adicionar data específica na tarefa;

- Criar modal Escolher Data;

- Criar dateService;

- Implementar cálculo de data efetiva.

Critério de pronto:

- Tarefa sem data herda data da lista;

- Tarefa com data própria ignora data da lista;

- Usuário consegue remover datas.

### Sprint 4.2 — Tela Hoje

Tarefas:

- Criar query/service para tarefas de hoje;

- Criar seção de tarefas atrasadas;

- Criar seção de tarefas de hoje;

- Criar progresso do dia;

- Integrar conclusão de tarefa.

Critério de pronto:

- Tela Hoje mostra tarefas corretas;

- Tarefas atrasadas aparecem corretamente;

- Tarefas concluídas atualizam progresso.

### Sprint 4.3 — Próximas e sem data

Tarefas:

- Criar service para tarefas futuras;

- Exibir seção simples de próximas;

- Tratar tarefas sem data dentro das listas;

- Criar testes manuais de datas.

Critério de pronto:

- Tarefas futuras são identificadas;

- Tarefas sem data não entram indevidamente em Hoje/Atrasadas.

# 9. Fase 5 — Tags

## Objetivo

Permitir organização por contexto.

## Entregáveis

- Criar tag;

- Editar tag;

- Excluir tag;

- Associar tag a lista;

- Filtrar listas por tag.

## Sprint 5.1 — Tags MVP

Tarefas:

- Criar tagRepository;

- Criar tagService;

- Criar seleção de tags no modal de lista;

- Criar filtro por tag na tela Listas.

Critério de pronto:

- Usuário cria tags;

- Usuário associa tags a listas;

- Usuário filtra listas por tag.

# 10. Fase 6 — Motor de prioridade e Tela Foco

## Objetivo

Criar diferencial de recomendação de próxima tarefa.

## Entregáveis

- Priority Engine;

- Tela Foco;

- Motivos da recomendação;

- Concluir recomendada;

- Pular recomendada.

## Sprints sugeridas

### Sprint 6.1 — Priority Engine

Tarefas:

- Criar priorityTypes;

- Criar priorityConfig;

- Criar taskScoring;

- Criar priorityEngine;

- Criar casos de teste básicos.

Critério de pronto:

- Motor recebe tarefas e retorna fila ordenada;

- Score por data, prioridade, tempo e idade funciona.

### Sprint 6.2 — Tela Foco

Tarefas:

- Criar focusService;

- Criar useFocusQueue;

- Exibir próxima tarefa recomendada;

- Exibir motivos;

- Exibir fila;

- Implementar concluir e pular.

Critério de pronto:

- Tela Foco recomenda tarefa;

- Usuário conclui tarefa recomendada;

- Fila atualiza.

# 11. Fase 7 — Quebra de tarefas grandes e grupos

## Objetivo

Ajudar o usuário a transformar tarefas grandes em passos menores.

## Entregáveis

- Breakdown Engine;

- Templates locais;

- Modal de quebra;

- Criação de grupo;

- Criação de subtarefas.

## Sprints sugeridas

### Sprint 7.1 — Breakdown Engine

Tarefas:

- Criar breakdownTypes;

- Criar breakdownRules;

- Criar breakdownTemplates;

- Criar breakdownScoring;

- Criar breakdownEngine.

Critério de pronto:

- Motor detecta tarefas grandes;

- Motor retorna sugestões por template.

### Sprint 7.2 — Grupos e subtarefas

Tarefas:

- Criar groupRepository;

- Criar groupService;

- Criar criação de grupo em transação;

- Criar tarefas menores com group_id;

- Exibir grupos dentro da lista.

Critério de pronto:

- Aceitar quebra cria grupo e tarefas menores;

- Ignorar quebra cria tarefa normal;

- Falha não cria dados parciais.

### Sprint 7.3 — Modal de quebra

Tarefas:

- Criar modal Quebra de Tarefa Grande;

- Permitir editar sugestões;

- Permitir remover sugestões;

- Permitir adicionar sugestões;

- Integrar ao fluxo Criar Tarefa.

Critério de pronto:

- Usuário vê sugestão;

- Usuário edita;

- Usuário aceita ou ignora.

# 12. Fase 8 — Recorrência e lembretes

## Objetivo

Permitir tarefas de rotina e notificações locais.

## Entregáveis

- Recorrência diária;

- Recorrência semanal;

- Recorrência mensal;

- Próxima ocorrência;

- Lembrete local;

- Notificação local.

## Sprints sugeridas

### Sprint 8.1 — Recorrência simples

Tarefas:

- Criar recurrenceRepository;

- Criar recurrenceService;

- Criar recurrenceCalculator;

- Criar modal Configurar Recorrência;

- Integrar com criação/edição de tarefa.

Critério de pronto:

- Usuário cria tarefa diária/semanal/mensal;

- App calcula próxima ocorrência;

- Recorrência aparece nas visões corretas.

### Sprint 8.2 — Conclusão de recorrência

Tarefas:

- Ao concluir recorrente, calcular próxima ocorrência;

- Atualizar views;

- Integrar com Foco;

- Testar casos de mês menor.

Critério de pronto:

- Recorrência diária avança 1 dia;

- Recorrência semanal avança 1 semana;

- Recorrência mensal avança 1 mês corretamente.

### Sprint 8.3 — Lembretes locais

Tarefas:

- Configurar expo-notifications;

- Criar reminderRepository;

- Criar reminderService;

- Criar modal Configurar Lembrete;

- Solicitar permissão de notificações;

- Agendar/cancelar notificação.

Critério de pronto:

- Usuário cria lembrete;

- Notificação local é agendada;

- Editar lembrete reagenda;

- Excluir tarefa cancela lembrete.

# 13. Fase 9 — Temas, visual e avatar

## Objetivo

Adicionar personalização visual ao app.

## Entregáveis

- ThemeProvider;

- Temas do MVP;

- Modo lista/compacto;

- AvatarProvider;

- AvatarCompanion;

- Tela Visual.

## Sprints sugeridas

### Sprint 9.1 — Sistema de temas

Tarefas:

- Criar themeTypes;

- Criar defaultThemes;

- Criar ThemeProvider;

- Criar useTheme;

- Aplicar tokens nos componentes principais.

Critério de pronto:

- Usuário troca tema;

- Tema persiste;

- Componentes principais respeitam tema.

### Sprint 9.2 — Modos de visualização

Tarefas:

- Criar modo lista padrão;

- Criar modo compacto;

- Criar preferência em settings;

- Aplicar em listas de tarefas.

Critério de pronto:

- Usuário alterna entre lista padrão e compacta;

- Preferência persiste.

### Sprint 9.3 — Avatar Companion

Tarefas:

- Adicionar assets iniciais;

- Criar defaultAvatars;

- Criar AvatarProvider;

- Criar AvatarCompanion;

- Criar mensagens contextuais;

- Integrar com Hoje, Foco e Quebra.

Critério de pronto:

- Avatar aparece;

- Usuário troca avatar;

- Usuário desativa avatar;

- Avatar reage a contextos básicos.

### Sprint 9.4 — Tela Visual

Tarefas:

- Criar tela Visual;

- Listar temas;

- Listar avatares;

- Listar modos de visualização;

- Aplicar preferências.

Critério de pronto:

- Tela Visual centraliza personalização.

# 14. Fase 10 — Backup manual

## Objetivo

Permitir proteção e restauração de dados do usuário.

## Entregáveis

- Exportar backup JSON;

- Importar backup JSON;

- Validar backup;

- Restaurar em transação;

- Mostrar último backup.

## Sprints sugeridas

### Sprint 10.1 — Exportação

Tarefas:

- Criar backupTypes;

- Criar backupService.exportBackup;

- Buscar dados nos repositories;

- Montar JSON;

- Criar arquivo;

- Atualizar last_backup_at.

Critério de pronto:

- Usuário exporta backup válido.

### Sprint 10.2 — Validação e resumo

Tarefas:

- Criar backupValidator;

- Criar backupSummary;

- Validar JSON;

- Mostrar resumo antes de importar.

Critério de pronto:

- Backup válido é reconhecido;

- Backup inválido é bloqueado.

### Sprint 10.3 — Importação

Tarefas:

- Criar fluxo de seleção de arquivo;

- Restaurar dados em transação;

- Atualizar last_import_at;

- Recarregar app.

Critério de pronto:

- Usuário importa backup;

- Dados atuais são substituídos com segurança;

- Falha não corrompe banco.

# 15. Fase 11 — Analytics e privacidade

## Objetivo

Criar coleta opcional de eventos sem conteúdo privado.

## Entregáveis

- Consentimento;

- AnalyticsService;

- Fila offline;

- Eventos MVP;

- Configuração de privacidade;

- Política de privacidade.

## Sprints sugeridas

### Sprint 11.1 — Consentimento e service

Tarefas:

- Criar analyticsEvents;

- Criar analyticsConsent;

- Criar analyticsService;

- Criar provider noop/console;

- Criar modal de consentimento.

Critério de pronto:

- Usuário aceita/recusa analytics;

- App respeita decisão.

### Sprint 11.2 — Fila offline e sanitização

Tarefas:

- Criar analyticsQueue;

- Salvar eventos pendentes;

- Sanitizar payloads;

- Bloquear campos proibidos;

- Criar flush simples.

Critério de pronto:

- Evento offline fica pendente;

- Payload privado é removido/rejeitado.

### Sprint 11.3 — Eventos do MVP

Tarefas:

- Instrumentar listas;

- Instrumentar tarefas;

- Instrumentar Hoje;

- Instrumentar Foco;

- Instrumentar quebra;

- Instrumentar temas/avatar;

- Instrumentar backup.

Critério de pronto:

- Eventos principais são registrados apenas se permitido.

# 16. Fase 12 — Onboarding, configurações e legal

## Objetivo

Preparar o app para uso real e publicação.

## Entregáveis

- Onboarding;

- Tela Ajustes completa;

- Política de Privacidade;

- Termos de Uso;

- Limpar dados locais;

- Restaurar configurações padrão.

## Sprints sugeridas

### Sprint 12.1 — Configurações

Tarefas:

- Organizar tela Ajustes;

- Adicionar backup;

- Adicionar privacidade;

- Adicionar notificações;

- Adicionar sobre o app;

- Adicionar limpar dados locais.

Critério de pronto:

- Usuário controla preferências principais.

### Sprint 12.2 — Onboarding

Tarefas:

- Criar telas de onboarding;

- Explicar proposta;

- Pedir consentimento;

- Marcar onboarding concluído;

- Permitir pular.

Critério de pronto:

- Primeiro uso passa pelo onboarding;

- Usuário chega na tela Hoje.

### Sprint 12.3 — Legal

Tarefas:

- Criar tela Política de Privacidade;

- Criar tela Termos de Uso;

- Revisar texto conforme funcionalidades reais;

- Linkar nas configurações.

Critério de pronto:

- Textos legais acessíveis no app.

# 17. Fase 13 — Polimento visual e UX

## Objetivo

Tornar o app agradável e consistente.

## Entregáveis

- Componentes refinados;

- Empty states;

- Loading states;

- Mensagens de erro;

- Ícone;

- Splash screen;

- Ajustes de acessibilidade.

## Sprints sugeridas

### Sprint 13.1 — UI polish

Tarefas:

- Revisar componentes;

- Revisar espaçamentos;

- Revisar contraste;

- Melhorar cards;

- Melhorar botões;

- Melhorar modais.

Critério de pronto:

- Fluxos principais têm aparência consistente.

### Sprint 13.2 — Empty/loading/error states

Tarefas:

- Criar estados vazios;

- Criar mensagens de erro;

- Criar carregamentos simples;

- Revisar confirmação de ações destrutivas.

Critério de pronto:

- App não mostra telas quebradas ou vazias sem explicação.

### Sprint 13.3 — Branding inicial

Tarefas:

- Definir nome final ou provisório;

- Criar ícone;

- Criar splash screen;

- Definir cores principais;

- Revisar textos principais.

Critério de pronto:

- App tem identidade mínima para teste fechado.

# 18. Fase 14 — Testes

## Objetivo

Garantir estabilidade antes de publicar.

## Entregáveis

- Checklist de testes manuais;

- Testes das regras críticas;

- Correção de bugs;

- Teste em Android real;

- Teste offline;

- Teste de backup/importação.

## Sprints sugeridas

### Sprint 14.1 — Testes funcionais

Testar:

- Listas;

- Tarefas;

- Datas;

- Hoje;

- Foco;

- Quebra;

- Recorrência;

- Lembretes;

- Temas;

- Avatar;

- Backup;

- Analytics.

Critério de pronto:

- Fluxos principais funcionam sem erros críticos.

### Sprint 14.2 — Testes offline e persistência

Testar:

- Criar dados offline;

- Fechar app e abrir novamente;

- Reiniciar dispositivo;

- Usar sem internet;

- Notificações locais;

- Backup offline.

Critério de pronto:

- Dados persistem corretamente;

- App funciona sem internet.

### Sprint 14.3 — Correção de bugs

Tarefas:

- Priorizar bugs críticos;

- Corrigir travamentos;

- Corrigir erros de banco;

- Corrigir erros de backup;

- Corrigir problemas de navegação.

Critério de pronto:

- App está estável para teste fechado.

# 19. Fase 15 — Publicação Android

## Objetivo

Preparar e publicar o app na Google Play.

## Entregáveis

- Build Android;

- Conta Google Play;

- Página da loja;

- Screenshots;

- Descrição;

- Política de privacidade;

- Classificação indicativa;

- Declaração de dados;

- Teste fechado;

- Publicação inicial.

## Sprints sugeridas

### Sprint 15.1 — Preparação da loja

Tarefas:

- Criar descrição curta;

- Criar descrição completa;

- Criar screenshots;

- Criar ícone final;

- Criar política hospedada, se necessário;

- Preparar textos de privacidade.

Critério de pronto:

- Materiais da loja prontos.

### Sprint 15.2 — Build e teste fechado

Tarefas:

- Gerar build AAB;

- Criar teste fechado;

- Adicionar testadores;

- Corrigir problemas encontrados;

- Revisar crash/feedback.

Critério de pronto:

- Teste fechado aprovado internamente.

### Sprint 15.3 — Publicação inicial

Tarefas:

- Definir preço;

- Revisar listagem;

- Enviar para análise;

- Publicar produção;

- Monitorar feedback inicial.

Critério de pronto:

- App publicado ou enviado para revisão.

# 20. Versão MVP recomendada

## MVP 0.1 — Protótipo local

Inclui:

- Listas;

- Tarefas;

- Datas;

- Hoje;

- SQLite.

Objetivo:

- Validar base local.

## MVP 0.2 — Inteligência local

Inclui:

- Foco;

- Priority Engine;

- Quebra de tarefas;

- Grupos.

Objetivo:

- Validar diferencial do app.

## MVP 0.3 — Rotina

Inclui:

- Recorrência;

- Lembretes locais.

Objetivo:

- Validar uso diário.

## MVP 0.4 — Personalização

Inclui:

- Temas;

- Avatar;

- Visual.

Objetivo:

- Validar diferenciação visual.

## MVP 0.5 — Segurança e publicação

Inclui:

- Backup;

- Analytics;

- Onboarding;

- Configurações;

- Legal;

- Polimento.

Objetivo:

- Preparar para teste fechado.

# 21. Pós-MVP 1.1

Possíveis melhorias após publicação inicial:

- Busca;

- Filtros avançados;

- Tela Todas as Tarefas;

- Tela Recorrentes;

- Mais temas;

- Mais avatares;

- Melhorias de backup;

- Lembrete de backup;

- Modo cards;

- Prévia de temas e avatares;

- Estatísticas simples.

# 22. Pós-MVP 1.2

Possíveis melhorias:

- Catálogo remoto de temas;

- Catálogo remoto de avatares;

- GitHub Pages para assets;

- Download de pacotes visuais;

- Templates adicionais de quebra;

- Melhorias na fila de prioridade;

- Pesos configuráveis;

- Histórico simples de recorrências.

# 23. Versão futura 2.0

Possíveis grandes evoluções:

- Conta de usuário;

- Backup em nuvem;

- Sincronização entre dispositivos;

- iOS;

- IA para quebra de tarefas;

- IA para priorização;

- Pacotes premium;

- Compras dentro do app;

- Dashboard de produtividade;

- Calendário;

- Kanban.

# 24. Checklist de decisão antes de começar uma nova funcionalidade

Antes de adicionar qualquer funcionalidade, responder:

[ ] Isso é necessário para o MVP?

[ ] Isso melhora o uso principal de listas/tarefas?

[ ] Isso aumenta muito a complexidade?

[ ] Isso depende de backend?

[ ] Isso pode ficar para pós-MVP?

[ ] Isso tem tela ou pode ser modal?

[ ] Isso exige mudança no banco?

[ ] Isso afeta backup?

[ ] Isso afeta privacidade?

[ ] Isso precisa de teste específico?

Se a maioria das respostas indicar risco, mover para pós-MVP.

# 25. Riscos do roadmap

## Risco 1 — MVP grande demais

O MVP ainda é ambicioso.

Mitigação:

- Priorizar listas, tarefas, datas, Hoje e Foco antes de avatar/tema.

## Risco 2 — Recorrência complexa

Recorrência pode gerar muitas exceções.

Mitigação:

- Começar apenas com diária, semanal e mensal.

## Risco 3 — Backup falhar

Backup é crítico porque não há nuvem.

Mitigação:

- Testar exportação/importação cedo;

- Usar transações;

- Bloquear backup inválido.

## Risco 4 — App ficar confuso

Muitas funcionalidades podem sobrecarregar o usuário.

Mitigação:

- Manter 5 abas;

- Usar modais;

- Esconder recursos avançados;

- Onboarding simples.

## Risco 5 — Personalização atrasar o MVP

Temas e avatar podem tomar tempo.

Mitigação:

- Fazer versão simples;

- Avatares embutidos;

- Sem catálogo remoto no MVP.

# 26. Ordem mínima se precisar reduzir o MVP

Se o projeto ficar grande demais, a ordem mínima de corte é:

## Manter obrigatoriamente

- SQLite;

- Listas;

- Tarefas;

- Datas flexíveis;

- Tela Hoje;

- Tela Foco;

- Backup.

## Pode simplificar

- Tags;

- Quebra de tarefas;

- Recorrência;

- Lembretes;

- Avatar;

- Temas;

- Analytics.

## Pode adiar

- Modo compacto;

- Mais de um avatar;

- Mais de dois temas;

- Filtros avançados;

- Catálogo remoto;

- Estatísticas.

# 27. Critérios gerais de pronto para o MVP

O MVP estará pronto quando:

- App funciona offline;

- Dados persistem localmente;

- Usuário cria listas;

- Usuário cria tarefas;

- Usuário conclui tarefas;

- Datas herdadas funcionam;

- Datas específicas funcionam;

- Tela Hoje funciona;

- Tela Foco recomenda tarefas;

- Backup exporta e importa corretamente;

- App não coleta conteúdo privado;

- Configurações principais funcionam;

- Fluxos principais não travam;

- App tem política de privacidade;

- App tem termos de uso;

- App está testado em Android real;

- Build Android é gerado;

- App está pronto para teste fechado.

# 28. Próximo documento

O próximo documento recomendado é:

16-backlog-inicial.md

Ele deverá transformar este roadmap em tarefas menores, organizadas por épicos, histórias e checklist de implementação.
