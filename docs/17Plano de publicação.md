# 17Plano de publicação

> Documento convertido automaticamente de `.docx` para Markdown para leitura por IA.

# 17 — Plano de Publicação

## Objetivo deste documento

Este documento define o plano de publicação do aplicativo na Google Play.

A intenção é preparar tudo que será necessário para sair do desenvolvimento e chegar ao teste fechado, revisão da loja e publicação inicial.

Este arquivo servirá como base para:

- Preparação da build Android;

- Configuração da Google Play Console;

- Página da loja;

- Política de privacidade;

- Declaração de dados;

- Teste fechado;

- Precificação;

- Checklist final de lançamento;

- Pós-publicação.

# 1. Estratégia de publicação

O app será publicado inicialmente para Android na Google Play.

Estratégia inicial:

- App pago uma única vez;

- Sem anúncios;

- Sem assinatura;

- Sem login obrigatório;

- Sem backend próprio no MVP;

- Offline-first;

- Backup manual;

- Analytics opcional.

# 2. Plataforma inicial

## MVP

- Android;

- Google Play;

- Teste fechado antes da produção;

- Publicação paga.

## Fora da primeira publicação

- iOS;

- Web;

- Desktop;

- App gratuito com anúncios;

- Assinatura;

- Compras internas;

- Backup em nuvem;

- Conta de usuário.

# 3. Regras importantes da Google Play

As regras da Google Play podem mudar, então este documento deve ser conferido novamente antes da publicação.

Pontos importantes atualmente:

- É necessário criar uma conta de desenvolvedor Google Play;

- O app precisa ter informações corretas de loja;

- Se houver coleta de dados, a seção Data Safety deve ser preenchida corretamente;

- Se houver analytics, a política de privacidade deve explicar isso;

- A política de privacidade deve estar acessível por URL;

- O app deve fornecer recursos necessários para revisão, como credenciais, se tiver login;

- Para contas pessoais novas, pode haver exigência de teste fechado com testadores por um período antes de liberar produção.

# 4. Conta de desenvolvedor

## Tarefas

- Criar ou acessar conta Google Play Developer;

- Concluir verificação de identidade;

- Pagar taxa da conta, se aplicável;

- Configurar perfil de desenvolvedor;

- Verificar dados fiscais e de pagamento, se necessário;

- Configurar conta de pagamentos para app pago.

## Critério de pronto

- Conta apta a criar app;

- Perfil de desenvolvedor preenchido;

- Acesso à Play Console funcionando.

# 5. Nome do app

O nome ainda é provisório.

Nome atual usado nos documentos:

FlowTask

Antes de publicar, definir nome final.

## Critérios para o nome

- Fácil de lembrar;

- Fácil de pronunciar;

- Não muito parecido com apps existentes;

- Não prometer algo que o app não faz;

- Funcionar bem em português e, se possível, em inglês;

- Caber bem no ícone e na loja.

## Tarefas

- Levantar opções de nome;

- Pesquisar disponibilidade na Google Play;

- Pesquisar domínio ou rede social, se necessário;

- Escolher nome final;

- Atualizar app, documentos e loja.

# 6. Identidade básica

## Entregáveis

- Nome final;

- Ícone do app;

- Splash screen;

- Paleta principal;

- Texto curto de posicionamento;

- Screenshots para loja.

## Critérios de pronto

- App tem identidade visual mínima;

- Ícone funciona em tamanho pequeno;

- Splash screen não parece genérica;

- Screenshots mostram valor real do app.

# 7. Build Android

O app será construído com Expo/EAS.

## Ferramentas previstas

- Expo;

- EAS Build;

- Android App Bundle .aab para Google Play.

## Tarefas técnicas

- Configurar app.json ou app.config.ts;

- Definir android.package;

- Definir versão do app;

- Definir build number;

- Configurar ícone;

- Configurar splash screen;

- Configurar permissões;

- Configurar EAS;

- Gerar build de teste;

- Gerar build de produção;

- Testar build em Android real.

## Critério de pronto

- Build instala e abre em dispositivo Android;

- App mantém dados localmente;

- App funciona offline;

- Build não depende do ambiente de desenvolvimento.

# 8. Configuração inicial do app na Play Console

## Tarefas

