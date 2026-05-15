import React from 'react';

import { BodyText, Card, Heading, Screen } from '@/core/components/ui';

export default function PrivacyScreen() {
  return (
    <Screen>
      <Heading title="Privacidade" subtitle="Atualizado em 15 de maio de 2026." />
      <Card>
        <BodyText>O IEZDU funciona sem conta e salva listas, tarefas, tags e preferências localmente no dispositivo.</BodyText>
        <BodyText>Analytics é opcional. Quando ativado, registra eventos de uso, como tela aberta ou recurso usado, sem coletar descrições de tarefas, nomes de listas, nomes de tags ou observações.</BodyText>
        <BodyText>O backup manual gera um arquivo JSON escolhido pelo usuário. A guarda desse arquivo é responsabilidade do usuário.</BodyText>
      </Card>
    </Screen>
  );
}
