# 4Telas e Navegação

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 04 — Telas e Navegação

## Objetivo deste documento

Este documento define a estrutura de telas, abas, modais e fluxos de navegação do aplicativo.

A intenção é transformar as funcionalidades definidas nos documentos anteriores em uma experiência de uso clara, simples e viável para o MVP.

Este arquivo também serve como base para:

- Design das telas;

- Criação dos componentes;

- Definição da navegação no React Native;

- Organização das rotas do app;

- Planejamento do backlog visual;

- Evitar excesso de telas desnecessárias.

## Princípio principal de navegação

O app deve ser simples de navegar.

A regra será:

Tela nova só existe quando o usuário precisa passar tempo ali. Ações rápidas devem virar modal, popup ou bottom sheet.

Exemplos:

- Criar tarefa: modal;

- Editar tarefa: modal;

- Escolher data: modal;

- Escolher prioridade: modal;

- Configurar recorrência: modal;

- Ver lista com tarefas: tela;

- Ver fila de foco: tela;

- Ver configurações: tela.

# 1. Estrutura geral do app

## Navegação principal do MVP

O MVP terá uma navegação principal por abas inferiores.

Abas principais:

- Hoje;

- Listas;

- Foco;

- Personalizar;

- Configurações.

Essas abas representam as áreas que o usuário poderá acessar com frequência.

## Telas secundárias do MVP

As telas secundárias serão acessadas a partir das abas principais.

Telas secundárias obrigatórias:

- Onboarding;

- Detalhes da Lista;

- Política de Privacidade;

- Termos de Uso.

Telas secundárias opcionais para pós-MVP:

- Todas as Tarefas;

- Tags;

- Recorrentes;

- Catálogo de Temas;

- Catálogo de Avatares;

- Estatísticas.

## Modais principais do MVP

Os modais serão usados para criação, edição, confirmação e seleção rápida.

Modais obrigatórios:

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

Modais opcionais:

- Escolher tag;

- Escolher cor da lista;

- Escolher ícone da lista;

- Prévia de tema;

- Prévia de avatar;

- Detalhes da recomendação;

- Ajustar pesos de prioridade.

# 2. Mapa de navegação do MVP

App

├── Onboarding

├── Abas principais

│ ├── Hoje

│ ├── Listas

│ │ └── Detalhes da Lista

│ ├── Foco

│ ├── Personalizar

│ └── Configurações

│ ├── Política de Privacidade

│ └── Termos de Uso

└── Modais globais

├── Criar Lista

├── Editar Lista

├── Criar Tarefa

├── Editar Tarefa

├── Detalhes da Tarefa

├── Escolher Data

├── Escolher Prioridade

├── Escolher Tempo Estimado

├── Configurar Recorrência

├── Configurar Lembrete

├── Quebra de Tarefa Grande

├── Confirmar Exclusão

├── Consentimento de Analytics

├── Importar Backup

└── Permissão de Notificações

# 3. Tela Onboarding

## Objetivo

Apresentar o app ao usuário no primeiro uso e configurar preferências iniciais essenciais.

## Quando aparece

- Primeiro acesso ao aplicativo;

- Futuramente, se o usuário escolher refazer o onboarding nas configurações.

## Funcionalidades MVP

- Apresentar proposta do app;

- Explicar listas e tarefas;

- Explicar datas herdadas;

- Explicar fila de prioridade;

- Explicar quebra de tarefas grandes;

- Explicar tarefas recorrentes;

- Explicar avatar companion;

- Explicar backup manual;

- Explicar privacidade;

- Solicitar consentimento de analytics;

- Permitir pular onboarding;

- Finalizar onboarding e ir para tela Hoje.

## Funcionalidades pós-MVP

- Escolher tema inicial;

- Escolher avatar inicial;

- Criar primeira lista guiada;

- Criar primeira tarefa guiada;

- Checklist inicial conduzido pelo avatar.

## Elementos principais da interface

- Slides ou blocos curtos de explicação;

- Botão “Continuar”;

- Botão “Pular”;

- Etapa de consentimento de analytics;

- Mensagem clara sobre privacidade.

## Navegação

Abrir app pela primeira vez

→ Onboarding

