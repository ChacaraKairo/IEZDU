# 12Temas e Personalização

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 12 — Temas e Personalização

## Objetivo deste documento

Este documento define o sistema de temas, modos de visualização e personalização visual do aplicativo.

A personalização é um diferencial importante do produto, mas precisa ser implementada de forma organizada para não deixar o app pesado, confuso ou difícil de manter.

Este arquivo servirá como base para:

- ThemeProvider;

- Design tokens;

- Temas do MVP;

- Tela Visual / Personalizar;

- Modos de visualização;

- Backup das preferências visuais;

- Futuro catálogo de temas;

- Futuro sistema de pacotes visuais.

# 1. Visão geral

O app terá personalização em três camadas:

- Temas visuais;

- Modos de visualização;

- Avatar companion.

Este documento trata principalmente de temas e modos de visualização.

O avatar é detalhado no documento:

11-avatar-companion.md

# 2. Objetivo da personalização

A personalização deve permitir que o usuário adapte o app ao seu gosto e contexto de uso.

Objetivos principais:

- Tornar o app mais agradável;

- Aumentar sensação de propriedade;

- Diferenciar o produto de apps simples de tarefas;

- Permitir estilos mais profissionais ou mais leves;

- Criar base futura para pacotes visuais.

# 3. Princípios da personalização

## 3.1 Simples no MVP

O MVP deve ter poucos temas e poucos modos de visualização.

Evitar criar um editor visual complexo na primeira versão.

## 3.2 Baseada em tokens

Componentes devem usar tokens de design, não cores fixas espalhadas pelo código.

## 3.3 Offline-first

Temas do MVP devem funcionar sem internet.

## 3.4 Leve

Temas não devem aumentar muito o tamanho do app.

## 3.5 Evolutiva

A arquitetura deve permitir futuramente:

- Baixar temas;

- Baixar pacotes visuais;

- Ter temas premium;

- Combinar tema + avatar;

- Criar catálogo remoto.

# 4. Diferença entre tema, modo de visualização e pacote visual

## 4.1 Tema

Tema controla aparência.

Exemplos:

- Cores;

- Bordas;

- Espaçamentos;

- Sombras;

- Estilo de cards;

- Estilo de botões.

## 4.2 Modo de visualização

Modo de visualização controla como os dados são exibidos.

Exemplos:

- Lista padrão;

- Lista compacta;

- Cards;

- Agenda;

- Kanban, no futuro.

## 4.3 Pacote visual

Pacote visual é um conceito futuro que pode combinar:

- Tema;

- Avatar;

- Ícones;

- Estilo de cards;

- Modo de visualização recomendado.

Exemplo futuro:

Pacote Cyber

- Tema Neon

- Avatar Robô

- Cards futuristas

No MVP, pacotes visuais completos não serão implementados.

# 5. Temas obrigatórios do MVP

O MVP deve ter pelo menos três temas:

- Tema claro;

- Tema escuro;

- Tema alternativo.

Recomendação inicial:

- default-light;

- default-dark;

- focus-minimal.

# 6. Tema claro

## ID

default-light

## Objetivo

Tema padrão limpo e acessível para uso geral.

## Características

- Fundo claro;

- Texto escuro;

- Contraste adequado;

- Aparência neutra;

- Boa legibilidade.

## Uso recomendado

- Usuários que preferem interface tradicional;

- Ambientes claros;

- Primeira experiência do usuário.

# 7. Tema escuro

## ID

default-dark

## Objetivo

Tema confortável para uso noturno ou ambientes com pouca luz.

## Características

- Fundo escuro;

- Texto claro;

- Contraste adequado;

- Elementos visuais suaves;

- Redução de brilho.

## Uso recomendado

- Uso à noite;

- Usuários que preferem dark mode;

- Ambientes escuros.

# 8. Tema alternativo: Focus Minimal

## ID

focus-minimal

## Objetivo

Tema minimalista para reduzir distrações.

## Características

- Paleta neutra;

- Poucos elementos chamativos;

- Cards simples;

- Visual limpo;

- Foco em tarefas.

