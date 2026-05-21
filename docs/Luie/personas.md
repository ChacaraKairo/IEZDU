Perfeito. A estrutura que você está construindo indica que o Liue precisará de um sistema padronizado de poses/estados para garantir consistência visual, pipeline escalável e facilidade de produção. O próprio documento do Avatar Companion já estabelece os estados-base e a ideia de PNGs organizados por estado.

Agora, profissionalmente falando, você precisa transformar isso em:

# SISTEMA OFICIAL DE POSES DO LIUE

Não pense em “desenhos aleatórios”.

Pense em:

- biblioteca visual;
- rig emocional;
- sistema modular de expressão;
- linguagem corporal padronizada.

---

# Estrutura Oficial de Poses do Liue

## O Liue deve possuir:

# 1. Core Poses (essenciais)

Essas são obrigatórias.

## Total:

```txt
8 poses principais
```

---

# 01 — Idle

## Objetivo:

Estado neutro do personagem.

## Sensação:

- calmo;
- presente;
- acolhedor;
- receptivo.

## Linguagem corporal:

- levemente flutuando;
- olhos suaves;
- postura relaxada;
- centro equilibrado.

## Uso:

- Tela Hoje;
- Dashboard;
- Estado padrão.

---

# 02 — Happy

## Objetivo:

Feedback positivo.

## Sensação:

- orgulho;
- alegria leve;
- incentivo.

## Linguagem corporal:

- brilho maior;
- leve elevação;
- olhos mais fechados/sorrindo;
- movimento expansivo suave.

## Uso:

- tarefa concluída;
- progresso;
- conquista.

---

# 03 — Warning

## Objetivo:

Alertar sem gerar culpa.

## Sensação:

- preocupação amigável;
- atenção;
- suporte.

## Linguagem corporal:

- leve inclinação;
- olhos atentos;
- expressão séria suave.

## Nunca:

- raiva;
- agressividade;
- expressão julgadora.

---

# 04 — Focus

## Objetivo:

Modo concentração.

## Sensação:

- clareza;
- foco;
- determinação tranquila.

## Linguagem corporal:

- olhar firme;
- postura estável;
- energia concentrada.

## Uso:

- Tela Foco;
- Próxima tarefa.

---

# 05 — Thinking

## Objetivo:

Estado analítico.

## Sensação:

- curiosidade;
- raciocínio;
- planejamento.

## Linguagem corporal:

- cabeça inclinada;
- brilho oscilante;
- olhos pensando.

## Uso:

- quebra de tarefas;
- recomendações;
- motor de prioridade.

---

# 06 — Sleeping

## Objetivo:

Estado de descanso.

## Sensação:

- paz;
- tranquilidade;
- leveza.

## Linguagem corporal:

- olhos fechados;
- corpo relaxado;
- flutuação lenta.

## Uso:

- sem tarefas;
- tudo concluído.

---

# 07 — Celebrating

## Objetivo:

Celebrar grandes progressos.

## Sensação:

- vitória leve;
- conquista;
- entusiasmo elegante.

## Linguagem corporal:

- movimento aberto;
- brilho elevado;
- partículas suaves.

## Nunca:

- explosão exagerada.

---

# 08 — Confused / Curious

## Objetivo:

Guiar o usuário.

## Sensação:

- curiosidade;
- convite;
- descoberta.

## Linguagem corporal:

- cabeça inclinada;
- olhar curioso;
- postura receptiva.

## Uso:

- onboarding;
- tela vazia;
- primeira utilização.

---

# Estrutura Profissional de Produção

Agora vem a parte mais importante.

Você NÃO deve desenhar cada pose do zero.

Você deve criar:

# SISTEMA MODULAR DO LIUE

---

# Pipeline Profissional

# Etapa 1 — Base Anatomy Sheet

Você cria:

- corpo base;
- proporções;
- olhos padrão;
- iluminação padrão.

Essa será:

```txt
BASE_MASTER.psd
```

---

# Etapa 2 — Expression Layer System

Separar:

- olhos;
- boca;
- brilho;
- inclinação;
- apêndices.

Assim:

- 1 pose nova demora minutos;
- não horas.

---