→ Consentimento de analytics

→ Hoje

# 4. Aba Hoje

## Objetivo

Ser a tela principal do dia do usuário.

A tela Hoje deve responder rapidamente:

O que eu preciso fazer hoje?

## Funcionalidades MVP

- Ver tarefas de hoje;

- Ver tarefas atrasadas em destaque;

- Ver tarefas recorrentes de hoje;

- Ver tarefas com data herdada da lista;

- Ver tarefas com data própria;

- Marcar tarefa como concluída;

- Desmarcar tarefa concluída;

- Abrir detalhes da tarefa;

- Criar tarefa rápida;

- Ver progresso do dia;

- Ver avatar com mensagem contextual;

- Acessar tarefa recomendada, se existir.

## Funcionalidades pós-MVP

- Filtrar tarefas da tela Hoje;

- Agrupar tarefas por lista;

- Agrupar tarefas por prioridade;

- Alterar modo de visualização da tela Hoje;

- Ocultar tarefas concluídas;

- Mostrar planejamento diário.

## Componentes principais

- Cabeçalho com data atual;

- Card de progresso do dia;

- Avatar companion;

- Seção “Atrasadas”;

- Seção “Hoje”;

- Lista de tarefas;

- Botão de criar tarefa rápida;

- Empty state quando não houver tarefas.

## Ações da tela

- Tocar em tarefa → abrir modal Detalhes da Tarefa;

- Tocar em concluir → concluir tarefa;

- Tocar em “+” → abrir modal Criar Tarefa;

- Tocar em tarefa atrasada → abrir modal Detalhes da Tarefa;

- Tocar em recomendação → abrir tarefa ou ir para Foco.

## Modais relacionados

- Criar tarefa;

- Editar tarefa;

- Detalhes da tarefa;

- Escolher data;

- Configurar recorrência;

- Configurar lembrete;

- Confirmar exclusão.

## Navegação

Hoje

├── Modal Criar Tarefa

├── Modal Detalhes da Tarefa

│ └── Modal Editar Tarefa

└── Foco, quando usuário tocar em recomendação

# 5. Aba Listas

## Objetivo

Mostrar as listas do usuário e permitir acesso aos contextos principais de organização.

## Funcionalidades MVP

- Ver todas as listas;

- Criar lista;

- Editar lista;

- Excluir lista;

- Ver quantidade de tarefas da lista;

- Ver progresso básico da lista;

- Ver data padrão da lista, se existir;

- Ver tags associadas;

- Filtrar listas por tag;

- Acessar detalhes da lista.

## Funcionalidades pós-MVP

- Buscar listas;

- Arquivar lista;

- Restaurar lista arquivada;

- Ordenar listas;

- Favoritar lista;

- Escolher cor da lista;

- Escolher ícone da lista.

## Componentes principais

- Cabeçalho “Listas”;

- Botão “Nova lista”;

- Filtro por tags;

- Cards de listas;

- Indicador de progresso por lista;

- Empty state quando não houver listas.

## Ações da tela

- Tocar em lista → abrir Detalhes da Lista;

- Tocar em “+” → abrir modal Criar Lista;

- Tocar em opções da lista → abrir modal Editar Lista;

- Tocar em tag → filtrar listas.

## Modais relacionados

- Criar lista;

- Editar lista;

- Confirmar exclusão;

- Escolher data;

- Escolher tag.

## Navegação

Listas

├── Modal Criar Lista

├── Modal Editar Lista

└── Detalhes da Lista

# 6. Tela Detalhes da Lista

## Objetivo

Permitir que o usuário gerencie tarefas dentro de uma lista específica.

## Funcionalidades MVP

- Ver título da lista;

- Ver data padrão da lista;

- Ver tags da lista;

- Ver tarefas pendentes;

- Ver tarefas concluídas;

- Ver tarefas recorrentes da lista;

- Ver grupos de tarefas da lista;

- Criar tarefa dentro da lista;

- Editar tarefa;

- Excluir tarefa;

- Marcar tarefa como concluída;

- Desmarcar tarefa concluída;

- Mover tarefa para outra lista;

- Editar dados da lista;

- Ver progresso da lista.

## Funcionalidades pós-MVP

