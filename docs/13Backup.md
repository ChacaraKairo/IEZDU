# 13Backup

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 13 — Backup

## Objetivo deste documento

Este documento define o sistema de backup manual do aplicativo.

Como o MVP será offline-first e não terá conta, backend ou sincronização em nuvem, o backup manual será a principal forma de o usuário proteger seus dados.

Este arquivo servirá como base para:

- backupService.ts;

- backupValidator.ts;

- backupTypes.ts;

- Fluxo de exportação;

- Fluxo de importação;

- Tela de Configurações;

- Modal Importar Backup;

- Política de privacidade;

- Testes de restauração;

- Evolução futura para backup em nuvem.

# 1. Visão geral

O backup do MVP será manual e baseado em arquivo JSON.

O usuário poderá:

- Exportar uma cópia dos dados;

- Salvar o arquivo onde quiser;

- Importar o arquivo posteriormente;

- Restaurar seus dados no app.

O backup não dependerá de internet.

# 2. Princípios do backup

## 2.1 Manual no MVP

O usuário inicia a exportação e a importação manualmente.

Não haverá backup automático em nuvem no MVP.

## 2.2 Offline

A exportação e a importação devem funcionar sem internet.

## 2.3 Transparente

O app deve explicar claramente que:

- Os dados ficam no dispositivo;

- O usuário deve exportar backup para não perder dados;

- O app não tem conta nem nuvem no MVP;

- Se o usuário trocar ou perder o celular sem backup, os dados podem ser perdidos.

## 2.4 Seguro contra erro

A importação não pode corromper o banco local.

Se uma importação falhar, os dados atuais não devem ficar pela metade.

## 2.5 Versionado

Todo backup deve ter versão.

Isso permite evoluir o formato no futuro.

# 3. O que entra no backup do MVP

O backup deve incluir:

- Listas;

- Tarefas;

- Tags;

- Relacionamentos lista-tag;

- Grupos de tarefas;

- Regras de recorrência;

- Lembretes;

- Configurações;

- Tema ativo;

- Avatar ativo;

- Avatar ativado/desativado;

- Modo de visualização;

- Data de exportação;

- Versão do backup.

# 4. O que não entra no backup do MVP

Não é necessário incluir:

- Eventos de analytics;

- Logs técnicos;

- Migrations;

- Cache;

- Arquivos temporários;

- Dados de catálogos remotos futuros;

- PNGs dos avatares embutidos;

- Definição completa dos temas embutidos.

Motivo:

Esses dados não são essenciais para restaurar a organização do usuário.

# 5. Estrutura conceitual do arquivo

Formato base:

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

# 6. Tipo conceitual do backup

type BackupFile = {

app: "FlowTask";

backupVersion: number;

exportedAt: string;

data: {

lists: BackupList[];

tasks: BackupTask[];

tags: BackupTag[];

listTags: BackupListTag[];

taskGroups: BackupTaskGroup[];

recurrenceRules: BackupRecurrenceRule[];

reminders: BackupReminder[];

settings: BackupSetting[];

};

};

# 7. Nome do arquivo de backup

O nome do arquivo deve ser claro e incluir data.

Formato recomendado:

flowtask-backup-YYYY-MM-DD-HH-mm.json

Exemplo:

flowtask-backup-2026-04-26-10-30.json

# 8. Local de salvamento

O app deve permitir que o usuário escolha onde salvar ou compartilhar o arquivo.

Opções possíveis pelo sistema:

- Pasta local;

- Google Drive;

- OneDrive;

- Dropbox;

- WhatsApp;

- E-mail;

- Outro app compatível.

O app não deve assumir controle sobre onde o usuário salvará.

# 9. Exportação de backup

## Fluxo de exportação

Configurações

→ Exportar backup

→ Buscar dados no SQLite

→ Montar JSON

→ Validar JSON gerado

→ Gerar arquivo

→ Abrir compartilhamento/salvamento

