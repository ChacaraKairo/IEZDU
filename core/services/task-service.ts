import * as tasks from '@/core/data/repositories/task-repository';
import { Task } from '@/core/domain/types';
import { suggestBreakdown } from './breakdown-service';
import { track } from './analytics-service';
import { cancelRemindersForTask, upsertTaskReminder } from './reminder-service';

export async function createTask(input: {
  listId: string;
  description: string;
  specificDate?: string | null;
  specificTime?: string | null;
  priority?: Task['priority'];
  estimatedMinutes?: number | null;
  reminderAdvanceMinutes?: number | null;
  showTaskContentInNotifications?: boolean;
  acceptBreakdown?: boolean;
}) {
  if (!input.description.trim()) throw new Error('Descreva a tarefa.');

  const suggestion = suggestBreakdown(input);

  if (suggestion.shouldSuggest) {
    await track('task_breakdown_suggested', { template: suggestion.template, score: suggestion.score });
  }

  if (input.acceptBreakdown && suggestion.shouldSuggest) {
    const result = await tasks.createBreakdownGroupWithTasks({
      listId: input.listId,
      title: input.description,
      items: suggestion.items,
      specificDate: input.specificDate ?? null,
      specificTime: input.specificTime ?? null,
      priority: input.priority ?? null,
    });

    await track('task_breakdown_accepted', { itemCount: suggestion.items.length, template: suggestion.template });
    return { taskId: result.taskIds[0] ?? result.groupId, suggestion };
  }

  const taskId = await tasks.createTask(input);
  if (input.reminderAdvanceMinutes !== undefined) {
    await upsertTaskReminder({
      taskId,
      advanceMinutes: input.reminderAdvanceMinutes,
      showTaskContent: Boolean(input.showTaskContentInNotifications),
    });
  }
  await track('task_created', {
    hasSpecificDate: Boolean(input.specificDate),
    hasSpecificTime: Boolean(input.specificTime),
    hasReminder: input.reminderAdvanceMinutes !== undefined && input.reminderAdvanceMinutes !== null,
    priority: input.priority ?? 'none',
    hasEstimate: Boolean(input.estimatedMinutes),
  });

  return { taskId, suggestion };
}

export async function toggleTask(taskId: string, completed: boolean) {
  await tasks.setTaskCompleted(taskId, completed);
  if (completed) {
    await cancelRemindersForTask(taskId);
    await track('task_completed');
  }
}

export async function updateTask(input: Parameters<typeof tasks.updateTask>[0] & { reminderAdvanceMinutes?: number | null; showTaskContentInNotifications?: boolean }) {
  await tasks.updateTask(input);
  if (input.reminderAdvanceMinutes !== undefined) {
    await upsertTaskReminder({
      taskId: input.id,
      advanceMinutes: input.reminderAdvanceMinutes,
      showTaskContent: Boolean(input.showTaskContentInNotifications),
    });
  }
}
export async function deleteTask(taskId: string) {
  await cancelRemindersForTask(taskId);
  await tasks.softDeleteTask(taskId);
  await track('task_deleted');
}
