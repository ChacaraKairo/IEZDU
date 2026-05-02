# 2MVP

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 02 — MVP
- Objetivo do MVP

- Princípios da primeira versão

- Plataforma inicial

- Stack do MVP

- Funcionalidades obrigatórias

- Funcionalidades opcionais

- Funcionalidades fora do MVP

- Telas obrigatórias

- Critérios de pronto

- Riscos do MVP

- Ordem recomendada de desenvolvimento

## Objetivo deste documento

Este documento define o escopo da primeira versão funcional do aplicativo.

O objetivo é evitar excesso de funcionalidades no início e garantir que o primeiro app publicado seja simples, utilizável, testável e viável de desenvolver com poucos recursos financeiros.

## Definição de MVP

MVP significa Minimum Viable Product, ou Produto Mínimo Viável.

Neste projeto, o MVP será a primeira versão do app que entrega valor real para o usuário, mesmo sem conter todas as funcionalidades planejadas para o produto final.

O MVP precisa provar que a ideia central funciona:

Um app de tarefas offline, simples, personalizável e inteligente, que ajuda o usuário a organizar o dia, decidir o que fazer primeiro e quebrar tarefas grandes em passos menores.

## Objetivo principal do MVP

O MVP deve permitir que o usuário:

- Use o app sem internet;

- Crie listas;

- Crie tarefas;

- Use datas flexíveis;

- Crie tarefas recorrentes simples;

- Veja o que precisa fazer hoje;

- Veja tarefas atrasadas;

- Receba sugestão de próxima tarefa;

- Quebre tarefas grandes em tarefas menores;

- Escolha um tema visual básico;

- Escolha um avatar acompanhante básico;

- Faça backup manual dos dados;

- Use o app sem criar conta.

## Princípios do MVP

### 1. Sem backend próprio

A primeira versão não terá servidor próprio.

Isso reduz:

- Custo;

- Complexidade;

- Tempo de desenvolvimento;

- Manutenção;

- Risco técnico.

### 2. Offline-first

O app deverá funcionar primeiro localmente.

Todos os dados principais serão salvos no dispositivo usando SQLite.

### 3. Sem conta obrigatória

O usuário não precisará criar conta para usar o app.

Isso melhora a experiência inicial e evita custo com autenticação, backend e banco remoto.

### 4. Analytics opcional

O app poderá coletar eventos básicos de uso, mas apenas com consentimento do usuário.

O app não deverá coletar conteúdo privado, como nomes de tarefas, listas, tags ou observações.

### 5. Personalização simples

O MVP terá temas e avatares, mas em versão simples.

O objetivo é validar se personalização aumenta o interesse e a retenção do usuário.

## Plataforma inicial

A primeira versão será focada em:

- Android;

- Publicação na Google Play;

- App pago uma única vez;

- Sem anúncios;

- Sem assinatura.

O iOS ficará fora do MVP inicial.

## Stack do MVP

### Mobile

- React Native;

- Expo;

- TypeScript;

- SQLite local;

- Zustand ou contexto local para estado simples;

- date-fns para manipulação de datas.

### Backend

- Nenhum backend próprio no MVP.

### Backup

- Exportação manual em JSON;

- Importação manual em JSON.

### Analytics

- Firebase Analytics ou PostHog;

- Uso opcional mediante consentimento.

### Catálogo remoto

No MVP inicial, temas e avatares podem vir embutidos no app.

Catálogo remoto via GitHub Pages poderá entrar em uma versão posterior, caso o MVP base fique pronto com estabilidade.

# Funcionalidades obrigatórias do MVP

## 1. Onboarding inicial

O app deverá ter uma experiência inicial simples para apresentar o produto.

Funcionalidades obrigatórias:

- Apresentar a proposta do app;

- Explicar listas e tarefas;

- Explicar datas flexíveis;

- Explicar fila de prioridade;

- Explicar quebra de tarefas grandes;

- Explicar avatar acompanhante;

- Explicar backup manual;

- Solicitar consentimento de analytics;

- Permitir pular o onboarding.

Funcionalidades fora do MVP:

- Onboarding interativo avançado;

- Tutorial com animações complexas;

- Tutorial baseado em conta;