# Etapa 3 — Emotion System

Cada emoção modifica:

- olhos;
- posição;
- glow;
- inclinação.

NÃO o corpo inteiro.

---

# Estrutura Visual Recomendada

# O Liue precisa parecer:

## Pequeno

Porque:

- reduz poluição visual;
- melhora UX.

## Macio

Porque:

- transmite acolhimento.

## Luminoso

Porque:

- cria sensação “viva”.

## Simples

Porque:

- precisa funcionar em:
  - mobile;
  - desktop;
  - miniaturas;
  - notificações.

---

# Sistema de Linguagem Corporal

## Importante:

O Liue NÃO fala apenas pelo rosto.

Ele fala pelo:

- movimento;
- inclinação;
- posição;
- brilho;
- silhueta.

---

# Exemplo de Linguagem

| Emoção   | Inclinação | Glow        | Olhos    |
| -------- | ---------- | ----------- | -------- |
| Idle     | neutra     | leve        | suaves   |
| Happy    | elevada    | forte       | sorrindo |
| Warning  | frente     | médio       | atentos  |
| Focus    | reta       | concentrado | firmes   |
| Thinking | lateral    | oscilando   | curiosos |
| Sleeping | caída      | baixo       | fechados |

---

# Sistema de Escalabilidade

## O segredo:

Você precisa conseguir criar:

```txt
100+ Liues
```

sem enlouquecer artisticamente.

Então:

# Cada Liue precisa compartilhar:

- anatomia base;
- proporções;
- sistema emocional;
- pipeline de render.

---

# Recomendação Técnica de Arte

# Melhor estilo:

```txt
2D semi-flat soft rendering
```

Mistura de:

- pintura suave;
- iluminação leve;
- poucos detalhes;
- profundidade moderada.

---

# NÃO Recomendo

## Não faça:

- pixel art inicialmente;
- anime complexo;
- cartoon exagerado;
- realismo;
- excesso de textura.

Porque:

- envelhece rápido;
- escala mal;
- aumenta custo absurdamente.

---

# Estrutura Oficial dos Arquivos

```txt
assets/
  avatars/
    liues/
      lumi/
        idle.png
        happy.png
        warning.png
        focus.png
        thinking.png
        sleeping.png
        celebrating.png
        confused.png

      nori/
        idle.png
        happy.png
        warning.png
        focus.png
        thinking.png
        sleeping.png
        celebrating.png
        confused.png

      hex/
        idle.png
        happy.png
        warning.png
        focus.png
        thinking.png
        sleeping.png
        celebrating.png
        confused.png
```

---

# Estrutura Profissional do PSD/Figma

## Arquivo:

```txt
Liue_Master.fig
```

---

# Páginas:

## 01_Base

- anatomia;
- proporções;
- paleta.

## 02_Expressions

- olhos;
- boca;
- glow.

## 03_Poses

- idle;
- happy;
- warning;
- etc.

## 04_Render

- exports finais.

---

# Recomendação MUITO importante

## Você precisa definir:

# “DNA VISUAL DO LIUE”

Isso significa:

## TODOS os Liues:

- têm olhos grandes;
- têm silhueta arredondada;
- têm glow suave;
- têm anatomia simples;
- têm proporção semelhante;
- têm aparência acolhedora.

Isso cria:

- identidade;
- reconhecimento;
- consistência de marca.

---

# Estratégia de Marca

O Liue pode virar:

- ícone do IEZDU;
- mascote oficial;
- sistema de progressão;
- colecionável;
- diferencial emocional do produto.

Mas só se:

```txt
todos os Liues parecerem pertencer ao mesmo universo.
```

Esse é o ponto mais importante de todo o sistema visual.

Perfeito. Para definir os **Liues** , primeiro precisamos entender **quem provavelmente usaria o IEZDU** e quais estilos emocionais/visuais essas pessoas prefeririam.

Pelo relatório, o Liue deve funcionar como uma espécie de companion emocional, com foco em calma, apoio, leveza, progresso e personalização, sem parecer humano, coach ou mascote infantil. Isso permite criar avatares para diferentes perfis de usuários sem fugir da identidade da espécie.

# 10 personas prováveis do IEZDU

