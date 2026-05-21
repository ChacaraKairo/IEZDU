# Orin — Documento de Design do Liue

## Arquétipo
Orin representa **O Planejador Estratégico**.

## Família visual
**Ancient / Focus / Premium**

## Paleta base
**azul petróleo, dourado suave, branco**

## Persona compatível
Planejadores sérios, empreendedores, usuários maduros, pessoas que querem controle, estratégia e visão de progresso.

## Função estratégica no IEZDU
Este Liue deve funcionar como uma opção de companion para usuários que se identificam com seu arquétipo emocional. Ele precisa manter o DNA visual da espécie Liue: corpo compacto, silhueta arredondada, olhos expressivos, glow suave, aparência acolhedora e leitura clara em tamanhos pequenos.

---

# 1. Conceito Geral

Orin deve ser tratado como uma criatura companion da espécie Liue, não como um personagem isolado. Ele precisa parecer parte do mesmo universo dos outros Liues, mas com personalidade própria. Sua função é ajudar o usuário a se sentir acompanhado, orientado e emocionalmente confortável durante a organização de tarefas.

# 2. Direção Visual

## Forma
- Corpo pequeno, macio e compacto.
- Silhueta facilmente reconhecível.
- Proporções simples, com cabeça/rosto dominando a leitura.
- Poucos detalhes, sempre funcionais.

## Expressividade
- Olhos como principal canal emocional.
- Boca mínima ou opcional.
- Emoções transmitidas por inclinação, glow, postura e olhar.

## Materialidade
O acabamento deve seguir o estilo **2D semi-flat soft rendering**, com iluminação suave, profundidade moderada e acabamento limpo. Não usar realismo, anatomia humana, excesso de textura ou visual infantilizado.

# 3. O que este Liue deve transmitir

- Apoio sem cobrança.
- Presença emocional leve.
- Clareza visual.
- Sensação de progresso.
- Personalidade compatível com a persona definida.

# 4. O que este Liue não deve transmitir

- Culpa.
- Julgamento.
- Pressão.
- Infantilização excessiva.
- Excesso de energia visual.
- Complexidade visual que prejudique o uso em 48px.

---

# 5. Posições oficiais

Cada posição deve ser exportada em PNG 512x512 com fundo transparente.

## 01 — Idle

Estado neutro. Deve aparecer calmo, presente e receptivo. Corpo equilibrado, olhos suaves, glow baixo e postura flutuante discreta. Usado na Tela Hoje, dashboard e situações sem urgência.

### Aparência específica de Orin
Orin deve adaptar esta pose mantendo sua identidade de **o planejador estratégico**. A expressão precisa ser coerente com sua família visual **Ancient / Focus / Premium**, usando a paleta **azul petróleo, dourado suave, branco** sem quebrar a consistência da espécie.

### Arquivo recomendado
```txt
orin_idle.png
```

## 02 — Happy

Feedback positivo. Deve transmitir satisfação, orgulho leve e incentivo. Olhos sorrindo, corpo levemente elevado, brilho um pouco maior. Usado após concluir tarefas, salvar ações e pequenos progressos.

### Aparência específica de Orin
Orin deve adaptar esta pose mantendo sua identidade de **o planejador estratégico**. A expressão precisa ser coerente com sua família visual **Ancient / Focus / Premium**, usando a paleta **azul petróleo, dourado suave, branco** sem quebrar a consistência da espécie.

### Arquivo recomendado
```txt
orin_happy.png
```

## 03 — Warning

Atenção sem culpa. Deve transmitir cuidado, não julgamento. Olhos atentos, inclinação leve para frente, glow médio. Usado em tarefas atrasadas, backup antigo, erro leve ou lembrete importante.

### Aparência específica de Orin
Orin deve adaptar esta pose mantendo sua identidade de **o planejador estratégico**. A expressão precisa ser coerente com sua família visual **Ancient / Focus / Premium**, usando a paleta **azul petróleo, dourado suave, branco** sem quebrar a consistência da espécie.

### Arquivo recomendado
```txt
orin_warning.png
```

## 04 — Focus

