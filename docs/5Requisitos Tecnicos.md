# 5Requisitos Tecnicos

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 05 — Requisitos Técnicos

## Objetivo deste documento

Este documento define os requisitos técnicos do aplicativo.

A intenção é estabelecer uma base clara para o desenvolvimento antes de escrever código, evitando decisões improvisadas durante a implementação.

Este arquivo cobre:

- Stack técnica;

- Bibliotecas principais;

- Requisitos offline;

- Requisitos de banco local;

- Requisitos de backup;

- Requisitos de notificações;

- Requisitos de analytics;

- Requisitos de temas e avatares;

- Requisitos de performance;

- Requisitos de privacidade;

- Requisitos de publicação;

- Restrições do MVP.

# 1. Visão técnica geral

O aplicativo será um app mobile offline-first, inicialmente para Android.

A primeira versão não terá backend próprio, conta de usuário ou sincronização em nuvem.

A arquitetura base será:

Aplicativo React Native

→ Banco SQLite local

→ Serviços locais de regras de negócio

→ Backup manual em JSON

→ Analytics opcional

→ Notificações locais

# 2. Plataforma inicial

## MVP

- Android;

- Aplicativo mobile;

- Publicação inicial na Google Play;

- Funcionamento offline;

- Sem conta obrigatória;

- Sem backend próprio.

## Fora do MVP

- iOS;

- Web;

- Desktop;

- Backend próprio;

- Sincronização entre dispositivos;

- Login e cadastro;

- API pública.

# 3. Stack principal

## Mobile

Tecnologias principais:

- React Native;

- Expo;

- TypeScript;

- SQLite local;

- Expo Router;

- date-fns;

- Zustand ou Context API;

- React Hook Form;

- Zod.

## Linguagem

- TypeScript.

Todo código novo deverá ser escrito em TypeScript.

# 4. Justificativa da stack

## React Native

Permite criar aplicativo mobile com JavaScript/TypeScript e, futuramente, reaproveitar parte do conhecimento para iOS.

## Expo

Reduz complexidade de configuração nativa e acelera o desenvolvimento inicial.

## TypeScript

Ajuda a evitar erros, melhora manutenção e permite tipagem das entidades principais do app.

## SQLite

Permite armazenamento local persistente, sem backend e sem internet.

## Expo Router

Facilita organização das telas por arquivos e estrutura de navegação.

## date-fns

Ajuda a manipular datas, recorrências simples, tarefas atrasadas, tarefas de hoje e próximas ocorrências.

## Zod

Ajuda a validar dados de formulários, backup, temas, avatares e configurações.

# 5. Bibliotecas previstas

## Núcleo do app

- expo;

- react;

- react-native;

- typescript;

- expo-router.

## Banco local

- expo-sqlite.

## Formulários e validação

- react-hook-form;

- zod.

## Datas

- date-fns.

## Estado global simples

Escolher uma das opções:

- Zustand;

- Context API.

Recomendação inicial:

- Zustand para preferências globais e estado leve;

- SQLite como fonte principal dos dados persistentes.

## Arquivos e backup

- expo-file-system;

- expo-document-picker;

- expo-sharing.

## Notificações locais

- expo-notifications.

## Analytics

Escolher uma das opções:

- Firebase Analytics;

- PostHog.

Recomendação inicial:

- Criar uma camada interna analyticsService para permitir trocar a ferramenta depois.

## Ícones

- lucide-react-native ou @expo/vector-icons.

## UI

No MVP, evitar dependência pesada de UI.

Preferir:

- Componentes próprios simples;

- Design tokens;

- ThemeProvider interno.

# 6. Requisitos de funcionamento offline

O app deve funcionar sem internet para as principais ações.

## Obrigatório no MVP

O usuário deve conseguir offline:

- Abrir o app;

- Criar lista;

- Editar lista;

- Excluir lista;

- Criar tarefa;

- Editar tarefa;

- Excluir tarefa;

- Concluir tarefa;

