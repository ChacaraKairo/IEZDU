import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { TaskFormModal } from '@/core/components/task-form';
import { TaskCard } from '@/core/components/task-card';
import { ActionButton, BodyText, Card, Heading, LoadingScreen, Screen } from '@/core/components/ui';
import { getTaskList, deleteTaskList } from '@/core/services/list-service';
import { splitTasksByDate } from '@/core/services/task-date-service';
import { toggleTask } from '@/core/services/task-service';
import { TaskList } from '@/core/domain/types';
import { useAppStore } from '@/core/state/app-store';
import { formatDateLabel } from '@/core/utils/date';

export default function ListDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { lists, tasks, refresh, loading } = useAppStore();
  const [list, setList] = useState<TaskList | null>(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (id) getTaskList(id).then(setList);
  }, [id, lists]);

  const listTasks = useMemo(() => tasks.filter((task) => task.listId === id), [id, tasks]);
  const sections = splitTasksByDate(listTasks);

  if (loading || !list) return <LoadingScreen />;

  function confirmDelete() {
    Alert.alert('Excluir lista?', 'As tarefas desta lista também serão ocultadas.', [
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
      <Heading title={list.title} subtitle={`Data padrão: ${formatDateLabel(list.defaultDate)}`} />
      <View style={styles.actions}>
        <ActionButton title="Nova tarefa" icon="add-outline" onPress={() => setCreating(true)} />
        <ActionButton title="Excluir lista" icon="trash-outline" variant="danger" onPress={confirmDelete} />
      </View>

      <Card>
        <BodyText>{listTasks.filter((task) => task.completed).length} de {listTasks.length} tarefa(s) concluída(s)</BodyText>
      </Card>

      <TaskListSection title="Pendentes" tasks={[...sections.overdue, ...sections.today, ...sections.noDate]} onToggle={async (taskId) => { await toggleTask(taskId, true); await refresh(); }} />
      <TaskListSection title="Concluídas" tasks={sections.completed} onToggle={async (taskId) => { await toggleTask(taskId, false); await refresh(); }} />

      {!listTasks.length ? (
        <Card>
          <BodyText>Essa lista ainda está vazia. Crie a primeira tarefa para começar.</BodyText>
        </Card>
      ) : null}

      <TaskFormModal visible={creating} lists={lists} initialListId={list.id} onClose={() => setCreating(false)} onSaved={refresh} />
    </Screen>
  );
}

function TaskListSection({ title, tasks, onToggle }: { title: string; tasks: ReturnType<typeof splitTasksByDate>['today']; onToggle: (id: string) => void }) {
  if (!tasks.length) return null;
  return (
    <View style={styles.section}>
      <Heading title={title} />
      {tasks.map((task) => <TaskCard key={task.id} task={task} onToggle={() => onToggle(task.id)} />)}
    </View>
  );
}

const styles = StyleSheet.create({
  actions: { gap: 10 },
  section: { gap: 10 },
});