→ Salvar last_backup_at

→ Mostrar sucesso

# 10. Regras de exportação

## Obrigatório

- Buscar apenas dados válidos;

- Incluir versão do backup;

- Incluir data de exportação;

- Incluir dados principais;

- Validar estrutura antes de salvar;

- Salvar last_backup_at após sucesso;

- Registrar analytics, se permitido;

- Não incluir eventos de analytics.

# 11. Dados excluídos logicamente

Decisão para o MVP:

Não incluir dados com deleted_at preenchido no backup padrão.

Motivo:

- Reduz tamanho do backup;

- Evita restaurar itens que o usuário apagou;

- Simplifica a importação.

Pós-MVP poderá oferecer backup completo com itens excluídos.

# 12. Importação de backup

## Fluxo de importação

Configurações

→ Importar backup

→ Selecionar arquivo

→ Ler JSON

→ Validar estrutura

→ Validar versão

→ Mostrar resumo

→ Usuário confirma

→ Substituir dados atuais em transação

→ Atualizar last_import_at

→ Recarregar app

→ Mostrar sucesso

# 13. Estratégia de importação do MVP

No MVP, a importação deve substituir os dados atuais.

Isso significa:

- Apagar dados atuais das tabelas principais;

- Inserir dados do backup;

- Restaurar configurações;

- Recarregar o app.

## Por que não mesclar no MVP?

Mesclar dados aumenta muito a complexidade, pois exige:

- Resolver IDs duplicados;

- Resolver conflitos;

- Decidir qual versão vence;

- Evitar duplicar tarefas;

- Lidar com relações quebradas.

Por isso, mesclagem fica para pós-MVP.

# 14. Confirmação obrigatória na importação

Antes de substituir dados, o app deve exibir um aviso claro.

Texto recomendado:

Importar este backup substituirá os dados atuais do aplicativo.

Recomendamos exportar um backup dos dados atuais antes de continuar.

Botões:

Importar e substituir

Cancelar

# 15. Resumo do backup antes de importar

Antes da confirmação, mostrar resumo como:

Backup encontrado:

- Exportado em: 26/04/2026 10:30

- Listas: 8

- Tarefas: 64

- Tags: 5

- Grupos: 3

- Recorrências: 4

- Lembretes: 6

Isso ajuda o usuário a confirmar que escolheu o arquivo correto.

# 16. Validação do backup

O backup deve ser validado antes de importar.

## Validações obrigatórias

- Arquivo é JSON válido;

- Campo app existe;

- Campo backupVersion existe;

- Campo exportedAt existe;

- Campo data existe;

- Arrays principais existem;

- IDs obrigatórios existem;

- Listas referenciadas por tarefas existem;

- Tags referenciadas em listTags existem;

- Grupos referenciados por tarefas existem ou são ignorados com segurança;

- Datas estão em formato aceitável;

- Versão do backup é suportada.

# 17. Versão do backup

## Versão inicial

backupVersion = 1

## Regra

O app só deve importar versões suportadas.

Se a versão for desconhecida:

Este backup foi criado por uma versão mais nova do app e não pode ser importado aqui.

# 18. Compatibilidade futura

No futuro, quando o formato mudar, criar funções de migração de backup.

Exemplo:

backupVersion 1 → backupVersion 2

Arquivos sugeridos:

backup/migrations/backupV1ToV2.ts

# 19. Importação em transação

A restauração deve ser atômica.

Regra:

Ou todos os dados são restaurados, ou nada muda.

Fluxo:

BEGIN TRANSACTION;

DELETE FROM reminders;

DELETE FROM recurrence_rules;

DELETE FROM tasks;

DELETE FROM task_groups;

DELETE FROM list_tags;

DELETE FROM tags;

DELETE FROM lists;

DELETE FROM settings;

INSERT ...

COMMIT;

Se ocorrer erro:

ROLLBACK;

# 20. Ordem de restauração

