Sim. Pelo relatório, o **Liue deve ser um sistema de companions** , não apenas um mascote único. Ele precisa transmitir calma, acolhimento, leveza, progresso e apoio, sem parecer humano, coach, pet infantil ou personagem complexo. O relatório também define que os estados base já previstos são **Idle, Happy e Warning** , com PNG em **512x512** , fundo transparente e legibilidade em tamanhos pequenos.

Minha recomendação prática: **não comece criando dezenas de poses** . Para o MVP, defina um pacote enxuto, mas escalável.

# Quantas posições/PNGs cada Liue precisa ter?

## Recomendação para o MVP

Cada Liue deve ter **8 PNGs principais** .

Essa é a melhor relação entre qualidade, custo e utilidade no app.

```txt
01_idle.png
02_happy.png
03_warning.png
04_focus.png
05_thinking.png
06_sleeping.png
07_celebrating.png
08_confused.png
```

Com 8 posições por Liue, você cobre praticamente todas as situações importantes do IEZDU sem exagerar.

---

# Estados obrigatórios do Liue

## 1. Idle

Uso:

```txt
- Tela Hoje normal
- Tela Visual
- Tela de lista sem urgência
- Estado padrão do app
```

Expressão:

```txt
Calmo, presente, flutuando, olhos suaves.
```

Arquivo:

```txt
liue_idle.png
```

---

## 2. Happy

Uso:

```txt
- Tarefa concluída
- Lista concluída
- Backup exportado com sucesso
- Usuário terminou o dia
```

Expressão:

```txt
Feliz de forma leve, orgulhoso, sem exagero.
```

Arquivo:

```txt
liue_happy.png
```

---

## 3. Warning

Uso:

```txt
- Tarefas atrasadas
- Backup muito antigo
- Erro leve
- Lembrete próximo
```

Expressão:

```txt
Atenção suave, preocupação amigável, sem culpa.
```

Arquivo:

```txt
liue_warning.png
```

---

## 4. Focus

Uso:

```txt
- Tela Foco
- Próxima tarefa recomendada
- Modo concentração
```

Expressão:

```txt
Olhar atento, postura estável, energia de concentração.
```

Arquivo:

```txt
liue_focus.png
```

---

## 5. Thinking

Uso:

```txt
- Quebra de tarefa grande
- Motor de prioridade calculando
- Sugestão de próximos passos
```

Expressão:

```txt
Pensativo, curioso, analisando.
```

Arquivo:

```txt
liue_thinking.png
```

---

## 6. Sleeping / Resting

Uso:

```txt
- Nenhuma tarefa para hoje
- Tudo concluído
- Estado calmo de descanso
```

Expressão:

```txt
Relaxado, descansando, sem parecer desligado demais.
```

Arquivo:

```txt
liue_sleeping.png
```

---

## 7. Celebrating

Uso:

```txt
- Sequência de tarefas concluídas
- Dia finalizado
- Conquista futura
- Primeira tarefa criada
```

Expressão:

```txt
Celebração leve, brilho suave, sem explosão exagerada.
```

Arquivo:

```txt
liue_celebrating.png
```

---

## 8. Confused / Help

Uso:

```txt
- Tela vazia
- Usuário sem listas
- Primeira vez usando uma função
- Explicações do onboarding
```

Expressão:

```txt
Curioso, convidativo, pedindo ação sem pressão.
```

Arquivo:

```txt
liue_confused.png
```

---

# Quantidade por fase

## MVP mínimo

Se quiser economizar ao máximo:

```txt
3 PNGs por Liue
```

Estados:

```txt
idle
happy
warning
```

Serve para lançar, mas fica limitado.

---

## MVP recomendado

Minha recomendação:

```txt
8 PNGs por Liue
```

Estados:

```txt
idle
happy
warning
focus
thinking
sleeping
celebrating
confused
```

É o melhor equilíbrio.

---

## Versão mais completa

Para um Liue mais premium:

```txt
12 PNGs por Liue
```

Adicionar:

```txt
09_error.png
10_backup.png
11_reading.png
12_customizing.png
```

Mas eu deixaria esses para depois.

---

# Quantos Liues criar no MVP?

Pelo relatório, o MVP deve começar com **3 Liues** .

Minha sugestão:

## 1. Lumi — padrão

Arquétipo:

```txt
Cuidador / equilibrado
```

Família:

```txt
Dream + Focus
```

Cores:

```txt
azul claro, branco, ciano suave
```

Função:

```txt
Avatar padrão do app.
```

---

## 2. Nori — natureza

Arquétipo:

```txt
Calmo / orgânico
```

Família:

```txt
Nature Liue
```

Cores:

```txt
verde, creme, branco
```

Função:

```txt
Para usuários que querem uma experiência mais tranquila e natural.
```

---

## 3. Hex — tecnológico

Arquétipo:

```txt
Organizador / preciso
```

Família:

```txt
Tech Liue
```

Cores:

```txt
azul escuro, ciano, roxo
```

Função:

```txt
Para usuários que gostam de produtividade, sistema e tecnologia.
```

---

# Quantidade total de PNGs no MVP

Com 3 Liues e 8 estados:

```txt
3 Liues × 8 estados = 24 PNGs
```

Essa é minha recomendação oficial.

Estrutura:

```txt
assets/avatars/liues/lumi/
  idle.png
  happy.png
  warning.png
  focus.png
  thinking.png
  sleeping.png
  celebrating.png
  confused.png

assets/avatars/liues/nori/
  idle.png
  happy.png
  warning.png
  focus.png
  thinking.png
  sleeping.png
  celebrating.png
  confused.png

assets/avatars/liues/hex/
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

# Mapa de uso dentro do app

```txt
Tela Hoje normal → idle
Tela Hoje com atrasadas → warning
Tela Hoje sem tarefas → sleeping ou confused
Tarefa concluída → happy
Muitas tarefas concluídas → celebrating
Tela Foco → focus
Motor de prioridade → thinking
Quebra de tarefa grande → thinking
Tela vazia → confused
Erro leve → warning
Backup exportado → happy
Backup inválido → warning
Onboarding → idle ou confused
Tela Visual → idle
```

---

# Minha decisão recomendada

Para começar profissionalmente:

```txt
Criar 3 Liues no MVP.
Cada Liue com 8 PNGs.
Total: 24 PNGs.
Formato: PNG 512x512.
Fundo transparente.
Sem outline pesado.
Legível em 48px.
```

Estados obrigatórios:

```txt
idle
happy
warning
focus
thinking
sleeping
celebrating
confused
```

Esse conjunto cobre o app inteiro sem criar trabalho desnecessário. Depois, quando o IEZDU crescer, você adiciona estados especiais como `backup`, `error`, `reading`, `customizing` e `achievement`.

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