- Criar novo app na Play Console;

- Definir nome do app;

- Definir idioma padrão;

- Definir tipo: app;

- Definir gratuito ou pago;

- Definir categoria;

- Definir informações de contato;

- Configurar política de privacidade;

- Configurar classificação indicativa;

- Configurar Data Safety;

- Configurar países de distribuição;

- Configurar preço.

## Observação importante

Se o app for criado como pago, revisar cuidadosamente as opções de preço e disponibilidade antes de publicar.

# 9. Precificação

Preço inicial considerado:

R$ 1,99

R$ 2,99

R$ 4,99

## Recomendação inicial

Para um app simples, offline e sem assinatura, o preço pode começar baixo.

Opções:

## Opção A — R$ 1,99

Vantagens:

- Baixa barreira de entrada;

- Combina com app simples;

- Pode gerar downloads iniciais.

Desvantagens:

- Receita por venda muito baixa;

- Pode ser difícil recuperar tempo de desenvolvimento.

## Opção B — R$ 2,99

Vantagens:

- Ainda é barato;

- Valor percebido um pouco maior;

- Pode ser melhor equilíbrio.

Desvantagens:

- Pode reduzir um pouco a conversão.

## Opção C — R$ 4,99

Vantagens:

- Melhor receita por venda;

- Pode posicionar como app mais completo.

Desvantagens:

- Exige screenshots, descrição e acabamento melhores.

## Recomendação

Começar entre:

R$ 2,99 e R$ 4,99

Se o MVP sair bem polido, considerar R$ 4,99.

Se sair mais simples, considerar R$ 2,99.

# 10. Página da loja

## Elementos necessários

- Nome do app;

- Descrição curta;

- Descrição completa;

- Ícone;

- Screenshots;

- Categoria;

- Tags da loja, se disponíveis;

- Política de privacidade;

- E-mail de suporte;

- Classificação indicativa;

- Declaração de dados.

# 11. Descrição curta

A descrição curta precisa explicar rapidamente o valor do app.

## Opção 1

Organize tarefas offline com foco, recorrências, temas e avatar companion.

## Opção 2

Um app de tarefas offline que ajuda você a decidir o que fazer primeiro.

## Opção 3

Listas, tarefas recorrentes, fila de foco e backup manual em um app simples.

## Recomendação inicial

Um app de tarefas offline que ajuda você a decidir o que fazer primeiro.

# 12. Descrição completa — rascunho

FlowTask é um organizador de tarefas simples, offline e personalizável.

Crie listas, organize tarefas, defina datas, acompanhe tarefas recorrentes e veja o que precisa ser feito hoje.

O app também ajuda você a decidir por onde começar com uma fila de foco, que recomenda a próxima tarefa com base em prazo, prioridade e tempo estimado.

Principais recursos:

• Listas e tarefas offline

• Datas flexíveis: tarefas podem herdar a data da lista ou ter data própria

• Tela Hoje para ver o que precisa ser feito agora

• Tarefas atrasadas e próximas

• Fila de Foco com recomendação de próxima tarefa

• Quebra de tarefas grandes em passos menores

• Tarefas recorrentes simples

• Lembretes locais

• Temas visuais

• Avatar companion opcional

• Backup manual em arquivo JSON

• Uso sem conta obrigatória

Privacidade:

Seus dados principais ficam no seu dispositivo. O app não coleta o conteúdo das suas tarefas, listas, tags ou observações. Analytics, se usado, é opcional e serve apenas para entender o uso geral do app.

FlowTask foi criado para quem quer uma ferramenta leve, direta e sem assinatura para organizar melhor o dia.

# 13. Screenshots da loja

## Screenshots recomendadas

- Tela Hoje;

- Tela Listas;

- Tela Detalhes da Lista;

- Tela Foco;

- Quebra de tarefa grande;

- Tarefa recorrente/lembrete;

- Tela Visual com temas/avatar;

- Backup nas configurações.

## Texto nos screenshots

### Screenshot 1 — Hoje

Veja o que precisa ser feito hoje

### Screenshot 2 — Listas

Organize tarefas por listas e contextos

### Screenshot 3 — Foco

Saiba qual tarefa fazer primeiro

### Screenshot 4 — Quebra de tarefas