- Desmarcar tarefa;

- Criar tag;

- Editar tag;

- Excluir tag;

- Criar tarefa recorrente;

- Gerar próxima ocorrência recorrente;

- Usar a tela Hoje;

- Usar a tela Foco;

- Usar o motor de prioridade;

- Usar a quebra de tarefas grandes;

- Usar avatar local;

- Usar tema local;

- Exportar backup;

- Importar backup;

- Receber notificações locais já agendadas.

## Não obrigatório no MVP

- Baixar temas sem internet;

- Baixar avatares sem internet;

- Sincronizar dados;

- Recuperar dados sem backup local;

- Usar conta em múltiplos dispositivos.

# 7. Requisitos de banco local

O banco local será SQLite.

## Entidades principais do MVP

O banco deverá suportar:

- Listas;

- Tarefas;

- Tags;

- Relacionamento lista-tag;

- Grupos de tarefas;

- Tarefas recorrentes;

- Lembretes;

- Configurações;

- Temas instalados;

- Avatares instalados;

- Fila local de analytics;

- Controle de migrations.

## Requisitos técnicos do banco

- Usar IDs em formato UUID ou string única;

- Salvar datas em formato ISO 8601;

- Ter campo created_at nas tabelas principais;

- Ter campo updated_at nas tabelas principais;

- Ter campo deleted_at quando for útil para exclusão lógica;

- Evitar apagar dados críticos sem confirmação;

- Ter migrations versionadas;

- Ter camada repository para evitar SQL espalhado pelo app.

## Requisito importante

A aplicação não deve acessar SQL diretamente a partir das telas.

Fluxo correto:

Tela

→ Service

→ Repository

→ SQLite

# 8. Requisitos de migrations locais

O app deverá ter um sistema simples de migrations.

## Obrigatório

- Criar tabela de controle de versão do banco;

- Executar migrations na abertura do app;

- Garantir que migrations não rodem duas vezes;

- Permitir evolução do schema sem perder dados;

- Registrar versão atual do banco.

## Tabela sugerida

CREATE TABLE IF NOT EXISTS schema_migrations (

version INTEGER PRIMARY KEY,

name TEXT NOT NULL,

applied_at TEXT NOT NULL

);

# 9. Requisitos de datas

Datas são parte central do app.

## Formato padrão

Todas as datas devem ser salvas em formato ISO 8601.

Exemplo:

2026-04-26T10:30:00.000Z

## Regra de data efetiva

A data efetiva de uma tarefa deve ser calculada assim:

data_efetiva = data_especifica_da_tarefa ?? data_padrao_da_lista

## Requisitos

- Identificar tarefas de hoje;

- Identificar tarefas atrasadas;

- Identificar tarefas futuras;

- Identificar tarefas sem data;

- Respeitar timezone local do dispositivo;

- Evitar comparação incorreta entre data e horário;

- Separar data de vencimento de horário de lembrete.

# 10. Requisitos de tarefas recorrentes

Recorrência no MVP será simples.

## Tipos obrigatórios

- Diária;

- Semanal;

- Mensal.

## Dados necessários

Uma tarefa recorrente deve ter:

- Tipo de recorrência;

- Data de início;

- Horário opcional;

- Próxima ocorrência;

- Status ativo/inativo;

- Referência para a tarefa original ou modelo recorrente.

## Regras obrigatórias

- Ao concluir uma ocorrência recorrente, o app deve calcular a próxima ocorrência;

- A próxima ocorrência deve aparecer nas visões correspondentes;

- Recorrência deve funcionar offline;

- Recorrência deve ser incluída no backup;

- Recorrência deve ser restaurada pelo backup.

## Fora do MVP

- Recorrência anual;

- Recorrência personalizada avançada;

- Editar apenas uma ocorrência;

- Excluir apenas uma ocorrência;

- Histórico completo de ocorrências.

# 11. Requisitos de notificações locais

O app deverá usar notificações locais para lembretes.

