import * as reminderRepository from '@/core/data/repositories/reminder-repository';
import * as taskRepository from '@/core/data/repositories/task-repository';
import { TaskWithList } from '@/core/domain/types';
import { cancelTaskReminder, scheduleTaskReminder } from '@/core/notifications/reminder-scheduler';

export async function upsertTaskReminder(input: {
  taskId: string;
  advanceMinutes: number | null;
  showTaskContent: boolean;
}) {
  const previous = await reminderRepository.activeReminderForTask(input.taskId);
  if (previous) await cancelTaskReminder(previous.notificationId);

  if (input.advanceMinutes === null) {
    await reminderRepository.cancelRemindersForTask(input.taskId);
    return { ok: true as const, scheduled: false };
  }

  const task = await taskRepository.findTask(input.taskId);
  if (!task || !task.effectiveDate || !task.specificTime) {
    await reminderRepository.cancelRemindersForTask(input.taskId);
    return { ok: false as const, reason: 'missing_date_time' as const };
  }

  const scheduled = await scheduleTaskReminder({
    task,
    advanceMinutes: input.advanceMinutes,
    showTaskContent: input.showTaskContent,
  });

  if (!scheduled.ok) {
    if (scheduled.reason === 'permission_denied') {
      await reminderRepository.saveScheduledReminder({
        taskId: input.taskId,
        remindAt: new Date().toISOString(),
        advanceMinutes: input.advanceMinutes,
        notificationId: null,
        status: 'permission_denied',
      });
    }
    return scheduled;
  }

  await reminderRepository.saveScheduledReminder({
    taskId: input.taskId,
    remindAt: scheduled.remindAt,
    advanceMinutes: input.advanceMinutes,
    notificationId: scheduled.notificationId,
  });

  return { ok: true as const, scheduled: true };
}

export async function cancelRemindersForTask(taskId: string) {
  const previous = await reminderRepository.activeReminderForTask(taskId);
  if (previous) await cancelTaskReminder(previous.notificationId);
  await reminderRepository.cancelRemindersForTask(taskId);
}

export async function reminderForTask(taskId: string) {
  return reminderRepository.activeReminderForTask(taskId);
}

export async function reminderAgenda() {
  return reminderRepository.upcomingReminders();
}

export function reminderSummary(task: TaskWithList, advanceMinutes: number | null) {
  if (advanceMinutes === null) return 'Sem lembrete';
  if (!task.effectiveDate || !task.specificTime) return 'Defina data e horario para lembrar';
  if (advanceMinutes === 0) return 'No horario';
  if (advanceMinutes < 60) return `${advanceMinutes} min antes`;
  if (advanceMinutes === 60) return '1 hora antes';
  if (advanceMinutes === 1440) return '1 dia antes';
  return `${advanceMinutes} min antes`;
}