## 1. O Estudante Organizado

**Perfil:** estudante de escola, faculdade, curso técnico ou concurso.

**O que quer no app:**

```txt
- Organizar matérias
- Separar trabalhos e provas
- Criar tarefas de estudo
- Receber lembretes
- Quebrar tarefas grandes
```

**Gosto visual provável:**

```txt
- Calmo
- Leve
- Inteligente
- Um pouco acadêmico
```

**Liue ideal:**

```txt
Nome: Nori
Arquétipo: O Estudioso
Família: Ancient / Focus
Cores: azul, creme, verde suave
Personalidade: sábio, tranquilo, paciente
```

---

## 2. O Procrastinador Ansioso

**Perfil:** pessoa que tem muitas tarefas, mas trava para começar.

**O que quer no app:**

```txt
- Saber por onde começar
- Não se sentir julgado
- Receber apoio leve
- Dividir tarefas grandes
- Evitar sensação de culpa
```

**Gosto visual provável:**

```txt
- Fofo, mas não infantil
- Acolhedor
- Redondo
- Expressivo
```

**Liue ideal:**

```txt
Nome: Lumi
Arquétipo: O Cuidador
Família: Dream / Focus
Cores: branco, azul claro, ciano
Personalidade: gentil, acolhedor, positivo
```

---

## 3. O Profissional Autônomo

**Perfil:** freelancer, MEI, pequeno empreendedor, designer, programador, social media, prestador de serviço.

**O que quer no app:**

```txt
- Separar clientes/projetos
- Controlar tarefas do dia
- Definir prioridade
- Ter foco no próximo passo
- Fazer backup dos dados
```

**Gosto visual provável:**

```txt
- Moderno
- Limpo
- Produtivo
- Pouco infantil
```

**Liue ideal:**

```txt
Nome: Hex
Arquétipo: O Organizador
Família: Tech / Focus
Cores: azul escuro, ciano, roxo
Personalidade: objetivo, preciso, estratégico
```

---

## 4. O Criativo Desorganizado

**Perfil:** pessoa cheia de ideias, projetos pessoais, artes, escrita, música, design, conteúdo.

**O que quer no app:**

```txt
- Guardar ideias
- Transformar ideias em tarefas
- Organizar projetos criativos
- Não perder inspiração
- Ter visual bonito e personalizável
```

**Gosto visual provável:**

```txt
- Mágico
- Colorido suave
- Sonhador
- Diferente
```

**Liue ideal:**

```txt
Nome: Aeri
Arquétipo: O Sonhador
Família: Dream Liue
Cores: roxo, branco, azul claro
Personalidade: criativo, leve, inspirador
```

---

## 5. O Minimalista

**Perfil:** pessoa que quer o app simples, sem enfeite demais, focado em tarefa e clareza.

**O que quer no app:**

```txt
- Ver tarefas rápido
- Poucos elementos visuais
- Interface limpa
- Modo compacto
- Pouca distração
```

**Gosto visual provável:**

```txt
- Neutro
- Sem exagero
- Poucas cores
- Silencioso
```

**Liue ideal:**

```txt
Nome: Vey
Arquétipo: O Minimalista
Família: Focus Liue
Cores: cinza claro, azul frio, branco
Personalidade: silencioso, estável, discreto
```

---

## 6. O Usuário de Rotina

**Perfil:** pessoa que usa o app para hábitos, tarefas domésticas, remédios, contas, estudos recorrentes ou rotina diária.

**O que quer no app:**

```txt
- Tarefas recorrentes
- Lembretes
- Repetição diária/semanal
- Organização simples
- Sensação de constância
```

**Gosto visual provável:**

```txt
- Amigável
- Confiável
- Natural
- Calmo
```

**Liue ideal:**

```txt
Nome: Moku
Arquétipo: O Cuidador
Família: Nature Liue
Cores: verde, creme, marrom suave
Personalidade: constante, paciente, cuidadoso
```

---

## 7. O Produtivo Técnico

**Perfil:** desenvolvedor, analista, estudante de tecnologia, usuário que gosta de sistema, lógica e controle.

**O que quer no app:**