Transforme tarefas grandes em passos menores

### Screenshot 5 — Recorrências

Crie tarefas que se repetem na sua rotina

### Screenshot 6 — Personalização

Escolha temas e avatar companion

### Screenshot 7 — Backup

Exporte uma cópia dos seus dados

# 14. Política de privacidade

## Obrigatória

A política de privacidade deve estar disponível por URL pública antes da publicação.

Pode ser hospedada em:

- GitHub Pages;

- Notion público;

- Site simples;

- Página estática.

## Conteúdo mínimo

A política deve explicar:

- O app funciona offline;

- Dados principais ficam no dispositivo;

- O app não exige conta no MVP;

- Analytics é opcional;

- Analytics não coleta conteúdo das tarefas;

- Backup manual é gerado pelo usuário;

- O arquivo de backup pode conter dados privados;

- O usuário escolhe onde salvar o backup;

- O usuário pode apagar dados locais;

- O usuário pode desativar analytics.

## Critério de pronto

- Política revisada;

- URL pública funcionando;

- Link inserido no app;

- Link inserido na Play Console.

# 15. Termos de uso

Termos de uso também devem ficar acessíveis no app.

## Conteúdo mínimo

- O app é ferramenta de organização pessoal;

- O app não garante produtividade;

- O backup manual é responsabilidade do usuário;

- O app não oferece sincronização em nuvem no MVP;

- O usuário deve salvar backup em local seguro;

- O app pode mudar em versões futuras;

- Condições básicas de uso.

# 16. Declaração de dados — Data Safety

A seção Data Safety da Google Play deve refletir exatamente o que o app faz.

## Se analytics estiver desativado por padrão e opcional

Ainda assim, se o app tiver SDK de analytics e puder enviar eventos com consentimento, declarar adequadamente.

## Dados que o app não deve declarar como coletados se a implementação cumprir o planejado

- Conteúdo das tarefas;

- Nomes de listas;

- Nomes de tags;

- Observações;

- Localização;

- Contatos;

- Fotos;

- Microfone;

- Câmera.

## Dados que podem precisar ser declarados

Dependendo da ferramenta de analytics:

- Dados de uso do app;

- Diagnósticos;

- Identificadores do dispositivo ou app;

- Informações de desempenho/crash.

## Ação obrigatória

Antes de preencher Data Safety, verificar a documentação da ferramenta real escolhida, como Firebase ou PostHog.

# 17. Permissões Android

## Permissões esperadas no MVP

- Notificações, se o usuário usar lembretes;

- Acesso a documentos para importar backup;

- Compartilhamento/salvamento para exportar backup, via APIs do sistema.

## Permissões que não devem ser usadas no MVP

- Localização;

- Contatos;

- Câmera;

- Microfone;

- SMS;

- Telefone;

- Bluetooth;

- Calendário;

- Fotos, exceto seletor de arquivo se tecnicamente necessário.

## Critério de pronto

- Permissões revisadas;

- App não solicita permissões desnecessárias;

- Descrição das permissões é coerente com a loja.

# 18. Classificação indicativa

O app deve ser classificado conforme questionário da Google Play.

Como app de produtividade, sem conteúdo sensível, a classificação tende a ser baixa, mas deve ser preenchida com base no conteúdo real.

## Atenção

O avatar e as mensagens devem manter tom geral e adequado para todos.

# 19. Teste fechado

Antes da produção, usar teste fechado.

## Objetivo

- Testar instalação;

- Testar fluxos principais;

- Validar backup;

- Validar notificações;

- Coletar feedback;

- Encontrar bugs críticos.

## Tarefas

- Criar track de teste fechado;

- Enviar build AAB;

- Adicionar testadores;

- Compartilhar link de participação;

- Pedir que testadores instalem e usem;

- Coletar feedback;

- Corrigir bugs críticos;

- Gerar nova build se necessário.

## Observação

Contas pessoais novas da Play Console podem precisar cumprir requisitos específicos de teste fechado antes de solicitar acesso à produção.

# 20. Lista de testadores

## Quantidade recomendada

Mesmo que o mínimo exigido varie por conta, trabalhar com margem.

Recomendação:

20 testadores convidados

Motivo:

- Nem todos instalam;