A ordem importa por causa dos relacionamentos.

Ordem recomendada:

- Settings básicas temporárias, se necessário;

- Lists;

- Tags;

- ListTags;

- TaskGroups;

- Tasks;

- RecurrenceRules;

- Reminders;

- Settings finais.

Observação:

Se grupos dependem de tarefas originais, pode ser necessário restaurar grupos antes das tarefas e tratar source_task_id depois.

Alternativa simples no MVP:

- Restaurar grupos;

- Restaurar tarefas;

- Ignorar source_task_id inválido se necessário.

# 21. Tratamento de relações inválidas

Se o backup tiver relações quebradas, o app deve evitar falha catastrófica.

## MVP

Se encontrar inconsistência grave:

- Bloquear importação;

- Mostrar erro amigável.

Exemplo:

Este backup parece incompleto ou corrompido. Nenhum dado foi alterado.

## Futuro

Poderá haver modo avançado de reparo.

# 22. Segurança do backup

No MVP, o backup será JSON comum, não criptografado.

Isso deve ser explicado ao usuário.

Mensagem recomendada:

O arquivo de backup pode conter suas listas e tarefas. Salve-o em um local seguro.

# 23. Criptografia

## Fora do MVP

Backup criptografado com senha ficará para futuro.

Motivo:

- Aumenta complexidade;

- Exige fluxo de senha;

- Pode causar perda de dados se usuário esquecer senha;

- Precisa de mais testes.

## Futuro

Possibilidades:

- Backup protegido por senha;

- Backup criptografado localmente;

- Backup em nuvem com criptografia.

# 24. Privacidade

O backup pode conter conteúdo privado do usuário.

Inclui:

- Títulos de listas;

- Descrições de tarefas;

- Tags;

- Observações;

- Recorrências;

- Lembretes.

Regras:

- O app não deve enviar backup automaticamente;

- O app não deve ler backup sem ação do usuário;

- O app não deve enviar conteúdo do backup para analytics;

- O usuário escolhe onde salvar o arquivo.

# 25. Analytics do backup

Eventos possíveis:

- backup_exported;

- backup_export_failed;

- backup_import_started;

- backup_imported;

- backup_import_failed.

## Payload permitido

{

listsCount: 8,

tasksCountRange: "50_99",

hasRecurringTasks: true,

hasReminders: true

}

## Payload proibido

{

taskDescriptions: ["Pagar consulta médica"],

listNames: ["Vida pessoal"],

backupContent: "..."

}

# 26. Faixas para analytics

Para evitar dados detalhados demais, usar faixas.

## Tarefas

0

1_9

10_49

50_99

100_249

250_plus

## Listas

0

1_3

4_9

10_19

20_plus

# 27. Arquitetura técnica

Caminho recomendado:

src/backup/

backupService.ts

backupValidator.ts

backupTypes.ts

backupSummary.ts

backupVersion.ts

Também usar:

src/services/fileService.ts

src/database/transaction.ts

# 28. backupTypes.ts

Responsável por tipos:

- BackupFile;

- BackupList;

- BackupTask;

- BackupTag;

- BackupListTag;

- BackupTaskGroup;

- BackupRecurrenceRule;

- BackupReminder;

- BackupSetting;

- BackupSummary;

- BackupValidationResult.

# 29. backupValidator.ts

Responsável por:

- Validar JSON;

- Validar versão;

- Validar campos obrigatórios;

- Validar arrays;

- Validar relações;

- Retornar erros claros.

# 30. backupService.ts

Responsável por:

- Exportar backup;

- Importar backup;

- Montar JSON;

- Buscar dados nos repositories;

- Restaurar dados em transação;

- Atualizar settings;

- Chamar analytics, se permitido.

# 31. backupSummary.ts

Responsável por:

- Gerar resumo do backup;

- Contar listas;

- Contar tarefas;

- Contar tags;

- Contar grupos;

- Contar recorrências;

