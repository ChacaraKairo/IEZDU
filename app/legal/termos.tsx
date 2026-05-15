import React from 'react';

import { BodyText, Card, Heading, Screen } from '@/core/components/ui';

export default function TermsScreen() {
  return (
    <Screen>
      <Heading title="Termos de uso" subtitle="Atualizado em 15 de maio de 2026." />
      <Card>
        <BodyText>O IEZDU é um organizador pessoal offline-first. Ele ajuda a planejar tarefas, mas não garante produtividade, prazos ou resultados específicos.</BodyText>
        <BodyText>Sem sincronização em nuvem no MVP, a recuperação de dados depende do backup manual exportado pelo usuário.</BodyText>
        <BodyText>O app não deve ser usado como único registro para informações críticas sem uma rotina própria de backup.</BodyText>
      </Card>
    </Screen>
  );
}