## Uso recomendado

- Usuários que querem produtividade sem distração;

- Tela Foco;

- Rotina de trabalho ou estudo.

# 9. Design tokens

O sistema de tema deve ser baseado em tokens.

## Categorias principais

- Colors;

- Spacing;

- Radius;

- Typography;

- Shadows;

- Components.

# 10. Tokens de cores

## Estrutura conceitual

type ThemeColors = {

background: string;

surface: string;

surfaceMuted: string;

text: string;

textMuted: string;

primary: string;

primaryText: string;

border: string;

danger: string;

warning: string;

success: string;

info: string;

};

## Uso

- background: fundo principal da tela;

- surface: cards e blocos;

- surfaceMuted: áreas secundárias;

- text: texto principal;

- textMuted: texto secundário;

- primary: ações principais;

- primaryText: texto sobre cor primária;

- border: bordas;

- danger: exclusão e erros;

- warning: alertas;

- success: conclusões;

- info: informações.

# 11. Tokens de espaçamento

## Estrutura conceitual

type ThemeSpacing = {

xs: number;

sm: number;

md: number;

lg: number;

xl: number;

screen: number;

card: number;

};

## Valores iniciais sugeridos

spacing: {

xs: 4,

sm: 8,

md: 12,

lg: 16,

xl: 24,

screen: 16,

card: 14,

}

# 12. Tokens de borda

## Estrutura conceitual

type ThemeRadius = {

sm: number;

md: number;

lg: number;

xl: number;

card: number;

button: number;

};

## Valores iniciais sugeridos

radius: {

sm: 6,

md: 10,

lg: 14,

xl: 20,

card: 16,

button: 12,

}

# 13. Tokens de tipografia

## Estrutura conceitual

type ThemeTypography = {

title: number;

subtitle: number;

body: number;

caption: number;

small: number;

};

## Valores iniciais sugeridos

typography: {

title: 24,

subtitle: 18,

body: 16,

caption: 13,

small: 12,

}

# 14. Tokens de sombra

Sombras devem ser simples no MVP.

## Estrutura conceitual

type ThemeShadows = {

card: {

elevation: number;

};

};

No Android, elevation será o recurso principal.

# 15. Tipo conceitual de tema

type AppTheme = {

id: string;

name: string;

version: number;

colors: ThemeColors;

spacing: ThemeSpacing;

radius: ThemeRadius;

typography: ThemeTypography;

shadows: ThemeShadows;

};

# 16. Exemplo conceitual de tema

export const defaultLightTheme: AppTheme = {

id: "default-light",

name: "Claro",

version: 1,

colors: {

background: "#F8FAFC",

surface: "#FFFFFF",

surfaceMuted: "#F1F5F9",

text: "#0F172A",

textMuted: "#64748B",

primary: "#2563EB",

primaryText: "#FFFFFF",

border: "#E2E8F0",

danger: "#DC2626",

warning: "#D97706",

success: "#16A34A",

info: "#0284C7",

},

spacing: {

xs: 4,

sm: 8,

md: 12,

lg: 16,

xl: 24,

screen: 16,

card: 14,

},

radius: {

sm: 6,

md: 10,

lg: 14,

xl: 20,

card: 16,

button: 12,

},

typography: {

title: 24,

subtitle: 18,

body: 16,

caption: 13,

small: 12,

},

shadows: {

card: {

elevation: 2,

},

},

};

# 17. Regras de uso dos tokens

## Obrigatório

- Telas devem usar theme.colors.background;

- Cards devem usar theme.colors.surface;

- Texto principal deve usar theme.colors.text;

- Texto secundário deve usar theme.colors.textMuted;

- Botões principais devem usar theme.colors.primary;

- Componentes devem usar espaçamentos do tema;

- Componentes devem usar bordas do tema.

## Evitar

- Cores fixas espalhadas nos componentes;

- Espaçamentos mágicos sem token;

- Estilos duplicados;

- Temas aplicados parcialmente.

# 18. Arquitetura técnica do tema

Caminho recomendado:

src/theme/

ThemeProvider.tsx

themeTypes.ts