- Buscar tarefas na lista;

- Filtrar tarefas da lista;

- Ordenar tarefas da lista;

- Reordenar tarefas manualmente;

- Ocultar concluídas;

- Arquivar lista;

- Duplicar lista.

## Componentes principais

- Cabeçalho com nome da lista;

- Botão de voltar;

- Menu de opções da lista;

- Resumo de progresso;

- Tags da lista;

- Data padrão da lista;

- Seção de tarefas pendentes;

- Seção de grupos de tarefas;

- Seção de tarefas concluídas;

- Botão “Nova tarefa”.

## Ações da tela

- Tocar em tarefa → abrir modal Detalhes da Tarefa;

- Tocar em “Nova tarefa” → abrir modal Criar Tarefa;

- Tocar em opções da lista → abrir modal Editar Lista;

- Concluir tarefa → atualizar progresso;

- Criar tarefa grande → pode abrir modal Quebra de Tarefa Grande.

## Modais relacionados

- Criar tarefa;

- Editar tarefa;

- Detalhes da tarefa;

- Quebra de tarefa grande;

- Configurar recorrência;

- Configurar lembrete;

- Confirmar exclusão;

- Editar lista.

## Navegação

Listas

→ Detalhes da Lista

├── Modal Criar Tarefa

├── Modal Detalhes da Tarefa

├── Modal Editar Tarefa

├── Modal Quebra de Tarefa Grande

└── Modal Editar Lista

# 7. Aba Foco

## Objetivo

Ajudar o usuário a decidir qual tarefa deve ser feita primeiro.

A tela Foco deve responder:

Qual é a próxima melhor tarefa para eu fazer agora?

## Funcionalidades MVP

- Ver próxima tarefa recomendada;

- Ver fila de prioridade;

- Ver motivo simples da recomendação;

- Marcar tarefa recomendada como concluída;

- Pular tarefa recomendada;

- Abrir detalhes da tarefa recomendada;

- Atualizar fila após conclusão;

- Ver avatar sugerindo próxima ação;

- Ver tarefas atrasadas prioritárias;

- Ver tarefas rápidas prioritárias.

## Funcionalidades pós-MVP

- Ajustar pesos de prioridade;

- Ver explicação detalhada da pontuação;

- Filtrar fila de prioridade;

- Escolher tipo de foco;

- Ver modo “tarefas rápidas”;

- Ver modo “resolver atrasadas”.

## Componentes principais

- Card da próxima tarefa;

- Avatar companion;

- Motivos da recomendação;

- Botão “Concluir”;

- Botão “Pular”;

- Lista da fila de prioridade;

- Empty state quando não houver tarefas.

## Ações da tela

- Tocar em concluir → concluir tarefa e atualizar fila;

- Tocar em pular → mover tarefa para baixo temporariamente;

- Tocar em tarefa → abrir modal Detalhes da Tarefa;

- Tocar em motivo → abrir detalhes simples da recomendação, se implementado.

## Modais relacionados

- Detalhes da tarefa;

- Editar tarefa;

- Detalhes da recomendação;

- Ajustar pesos de prioridade;

- Confirmar conclusão, se necessário.

## Navegação

Foco

├── Modal Detalhes da Tarefa

├── Modal Editar Tarefa

└── Modal Detalhes da Recomendação

# 8. Aba Personalizar

## Objetivo

Centralizar personalização visual do app.

Essa tela deve permitir que o usuário deixe o app com a aparência e companhia visual que preferir.

## Funcionalidades MVP

- Escolher tema claro;

- Escolher tema escuro;

- Escolher pelo menos um tema alternativo;

- Aplicar tema;

- Restaurar tema padrão;

- Escolher avatar embutido;

- Trocar avatar;

- Ativar avatar;

- Desativar avatar;

- Restaurar avatar padrão;

- Escolher visualização em lista;

- Escolher visualização compacta;

- Salvar modo de visualização preferido.

## Funcionalidades pós-MVP

- Pré-visualizar tema;

- Pré-visualizar avatar;

- Ver detalhes do tema;

- Ver detalhes do avatar;

- Baixar temas;

- Baixar avatares;

- Acessar catálogo remoto;