- Contar lembretes;

- Formatar data de exportação.

# 32. fileService.ts

Responsável por:

- Criar arquivo local temporário;

- Abrir compartilhamento;

- Selecionar arquivo de importação;

- Ler conteúdo do arquivo;

- Tratar erros do sistema de arquivos.

# 33. Fluxo técnico de exportação

backupService.exportBackup

→ listRepository.findAllForBackup

→ taskRepository.findAllForBackup

→ tagRepository.findAllForBackup

→ groupRepository.findAllForBackup

→ recurrenceRepository.findAllForBackup

→ reminderRepository.findAllForBackup

→ settingsRepository.findAllForBackup

→ montar BackupFile

→ backupValidator.validateForExport

→ fileService.saveJsonFile

→ settingsRepository.set(last_backup_at)

→ analyticsService.track(backup_exported)

# 34. Fluxo técnico de importação

fileService.pickJsonFile

→ fileService.readFile

→ JSON.parse

→ backupValidator.validateForImport

→ backupSummary.create

→ usuário confirma

→ backupService.restoreBackup

→ database.transaction

→ repositories.clearDataForRestore

→ repositories.insertBackupData

→ settingsRepository.set(last_import_at)

→ reload app state

→ analyticsService.track(backup_imported)

# 35. Validação com Zod

Recomendação:

Usar Zod para validar a estrutura básica do backup.

Exemplo conceitual:

const BackupFileSchema = z.object({

app: z.literal("FlowTask"),

backupVersion: z.number(),

exportedAt: z.string(),

data: z.object({

lists: z.array(BackupListSchema),

tasks: z.array(BackupTaskSchema),

tags: z.array(BackupTagSchema),

listTags: z.array(BackupListTagSchema),

taskGroups: z.array(BackupTaskGroupSchema),

recurrenceRules: z.array(BackupRecurrenceRuleSchema),

reminders: z.array(BackupReminderSchema),

settings: z.array(BackupSettingSchema),

}),

});

# 36. Mensagens de erro

## Arquivo inválido

Este arquivo não parece ser um backup válido do app.

## Versão incompatível

Este backup foi criado por uma versão incompatível do app.

## Backup corrompido

Este backup parece incompleto ou corrompido. Nenhum dado foi alterado.

## Falha ao exportar

Não foi possível criar o backup. Tente novamente.

## Falha ao importar

Não foi possível restaurar o backup. Seus dados atuais não foram alterados.

## Sucesso ao exportar

Backup criado com sucesso.

## Sucesso ao importar

Backup restaurado com sucesso.

# 37. UX da tela de backup

No MVP, backup ficará dentro da tela Configurações.

Seção sugerida:

Backup

- Último backup: 26/04/2026 10:30

- Exportar backup

- Importar backup

Mensagem auxiliar:

Salve uma cópia dos seus dados para evitar perdas se trocar ou perder o celular.

# 38. Modal Importar Backup

## Etapas

- Selecionar arquivo;

- Validar arquivo;

- Mostrar resumo;

- Confirmar substituição;

- Restaurar;

- Mostrar resultado.

## Botões

- Selecionar arquivo;

- Importar e substituir;

- Cancelar.

# 39. Lembrete de backup

## MVP opcional

O app pode lembrar o usuário de fazer backup.

Regra sugerida:

- Se nunca houve backup;

- Ou se last_backup_at tiver mais de 7 dias;

- Mostrar aviso discreto nas configurações ou tela Hoje.

Mensagem:

Faz tempo que você não salva uma cópia dos seus dados.

# 40. Integração com avatar

O avatar pode mostrar mensagem de backup, se habilitado.

Exemplo:

Faz um tempo que você não salva uma cópia dos seus dados.

No MVP, isso é opcional.

# 41. Integração com notificações

Pós-MVP poderá haver lembrete local de backup.

Exemplo:

Lembrete semanal para exportar backup.

No MVP, não é obrigatório.