defaultThemes.ts

themeService.ts

useTheme.ts

tokens.ts

## 18.1 themeTypes.ts

Responsável por tipos:

- AppTheme;

- ThemeColors;

- ThemeSpacing;

- ThemeRadius;

- ThemeTypography;

- ThemeShadows.

## 18.2 defaultThemes.ts

Responsável por:

- Definir temas embutidos;

- Exportar lista de temas disponíveis;

- Definir tema padrão.

## 18.3 themeService.ts

Responsável por:

- Buscar tema ativo;

- Alterar tema ativo;

- Validar tema;

- Integrar com settings;

- Preparar futura instalação de temas externos.

## 18.4 ThemeProvider.tsx

Responsável por:

- Carregar tema ativo;

- Fornecer tema para o app;

- Atualizar UI ao trocar tema;

- Usar fallback se tema ativo não existir.

## 18.5 useTheme.ts

Hook para acessar o tema atual.

Retorno conceitual:

type UseThemeResult = {

theme: AppTheme;

activeThemeId: string;

availableThemes: AppTheme[];

setTheme: (themeId: string) => Promise<void>;

};

# 19. Regras de fallback de tema

## Tema ativo não encontrado

Se active_theme_id não existir:

- Usar tema padrão;

- Atualizar settings para tema padrão.

## Tema inválido

Se o tema estiver incompleto ou inválido:

- Não aplicar;

- Usar tema padrão;

- Registrar erro técnico, se analytics permitido.

## Tema padrão

O tema padrão não pode ser removido.

# 20. Configurações de tema

As configurações devem ficar em settings.

## Chave principal

active_theme_id

Exemplo:

active_theme_id = default-light

# 21. Integração com backup

O backup do MVP deve incluir:

- Tema ativo;

- Modo de visualização ativo;

- Preferências visuais básicas.

No MVP, não é obrigatório incluir a definição completa dos temas embutidos, pois eles fazem parte do app.

No futuro, para temas baixados, o backup poderá incluir:

- Apenas ID do tema;

- JSON completo do tema;

- Metadados do pacote.

# 22. Integração com analytics

Eventos possíveis:

- theme_selected;

- theme_restored_default;

- view_mode_selected.

## Payload permitido

{

themeId: "default-dark"

}

## Payload proibido

Não há conteúdo privado envolvido em tema, mas ainda assim evitar payloads desnecessários.

# 23. Modos de visualização do MVP

O MVP deve ter pelo menos dois modos:

- Lista padrão;

- Lista compacta.

Opcional se sobrar tempo:

- Cards.

# 24. Modo Lista Padrão

## ID

list

## Objetivo

Modo equilibrado para uso geral.

## Características

- Tarefa em linha ou card simples;

- Mostra descrição;

- Mostra data;

- Mostra prioridade;

- Mostra estado concluído;

- Boa legibilidade.

# 25. Modo Lista Compacta

## ID

compact

## Objetivo

Mostrar mais tarefas na tela.

## Características

- Menos espaçamento;

- Menor altura por item;

- Menos detalhes visíveis;

- Ideal para listas grandes.

# 26. Modo Cards

## ID

cards

## Status

Opcional no MVP.

## Objetivo

Visual mais agradável e com mais separação entre tarefas.

## Características

- Tarefas em cards;

- Mais espaçamento;

- Mais destaque visual;

- Melhor para usuários que preferem interface visual.

# 27. Modos futuros

## Pós-MVP

- Agenda;

- Foco;

- Grupos;

- Tags.

## Futuro

- Kanban;

- Calendário;

- Timeline;

- Matriz de prioridade;

- Layouts baixáveis;

- Layouts personalizados.

# 28. Tipo conceitual de modo de visualização

type ViewModeId = "list" | "compact" | "cards";

type ViewMode = {

id: ViewModeId;

name: string;

description: string;

};

# 29. Configuração de modo de visualização

A preferência deve ficar em settings.

Chave:

default_view_mode

Valores no MVP:

list

compact

cards

# 30. Arquitetura dos modos de visualização

Caminho recomendado:

src/viewModes/

viewModeTypes.ts

viewModeService.ts

TaskListView.tsx

CompactTaskView.tsx

TaskCardView.tsx

## 30.1 TaskListView.tsx

Renderiza tarefas em lista padrão.

## 30.2 CompactTaskView.tsx

Renderiza tarefas em modo compacto.

## 30.3 TaskCardView.tsx

Renderiza tarefas em cards.

Pode ficar para pós-MVP se necessário.

# 31. Tela Visual / Personalizar

A aba de personalização pode aparecer como:

- Nome na navegação: Visual;

- Título da tela: Personalizar.

## Objetivo

Centralizar tema, avatar e modo de visualização.

# 32. Funcionalidades da tela Visual no MVP

## Temas

- Ver temas disponíveis;

- Aplicar tema;

- Restaurar tema padrão.

## Avatar

- Ver avatares disponíveis;

- Escolher avatar;

- Ativar avatar;

- Desativar avatar.

## Modo de visualização

- Escolher lista padrão;

- Escolher lista compacta;

- Salvar preferência.

# 33. Funcionalidades pós-MVP da tela Visual

- Pré-visualizar tema;

- Pré-visualizar avatar;

- Ver detalhes do tema;

- Ver detalhes do avatar;

- Baixar temas;

- Baixar avatares;

- Atualizar catálogo remoto;

- Remover pacotes baixados;

- Ver pacotes instalados;

- Ver pacotes disponíveis.

# 34. Componentes da tela Visual

Componentes sugeridos:

ThemeOptionCard

AvatarOptionCard

ViewModeOptionCard

ThemePreview

AvatarPreview

# 35. ThemeOptionCard

## Responsabilidades

- Mostrar nome do tema;

- Mostrar prévia de cores;

- Indicar se está ativo;

- Permitir aplicar tema.

# 36. AvatarOptionCard

## Responsabilidades

- Mostrar preview do avatar;

- Mostrar nome;

- Indicar se está ativo;

- Permitir aplicar avatar.

# 37. ViewModeOptionCard

## Responsabilidades

- Mostrar nome do modo;

- Mostrar descrição curta;

- Indicar se está ativo;

- Permitir aplicar modo.

# 38. Regras de UX da personalização

## 38.1 Mudança imediata

Ao aplicar tema, o app deve mudar visualmente na hora, se possível.

## 38.2 Sem confirmação desnecessária

Trocar tema, avatar ou modo não precisa de confirmação.

## 38.3 Restauração simples

Deve haver opção clara para voltar ao padrão.

## 38.4 Não esconder funções principais

Personalização não deve atrapalhar o uso de tarefas.

# 39. Catálogo remoto futuro

No MVP, não haverá catálogo remoto.

No futuro, temas e avatares poderão ser hospedados em GitHub Pages ou outro serviço estático.

Estrutura futura:

/assets-catalog/

themes/catalog.json

themes/default-dark.json

avatars/catalog.json

avatars/robot/manifest.json

# 40. Catálogo de temas futuro

Exemplo conceitual:

{

"version": 1,

"themes": [

{

"id": "neon-dark",

"name": "Neon Dark",

"description": "Tema escuro com detalhes neon.",

"version": 1,

"themeUrl": "https://example.com/themes/neon-dark.json",

"preview": {

"background": "#080A12",

"primary": "#22D3EE"

}

}

]

}

# 41. Estrutura futura de pacote visual

Pacotes visuais poderão combinar tema e avatar.

Exemplo:

{

"id": "cyber-pack",

"name": "Cyber Pack",

"version": 1,

"type": "visual_pack",

"themeId": "neon-dark",

"avatarId": "robot-cyber",

"recommendedViewMode": "cards"

}

# 42. Regras para temas externos futuros

Quando houver temas baixáveis:

- Validar JSON antes de aplicar;

- Exigir campos obrigatórios;

- Usar fallback para tema padrão se inválido;

- Não permitir código executável em temas;

- Temas devem ser apenas dados;

- Limitar tamanho do arquivo;

- Salvar versão do tema.

# 43. Segurança de temas e pacotes