- Remover pacote visual baixado.

## Componentes principais

- Seção “Temas”;

- Cards de temas;

- Seção “Avatar”;

- Cards de avatar;

- Seção “Modo de visualização”;

- Toggle para ativar/desativar avatar;

- Preview simples do estilo atual.

## Ações da tela

- Tocar em tema → aplicar tema;

- Tocar em avatar → aplicar avatar;

- Tocar em prévia → abrir modal de prévia, se existir;

- Ativar/desativar avatar → salvar preferência;

- Trocar modo de visualização → salvar preferência.

## Modais relacionados

- Prévia de tema;

- Prévia de avatar;

- Confirmar remoção de pacote visual;

- Detalhes do pacote visual.

## Navegação

Personalizar

├── Modal Prévia de Tema

├── Modal Prévia de Avatar

└── Modal Detalhes do Pacote Visual

# 9. Aba Configurações

## Objetivo

Permitir que o usuário controle preferências, backup, privacidade e informações do app.

## Funcionalidades MVP

- Exportar backup;

- Importar backup;

- Ver data do último backup;

- Ativar analytics;

- Desativar analytics;

- Ativar notificações;

- Desativar notificações;

- Restaurar configurações padrão;

- Limpar dados locais;

- Ver política de privacidade;

- Ver termos de uso;

- Ver versão do app.

## Funcionalidades pós-MVP

- Configurar pesos de prioridade;

- Configurar sugestão de quebra de tarefas;

- Configurar lembrete de backup;

- Alterar primeiro dia da semana;

- Alterar formato de data;

- Gerenciar tarefas recorrentes;

- Gerenciar lembretes.

## Componentes principais

- Seção “Backup”;

- Seção “Privacidade”;

- Seção “Notificações”;

- Seção “Preferências”;

- Seção “Dados locais”;

- Seção “Sobre o app”.

## Ações da tela

- Tocar em exportar backup → iniciar exportação;

- Tocar em importar backup → abrir modal Importar Backup;

- Ativar/desativar analytics → salvar configuração;

- Tocar em política → abrir tela Política de Privacidade;

- Tocar em termos → abrir tela Termos de Uso;

- Tocar em limpar dados → abrir confirmação crítica.

## Modais relacionados

- Importar backup;

- Confirmar exportação de backup;

- Confirmar limpeza de dados;

- Consentimento de analytics;

- Permissão de notificações;

- Restaurar configurações padrão.

## Navegação

Configurações

├── Política de Privacidade

├── Termos de Uso

├── Modal Importar Backup

├── Modal Confirmar Limpeza de Dados

└── Modal Permissão de Notificações

# 10. Tela Política de Privacidade

## Objetivo

Explicar de forma clara quais dados o app coleta e quais dados não coleta.

## Funcionalidades MVP

- Informar que dados principais ficam no dispositivo;

- Informar que o app pode usar analytics opcional;

- Informar que conteúdo das tarefas não é coletado;

- Informar que nomes de listas não são coletados;

- Informar que nomes de tags não são coletados;

- Informar como o usuário pode desativar analytics;

- Informar como apagar dados locais.

## Componentes principais

- Texto da política;

- Botão voltar;

- Última data de atualização.

# 11. Tela Termos de Uso

## Objetivo

Apresentar regras básicas de uso do aplicativo.

## Funcionalidades MVP

- Exibir termos de uso;

- Informar funcionamento offline;

- Informar responsabilidade do usuário pelo backup manual;

- Informar limitações do app;

- Informar ausência de garantia de produtividade;

- Informar condições de uso.

## Componentes principais

- Texto dos termos;

- Botão voltar;

- Última data de atualização.

# 12. Modais do MVP

## 12.1 Modal Criar Lista

### Objetivo

Permitir criação rápida de uma lista.

### Funcionalidades

- Definir nome da lista;

- Definir data padrão opcional;

- Remover data padrão;

- Associar tags;

- Salvar lista;

- Cancelar criação.

### Pós-MVP

- Escolher cor;

- Escolher ícone.

## 12.2 Modal Editar Lista

### Objetivo

Editar informações de uma lista existente.

### Funcionalidades

- Editar nome da lista;

- Editar data padrão;