- Personalização avançada durante onboarding.

## 2. Listas

O usuário deverá conseguir organizar tarefas em listas.

Funcionalidades obrigatórias:

- Criar lista;

- Editar lista;

- Excluir lista;

- Ver todas as listas;

- Ver detalhes de uma lista;

- Definir data padrão opcional para a lista;

- Remover data padrão da lista;

- Ver quantidade de tarefas da lista;

- Ver progresso básico da lista.

Funcionalidades opcionais se sobrar tempo:

- Arquivar lista;

- Escolher cor da lista;

- Escolher ícone da lista;

- Buscar listas.

Funcionalidades fora do MVP:

- Duplicar lista;

- Favoritar lista;

- Restaurar lista arquivada;

- Ordenação manual avançada de listas.

## 3. Tarefas

O usuário deverá conseguir criar e gerenciar tarefas dentro das listas.

Funcionalidades obrigatórias:

- Criar tarefa;

- Editar tarefa;

- Excluir tarefa;

- Marcar tarefa como concluída;

- Desmarcar tarefa concluída;

- Ver tarefas de uma lista;

- Definir data específica opcional para a tarefa;

- Remover data específica da tarefa;

- Definir prioridade simples da tarefa;

- Definir tempo estimado simples;

- Ver se a tarefa usa data própria ou data herdada;

- Mover tarefa para outra lista.

Funcionalidades opcionais se sobrar tempo:

- Observação da tarefa;

- Duplicar tarefa;

- Buscar tarefas;

- Reordenar tarefas manualmente.

Funcionalidades fora do MVP:

- Histórico avançado da tarefa;

- Anexos;

- Comentários;

- Subtarefas manuais complexas;

- Dependências entre tarefas.

## 4. Datas flexíveis

O app deverá implementar a regra central do produto.

Funcionalidades obrigatórias:

- Tarefa herdar data padrão da lista;

- Tarefa sobrescrever data da lista com data própria;

- Calcular data efetiva da tarefa;

- Identificar tarefa para hoje;

- Identificar tarefa atrasada;

- Identificar tarefa futura;

- Identificar tarefa sem data.

Funcionalidades opcionais se sobrar tempo:

- Agrupar tarefas por data;

- Filtros rápidos por período.

Funcionalidades fora do MVP:

- Calendário visual mensal;

- Arrastar tarefas entre datas;

- Planejamento semanal avançado.

## 5. Tags

Tags ajudam a organizar listas por contexto.

Funcionalidades obrigatórias:

- Criar tag;

- Editar tag;

- Excluir tag;

- Escolher cor da tag;

- Associar tag a uma lista;

- Remover tag de uma lista;

- Filtrar listas por tag.

Funcionalidades opcionais se sobrar tempo:

- Ver quantidade de listas por tag;

- Buscar tags.

Funcionalidades fora do MVP:

- Tags diretamente em tarefas;

- Estatísticas de tags;

- Tags inteligentes automáticas.

## 6. Visões inteligentes

O app deverá ter telas que ajudem o usuário a visualizar tarefas importantes.

Funcionalidades obrigatórias:

- Tela Hoje;

- Tela Atrasadas, mesmo que como seção dentro da tela Hoje;

- Tela Próximas, mesmo que como filtro simples;

- Tela Foco;

- Ver tarefas concluídas e pendentes dentro de lista;

- Mostrar tarefas recorrentes nas visões correspondentes.

Funcionalidades opcionais se sobrar tempo:

- Tela Todas as Tarefas;

- Filtros por prioridade;

- Filtros por tempo estimado.

Funcionalidades fora do MVP:

- Tela Calendário;

- Tela Kanban;

- Dashboard estatístico;

- Visualização por matriz de prioridade.

## 7. Fila de prioridade

A fila de prioridade será um dos diferenciais do app.

Funcionalidades obrigatórias:

- Calcular prioridade automática das tarefas;

- Ver próxima tarefa recomendada;

- Ver lista ordenada por prioridade;

- Ver motivo simples da recomendação;

- Marcar tarefa recomendada como concluída;

- Pular tarefa recomendada;

- Atualizar fila após concluir tarefa;

- Usar data efetiva no cálculo;