## Obrigatório no MVP

- Solicitar permissão de notificações;

- Agendar notificação local para tarefa com lembrete;

- Cancelar notificação ao remover lembrete;

- Atualizar notificação ao editar lembrete;

- Abrir tarefa ou app ao tocar na notificação;

- Funcionar sem internet.

## Regras

- O app deve explicar por que precisa da permissão;

- O usuário pode continuar usando o app sem permitir notificações;

- Notificações devem ser opcionais;

- Lembrete não é a mesma coisa que data da tarefa.

# 12. Requisitos do motor de prioridade

O motor de prioridade será local.

## Obrigatório no MVP

- Rodar no dispositivo;

- Não depender de internet;

- Não depender de IA externa;

- Calcular pontuação das tarefas pendentes;

- Ordenar tarefas pela pontuação;

- Explicar motivo simples da recomendação.

## Critérios iniciais de pontuação

O cálculo deverá considerar:

- Tarefa atrasada;

- Tarefa para hoje;

- Tarefa futura;

- Tarefa sem data;

- Prioridade manual;

- Tempo estimado;

- Idade da tarefa;

- Recorrência vencida ou atual.

## Saída esperada

O motor deve retornar:

- Lista ordenada de tarefas;

- Pontuação de cada tarefa;

- Motivos da recomendação;

- Próxima tarefa recomendada.

# 13. Requisitos do motor de quebra de tarefas

O motor de quebra de tarefas será local.

## Obrigatório no MVP

- Detectar tarefas possivelmente grandes;

- Usar regras simples;

- Usar templates locais;

- Sugerir tarefas menores;

- Permitir editar sugestões;

- Permitir aceitar sugestões;

- Permitir ignorar sugestões;

- Criar grupo e tarefas menores ao aceitar.

## Critérios para detectar tarefa grande

O sistema pode considerar:

- Texto muito longo;

- Verbos amplos como criar, organizar, estudar, planejar, desenvolver, pesquisar;

- Presença de múltiplas ações no texto;

- Tempo estimado alto;

- Prioridade alta com descrição ampla.

## Fora do MVP

- IA online;

- Sugestões personalizadas por histórico;

- Templates baixáveis;

- Dependências automáticas entre tarefas.

# 14. Requisitos de temas

O app deverá ter um sistema de temas baseado em design tokens.

## Obrigatório no MVP

- Tema claro;

- Tema escuro;

- Pelo menos um tema alternativo;

- Troca de tema em tempo de execução;

- Persistência do tema ativo;

- Inclusão do tema ativo no backup.

## Estrutura conceitual de tema

Um tema deve conter tokens como:

- Cores;

- Espaçamentos;

- Bordas;

- Tipografia básica;

- Estilo de cards;

- Estilo de botões.

## Fora do MVP

- Catálogo remoto;

- Download de temas;

- Temas premium;

- Editor de temas.

# 15. Requisitos de avatares

O avatar companion será baseado em imagens locais.

## Obrigatório no MVP

- Pelo menos um avatar padrão;

- Idealmente três opções de avatar embutidas;

- Estados visuais básicos;

- Mensagens contextuais simples;

- Opção de ativar/desativar avatar;

- Persistência do avatar ativo;

- Inclusão do avatar ativo no backup.

## Estados mínimos do avatar

- Normal;

- Feliz;

- Aviso.

## Requisitos de assets

Cada avatar deve ter imagens em PNG ou formato compatível.

Exemplo:

avatar-robo/

idle.png

happy.png

warning.png

## Fora do MVP

- Download remoto de avatares;

- Avatares animados;

- Voz;

- IA conversacional;

- Loja de avatares.

# 16. Requisitos de backup

O backup manual é obrigatório no MVP.

## Formato

- JSON.

## Obrigatório no MVP

O backup deve incluir:

- Listas;

- Tarefas;

- Tags;

- Relacionamentos lista-tag;

- Grupos de tarefas;

- Tarefas recorrentes;

