import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Pill } from '@/core/components/ui';
import { TaskWithList } from '@/core/domain/types';
import { useAppTheme } from '@/core/state/app-store';
import { formatDateLabel } from '@/core/utils/date';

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

  return (
    <Pressable onPress={onPress}>
      <Card style={compact ? styles.compactCard : undefined}>
        <View style={styles.row}>
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: task.completed }}
            onPress={onToggle}
            style={[
              styles.check,
              {
                borderColor: task.completed ? activeTheme.colors.success : activeTheme.colors.border,
                backgroundColor: task.completed ? activeTheme.colors.success : 'transparent',
              },
            ]}>
            {task.completed ? <Ionicons name="checkmark" size={16} color="#FFFFFF" /> : null}
          </Pressable>
          <View style={styles.main}>
            <Text style={[styles.description, { color: activeTheme.colors.text }, task.completed && styles.done]}>
              {task.description}
            </Text>
            <Text style={[styles.meta, { color: activeTheme.colors.mutedText }]}>
              {task.listTitle} · {formatDateLabel(task.effectiveDate)}
              {task.dateSource === 'list' ? ' · herdada' : ''}
            </Text>
          </View>
        </View>
        {!compact ? (
          <View style={styles.tags}>
            {task.priority ? <Pill>Prioridade {priorityLabel(task.priority)}</Pill> : null}
            {task.estimatedMinutes ? <Pill>{task.estimatedMinutes} min</Pill> : null}
          </View>
        ) : null}
      </Card>
    </Pressable>
  );
}

function priorityLabel(priority: TaskWithList['priority']) {
  if (priority === 'high') return 'alta';
  if (priority === 'medium') return 'média';
  return 'baixa';
}

const styles = StyleSheet.create({
  compactCard: { padding: 12 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  check: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  main: { flex: 1, gap: 4 },
  description: { fontSize: 16, fontWeight: '700' },
  done: { textDecorationLine: 'line-through', opacity: 0.65 },
  meta: { fontSize: 13, lineHeight: 18 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