- Usar prioridade manual no cálculo;

- Usar tempo estimado no cálculo;

- Usar atraso no cálculo.

Funcionalidades opcionais se sobrar tempo:

- Ajustar pesos da prioridade nas configurações;

- Mostrar pontuação detalhada;

- Destacar tarefas rápidas.

Funcionalidades fora do MVP:

- Aprendizado automático;

- IA para priorização;

- Recomendações baseadas em comportamento histórico;

- Integração com calendário.

## 8. Quebra de tarefas grandes

O app deverá ajudar o usuário a transformar tarefas grandes em passos menores.

Funcionalidades obrigatórias:

- Detectar tarefa grande por regras locais;

- Sugerir quebra em tarefas menores;

- Usar modelos locais de decomposição;

- Mostrar sugestões ao criar tarefa;

- Permitir aceitar sugestões;

- Permitir ignorar sugestões;

- Permitir editar sugestões antes de criar;

- Criar grupo de tarefas a partir da quebra;

- Criar tarefas menores dentro da mesma lista.

Funcionalidades opcionais se sobrar tempo:

- Ver progresso do grupo;

- Excluir grupo;

- Renomear grupo.

Funcionalidades fora do MVP:

- IA online para gerar subtarefas;

- Sugestões personalizadas por histórico;

- Dependências automáticas entre subtarefas;

- Templates baixáveis pela internet.

## 9. Grupos de tarefas

Grupos serão usados principalmente pela quebra de tarefas grandes.

Funcionalidades obrigatórias:

- Criar grupo automaticamente ao aceitar quebra;

- Associar tarefas menores ao grupo;

- Ver tarefas de um grupo dentro da lista;

- Ver progresso simples do grupo.

Funcionalidades opcionais se sobrar tempo:

- Renomear grupo;

- Excluir grupo;

- Remover tarefa de grupo.

Funcionalidades fora do MVP:

- Grupos manuais avançados;

- Dependências entre tarefas do grupo;

- Visualização própria de grupos.

## 10. Tarefas recorrentes

O MVP deverá ter recorrência simples, pois esse é um recurso importante para rotina.

Funcionalidades obrigatórias:

- Criar tarefa recorrente;

- Editar tarefa recorrente;

- Excluir tarefa recorrente;

- Definir recorrência diária;

- Definir recorrência semanal;

- Definir recorrência mensal;

- Definir data de início;

- Definir horário opcional;

- Gerar próxima ocorrência após conclusão;

- Mostrar recorrência na tela Hoje;

- Mostrar recorrência na tela Atrasadas;

- Mostrar recorrência na tela Próximas.

Funcionalidades opcionais se sobrar tempo:

- Pausar tarefa recorrente;

- Reativar tarefa recorrente;

- Pular uma ocorrência;

- Ver próxima ocorrência.

Funcionalidades fora do MVP:

- Recorrência anual;

- Recorrência personalizada avançada;

- Editar apenas uma ocorrência;

- Editar esta e as próximas;

- Limite de repetições;

- Histórico completo de conclusões;

- Múltiplas ocorrências futuras pré-geradas.

## 11. Lembretes e notificações locais

O app deverá permitir lembretes simples sem depender de internet.

Funcionalidades obrigatórias:

- Criar lembrete para tarefa;

- Editar lembrete;

- Remover lembrete;

- Receber notificação local;

- Receber lembrete mesmo offline;

- Abrir tarefa pela notificação.

Funcionalidades opcionais se sobrar tempo:

- Adiar lembrete;

- Marcar tarefa como concluída pela notificação;

- Lembrete de backup.

Funcionalidades fora do MVP:

- Múltiplos lembretes por tarefa;

- Notificações inteligentes;

- Notificações baseadas em localização;

- Push remoto.

## 12. Avatar companion

O avatar será uma camada de orientação e personalização.

Funcionalidades obrigatórias:

- Escolher avatar entre opções embutidas;

- Ativar avatar;

- Desativar avatar;

- Mostrar avatar na tela Hoje;

- Mostrar avatar na tela Foco;

- Avatar reagir a tarefa concluída;

- Avatar avisar sobre tarefas atrasadas;

- Avatar sugerir próxima tarefa;

