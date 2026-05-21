import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { TaskCard } from '@/core/components/task-card';
import { TaskFormModal } from '@/core/components/task-form';
import { ActionButton, BodyText, Card, Heading, LoadingScreen, Screen, SectionTitle } from '@/core/components/ui';
import { TaskList } from '@/core/domain/types';
import { deleteTaskList, getTaskList } from '@/core/services/list-service';
import { splitTasksByDate } from '@/core/services/task-date-service';
import { toggleTask } from '@/core/services/task-service';
import { useAppStore } from '@/core/state/app-store';
import { formatDateLabel } from '@/core/utils/date';

export default function ListDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { lists, tasks, refresh, loading } = useAppStore();
  const [list, setList] = useState<TaskList | null>(null);
  const [creating, setCreating] = useState(false);
  const [showCompleted, setShowCompleted] = useState(false);

  useEffect(() => {
    if (id) getTaskList(id).then(setList);
  }, [id, lists]);

  const listTasks = useMemo(() => tasks.filter((task) => task.listId === id), [id, tasks]);
  const sections = splitTasksByDate(listTasks);

  if (loading || !list) return <LoadingScreen />;

  function confirmDelete() {
    Alert.alert('Excluir lista?', 'As tarefas desta lista tambem serao ocultadas.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          if (!list) return;
          await deleteTaskList(list.id);
          await refresh();
          router.back();
        },
      },
    ]);
  }

  return (
    <Screen>
      <Heading title={list.title} subtitle={`Data padrao: ${formatDateLabel(list.defaultDate)}`} />

      <Card>
        <BodyText>Progresso</BodyText>
        <BodyText muted>{listTasks.filter((task) => task.completed).length} de {listTasks.length} tarefa(s) concluida(s)</BodyText>
      </Card>
      <ActionButton title="Nova tarefa nesta lista" icon="add-outline" onPress={() => setCreating(true)} />

      <TaskListSection title="Marcos e objetivos" tasks={sections.milestones} onToggle={async (taskId) => { await toggleTask(taskId, true); await refresh(); }} />
      <TaskListSection title="Atrasadas" tasks={sections.overdue} onToggle={async (taskId) => { await toggleTask(taskId, true); await refresh(); }} />
      <TaskListSection title="Hoje" tasks={sections.today} onToggle={async (taskId) => { await toggleTask(taskId, true); await refresh(); }} />
      <TaskListSection title="Amanha" tasks={sections.tomorrow} onToggle={async (taskId) => { await toggleTask(taskId, true); await refresh(); }} />
      <TaskListSection title="Proximas" tasks={sections.upcoming} onToggle={async (taskId) => { await toggleTask(taskId, true); await refresh(); }} />
      <TaskListSection title="Sem data" tasks={sections.noDate} onToggle={async (taskId) => { await toggleTask(taskId, true); await refresh(); }} />
      <TaskListSection title="Bloqueadas" tasks={sections.blocked} onToggle={async (taskId) => { await toggleTask(taskId, true); await refresh(); }} />

      <ActionButton title={showCompleted ? 'Ocultar concluidas' : 'Mostrar concluidas'} variant="secondary" onPress={() => setShowCompleted((value) => !value)} />
      {showCompleted ? <TaskListSection title="Concluidas" tasks={sections.completed} onToggle={async (taskId) => { await toggleTask(taskId, false); await refresh(); }} /> : null}

      {!listTasks.length ? (
        <Card>
          <BodyText>Essa lista ainda esta vazia. Crie a primeira tarefa para comecar.</BodyText>
        </Card>
      ) : null}

      <ActionButton title="Excluir lista" icon="trash-outline" variant="danger" onPress={confirmDelete} />
      <TaskFormModal visible={creating} lists={lists} initialListId={list.id} onClose={() => setCreating(false)} onSaved={refresh} />
    </Screen>
  );
}

function TaskListSection({ title, tasks, onToggle }: { title: string; tasks: ReturnType<typeof splitTasksByDate>['today']; onToggle: (id: string) => void }) {
  if (!tasks.length) return null;
  return (
    <View style={styles.section}>
      <SectionTitle>{title}</SectionTitle>
      {tasks.map((task) => <TaskCard key={task.id} task={task} onToggle={() => onToggle(task.id)} />)}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
});
