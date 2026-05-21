import React from 'react';

import { BodyText, Card, Heading, Screen } from '@/core/components/ui';

export default function TermsScreen() {
  return (
    <Screen>
      <Heading title="Termos de uso" subtitle="Atualizado em 15 de maio de 2026." />
      <Card>
        <BodyText>O IEZDU e um organizador pessoal offline-first. Ele ajuda a planejar tarefas, mas nao garante produtividade, prazos ou resultados especificos.</BodyText>
        <BodyText>Sem sincronizacao em nuvem no MVP, a recuperacao de dados depende do backup manual exportado pelo usuario.</BodyText>
        <BodyText>O app nao deve ser usado como unico registro para informacoes criticas sem uma rotina propria de backup.</BodyText>
      </Card>
    </Screen>
  );
}