- Avatar sugerir quebra de tarefa grande;

- Avatar mostrar mensagens contextuais simples.

Funcionalidades opcionais se sobrar tempo:

- Mostrar avatar no onboarding;

- Mostrar avatar na tela de backup;

- Mais estados visuais do avatar.

Funcionalidades fora do MVP:

- Download remoto de avatares;

- Avatares premium;

- Animações complexas;

- Voz;

- IA conversacional.

## 13. Temas visuais

O usuário poderá personalizar a aparência do app.

Funcionalidades obrigatórias:

- Escolher tema claro;

- Escolher tema escuro;

- Escolher pelo menos um tema alternativo;

- Aplicar tema;

- Restaurar tema padrão;

- Salvar tema ativo localmente.

Funcionalidades opcionais se sobrar tempo:

- Pré-visualizar tema;

- Ver temas instalados;

- Tema minimalista;

- Tema colorido.

Funcionalidades fora do MVP:

- Download remoto de temas;

- Temas premium;

- Editor de tema;

- Catálogo online de temas.

## 14. Modos de visualização

Modos de visualização ajudam o usuário a adaptar a interface.

Funcionalidades obrigatórias:

- Visualização em lista padrão;

- Visualização compacta simples;

- Salvar modo de visualização preferido.

Funcionalidades opcionais se sobrar tempo:

- Visualização em cards;

- Visualização foco.

Funcionalidades fora do MVP:

- Kanban;

- Calendário;

- Timeline;

- Matriz de prioridade.

## 15. Backup manual

Backup será obrigatório no MVP, já que não haverá conta nem nuvem.

Funcionalidades obrigatórias:

- Exportar backup em JSON;

- Importar backup em JSON;

- Validar arquivo de backup;

- Restaurar listas;

- Restaurar tarefas;

- Restaurar tags;

- Restaurar grupos;

- Restaurar tarefas recorrentes;

- Restaurar configurações básicas;

- Mostrar data do último backup.

Funcionalidades opcionais se sobrar tempo:

- Mesclar backup com dados atuais;

- Lembrete de backup;

- Compartilhar arquivo de backup diretamente.

Funcionalidades fora do MVP:

- Backup automático em nuvem;

- Sincronização entre dispositivos;

- Conta de usuário;

- Histórico de versões de backup.

## 16. Analytics e privacidade

Analytics será usado para entender uso do app, mas de forma opcional e sem conteúdo privado.

Funcionalidades obrigatórias:

- Mostrar consentimento de analytics;

- Permitir analytics;

- Recusar analytics;

- Alterar preferência depois;

- Registrar eventos básicos de uso;

- Não coletar descrição de tarefas;

- Não coletar nomes de listas;

- Não coletar nomes de tags;

- Não coletar observações;

- Armazenar eventos offline até envio.

Eventos obrigatórios iniciais:

- Abertura do app;

- Onboarding concluído;

- Lista criada;

- Tarefa criada;

- Tarefa concluída;

- Tarefa recorrente criada;

- Tela Hoje aberta;

- Tela Foco aberta;

- Sugestão de quebra exibida;

- Sugestão de quebra aceita;

- Tema alterado;

- Avatar alterado;

- Backup exportado;

- Backup importado.

Funcionalidades fora do MVP:

- Dashboard próprio de analytics;

- Identificação pessoal do usuário;

- Coleta de conteúdo digitado;

- Experimentos A/B;

- Feature flags remotas.

## 17. Configurações

O usuário deverá ter controle sobre preferências principais.

Funcionalidades obrigatórias:

- Alterar tema ativo;

- Alterar avatar ativo;

- Ativar ou desativar avatar;

- Ativar ou desativar analytics;

- Exportar backup;

- Importar backup;

- Ver data do último backup;

- Ativar ou desativar notificações;

- Restaurar configurações padrão;

- Limpar dados locais;

- Ver versão do app;

- Ver política de privacidade;

- Ver termos de uso.

Funcionalidades opcionais se sobrar tempo:

- Alterar primeiro dia da semana;

- Alterar formato de data;

- Configurar pesos da prioridade.

Funcionalidades fora do MVP:

- Conta de usuário;

- Plano premium;

