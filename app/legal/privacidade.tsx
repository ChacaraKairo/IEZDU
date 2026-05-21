import React from 'react';

import { BodyText, Card, Heading, Screen } from '@/core/components/ui';

export default function PrivacyScreen() {
  return (
    <Screen>
      <Heading title="Privacidade" subtitle="Atualizado em 15 de maio de 2026." />
      <Card>
        <BodyText>O IEZDU funciona sem conta e salva listas, tarefas, tags e preferencias localmente no dispositivo.</BodyText>
        <BodyText>Analytics e opcional. Quando ativado, registra eventos de uso, como tela aberta ou recurso usado, sem coletar descricoes de tarefas, nomes de listas, nomes de tags ou observacoes.</BodyText>
        <BodyText>O backup manual gera um arquivo JSON escolhido pelo usuario. A guarda desse arquivo e responsabilidade do usuario.</BodyText>
      </Card>
    </Screen>
  );
}