- Lembretes;

- Configurações;

- Tema ativo;

- Avatar ativo;

- Data de exportação;

- Versão do backup.

## Requisitos de importação

Ao importar, o app deve:

- Permitir selecionar arquivo;

- Validar estrutura do backup;

- Verificar versão do backup;

- Mostrar resumo antes de restaurar;

- Confirmar antes de substituir dados;

- Restaurar dados no SQLite;

- Atualizar data do último backup/importação.

## Estratégia do MVP

No MVP, a importação pode substituir os dados atuais.

Mesclagem de dados ficará para pós-MVP.

# 17. Requisitos de analytics

Analytics deve ser opcional e respeitar privacidade.

## Obrigatório no MVP

- Exibir consentimento;

- Permitir aceitar;

- Permitir recusar;

- Permitir mudar decisão nas configurações;

- Armazenar eventos offline;

- Enviar eventos quando houver internet;

- Não coletar conteúdo privado.

## Dados que podem ser coletados

- Tela aberta;

- Recurso usado;

- Tarefa criada, sem conteúdo;

- Tarefa concluída, sem conteúdo;

- Tema escolhido;

- Avatar escolhido;

- Backup exportado;

- Backup importado;

- Erros técnicos.

## Dados que não podem ser coletados

- Descrição da tarefa;

- Nome da lista;

- Nome da tag;

- Observação da tarefa;

- Conteúdo do backup;

- Arquivos pessoais;

- Localização precisa;

- Contatos;

- Dados sensíveis.

## Arquitetura obrigatória

Analytics deve ser acessado por uma camada própria:

analyticsService.track(eventName, payload)

As telas não devem chamar diretamente Firebase ou PostHog.

# 18. Requisitos de privacidade

Privacidade será parte do posicionamento do produto.

## Obrigatório

- App deve funcionar sem conta;

- App deve funcionar sem analytics;

- Conteúdo das tarefas deve ficar local;

- O usuário deve poder apagar dados locais;

- Política de privacidade deve ser acessível no app;

- Consentimento de analytics deve ser claro;

- Analytics deve poder ser desativado;

- Backup manual é responsabilidade do usuário.

## Comunicação recomendada

Mensagem central:

Seus dados principais ficam no seu dispositivo. O app não coleta o conteúdo das suas tarefas, listas ou tags.

# 19. Requisitos de performance

O app deve ser leve e responsivo.

## Requisitos mínimos

- Abrir rapidamente em dispositivos Android comuns;

- Carregar telas principais usando dados locais;

- Evitar travamentos ao listar tarefas;

- Evitar consultas SQL pesadas em renderização;

- Usar paginação ou limite se uma lista tiver muitas tarefas;

- Evitar imagens de avatar muito pesadas;

- Evitar temas que aumentem muito o tamanho do app.

## Metas iniciais

- Tela Hoje deve carregar rapidamente a partir do SQLite;

- Tela Foco deve calcular prioridade sem atraso perceptível em bases pequenas ou médias;

- Backup deve avisar o usuário se houver erro;

- Importação deve validar antes de modificar dados locais.

# 20. Requisitos de acessibilidade

O MVP deve ter acessibilidade básica.

## Obrigatório

- Botões com áreas de toque adequadas;

- Textos legíveis;

- Contraste aceitável nos temas;

- Labels em botões importantes;

- Não depender apenas de cor para indicar prioridade;

- Mensagens de erro claras;

- Confirmação para ações destrutivas.

## Pós-MVP

- Ajuste de tamanho de fonte;

- Melhor suporte a leitor de tela;

- Modo alto contraste;

- Testes de acessibilidade mais completos.

# 21. Requisitos de armazenamento de assets

## Assets embutidos no app

No MVP, devem ser embutidos:

- Ícone do app;

- Splash screen;

- Temas padrão;

- Avatares padrão;

- PNGs dos avatares;

- Ilustrações simples de empty state, se usadas.

## Regras

