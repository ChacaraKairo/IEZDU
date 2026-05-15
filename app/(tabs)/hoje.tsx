import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { TaskFormModal } from '@/core/components/task-form';
import { TaskCard } from '@/core/components/task-card';
import { ActionButton, BodyText, Card, Heading, LoadingScreen, Screen } from '@/core/components/ui';
import { splitTasksByDate } from '@/core/services/task-date-service';
import { toggleTask } from '@/core/services/task-service';
import { useAppStore } from '@/core/state/app-store';
import { formatLongDate } from '@/core/utils/date';

export default function TodayScreen() {
  const { loading, lists, tasks, settings, refresh } = useAppStore();
  const [creating, setCreating] = useState(false);

  if (loading) return <LoadingScreen />;

  const sections = splitTasksByDate(tasks);
  const totalToday = sections.today.length + sections.overdue.length;
  const completedToday = tasks.filter((task) => task.completed && task.effectiveDate).length;

  return (
    <Screen>
      <Heading title="Hoje" subtitle={formatLongDate()} />

      {settings.avatarEnabled ? (
        <Card>
          <BodyText>
            {sections.overdue.length
              ? `Você tem ${sections.overdue.length} tarefa(s) atrasada(s). Vamos resolver uma de cada vez.`
              : totalToday
                ? 'Seu dia já tem um caminho. Comece por uma tarefa pequena.'
                : 'Nada urgente por aqui. Uma boa hora para planejar sem pressa.'}
          </BodyText>
        </Card>
      ) : null}

      <Card>
        <BodyText>Progresso do dia</BodyText>
        <BodyText muted>{completedToday} concluída(s) · {totalToday} pendente(s) para agora</BodyText>
      </Card>

      <ActionButton title="Criar tarefa" icon="add-outline" onPress={() => setCreating(true)} />

      <TaskSection title="Atrasadas" tasks={sections.overdue} onToggle={async (id) => { await toggleTask(id, true); await refresh(); }} />
      <TaskSection title="Hoje" tasks={sections.today} onToggle={async (id) => { await toggleTask(id, true); await refresh(); }} />

      {!sections.overdue.length && !sections.today.length ? (
        <Card>
          <BodyText>Nenhuma tarefa para hoje. Crie uma tarefa rápida ou defina uma data padrão em uma lista.</BodyText>
        </Card>
      ) : null}

      <TaskFormModal visible={creating} lists={lists} onClose={() => setCreating(false)} onSaved={refresh} />
    </Screen>
  );
}

function TaskSection({ title, tasks, onToggle }: { title: string; tasks: ReturnType<typeof splitTasksByDate>['today']; onToggle: (id: string) => void }) {
  if (!tasks.length) return null;

  return (
    <View style={styles.section}>
      <Heading title={title} />
      {tasks.map((task) => <TaskCard key={task.id} task={task} onToggle={() => onToggle(task.id)} />)}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
});
