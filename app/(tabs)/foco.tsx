import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { TaskCard } from '@/core/components/task-card';
import { ActionButton, BodyText, Card, Heading, LiueBubble, LoadingScreen, Screen, SectionTitle } from '@/core/components/ui';
import { track } from '@/core/services/analytics-service';
import { calculatePriorityQueue } from '@/core/services/priority-service';
import { toggleTask } from '@/core/services/task-service';
import { useAppStore } from '@/core/state/app-store';

export default function FocusScreen() {
  const { loading, tasks, settings, refresh } = useAppStore();
  const [skippedIds, setSkippedIds] = useState<string[]>([]);
  const queue = useMemo(() => calculatePriorityQueue(tasks, skippedIds), [skippedIds, tasks]);
  const next = queue[0];

  useEffect(() => {
    track('focus_view_opened');
  }, []);

  useEffect(() => {
    if (!loading) track('priority_queue_generated', { taskCount: queue.length });
  }, [loading, queue.length]);

  if (loading) return <LoadingScreen />;

  async function completeRecommended() {
    if (!next) return;
    await toggleTask(next.task.id, true);
    await track('recommended_task_completed');
    await refresh();
  }

  async function skipRecommended() {
    if (!next) return;
    setSkippedIds((ids) => [...ids, next.task.id]);
    await track('recommended_task_skipped');
  }

  return (
    <Screen>
      <Heading title="Foco" subtitle="A fila local combina data efetiva, atraso, prioridade, estimativa e idade da tarefa." />

      {settings.avatarEnabled ? (
        <LiueBubble state={next ? 'focus' : 'sleeping'} message={next ? `Comece por: ${next.task.description}` : 'Liue nao encontrou tarefas pendentes para recomendar.'} />
      ) : null}

      {next ? (
        <Card>
          <SectionTitle>Proxima tarefa</SectionTitle>
          <BodyText>{next.task.description}</BodyText>
          <BodyText muted>{next.task.listTitle}</BodyText>
          <BodyText muted>Motivo: {next.reasons.slice(0, 3).join(', ')}.</BodyText>
          <View style={styles.actions}>
            <ActionButton title="Concluir" icon="checkmark-outline" onPress={completeRecommended} />
            <ActionButton title="Pular" icon="play-skip-forward-outline" variant="secondary" onPress={skipRecommended} />
          </View>
        </Card>
      ) : (
        <Card>
          <BodyText>Nenhuma tarefa pendente para recomendar.</BodyText>
        </Card>
      )}

      <View style={styles.section}>
        <SectionTitle>Fila</SectionTitle>
        {queue.slice(1).length ? queue.slice(1).map((item) => (
          <View key={item.task.id} style={styles.queueItem}>
            <TaskCard
              task={item.task}
              compact
              onToggle={async () => {
                await toggleTask(item.task.id, true);
                await refresh();
              }}
            />
            <BodyText muted>{item.reasons.slice(0, 3).join(', ')}</BodyText>
          </View>
        )) : (
          <Card>
            <BodyText muted>Sem outras tarefas na fila agora.</BodyText>
          </Card>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row', gap: 10 },
  queueItem: { gap: 6 },
  section: { gap: 10 },
});
