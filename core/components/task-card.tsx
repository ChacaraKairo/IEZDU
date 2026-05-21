import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Pill } from '@/core/components/ui';
import { TaskWithList } from '@/core/domain/types';
import { useAppTheme } from '@/core/state/app-store';
import { formatDateTimeLabel } from '@/core/utils/date';

export function TaskCard({
  task,
  onToggle,
  onPress,
  compact = false,
}: {
  task: TaskWithList;
  onToggle: () => void;
  onPress?: () => void;
  compact?: boolean;
}) {
  const { activeTheme } = useAppTheme();
  const isBlocked = task.status === 'blocked';
  const isMilestone = task.taskType === 'milestone';
  const totalSubtasks = task.openSubtaskCount + task.completedSubtaskCount;

  return (
    <Pressable hitSlop={6} onPress={onPress}>
      <Card style={[compact ? styles.compactCard : undefined, task.parentTaskId ? styles.subtaskCard : undefined, isBlocked ? styles.blockedCard : undefined]}>
        <View style={styles.row}>
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: task.completed }}
            onPress={onToggle}
            disabled={isBlocked || isMilestone}
            hitSlop={8}
            style={[
              styles.check,
              {
                borderColor: task.completed ? activeTheme.colors.success : isBlocked ? activeTheme.colors.warning : activeTheme.colors.border,
                backgroundColor: task.completed ? activeTheme.colors.success : 'transparent',
                opacity: isBlocked || isMilestone ? 0.55 : 1,
              },
            ]}>
            {task.completed ? <Ionicons name="checkmark" size={16} color="#FFFFFF" /> : isBlocked ? <Ionicons name="lock-closed-outline" size={14} color={activeTheme.colors.warning} /> : null}
          </Pressable>
          <View style={styles.main}>
            <Text style={[styles.description, { color: activeTheme.colors.text }, task.completed && styles.done]}>
              {task.description}
            </Text>
            <Text style={[styles.meta, { color: activeTheme.colors.mutedText }]}>
              {task.listTitle} - {formatDateTimeLabel(task.effectiveDate, task.specificTime)}
              {task.dateSource === 'list' ? ' - herdada' : ''}
            </Text>
            {isMilestone && totalSubtasks ? <Text style={[styles.meta, { color: activeTheme.colors.mutedText }]}>{task.completedSubtaskCount} de {totalSubtasks} etapa(s) concluidas</Text> : null}
            {isBlocked ? <Text style={[styles.meta, { color: activeTheme.colors.warning }]}>Bloqueada{task.blockedReason ? ` - ${task.blockedReason}` : ''}</Text> : null}
          </View>
        </View>
        {!compact ? (
          <View style={styles.tags}>
            {task.taskType !== 'task' ? <Pill>{taskTypeLabel(task.taskType)}</Pill> : null}
            {task.priority ? <Pill>Prioridade {priorityLabel(task.priority)}</Pill> : null}
            {task.estimatedMinutes ? <Pill>{task.estimatedMinutes} min</Pill> : null}
            {task.blockingCount ? <Pill>Desbloqueia {task.blockingCount}</Pill> : null}
          </View>
        ) : null}
      </Card>
    </Pressable>
  );
}

function taskTypeLabel(type: TaskWithList['taskType']) {
  if (type === 'subtask') return 'Subtarefa';
  if (type === 'milestone') return 'Marco';
  if (type === 'routine_template') return 'Rotina modelo';
  if (type === 'routine_instance') return 'Rotina';
  return 'Tarefa';
}

function priorityLabel(priority: TaskWithList['priority']) {
  if (priority === 'high') return 'alta';
  if (priority === 'medium') return 'media';
  return 'baixa';
}

const styles = StyleSheet.create({
  compactCard: { minHeight: 72 },
  subtaskCard: { marginLeft: 18 },
  blockedCard: { opacity: 0.82 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  check: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  main: { flex: 1, gap: 4 },
  description: { fontSize: 16, lineHeight: 22, fontWeight: '800' },
  done: { textDecorationLine: 'line-through', opacity: 0.65 },
  meta: { fontSize: 13, lineHeight: 19 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
