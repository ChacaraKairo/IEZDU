import { Link } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { ActionButton, BodyText, Card, Field, Heading, LoadingScreen, Screen } from '@/core/components/ui';
import { createTaskList } from '@/core/services/list-service';
import { useAppStore, useAppTheme } from '@/core/state/app-store';
import { todayIso } from '@/core/utils/date';

export default function ListsScreen() {
  const { loading, lists, refresh } = useAppStore();
  const [creating, setCreating] = useState(false);

  if (loading) return <LoadingScreen />;

  return (
    <Screen>
      <Heading title="Listas" subtitle="Organize contextos, projetos e rotinas com datas herdadas opcionais." />
      <ActionButton title="Nova lista" icon="add-outline" onPress={() => setCreating(true)} />

      {lists.map((list) => {
        const progress = list.totalTasks ? Math.round((list.completedTasks / list.totalTasks) * 100) : 0;
        return (
          <Link key={list.id} href={`/listas/${list.id}` as never} asChild>
            <Pressable>
              <Card>
                <Text style={styles.listTitle}>{list.title}</Text>
                <BodyText muted>{list.totalTasks} tarefa(s) · {progress}% concluído</BodyText>
                {list.defaultDate ? <BodyText muted>Data padrão ativa</BodyText> : null}
              </Card>
            </Pressable>
          </Link>
        );
      })}

      <ListModal visible={creating} onClose={() => setCreating(false)} onSaved={refresh} />
    </Screen>
  );
}

function ListModal({ visible, onClose, onSaved }: { visible: boolean; onClose: () => void; onSaved: () => Promise<void> }) {
  const { activeTheme } = useAppTheme();
  const [title, setTitle] = useState('');
  const [defaultDate, setDefaultDate] = useState<string | null>(null);

  async function save() {
    try {
      await createTaskList({ title, defaultDate });
      setTitle('');
      setDefaultDate(null);
      await onSaved();
      onClose();
    } catch (error) {
      Alert.alert('Não foi possível criar', error instanceof Error ? error.message : 'Tente novamente.');
    }
  }

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={[styles.modal, { backgroundColor: activeTheme.colors.background }]}>
        <Heading title="Nova lista" subtitle="A data padrão é herdada por tarefas sem data própria." />
        <Field label="Nome" value={title} onChangeText={setTitle} placeholder="Ex: Trabalho, Casa, Estudos" />
        <View style={styles.actions}>
          <ActionButton title={defaultDate ? 'Remover data padrão' : 'Usar hoje como padrão'} variant="secondary" onPress={() => setDefaultDate(defaultDate ? null : todayIso())} />
        </View>
        <View style={styles.footer}>
          <ActionButton title="Cancelar" variant="secondary" onPress={onClose} />
          <ActionButton title="Salvar" icon="checkmark-outline" onPress={save} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  listTitle: { fontSize: 18, fontWeight: '800' },
  modal: { flex: 1, padding: 20, gap: 16 },
  actions: { alignItems: 'flex-start' },
  footer: { marginTop: 'auto', flexDirection: 'row', gap: 10 },
});