- Evitar imagens grandes demais;

- Otimizar PNGs antes de incluir no app;

- Manter nomes de arquivos padronizados;

- Separar assets por módulo.

Estrutura sugerida:

assets/

avatars/

robot/

cat/

owl/

icons/

splash/

# 22. Requisitos de tratamento de erros

O app deve tratar erros de forma amigável.

## Obrigatório

- Erro ao criar lista;

- Erro ao criar tarefa;

- Erro ao salvar configuração;

- Erro ao exportar backup;

- Erro ao importar backup;

- Erro de arquivo inválido;

- Erro ao agendar notificação;

- Erro ao carregar banco local.

## Mensagens

Mensagens devem ser simples e úteis.

Exemplo ruim:

Erro SQLITE_CONSTRAINT

Exemplo bom:

Não foi possível salvar a tarefa. Tente novamente.

# 23. Requisitos de testes

## Testes manuais obrigatórios

Antes de publicar, testar:

- Criar lista;

- Editar lista;

- Excluir lista;

- Criar tarefa;

- Editar tarefa;

- Excluir tarefa;

- Concluir tarefa;

- Data herdada da lista;

- Data específica da tarefa;

- Tela Hoje;

- Tela Atrasadas;

- Tela Foco;

- Quebra de tarefa grande;

- Tarefa recorrente diária;

- Tarefa recorrente semanal;

- Tarefa recorrente mensal;

- Lembrete local;

- Troca de tema;

- Troca de avatar;

- Exportação de backup;

- Importação de backup;

- App offline;

- App após reiniciar;

- Consentimento de analytics.

## Testes automatizados recomendados

Priorizar testes para:

- Cálculo de data efetiva;

- Identificação de tarefas de hoje;

- Identificação de tarefas atrasadas;

- Cálculo de prioridade;

- Quebra de tarefas grandes;

- Validação de backup;

- Geração de próxima recorrência.

# 24. Requisitos de publicação Android

## Obrigatório antes de publicar

- Nome final do app;

- Ícone do app;

- Splash screen;

- Descrição curta;

- Descrição completa;

- Screenshots;

- Política de privacidade;

- Classificação indicativa;

- Declaração de coleta de dados;

- Build Android em formato aceito pela loja;

- Teste fechado;

- Correção de bugs críticos.

## Requisitos de produto

- App não pode parecer inacabado;

- Fluxos principais devem funcionar offline;

- Backup deve estar estável;

- Política de privacidade deve estar coerente com analytics;

- Não prometer sincronização em nuvem se ela não existir.

# 25. Restrições do MVP

Para manter o projeto viável, o MVP não terá:

- Backend;

- Conta de usuário;

- Login;

- Cadastro;

- Sync;

- IA online;

- Compras internas;

- Assinatura;

- iOS;

- Web;

- Temas baixáveis;

- Avatares baixáveis;

- Colaboração;

- Compartilhamento de listas;

- Anexos;

- Calendário avançado;

- Kanban;

- Dashboard estatístico.

# 26. Decisões técnicas iniciais

## Decisão 1

O app será offline-first.

## Decisão 2

O banco principal será SQLite local.

## Decisão 3

O app não terá backend no MVP.

## Decisão 4

Backup será manual em JSON.

## Decisão 5

Analytics será opcional.

## Decisão 6

Tarefas recorrentes serão simples no MVP.

## Decisão 7

IA não será usada no MVP.

## Decisão 8

Temas e avatares serão embutidos no app no MVP.

## Decisão 9

A arquitetura deve permitir evolução futura para backend, sync e loja de pacotes visuais.

# 27. Próximo documento

O próximo documento recomendado é:

06-arquitetura-do-app.md

Ele deverá definir:

- Organização de pastas;

- Camadas do aplicativo;

- Responsabilidades de cada módulo;

- Fluxo entre tela, service, repository e banco;

- Arquitetura dos motores locais;

- Arquitetura de temas, avatar, backup e analytics.
