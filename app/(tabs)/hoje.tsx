import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { TaskCard } from '@/core/components/task-card';
import { TaskFormModal } from '@/core/components/task-form';
import { ActionButton, BodyText, Card, Heading, LiueBubble, LoadingScreen, Screen, SectionTitle } from '@/core/components/ui';
import { splitTasksByDate } from '@/core/services/task-date-service';
import { toggleTask } from '@/core/services/task-service';
import { useAppStore } from '@/core/state/app-store';
import { formatLongDate, isTodayOrPast } from '@/core/utils/date';

export default function TodayScreen() {
  const { loading, lists, tasks, settings, refresh } = useAppStore();
  const [creating, setCreating] = useState(false);

  const sections = useMemo(() => splitTasksByDate(tasks), [tasks]);
  const pendingToday = sections.today.length + sections.overdue.length;
  const completedToday = tasks.filter((task) => task.completed && isTodayOrPast(task.effectiveDate)).length;

  if (loading) return <LoadingScreen />;

  return (
    <Screen>
      <Heading title="Hoje" subtitle={formatLongDate()} />

      {settings.avatarEnabled ? (
        <LiueBubble
          state={sections.overdue.length ? 'warning' : pendingToday ? 'idle' : 'sleeping'}
          message={
            sections.overdue.length
              ? `Liue encontrou ${sections.overdue.length} tarefa(s) atrasada(s). Vamos resolver uma por vez.`
              : pendingToday
                ? 'Liue separou o que merece sua atencao agora.'
                : 'Liue nao encontrou tarefas para hoje. Voce pode planejar sem pressa.'
          }
        />
      ) : null}

      <Card>
        <BodyText>Progresso do dia</BodyText>
        <BodyText muted>
          {completedToday} concluida(s) relevante(s) para hoje · {pendingToday} pendente(s) para agora
        </BodyText>
      </Card>

      <ActionButton title="Criar tarefa" icon="add-outline" onPress={() => setCreating(true)} />

      <TaskSection
        title="Atrasadas"
        emptyText="Sem tarefas atrasadas."
        tasks={sections.overdue}
        onToggle={async (id) => {
          await toggleTask(id, true);
          await refresh();
        }}
      />
      <TaskSection
        title="Hoje"
        emptyText="Sem tarefas para hoje."
        tasks={sections.today}
        onToggle={async (id) => {
          await toggleTask(id, true);
          await refresh();
        }}
      />
      <TaskSection
        title="Bloqueadas de hoje"
        emptyText="Nenhuma tarefa bloqueada para hoje."
        tasks={sections.blocked.filter((task) => isTodayOrPast(task.effectiveDate))}
        onToggle={async (id) => {
          await toggleTask(id, true);
          await refresh();
        }}
      />

      {sections.noDate.length ? (
        <Card>
          <BodyText muted>
            {sections.noDate.length} tarefa(s) sem data ficaram fora da tela Hoje. Defina uma data propria ou uma data padrao na lista para elas aparecerem aqui.
          </BodyText>
        </Card>
      ) : null}

      <TaskFormModal visible={creating} lists={lists} onClose={() => setCreating(false)} onSaved={refresh} />
    </Screen>
  );
}

function TaskSection({
  title,
  emptyText,
  tasks,
  onToggle,
}: {
  title: string;
  emptyText: string;
  tasks: ReturnType<typeof splitTasksByDate>['today'];
  onToggle: (id: string) => void;
}) {
  return (
    <View style={styles.section}>
      <SectionTitle>{title}</SectionTitle>
      {tasks.length ? tasks.map((task) => <TaskCard key={task.id} task={task} onToggle={() => onToggle(task.id)} />) : (
        <Card>
          <BodyText muted>{emptyText}</BodyText>
        </Card>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
});