# 42. Testes necessários

## Teste 1 — Exportar backup simples

Entrada:

- 1 lista;

- 2 tarefas.

Resultado esperado:

- Arquivo JSON gerado;

- Contém lista e tarefas;

- backupVersion = 1;

- exportedAt preenchido.

## Teste 2 — Exportar backup com recorrência

Entrada:

- Tarefa recorrente diária.

Resultado esperado:

- Backup contém recurrenceRules.

## Teste 3 — Exportar backup com lembrete

Entrada:

- Tarefa com lembrete.

Resultado esperado:

- Backup contém reminders.

## Teste 4 — Importar backup válido

Entrada:

- Arquivo válido.

Resultado esperado:

- Dados atuais substituídos;

- Dados do backup restaurados;

- last_import_at atualizado.

## Teste 5 — Importar backup inválido

Entrada:

- JSON sem campo app.

Resultado esperado:

- Importação bloqueada;

- Dados atuais preservados.

## Teste 6 — Importar backup corrompido

Entrada:

- Tarefa aponta para lista inexistente.

Resultado esperado:

- Importação bloqueada;

- Mensagem amigável;

- Dados atuais preservados.

## Teste 7 — Falha durante restauração

Entrada:

- Erro simulado no meio da transação.

Resultado esperado:

- Rollback executado;

- Dados atuais preservados;

- Nenhum dado parcial salvo.

## Teste 8 — Backup não inclui analytics

Entrada:

- Existem eventos pendentes na fila.

Resultado esperado:

- Backup não inclui analytics_events_queue.

## Teste 9 — Backup inclui tema e avatar ativos

Entrada:

- Tema escuro ativo;

- Avatar gato ativo.

Resultado esperado:

- Settings do backup contêm active_theme_id e active_avatar_id.

## Teste 10 — Importação restaura preferências

Entrada:

- Backup com tema escuro e avatar desativado.

Resultado esperado:

- Após importar, tema escuro fica ativo;

- Avatar fica desativado.

# 43. Critérios de pronto do backup

O sistema de backup estará pronto quando:

- Exportar JSON válido;

- Incluir todas as tabelas principais;

- Não incluir analytics;

- Gerar nome de arquivo claro;

- Permitir salvar/compartilhar arquivo;

- Atualizar last_backup_at;

- Permitir selecionar arquivo para importação;

- Validar arquivo antes de importar;

- Mostrar resumo antes de importar;

- Pedir confirmação antes de substituir dados;

- Restaurar dados em transação;

- Preservar dados atuais se importação falhar;

- Atualizar last_import_at;

- Mostrar mensagens amigáveis;

- Funcionar offline;

- Ter testes manuais dos fluxos principais.

# 44. Limitações do MVP

O MVP não terá:

- Backup automático;

- Backup em nuvem;

- Sincronização;

- Criptografia de backup;

- Mesclagem de backups;

- Restauração parcial;

- Histórico de backups;

- Backup incremental;

- Envio automático por e-mail;

- Integração direta com Google Drive API.

# 45. Evolução futura

## Pós-MVP

- Lembrete de backup;

- Mesclar backup com dados atuais;

- Restaurar apenas partes do backup;

- Backup com senha;

- Ver histórico local de backups exportados;

- Backup incluindo pacotes visuais baixados.

## Futuro

- Conta de usuário;

- Backup em nuvem;

- Sincronização entre dispositivos;

- Backup automático;

- Backup criptografado;

- Restauração seletiva;

- Sync incremental;

- Resolução de conflitos;

- Exportação em formatos alternativos.

# 46. Próximo documento

O próximo documento recomendado é:

14-analytics-e-privacidade.md

Ele deverá detalhar:

- Consentimento;

- Eventos permitidos;

- Eventos proibidos;

- Payloads seguros;

- Fila offline;

- Integração com Firebase/PostHog;

- Política de privacidade;

- Declaração para loja.
