# IEZDU

IEZDU e um aplicativo mobile offline-first para organizacao de tarefas, listas e foco diario.

O MVP nao exige login, nao usa backend proprio e salva os dados principais no dispositivo via SQLite. A proposta e ajudar o usuario a criar listas, registrar tarefas, usar datas herdadas ou especificas, ver o que precisa de atencao hoje e receber uma sugestao local de proxima tarefa.

## Status do MVP

Implementado nesta base:

- Abas principais: Hoje, Listas, Foco, Visual e Ajustes.
- SQLite local com migrations versionadas.
- Repositories para isolar SQL das telas.
- Services para regras de lista, tarefa, prioridade, quebra, backup e analytics.
- Criacao de listas e tarefas.
- Data efetiva: data especifica da tarefa ou data padrao da lista.
- Tela Hoje com atrasadas, tarefas de hoje e progresso coerente.
- Tela Foco com fila de prioridade local e explicavel.
- Quebra local de tarefas grandes em grupo e subtarefas.
- Temas embutidos e avatar/personagem Liue.
- Backup manual em JSON com exportacao e importacao validada.
- Analytics opcional com payload sanitizado e sem conteudo privado.

Ainda pendente para proximas fatias:

- Edicao completa de tarefas/listas.
- Recorrencia simples.
- Lembretes locais com expo-notifications.
- Tags para listas.
- Onboarding.
- Testes automatizados para regras de negocio.

## Stack atual

- Expo SDK 54.
- React Native.
- TypeScript.
- Expo Router.
- expo-sqlite.
- date-fns.
- expo-file-system.
- expo-document-picker.
- expo-sharing.

Bibliotecas planejadas para evolucao do MVP:

- expo-notifications.
- zod.
- react-hook-form.

## Como rodar

```bash
npm install
npm run lint
npx tsc --noEmit
npm start
```

Para abrir no navegador durante desenvolvimento:

```bash
npm run web
```

O alvo inicial do MVP e Android. A execucao web e util para validacao rapida, mas o produto e mobile offline-first.

## Estrutura do projeto

```txt
app/
  app/                  Rotas do Expo Router
    (tabs)/             Hoje, Listas, Foco, Visual, Ajustes
    listas/[id].tsx     Detalhe de lista
    legal/              Privacidade e termos
  core/
    components/         Componentes reutilizaveis de UI
    data/               SQLite, migrations e repositories
    domain/             Tipos e modelos do dominio
    services/           Regras de negocio
    state/              Estado compartilhado do app
    utils/              Utilitarios de data e IDs
  docs/                 Documentacao do produto
```

Fluxo arquitetural desejado:

```txt
Screen -> Hook/State -> Service -> Repository -> SQLite
```

As telas nao devem chamar SQLite diretamente.

## Privacidade

IEZDU funciona sem conta e sem internet para os fluxos principais do MVP. O conteudo de tarefas, nomes de listas, nomes de tags, notas e backups permanece local.

Analytics e opcional. Quando ativado, apenas eventos tecnicos e de uso sao salvos em fila local, sem conteudo privado. Payloads passam por sanitizacao antes de entrar na fila.

## Backup

O backup manual usa JSON no formato:

```json
{
  "app": "IEZDU",
  "backupVersion": 1,
  "exportedAt": "2026-05-15T00:00:00.000Z",
  "data": {}
}
```

A importacao valida `app`, `backupVersion` e as tabelas esperadas antes de substituir os dados locais.