- Remover data padrão;

- Editar tags;

- Excluir lista;

- Salvar alterações;

- Cancelar edição.

### Pós-MVP

- Arquivar lista;

- Escolher cor;

- Escolher ícone;

- Duplicar lista.

## 12.3 Modal Criar Tarefa

### Objetivo

Criar uma tarefa dentro de uma lista.

### Funcionalidades

- Definir descrição;

- Escolher lista;

- Definir data específica opcional;

- Remover data específica;

- Definir prioridade;

- Definir tempo estimado;

- Configurar recorrência;

- Configurar lembrete;

- Salvar tarefa;

- Cancelar criação;

- Acionar sugestão de quebra se a tarefa parecer grande.

### Pós-MVP

- Adicionar observação;

- Copiar de template.

## 12.4 Modal Editar Tarefa

### Objetivo

Editar dados de uma tarefa existente.

### Funcionalidades

- Editar descrição;

- Alterar lista;

- Editar data específica;

- Remover data específica;

- Editar prioridade;

- Editar tempo estimado;

- Editar recorrência;

- Editar lembrete;

- Excluir tarefa;

- Salvar alterações;

- Cancelar edição.

### Pós-MVP

- Editar observação;

- Duplicar tarefa;

- Arquivar tarefa.

## 12.5 Modal Detalhes da Tarefa

### Objetivo

Mostrar informações importantes de uma tarefa sem levar o usuário para uma tela separada.

### Funcionalidades

- Ver descrição;

- Ver lista;

- Ver data efetiva;

- Ver origem da data;

- Ver prioridade;

- Ver tempo estimado;

- Ver recorrência;

- Ver lembrete;

- Marcar como concluída;

- Desmarcar como concluída;

- Editar tarefa;

- Excluir tarefa.

### Pós-MVP

- Ver observação;

- Ver histórico básico;

- Ver grupo associado.

## 12.6 Modal Escolher Data

### Objetivo

Permitir seleção rápida de data.

### Funcionalidades

- Escolher hoje;

- Escolher amanhã;

- Escolher próxima semana;

- Escolher data personalizada;

- Remover data;

- Cancelar.

### Pós-MVP

- Escolher período;

- Escolher data por calendário mensal.

## 12.7 Modal Escolher Prioridade

### Objetivo

Permitir seleção rápida de prioridade.

### Funcionalidades

- Sem prioridade;

- Baixa;

- Média;

- Alta;

- Salvar prioridade;

- Cancelar.

## 12.8 Modal Escolher Tempo Estimado

### Objetivo

Permitir seleção rápida de tempo estimado.

### Funcionalidades

- Sem estimativa;

- 5 minutos;

- 10 minutos;

- 15 minutos;

- 30 minutos;

- 1 hora;

- Personalizado;

- Salvar estimativa;

- Cancelar.

## 12.9 Modal Configurar Recorrência

### Objetivo

Configurar repetição simples de tarefas.

### Funcionalidades MVP

- Ativar recorrência;

- Desativar recorrência;

- Escolher diária;

- Escolher semanal;

- Escolher mensal;

- Definir data de início;

- Definir horário opcional;

- Salvar recorrência;

- Cancelar.

### Pós-MVP

- Pausar recorrência;

- Reativar recorrência;

- Definir data de fim;

- Repetir a cada X dias;

- Repetir em dias específicos da semana.

## 12.10 Modal Configurar Lembrete

### Objetivo

Configurar notificação local para uma tarefa.

### Funcionalidades MVP

- Ativar lembrete;

- Desativar lembrete;

- Definir horário do lembrete;

- Salvar lembrete;

- Cancelar.

### Pós-MVP

- Adiar lembrete;

- Reagendar lembrete;

- Múltiplos lembretes.

## 12.11 Modal Quebra de Tarefa Grande

### Objetivo

Ajudar o usuário a transformar uma tarefa grande em tarefas menores.

### Funcionalidades MVP

- Avisar que a tarefa parece grande;

- Mostrar sugestões de tarefas menores;

- Editar sugestões;

- Remover sugestão;

- Adicionar sugestão;

- Aceitar sugestões;

- Ignorar sugestões;

- Criar grupo de tarefas;