- Alguns abandonam;

- Ajuda a cumprir requisitos mínimos se existirem;

- Gera mais feedback real.

## Perfil ideal de testadores

- Pessoas que usam Android;

- Pessoas que criam tarefas no dia a dia;

- Estudantes;

- Profissionais autônomos;

- Pessoas que gostam de produtividade;

- Pessoas com celulares diferentes.

# 21. Roteiro para testadores

Enviar uma mensagem simples com o que testar.

Obrigado por testar o app.

Por favor, tente:

1. Criar uma lista

2. Criar algumas tarefas

3. Definir uma data para uma lista

4. Definir data própria para uma tarefa

5. Ver a tela Hoje

6. Usar a tela Foco

7. Criar uma tarefa recorrente

8. Criar um lembrete

9. Trocar tema ou avatar

10. Exportar backup

11. Fechar e abrir o app novamente

Depois me diga:

- O que ficou confuso?

- O que travou?

- O que você gostou?

- O que você removeria?

# 22. Checklist antes do teste fechado

[ ] App instala em Android real

[ ] App abre sem crash

[ ] SQLite inicializa

[ ] Listas funcionam

[ ] Tarefas funcionam

[ ] Datas funcionam

[ ] Hoje funciona

[ ] Foco funciona

[ ] Backup exporta

[ ] Backup importa

[ ] App funciona offline

[ ] Política de privacidade existe

[ ] Termos existem

[ ] Ícone configurado

[ ] Splash configurada

[ ] Versão configurada

[ ] Build AAB gerada

# 23. Checklist antes da produção

[ ] Bugs críticos corrigidos

[ ] Fluxos principais testados

[ ] Backup testado mais de uma vez

[ ] Importação inválida testada

[ ] Notificações testadas

[ ] App testado offline

[ ] App testado após reiniciar

[ ] Descrição da loja revisada

[ ] Screenshots criadas

[ ] Política de privacidade revisada

[ ] Data Safety preenchido corretamente

[ ] Classificação indicativa preenchida

[ ] Preço definido

[ ] Países de distribuição definidos

[ ] Suporte/e-mail definido

[ ] Build final enviada para revisão

# 24. Materiais de loja

## Necessários

- Ícone 512x512;

- Feature graphic, se exigido ou recomendado;

- Screenshots de celular;

- Descrição curta;

- Descrição completa;

- Política de privacidade;

- E-mail de contato;

- Nome do desenvolvedor;

- Categoria.

## Recomendados

- Vídeo curto demonstrativo;

- Página simples do app;

- FAQ básico;

- Página de suporte.

# 25. Página simples do app

Não é obrigatória, mas ajuda.

Pode conter:

- Nome do app;

- Descrição curta;

- Screenshots;

- Política de privacidade;

- Termos de uso;

- E-mail de suporte.

Pode ser feita com:

- GitHub Pages;

- Notion público;

- Carrd;

- Site estático simples.

# 26. Suporte

## Canal mínimo

Criar um e-mail de suporte.

Exemplo:

suporte@seudominio.com

Se não houver domínio:

flowtask.app@gmail.com

## O que responder

- Problemas de backup;

- Bugs;

- Dúvidas sobre funcionalidades;

- Sugestões;

- Problemas de compra;

- Solicitação de privacidade.

# 27. Estratégia de lançamento

## Lançamento inicial discreto

Recomendação:

- Publicar com preço baixo;

- Divulgar para conhecidos;

- Pedir feedback real;

- Observar avaliações;

- Corrigir rapidamente bugs iniciais.

## Não fazer no início

- Gastar com anúncios pagos;

- Prometer IA;

- Prometer nuvem;

- Prometer funcionalidades futuras como se já existissem;

- Expandir para iOS antes de validar Android.

# 28. Métricas pós-publicação

Observar:

- Downloads;

- Compras;

- Taxa de erro/crash;

- Uso da tela Hoje;

- Uso da tela Foco;

- Criação de tarefas;

- Conclusão de tarefas;

- Uso de backup;

- Avaliações na loja;

- Feedback qualitativo.

# 29. Primeira atualização pós-lançamento

A primeira atualização deve focar em correções, não em funcionalidades grandes.

Possíveis entregas:

- Corrigir bugs críticos;