- Sincronização;

- Exportações avançadas.

# Telas obrigatórias do MVP

O MVP deverá ter poucas telas principais.

## Abas principais

- Hoje;

- Listas;

- Foco;

- Personalizar;

- Configurações.

## Telas secundárias

- Onboarding;

- Detalhes da Lista;

- Política de Privacidade;

- Termos de Uso.

## Modais principais

- Criar lista;

- Editar lista;

- Criar tarefa;

- Editar tarefa;

- Detalhes da tarefa;

- Escolher data;

- Escolher prioridade;

- Escolher tempo estimado;

- Configurar recorrência;

- Configurar lembrete;

- Quebra de tarefa grande;

- Confirmar exclusão;

- Consentimento de analytics;

- Importar backup;

- Permissão de notificações.

# Fora do MVP geral

As seguintes áreas não devem ser construídas na primeira versão:

- Login;

- Cadastro;

- Backend próprio;

- Banco de dados em nuvem;

- Sincronização entre dispositivos;

- App web;

- iOS;

- IA online;

- Colaboração em equipe;

- Compartilhamento de listas;

- Comentários em tarefas;

- Anexos;

- Calendário visual;

- Kanban;

- Loja premium;

- Compras dentro do app;

- Temas baixáveis remotamente;

- Avatares baixáveis remotamente;

- Estatísticas avançadas;

- Gamificação complexa.

# Critérios de pronto do MVP

O MVP será considerado pronto quando:

- O app funcionar sem internet;

- O usuário conseguir criar listas;

- O usuário conseguir criar tarefas;

- O usuário conseguir concluir tarefas;

- O usuário conseguir usar data da lista e data da tarefa;

- A tela Hoje funcionar corretamente;

- A tela Foco recomendar tarefas;

- O app sugerir quebra de tarefas grandes;

- Tarefas recorrentes simples funcionarem;

- Lembretes locais funcionarem;

- O avatar aparecer e reagir a eventos básicos;

- O usuário conseguir trocar tema;

- O usuário conseguir exportar backup;

- O usuário conseguir importar backup;

- Analytics respeitar consentimento;

- O app tiver política de privacidade;

- O app estiver testado em Android;

- O app estiver pronto para teste fechado na Google Play.

# Riscos do MVP

## Risco 1 — Escopo grande demais

Mesmo o MVP ainda possui muitas funcionalidades.

Mitigação:

- Priorizar listas, tarefas, datas, Hoje e Foco antes de personalização avançada.

## Risco 2 — Recorrência ficar complexa

Tarefas recorrentes podem crescer muito em complexidade.

Mitigação:

- Implementar apenas diária, semanal e mensal no MVP.

## Risco 3 — Avatar parecer infantil

O avatar pode afastar usuários que preferem uma experiência profissional.

Mitigação:

- Tornar o avatar opcional.

- Ter pelo menos um avatar discreto.

## Risco 4 — Analytics gerar preocupação com privacidade

Usuários podem desconfiar da coleta de dados.

Mitigação:

- Explicar claramente que o conteúdo das tarefas não é coletado.

- Permitir recusar analytics.

## Risco 5 — Backup manual confundir usuários

Usuários podem não entender backup em JSON.

Mitigação:

- Usar linguagem simples, como “Salvar cópia dos meus dados”.

- Mostrar data do último backup.

# Ordem recomendada de desenvolvimento do MVP

A ordem correta para desenvolver o MVP é:

- Estrutura do projeto Expo;

- Banco SQLite local;

- Listas;

- Tarefas;

- Datas flexíveis;

- Tela Hoje;

- Tela Detalhes da Lista;

- Tela Foco;

- Motor de prioridade;

- Quebra de tarefas grandes;

- Grupos de tarefas;

- Tarefas recorrentes simples;

- Lembretes locais;

- Temas básicos;

- Avatar básico;

- Backup manual;

- Analytics opcional;

- Configurações;

- Onboarding;

- Polimento visual;

- Testes;

- Preparação para publicação.

# Próximo documento

O próximo arquivo recomendado é:

03-funcionalidades.md

Ele deverá listar todas as funcionalidades do produto em formato organizado, separando MVP, pós-MVP e futuro.