Temas e pacotes devem ser tratados como dados, não como código.

Proibido:

- Executar JavaScript baixado;

- Permitir tema alterar lógica do app;

- Permitir tema acessar dados do usuário.

Permitido:

- Cores;

- Espaçamentos;

- Bordas;

- Metadados;

- URLs de assets, se validadas futuramente.

# 44. Integração com banco local

Tabelas relacionadas:

- settings;

- theme_packs;

- avatar_packs.

No MVP:

- Tema ativo pode estar apenas em settings;

- Temas embutidos podem ficar no código;

- theme_packs prepara evolução futura.

# 45. Integração com backup

Backup deve salvar:

active_theme_id

default_view_mode

active_avatar_id

avatar_enabled

No MVP, isso é suficiente.

# 46. Integração com acessibilidade

Temas devem respeitar legibilidade.

Regras:

- Contraste aceitável entre texto e fundo;

- Estados de erro não devem depender apenas de cor;

- Prioridade não deve depender apenas de cor;

- Tema escuro deve manter texto legível;

- Tema alternativo não deve prejudicar leitura.

# 47. Testes necessários

## Teste 1 — Aplicar tema claro

Entrada:

- Usuário seleciona default-light.

Resultado esperado:

- Tema claro aplicado;

- active_theme_id salvo.

## Teste 2 — Aplicar tema escuro

Entrada:

- Usuário seleciona default-dark.

Resultado esperado:

- Tema escuro aplicado;

- active_theme_id salvo.

## Teste 3 — Tema ativo inexistente

Entrada:

- active_theme_id = unknown.

Resultado esperado:

- App usa tema padrão;

- Não quebra a interface.

## Teste 4 — Trocar modo de visualização

Entrada:

- Usuário seleciona compact.

Resultado esperado:

- Modo compacto salvo;

- Listas de tarefas renderizam modo compacto.

## Teste 5 — Backup inclui tema

Entrada:

- Tema escuro ativo;

- Exportar backup.

Resultado esperado:

- Backup contém active_theme_id = default-dark.

## Teste 6 — Restaurar tema pelo backup

Entrada:

- Backup com active_theme_id = default-dark.

Resultado esperado:

- Após importar, tema escuro fica ativo.

## Teste 7 — Avatar desativado salvo com personalização

Entrada:

- Usuário desativa avatar;

- Exporta backup.

Resultado esperado:

- Backup contém avatar_enabled = false.

# 48. Critérios de pronto do módulo

O módulo de temas e personalização estará pronto quando:

- Existirem pelo menos três temas embutidos;

- Usuário puder alternar entre temas;

- Tema ativo for persistido;

- Componentes principais usarem tokens;

- App tiver fallback para tema padrão;

- Usuário puder escolher modo de visualização padrão;

- Usuário puder alternar entre lista padrão e compacta;

- Tela Visual permitir tema, avatar e modo de visualização;

- Backup incluir preferências visuais;

- Analytics registrar troca de tema, se permitido;

- O app continuar funcionando offline;

- Temas não prejudicarem legibilidade básica.

# 49. Evoluções futuras

## Pós-MVP

- Prévia de tema;

- Prévia de avatar;

- Modo cards;

- Catálogo remoto gratuito;

- Download de temas;

- Download de avatares;

- Remover tema baixado;

- Remover avatar baixado;

- Pacotes visuais simples;

- Mais temas embutidos.

## Futuro

- Temas premium;

- Avatares premium;

- Compras dentro do app;

- Editor de tema;

- Marketplace de pacotes;

- Pacotes sazonais;

- Temas criados pela comunidade;

- Sincronização de preferências visuais;

- Personalização por horário do dia;

- Tema automático claro/escuro pelo sistema.

# 50. Próximo documento

O próximo documento recomendado é:

13-backup.md

Ele deverá detalhar:

- Exportação JSON;

- Importação JSON;

- Validação;

- Estrutura do arquivo;

- Versionamento;

- Segurança;

- Fluxos de erro;

- Regras de restauração;

- Preparação para backup em nuvem futuro.
