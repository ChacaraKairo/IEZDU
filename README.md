# IESDU

IESDU é um aplicativo mobile offline-first para organização de tarefas, rotinas e foco diário.

O objetivo do projeto é criar uma ferramenta simples, leve e personalizável para ajudar o usuário a organizar listas, criar tarefas, acompanhar o que precisa ser feito hoje e decidir qual tarefa deve ser concluída primeiro.

## Objetivo do app

O IESDU foi pensado para ser mais do que um to-do app básico.

A ideia central é permitir que o usuário organize tarefas com flexibilidade, usando listas, datas herdadas, datas específicas, tarefas recorrentes, lembretes, fila de prioridade e backup manual.

## Principais funcionalidades planejadas

- Criação de listas
- Criação de tarefas
- Tarefas com data própria
- Listas com data padrão
- Data efetiva da tarefa
- Tela Hoje
- Tarefas atrasadas
- Tarefas próximas
- Tela Foco
- Motor de prioridade local
- Quebra de tarefas grandes em passos menores
- Grupos de tarefas
- Tarefas recorrentes
- Lembretes locais
- Tags para listas
- Temas visuais
- Avatar companion opcional
- Backup manual em JSON
- Analytics opcional com consentimento
- Funcionamento offline

## Stack inicial

- React Native
- Expo
- TypeScript
- Expo Router
- SQLite local
- date-fns
- Zod
- React Hook Form

## Arquitetura

O app seguirá uma arquitetura em camadas:

```txt
Screen
→ Hook
→ Service
→ Repository
→ SQLite
```
