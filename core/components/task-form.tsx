import React, { useMemo, useState } from 'react';
import { Alert, Modal, Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { ActionButton, BodyText, Card, Field, Pill } from '@/core/components/ui';
import { Task, TaskList } from '@/core/domain/types';
import { suggestBreakdown } from '@/core/services/breakdown-service';
import { createTask } from '@/core/services/task-service';
import { useAppTheme } from '@/core/state/app-store';
import { todayIso, tomorrowIso } from '@/core/utils/date';

export function TaskFormModal({
  visible,
  lists,
  initialListId,
  onClose,
  onSaved,
}: {
  visible: boolean;
  lists: TaskList[];
  initialListId?: string;
  onClose: () => void;
  onSaved: () => Promise<void>;
}) {
  const { activeTheme } = useAppTheme();
  const [description, setDescription] = useState('');
  const [listId, setListId] = useState(initialListId ?? lists[0]?.id ?? '');
  const [specificDate, setSpecificDate] = useState<string | null>(null);
  const [priority, setPriority] = useState<Task['priority']>(null);
  const [estimatedMinutes, setEstimatedMinutes] = useState<number | null>(null);
  const [acceptBreakdown, setAcceptBreakdown] = useState(true);

  const suggestion = useMemo(
    () => suggestBreakdown({ description, priority, estimatedMinutes }),
    [description, estimatedMinutes, priority],
  );

  async function save() {
    try {
      await createTask({ listId, description, specificDate, priority, estimatedMinutes, acceptBreakdown });
      setDescription('');
      setSpecificDate(null);
      setPriority(null);
      setEstimatedMinutes(null);
      await onSaved();
      onClose();
    } catch (error) {
      Alert.alert('Não foi possível salvar', error instanceof Error ? error.message : 'Tente novamente.');
    }
  }

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={[styles.modal, { backgroundColor: activeTheme.colors.background }]}>
        <Text style={[styles.title, { color: activeTheme.colors.text }]}>Nova tarefa</Text>
        <Field label="Descrição" value={description} onChangeText={setDescription} placeholder="O que precisa ser feito?" />

        <View style={styles.group}>
          <BodyText muted>Lista</BodyText>
          <View style={styles.wrap}>
            {lists.map((list) => (
              <Pressable key={list.id} onPress={() => setListId(list.id)}>
                <Pill>{list.id === listId ? `✓ ${list.title}` : list.title}</Pill>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.group}>
          <BodyText muted>Data específica</BodyText>
          <View style={styles.wrap}>
            <Pressable onPress={() => setSpecificDate(null)}><Pill>{specificDate ? 'Sem data' : '✓ Sem data'}</Pill></Pressable>
            <Pressable onPress={() => setSpecificDate(todayIso())}><Pill>Hoje</Pill></Pressable>
            <Pressable onPress={() => setSpecificDate(tomorrowIso())}><Pill>Amanhã</Pill></Pressable>
          </View>
        </View>

        <View style={styles.group}>
          <BodyText muted>Prioridade</BodyText>
          <View style={styles.wrap}>
            {[
              [null, 'Sem prioridade'],
              ['low', 'Baixa'],
              ['medium', 'Média'],
              ['high', 'Alta'],
            ].map(([value, label]) => (
              <Pressable key={label} onPress={() => setPriority(value as Task['priority'])}>
                <Pill>{priority === value ? `✓ ${label}` : label}</Pill>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.group}>
          <BodyText muted>Tempo estimado</BodyText>
          <View style={styles.wrap}>
            {[null, 5, 10, 15, 30, 60].map((value) => (
              <Pressable key={String(value)} onPress={() => setEstimatedMinutes(value)}>
                <Pill>{estimatedMinutes === value ? `✓ ${value ? `${value} min` : 'Sem estimativa'}` : value ? `${value} min` : 'Sem estimativa'}</Pill>
              </Pressable>
            ))}
          </View>
        </View>

        {suggestion.shouldSuggest ? (
          <Card>
            <BodyText>{suggestion.reason} Posso criar passos menores automaticamente.</BodyText>
            {suggestion.items.map((item) => <BodyText key={item} muted>• {item}</BodyText>)}
            <View style={styles.switchRow}>
              <BodyText>Usar quebra de tarefa</BodyText>
              <Switch value={acceptBreakdown} onValueChange={setAcceptBreakdown} />
            </View>
          </Card>
        ) : null}

        <View style={styles.actions}>
          <ActionButton title="Cancelar" variant="secondary" onPress={onClose} />
          <ActionButton title="Salvar" icon="checkmark-outline" onPress={save} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: { flex: 1, padding: 20, gap: 16 },
  title: { fontSize: 26, fontWeight: '800' },
  group: { gap: 8 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  actions: { marginTop: 'auto', flexDirection: 'row', gap: 10 },
});
