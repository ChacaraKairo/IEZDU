import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { TaskCard } from '@/core/components/task-card';
import { ActionButton, BodyText, Card, Heading, LoadingScreen, Screen } from '@/core/components/ui';
import { calculatePriorityQueue } from '@/core/services/priority-service';
import { toggleTask } from '@/core/services/task-service';
import { useAppStore } from '@/core/state/app-store';

export default function FocusScreen() {
  const { loading, tasks, settings, refresh } = useAppStore();
  const [skippedIds, setSkippedIds] = useState<string[]>([]);
  const queue = useMemo(() => calculatePriorityQueue(tasks, skippedIds), [skippedIds, tasks]);
  const next = queue[0];

  if (loading) return <LoadingScreen />;

  return (
    <Screen>
      <Heading title="Foco" subtitle="A fila local combina data efetiva, atraso, prioridade, estimativa e idade da tarefa." />

      {settings.avatarEnabled ? (
        <Card>
          <BodyText>{next ? `Minha sugestão: ${next.task.description}` : 'Sem tarefas pendentes. Belo espaço para respirar e planejar.'}</BodyText>
        </Card>
      ) : null}

      {next ? (
        <Card>
          <Heading title="Próxima tarefa" />
          <TaskCard task={next.task} onToggle={async () => { await toggleTask(next.task.id, true); await refresh(); }} />
          <BodyText muted>Motivo: {next.reasons.join(', ')}.</BodyText>
          <View style={styles.actions}>
            <ActionButton title="Concluir" icon="checkmark-outline" onPress={async () => { await toggleTask(next.task.id, true); await refresh(); }} />
            <ActionButton title="Pular" icon="play-skip-forward-outline" variant="secondary" onPress={() => setSkippedIds((ids) => [...ids, next.task.id])} />
          </View>
        </Card>
      ) : (
        <Card>
          <BodyText>Nenhuma tarefa pendente para recomendar.</BodyText>
        </Card>
      )}

      <View style={styles.section}>
        <Heading title="Fila" />
        {queue.slice(1).map((item) => (
          <Card key={item.task.id}>
            <TaskCard task={item.task} compact onToggle={async () => { await toggleTask(item.task.id, true); await refresh(); }} />
            <BodyText muted>{item.reasons.join(', ')}</BodyText>
          </Card>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: { gap: 10 },
  section: { gap: 10 },
});
