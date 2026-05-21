import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionButton, BodyText, Card, ChoicePill, Field, Heading, LiueBubble, SectionTitle } from '@/core/components/ui';
import { Task, TaskList } from '@/core/domain/types';
import { track } from '@/core/services/analytics-service';
import { suggestBreakdown } from '@/core/services/breakdown-service';
import { createTask } from '@/core/services/task-service';
import { useAppStore, useAppTheme } from '@/core/state/app-store';
import { formatDateLabel, isValidTime, parseBrazilianDate, todayIso, tomorrowIso } from '@/core/utils/date';

type DateMode = 'none' | 'today' | 'tomorrow' | 'custom';
type TimeMode = 'none' | 'morning' | 'afternoon' | 'night' | 'custom';

const timeByMode: Record<Exclude<TimeMode, 'none' | 'custom'>, string> = {
  morning: '09:00',
  afternoon: '14:00',
  night: '19:00',
};

const reminderOptions = [
  { label: 'Sem lembrete', value: null },
  { label: 'No horario', value: 0 },
  { label: '5 min antes', value: 5 },
  { label: '10 min antes', value: 10 },
  { label: '15 min antes', value: 15 },
  { label: '30 min antes', value: 30 },
  { label: '1 hora antes', value: 60 },
  { label: '1 dia antes', value: 1440 },
];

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
  const { settings } = useAppStore();
  const insets = useSafeAreaInsets();
  const [description, setDescription] = useState('');
  const [listId, setListId] = useState(initialListId ?? lists[0]?.id ?? '');
  const [dateMode, setDateMode] = useState<DateMode>('none');
  const [customDate, setCustomDate] = useState('');
  const [timeMode, setTimeMode] = useState<TimeMode>('none');
  const [customTime, setCustomTime] = useState('');
  const [priority, setPriority] = useState<Task['priority']>(null);
  const [estimatedMinutes, setEstimatedMinutes] = useState<number | null>(null);
  const [reminderAdvanceMinutes, setReminderAdvanceMinutes] = useState<number | null>(null);
  const [acceptBreakdown, setAcceptBreakdown] = useState(true);

  useEffect(() => {
    if (visible && !listId && lists[0]) setListId(initialListId ?? lists[0].id);
  }, [initialListId, listId, lists, visible]);

  const selectedList = lists.find((list) => list.id === listId);
  const specificDate = resolveDate(dateMode, customDate);
  const specificTime = resolveTime(timeMode, customTime);
  const effectiveDate = specificDate ?? selectedList?.defaultDate ?? null;

  const suggestion = useMemo(
    () => suggestBreakdown({ description, priority, estimatedMinutes }),
    [description, estimatedMinutes, priority],
  );

  async function save() {
    if (!listId) {
      Alert.alert('Crie uma lista primeiro', 'Voce precisa de uma lista antes de criar tarefas.');
      return;
    }
    if (dateMode === 'custom' && !specificDate) {
      Alert.alert('Data invalida', 'Use uma data no formato DD/MM/AAAA.');
      return;
    }
    if (timeMode === 'custom' && !specificTime) {
      Alert.alert('Horario invalido', 'Use um horario no formato HH:mm, como 09:30.');
      return;
    }
    if (reminderAdvanceMinutes !== null && (!effectiveDate || !specificTime)) {
      Alert.alert('Lembrete precisa de data e horario', 'Defina a data da tarefa e um horario antes de agendar um lembrete.');
      return;
    }
    if (reminderAdvanceMinutes !== null && !settings.notificationsEnabled) {
      Alert.alert('Lembretes desativados', 'Ative lembretes em Ajustes para agendar notificacoes.');
      return;
    }

    try {
      const result = await createTask({
        listId,
        description,
        specificDate,
        specificTime,
        priority,
        estimatedMinutes,
        reminderAdvanceMinutes,
        showTaskContentInNotifications: settings.showTaskContentInNotifications,
        acceptBreakdown,
      });
      if (suggestion.shouldSuggest && !acceptBreakdown) await track('task_breakdown_dismissed', { template: suggestion.template });
      resetForm();
      await onSaved();
      onClose();
      Alert.alert('Tarefa criada', result.suggestion.shouldSuggest && acceptBreakdown ? 'Criei passos menores para facilitar o comeco.' : 'Sua tarefa foi salva.');
    } catch (error) {
      Alert.alert('Nao foi possivel salvar', error instanceof Error ? error.message : 'Tente novamente.');
    }
  }

  function resetForm() {
    setDescription('');
    setDateMode('none');
    setCustomDate('');
    setTimeMode('none');
    setCustomTime('');
    setPriority(null);
    setEstimatedMinutes(null);
    setReminderAdvanceMinutes(null);
    setAcceptBreakdown(true);
  }

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={[styles.modal, { backgroundColor: activeTheme.colors.background, paddingTop: Math.max(insets.top + 18, 34), paddingBottom: insets.bottom + 18 }]}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Heading title="Criar tarefa" subtitle="Passe pelo essencial: o que, onde, quando e se quer ser lembrado." />

          <LiueBubble state={suggestion.shouldSuggest ? 'thinking' : 'idle'} message={suggestion.shouldSuggest ? 'Essa parece grande. Posso quebrar em passos menores ao salvar.' : 'Uma tarefa clara e pequena fica mais facil de concluir.'} />

          <View style={styles.group}>
            <SectionTitle>O que precisa ser feito?</SectionTitle>
            <Field label="Descricao" value={description} onChangeText={setDescription} placeholder="Ex: revisar documentacao do MVP" />
          </View>

          <View style={styles.group}>
            <SectionTitle>Onde?</SectionTitle>
            <View style={styles.wrap}>
              {lists.map((list) => (
                <ChoicePill key={list.id} selected={list.id === listId} onPress={() => setListId(list.id)}>
                  {list.title}
                </ChoicePill>
              ))}
            </View>
          </View>

          <View style={styles.group}>
            <SectionTitle>Quando?</SectionTitle>
            <View style={styles.wrap}>
              <ChoicePill selected={dateMode === 'none'} onPress={() => setDateMode('none')}>Sem data</ChoicePill>
              <ChoicePill selected={dateMode === 'today'} onPress={() => setDateMode('today')}>Hoje</ChoicePill>
              <ChoicePill selected={dateMode === 'tomorrow'} onPress={() => setDateMode('tomorrow')}>Amanha</ChoicePill>
              <ChoicePill selected={dateMode === 'custom'} onPress={() => setDateMode('custom')}>Escolher data</ChoicePill>
            </View>
            {dateMode === 'custom' ? <Field label="Data DD/MM/AAAA" value={customDate} onChangeText={setCustomDate} placeholder="21/05/2026" /> : null}
            <Card>
              <BodyText>{specificDate ? 'Data propria da tarefa' : selectedList?.defaultDate ? 'Sem data propria - herdara a data da lista' : 'Sem data propria'}</BodyText>
              <BodyText muted>{formatDateLabel(effectiveDate)}</BodyText>
            </Card>
          </View>

          <View style={styles.group}>
            <SectionTitle>Horario</SectionTitle>
            <View style={styles.wrap}>
              <ChoicePill selected={timeMode === 'none'} onPress={() => setTimeMode('none')}>Sem horario</ChoicePill>
              <ChoicePill selected={timeMode === 'morning'} onPress={() => setTimeMode('morning')}>Manha</ChoicePill>
              <ChoicePill selected={timeMode === 'afternoon'} onPress={() => setTimeMode('afternoon')}>Tarde</ChoicePill>
              <ChoicePill selected={timeMode === 'night'} onPress={() => setTimeMode('night')}>Noite</ChoicePill>
              <ChoicePill selected={timeMode === 'custom'} onPress={() => setTimeMode('custom')}>Escolher horario</ChoicePill>
            </View>
            {timeMode === 'custom' ? <Field label="Horario HH:mm" value={customTime} onChangeText={setCustomTime} placeholder="09:30" /> : null}
            <BodyText muted>{specificTime ? `Horario selecionado: ${specificTime}` : 'Tarefas sem horario aparecem depois das tarefas com horario.'}</BodyText>
          </View>

          <View style={styles.group}>
            <SectionTitle>Importancia</SectionTitle>
            <View style={styles.wrap}>
              {[
                [null, 'Sem prioridade'],
                ['low', 'Baixa'],
                ['medium', 'Media'],
                ['high', 'Alta'],
              ].map(([value, label]) => (
                <ChoicePill key={label} selected={priority === value} onPress={() => setPriority(value as Task['priority'])}>
                  {label}
                </ChoicePill>
              ))}
            </View>
            <View style={styles.wrap}>
              {[null, 5, 10, 15, 30, 60].map((value) => (
                <ChoicePill key={String(value)} selected={estimatedMinutes === value} onPress={() => setEstimatedMinutes(value)}>
                  {value ? `${value} min` : 'Sem estimativa'}
                </ChoicePill>
              ))}
            </View>
          </View>

          <View style={styles.group}>
            <SectionTitle>Lembrete</SectionTitle>
            <View style={styles.wrap}>
              {reminderOptions.map((option) => (
                <ChoicePill key={String(option.value)} selected={reminderAdvanceMinutes === option.value} onPress={() => setReminderAdvanceMinutes(option.value)}>
                  {option.label}
                </ChoicePill>
              ))}
            </View>
            <BodyText muted>Para agendar, a tarefa precisa ter data efetiva e horario. O conteudo mostrado segue sua preferencia de privacidade em Ajustes.</BodyText>
          </View>

          {suggestion.shouldSuggest ? (
            <Card>
              <BodyText>{suggestion.reason} Posso criar passos menores automaticamente.</BodyText>
              {suggestion.items.map((item) => <BodyText key={item} muted>- {item}</BodyText>)}
              <View style={styles.switchRow}>
                <BodyText>Usar quebra inteligente</BodyText>
                <Switch value={acceptBreakdown} onValueChange={setAcceptBreakdown} />
              </View>
            </Card>
          ) : null}
        </ScrollView>

        <View style={styles.actions}>
          <ActionButton title="Cancelar" variant="secondary" onPress={onClose} />
          <ActionButton title="Salvar" icon="checkmark-outline" onPress={save} />
        </View>
      </View>
    </Modal>
  );
}

function resolveDate(mode: DateMode, customDate: string) {
  if (mode === 'today') return todayIso();
  if (mode === 'tomorrow') return tomorrowIso();
  if (mode === 'custom') return parseBrazilianDate(customDate);
  return null;
}

function resolveTime(mode: TimeMode, customTime: string) {
  if (mode === 'custom') return isValidTime(customTime) ? customTime.trim() : null;
  if (mode === 'none') return null;
  return timeByMode[mode];
}

const styles = StyleSheet.create({
  modal: { flex: 1, paddingHorizontal: 24 },
  content: { gap: 18, paddingBottom: 24 },
  group: { gap: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  actions: { flexDirection: 'row', gap: 10, paddingTop: 10 },
});
