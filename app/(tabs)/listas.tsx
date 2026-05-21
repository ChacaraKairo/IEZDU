import { Link } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionButton, BodyText, Card, Field, Heading, LoadingScreen, Screen, SectionTitle } from '@/core/components/ui';
import { createTaskList } from '@/core/services/list-service';
import { useAppStore, useAppTheme } from '@/core/state/app-store';
import { todayIso } from '@/core/utils/date';

export default function ListsScreen() {
  const { loading, lists, refresh } = useAppStore();
  const { activeTheme } = useAppTheme();
  const [creating, setCreating] = useState(false);

  if (loading) return <LoadingScreen />;

  return (
    <Screen>
      <Heading title="Listas" subtitle="Organize contextos, projetos e rotinas com datas herdadas opcionais." />
      <ActionButton title="Nova lista" icon="add-outline" onPress={() => setCreating(true)} />

      {!lists.length ? (
        <Card>
          <BodyText>Nenhuma lista criada ainda. Crie uma lista para organizar suas primeiras tarefas.</BodyText>
        </Card>
      ) : null}

      {lists.map((list) => {
        const progress = list.totalTasks ? Math.round((list.completedTasks / list.totalTasks) * 100) : 0;
        return (
          <Link key={list.id} href={`/listas/${list.id}` as never} asChild>
            <Pressable>
              <Card>
                <Text style={[styles.listTitle, { color: activeTheme.colors.text }]}>{list.title}</Text>
                <BodyText muted>{list.totalTasks} tarefa(s) - {progress}% concluido</BodyText>
                {list.defaultDate ? <BodyText muted>Data padrao ativa</BodyText> : null}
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
  const insets = useSafeAreaInsets();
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
      Alert.alert('Nao foi possivel criar', error instanceof Error ? error.message : 'Tente novamente.');
    }
  }

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={[styles.modal, { backgroundColor: activeTheme.colors.background, paddingTop: Math.max(insets.top + 18, 50), paddingBottom: insets.bottom + 18 }]}>
        <Heading title="Nova lista" subtitle="A data padrao e herdada por tarefas sem data propria." />
        <Field label="Nome" value={title} onChangeText={setTitle} placeholder="Ex: Trabalho, Casa, Estudos" />
        <SectionTitle>Configuracao</SectionTitle>
        <View style={styles.actions}>
          <ActionButton title={defaultDate ? 'Remover data padrao' : 'Usar hoje como padrao'} variant="secondary" onPress={() => setDefaultDate(defaultDate ? null : todayIso())} />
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
  listTitle: { fontSize: 16, lineHeight: 22, fontWeight: '800' },
  modal: { flex: 1, paddingHorizontal: 24, gap: 16 },
  actions: { alignItems: 'flex-start' },
  footer: { marginTop: 'auto', flexDirection: 'row', gap: 10 },
});