Concentração tranquila. Deve transmitir clareza e estabilidade. Olhar firme, postura reta, poucos efeitos visuais. Usado na Tela Foco, próxima tarefa recomendada e modo concentração.

### Aparência específica de Orin
Orin deve adaptar esta pose mantendo sua identidade de **o planejador estratégico**. A expressão precisa ser coerente com sua família visual **Ancient / Focus / Premium**, usando a paleta **azul petróleo, dourado suave, branco** sem quebrar a consistência da espécie.

### Arquivo recomendado
```txt
orin_focus.png
```

## 05 — Thinking

Análise e planejamento. Deve transmitir curiosidade, raciocínio e sugestão. Cabeça inclinada, olhos pensativos, brilho oscilante. Usado em quebra de tarefa grande e motor de prioridade.

### Aparência específica de Orin
Orin deve adaptar esta pose mantendo sua identidade de **o planejador estratégico**. A expressão precisa ser coerente com sua família visual **Ancient / Focus / Premium**, usando a paleta **azul petróleo, dourado suave, branco** sem quebrar a consistência da espécie.

### Arquivo recomendado
```txt
orin_thinking.png
```

## 06 — Sleeping

Descanso e paz. Deve transmitir tranquilidade, pausa e ausência de cobrança. Olhos fechados, corpo relaxado, glow baixo. Usado quando não há tarefas ou quando tudo foi concluído.

### Aparência específica de Orin
Orin deve adaptar esta pose mantendo sua identidade de **o planejador estratégico**. A expressão precisa ser coerente com sua família visual **Ancient / Focus / Premium**, usando a paleta **azul petróleo, dourado suave, branco** sem quebrar a consistência da espécie.

### Arquivo recomendado
```txt
orin_sleeping.png
```

## 07 — Celebrating

Grande progresso. Deve transmitir conquista sem exagero. Corpo mais aberto, brilho alto, partículas leves. Usado ao finalizar o dia, concluir sequência ou atingir marco importante.

### Aparência específica de Orin
Orin deve adaptar esta pose mantendo sua identidade de **o planejador estratégico**. A expressão precisa ser coerente com sua família visual **Ancient / Focus / Premium**, usando a paleta **azul petróleo, dourado suave, branco** sem quebrar a consistência da espécie.

### Arquivo recomendado
```txt
orin_celebrating.png
```

## 08 — Confused

Curiosidade e orientação. Deve transmitir convite à descoberta, não erro. Cabeça inclinada, expressão curiosa, postura receptiva. Usado em onboarding, telas vazias e primeira utilização.

### Aparência específica de Orin
Orin deve adaptar esta pose mantendo sua identidade de **o planejador estratégico**. A expressão precisa ser coerente com sua família visual **Ancient / Focus / Premium**, usando a paleta **azul petróleo, dourado suave, branco** sem quebrar a consistência da espécie.

### Arquivo recomendado
```txt
orin_confused.png
```

---

# 6. Checklist de qualidade

Antes de aprovar o Orin, validar:

- Funciona em 512x512.
- Continua legível em 48x48.
- Possui fundo transparente.
- Mantém o DNA visual da espécie Liue.
- Não parece humano.
- Não parece mascote corporativo genérico.
- Não parece pet infantil.
- Transmite o arquétipo: O Planejador Estratégico.
- Tem coerência com a persona compatível.
- Todas as 8 posições mantêm a mesma anatomia.
- O warning alerta sem culpa.
- O happy celebra sem exagero.
- O focus não distrai.
- O sleeping transmite descanso sem parecer abandonado.
- O confused guia sem parecer erro grave.

# 7. Estrutura de pasta

```txt
assets/avatars/liues/orin/
  idle.png
  happy.png
  warning.png
  focus.png
  thinking.png
  sleeping.png
  celebrating.png
  confused.png
```

# 8. Observação de produção

Este documento deve ser usado como briefing para ilustrador, IA de imagem, designer de personagem ou pipeline interno de assets. O objetivo é garantir que Orin seja único, mas pertença claramente à mesma espécie dos demais Liues.
