import { TaskWithList } from '@/core/domain/types';
import { cancelLocalNotification, ensureNotificationPermission, scheduleLocalNotification } from './notification-service';

export function buildReminderDate(task: Pick<TaskWithList, 'effectiveDate' | 'specificTime'>, advanceMinutes: number) {
  if (!task.effectiveDate || !task.specificTime) return null;
  const [hours, minutes] = task.specificTime.split(':').map(Number);
  const date = new Date(task.effectiveDate);
  date.setHours(hours, minutes, 0, 0);
  date.setMinutes(date.getMinutes() - advanceMinutes);
  return date;
}

export async function scheduleTaskReminder(input: {
  task: Pick<TaskWithList, 'description' | 'effectiveDate' | 'specificTime'>;
  advanceMinutes: number;
  showTaskContent: boolean;
}) {
  const permission = await ensureNotificationPermission();
  if (!permission.granted) return { ok: false as const, reason: 'permission_denied' as const };

  const remindDate = buildReminderDate(input.task, input.advanceMinutes);
  if (!remindDate) return { ok: false as const, reason: 'missing_date_time' as const };

  const notificationId = await scheduleLocalNotification({
    title: 'IEZDU',
    body: input.showTaskContent ? input.task.description : 'Voce tem uma tarefa para agora.',
    date: remindDate,
  });

  if (!notificationId) return { ok: false as const, reason: 'past_date' as const };
  return { ok: true as const, notificationId, remindAt: remindDate.toISOString() };
}

export async function cancelTaskReminder(notificationId: string | null | undefined) {
  await cancelLocalNotification(notificationId);
}