- Melhorar mensagens;

- Ajustar UX confusa;

- Melhorar backup;

- Melhorar onboarding;

- Corrigir problemas visuais;

- Melhorar performance.

# 30. Versão inicial recomendada

## Versão interna

0.1.0

Usada para testes internos.

## Teste fechado

0.5.0

Quando o app tiver principais fluxos.

## Produção inicial

1.0.0

Quando estiver pronto para público.

# 31. Versionamento

Usar semver simples:

MAJOR.MINOR.PATCH

Exemplos:

1.0.0 — primeira produção

1.0.1 — correção de bug

1.1.0 — nova funcionalidade pequena

2.0.0 — mudança grande, como sync ou conta

# 32. Release notes

## Modelo

Novidades:

- Primeira versão do app

- Listas e tarefas offline

- Tela Hoje

- Fila de Foco

- Tarefas recorrentes

- Backup manual

## Para correções

Correções:

- Melhorias de estabilidade

- Ajustes no backup

- Correções visuais

# 33. Riscos de publicação

## Risco 1 — Reprovação por política

Mitigação:

- Preencher Data Safety corretamente;

- Política de privacidade coerente;

- Não solicitar permissões desnecessárias;

- Não prometer recursos inexistentes.

## Risco 2 — Teste fechado demorar

Mitigação:

- Recrutar mais testadores que o mínimo;

- Preparar instruções claras;

- Começar teste fechado antes da data desejada de lançamento.

## Risco 3 — Bugs de backup

Mitigação:

- Testar exportação/importação várias vezes;

- Testar backup inválido;

- Usar transação.

## Risco 4 — Baixa conversão por app pago

Mitigação:

- Screenshots fortes;

- Descrição clara;

- Preço baixo no início;

- Diferenciais bem explicados.

## Risco 5 — Avaliações ruins por confusão

Mitigação:

- Onboarding simples;

- UX clara;

- Empty states bons;

- Evitar excesso de telas.

# 34. Checklist final de publicação

Produto

[ ] MVP completo

[ ] Fluxos principais testados

[ ] App funciona offline

[ ] Backup funciona

[ ] Notificações funcionam

[ ] Analytics respeita consentimento

[ ] Avatar pode ser desativado

[ ] Tema padrão funciona

Técnico

[ ] Build production gerada

[ ] Versão configurada

[ ] Permissões revisadas

[ ] App testado em Android real

[ ] App testado após reinstalar

[ ] App testado sem internet

Loja

[ ] Nome final definido

[ ] Ícone final

[ ] Splash final

[ ] Screenshots

[ ] Descrição curta

[ ] Descrição completa

[ ] Categoria

[ ] E-mail de suporte

[ ] Política de privacidade URL

[ ] Termos de uso no app

[ ] Data Safety preenchido

[ ] Classificação indicativa preenchida

[ ] Países definidos

[ ] Preço definido

Teste fechado

[ ] Track criada

[ ] Testadores adicionados

[ ] Link enviado

[ ] Feedback coletado

[ ] Bugs críticos corrigidos

Produção

[ ] Release notes escritas

[ ] Build final enviada

[ ] Revisão acompanhada

[ ] Publicação monitorada

# 35. Pós-publicação imediata

Após publicar:

- Monitorar crashes;

- Monitorar avaliações;

- Coletar feedback;

- Responder usuários;

- Corrigir bugs críticos;

- Preparar versão 1.0.1;

- Anotar sugestões para versão 1.1.

# 36. Próximo passo depois deste documento

Com este documento, a fase de documentação base fica praticamente completa.

Próximos passos recomendados:

- Revisar todos os documentos;

- Decidir nome provisório/final;

- Criar repositório do projeto;

- Iniciar setup Expo;

- Seguir o 16-backlog-inicial.md pela ordem.

# 37. Fontes e pontos a conferir durante execução

Antes da publicação real, conferir novamente:

- Documentação oficial da Google Play Console;

- Requisitos de Data Safety;

- Regras atuais de teste fechado;

- Documentação oficial do Expo EAS Build;

- Políticas atuais de privacidade e dados da loja.

As regras podem mudar, então este plano deve ser tratado como guia operacional, não como substituto da revisão final na Play Console.