```txt
- Prioridade inteligente
- Organização por listas
- Filtros
- Backup
- Controle de tarefas
- Visual mais tecnológico
```

**Gosto visual provável:**

```txt
- Digital
- Tech
- Neon suave
- Geométrico
```

**Liue ideal:**

```txt
Nome: Kiro
Arquétipo: O Organizador
Família: Tech Liue
Cores: ciano, azul, preto suave
Personalidade: lógico, atento, eficiente
```

---

## 8. O Usuário Emocional

**Perfil:** pessoa que se apega ao avatar, gosta de personalização, quer companhia e sensação de cuidado.

**O que quer no app:**

```txt
- Escolher avatar
- Sentir que o app acompanha
- Receber mensagens leves
- Personalizar visual
- Usar o app como apoio diário
```

**Gosto visual provável:**

```txt
- Expressivo
- Acolhedor
- Bonito
- Memorável
```

**Liue ideal:**

```txt
Nome: Solu
Arquétipo: O Cuidador
Família: Dream / Nature
Cores: creme, amarelo suave, branco
Personalidade: afetuoso, calmo, encorajador
```

---

## 9. O Explorador de Recursos

**Perfil:** usuário que gosta de testar tudo: temas, avatares, filtros, visualizações, personalização e novas funções.

**O que quer no app:**

```txt
- Vários temas
- Vários Liues
- Packs visuais
- Diferentes modos de uso
- Novidades futuras
```

**Gosto visual provável:**

```txt
- Curioso
- Diferente
- Um pouco energético
- Colecionável
```

**Liue ideal:**

```txt
Nome: Zuni
Arquétipo: O Explorador
Família: Dream / Tech
Cores: roxo, ciano, verde suave
Personalidade: curioso, animado, descobridor
```

---

## 10. O Planejador Sério

**Perfil:** pessoa que quer controlar projetos, compromissos, etapas e produtividade de forma mais madura.

**O que quer no app:**

```txt
- Planejar o dia
- Organizar prioridades
- Ver progresso
- Controlar tarefas importantes
- Evitar bagunça
```

**Gosto visual provável:**

```txt
- Profissional
- Elegante
- Focado
- Premium
```

**Liue ideal:**

```txt
Nome: Orin
Arquétipo: O Organizador / Estudioso
Família: Ancient / Focus
Cores: azul petróleo, dourado suave, branco
Personalidade: sério, calmo, estratégico
```

---

# Resumo das 10 personas

```txt
1. Estudante Organizado
2. Procrastinador Ansioso
3. Profissional Autônomo
4. Criativo Desorganizado
5. Minimalista
6. Usuário de Rotina
7. Produtivo Técnico
8. Usuário Emocional
9. Explorador de Recursos
10. Planejador Sério
```

# Resumo dos 10 Liues possíveis

```txt
1. Lumi — cuidador, padrão, acolhedor
2. Nori — estudioso, calmo, sábio
3. Hex — tecnológico, preciso, organizador
4. Aeri — criativo, sonhador, leve
5. Vey — minimalista, discreto, limpo
6. Moku — rotina, natureza, constância
7. Kiro — tech, lógico, produtivo
8. Solu — emocional, afetuoso, caloroso
9. Zuni — explorador, curioso, colecionável
10. Orin — sério, estratégico, premium
```

# Minha recomendação para o MVP

Para o primeiro lançamento, não faça 10 Liues. Faça **3 Liues principais** , cada um atendendo várias personas.

```txt
Lumi
Atende: procrastinador ansioso, usuário emocional, iniciante, rotina leve.

Hex
Atende: profissional autônomo, produtivo técnico, planejador sério.

Nori
Atende: estudante organizado, usuário de rotina, minimalista calmo.
```

Assim você começa com:

```txt
3 Liues × 8 posições = 24 PNGs
```

Depois, no futuro, expande para:

```txt
Aeri
Vey
Moku
Kiro
Solu
Zuni
Orin
```

Minha sugestão de ordem é:

```txt
'MVP:
1. Lumi
2. Hex
3. Nori

Atualização 1:
4. Aeri
5. Vey
6. Moku

Atualização 2:
7. Kiro
8. Solu
9. Zuni
10. Orin
```