- Criar tarefas menores;

- Manter ou substituir tarefa original, conforme regra definida.

### Pós-MVP

- Escolher template de quebra;

- Salvar template;

- Ver histórico de quebras.

## 12.12 Modal Confirmar Exclusão

### Objetivo

Evitar exclusões acidentais.

### Funcionalidades

- Mostrar nome/tipo do item a excluir;

- Explicar consequência;

- Confirmar exclusão;

- Cancelar.

Itens que usam este modal:

- Lista;

- Tarefa;

- Tag;

- Grupo;

- Dados locais;

- Tema baixado, no futuro;

- Avatar baixado, no futuro.

## 12.13 Modal Consentimento de Analytics

### Objetivo

Permitir que o usuário escolha se aceita coleta de eventos de uso.

### Funcionalidades

- Explicar o que é coletado;

- Explicar o que não é coletado;

- Permitir analytics;

- Recusar analytics;

- Salvar preferência localmente.

Mensagem central:

O app pode coletar eventos de uso, como telas abertas e recursos utilizados, mas não coleta o conteúdo das suas tarefas, listas ou tags.

## 12.14 Modal Importar Backup

### Objetivo

Conduzir o processo de restauração de backup.

### Funcionalidades MVP

- Selecionar arquivo de backup;

- Validar arquivo;

- Mostrar resumo do backup;

- Substituir dados atuais;

- Cancelar importação.

### Pós-MVP

- Mesclar backup com dados atuais;

- Resolver conflitos;

- Restaurar apenas partes do backup.

## 12.15 Modal Permissão de Notificações

### Objetivo

Explicar por que o app precisa de permissão para enviar notificações locais.

### Funcionalidades

- Explicar uso de lembretes;

- Solicitar permissão do sistema;

- Continuar sem notificações;

- Salvar preferência.

# 13. Telas que não entram no MVP

As seguintes telas não devem ser desenvolvidas no MVP para evitar excesso de escopo:

- Tela Todas as Tarefas;

- Tela Tags dedicada;

- Tela Recorrentes dedicada;

- Tela Calendário;

- Tela Kanban;

- Tela Estatísticas;

- Tela Conta;

- Tela Login;

- Tela Cadastro;

- Tela Loja Premium;

- Tela Catálogo Remoto de Temas;

- Tela Catálogo Remoto de Avatares;

- Tela Histórico de Tarefas;

- Tela Configurações Avançadas;

- Tela Integração com Calendário;

- Tela Sincronização em Nuvem.

# 14. Fluxos principais do usuário

## 14.1 Fluxo de primeiro uso

Abrir app

→ Onboarding

→ Consentimento de analytics

→ Hoje

## 14.2 Fluxo de criação de lista

Listas

→ Criar Lista

→ Definir nome

→ Definir data padrão opcional

→ Associar tags opcionalmente

→ Salvar

→ Detalhes da Lista

## 14.3 Fluxo de criação de tarefa simples

Detalhes da Lista ou Hoje

→ Criar Tarefa

→ Definir descrição

→ Definir data, prioridade e tempo opcionalmente

→ Salvar

→ Atualizar lista/tela atual

## 14.4 Fluxo de criação de tarefa grande

Criar Tarefa

→ Digitar tarefa grande

→ Sistema detecta possível tarefa grande

→ Modal Quebra de Tarefa Grande

→ Usuário aceita, edita ou ignora

→ Se aceitar: criar grupo e tarefas menores

→ Atualizar lista

## 14.5 Fluxo de usar a tela Foco

Foco

→ Ver próxima tarefa recomendada

→ Ler motivo da recomendação

→ Concluir ou pular

→ Sistema atualiza fila

## 14.6 Fluxo de criar tarefa recorrente

Criar Tarefa

→ Configurar Recorrência

→ Escolher diária, semanal ou mensal

→ Definir início e horário opcional

→ Salvar

→ Tarefa aparece nas visões correspondentes

## 14.7 Fluxo de configurar lembrete

Criar ou Editar Tarefa

→ Configurar Lembrete

→ Definir horário

→ Permitir notificações, se necessário

→ Salvar

→ App agenda notificação local

## 14.8 Fluxo de backup manual

Configurações

→ Exportar backup

→ App gera arquivo JSON

→ Usuário escolhe onde salvar

→ App registra data do último backup

## 14.9 Fluxo de importação de backup

Configurações

→ Importar backup

→ Selecionar arquivo

→ Validar arquivo

→ Mostrar resumo

→ Confirmar restauração

→ Substituir dados atuais

→ Voltar para Hoje

## 14.10 Fluxo de personalização

Personalizar

→ Escolher tema

→ Aplicar tema

→ Escolher avatar

→ Aplicar avatar

→ Escolher modo de visualização

→ Salvar preferência

# 15. Estrutura sugerida de rotas no app

Usando Expo Router, a estrutura poderá seguir este modelo:

app/

_layout.tsx

onboarding.tsx

(tabs)/

_layout.tsx

hoje.tsx

listas.tsx

foco.tsx

personalizar.tsx

configuracoes.tsx

listas/

[id].tsx

legal/

privacidade.tsx

termos.tsx

modals/

criar-lista.tsx

editar-lista.tsx

criar-tarefa.tsx

editar-tarefa.tsx

detalhes-tarefa.tsx

escolher-data.tsx

escolher-prioridade.tsx

escolher-tempo.tsx

recorrencia.tsx

lembrete.tsx

quebra-tarefa.tsx

confirmar-exclusao.tsx

analytics-consent.tsx

importar-backup.tsx

notificacoes.tsx

Observação:

A estrutura final pode mudar durante o desenvolvimento, mas essa organização é uma boa base inicial.

# 16. Recomendação visual inicial

## Abas principais

A barra inferior deve ter ícones simples e nomes curtos:

- Hoje;

- Listas;

- Foco;

- Visual;

- Ajustes.

A palavra “Personalizar” pode ficar longa na barra inferior. Alternativas:

- Visual;

- Estilo;

- Tema.

Recomendação inicial:

Usar “Visual” na barra inferior e “Personalizar” como título da tela.

## Botão principal de ação

O app deve ter um botão de ação claro para criar tarefa.

Possibilidades:

- Botão “+” flutuante;

- Botão fixo no topo;

- Botão dentro da lista.

Recomendação inicial:

Usar botão “+” nas telas Hoje e Detalhes da Lista.

## Avatar companion

O avatar deve aparecer com cuidado para não ocupar espaço demais.

Recomendação:

- Na tela Hoje: avatar médio com mensagem curta;

- Na tela Foco: avatar pequeno ou médio;

- Em outras telas: avatar discreto ou ausente.

# 17. Critérios de qualidade da navegação

A navegação do MVP será considerada boa se:

- O usuário conseguir criar uma tarefa em menos de 3 toques a partir da tela Hoje;

- O usuário conseguir acessar uma lista em 1 toque a partir da aba Listas;

- O usuário conseguir ver a próxima tarefa recomendada imediatamente na aba Foco;

- O usuário conseguir trocar tema sem sair da tela Personalizar;

- O usuário conseguir exportar backup sem procurar em menus profundos;

- Modais não bloquearem fluxos desnecessariamente;

- A tela inicial não parecer carregada demais;

- O app funcionar bem em telas pequenas de Android.

# 18. Ordem recomendada de implementação das telas

A ordem sugerida é:

- Estrutura de abas;

- Tela Listas;

- Tela Detalhes da Lista;

- Modal Criar Lista;

- Modal Criar Tarefa;

- Modal Detalhes da Tarefa;

- Modal Editar Tarefa;

- Tela Hoje;

- Tela Foco;

- Modal Quebra de Tarefa Grande;

- Modal Recorrência;

- Modal Lembrete;

- Tela Personalizar;

- Tela Configurações;

- Backup;

- Onboarding;

- Política de Privacidade;

- Termos de Uso;

- Polimento visual.

# 19. Próximo documento

O próximo documento recomendado é:

05-requisitos-tecnicos.md

Ele deverá definir:

- Stack técnica;

- Bibliotecas principais;

- Restrições técnicas;

- Requisitos de performance;

- Requisitos offline;

- Requisitos de privacidade;

- Requisitos de publicação;

- Requisitos mínimos para Android.
