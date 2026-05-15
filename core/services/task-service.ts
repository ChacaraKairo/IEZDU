import * as tasks from '@/core/data/repositories/task-repository';
import { Task } from '@/core/domain/types';
import { suggestBreakdown } from './breakdown-service';
import { track } from './analytics-service';

export async function createTask(input: {
  listId: string;
  description: string;
  specificDate?: string | null;
  priority?: Task['priority'];
  estimatedMinutes?: number | null;
  acceptBreakdown?: boolean;
}) {
  if (!input.description.trim()) throw new Error('Descreva a tarefa.');

  const taskId = await tasks.createTask(input);
  await track('task_created', {
    hasSpecificDate: Boolean(input.specificDate),
    priority: input.priority ?? 'none',
    hasEstimate: Boolean(input.estimatedMinutes),
  });

  const suggestion = suggestBreakdown(input);
  if (input.acceptBreakdown && suggestion.shouldSuggest) {
    const groupId = await tasks.createTaskGroup({
      listId: input.listId,
      title: input.description.trim(),
      sourceTaskId: taskId,
    });

    for (const item of suggestion.items) {
      await tasks.createTask({
        listId: input.listId,
        groupId,
        description: item,
        specificDate: input.specificDate ?? null,
        priority: input.priority ?? null,
        estimatedMinutes: null,
      });
    }

    await track('breakdown_suggestion_accepted', { itemCount: suggestion.items.length });
  }

  return { taskId, suggestion };
}

export async function toggleTask(taskId: string, completed: boolean) {
  await tasks.setTaskCompleted(taskId, completed);
  if (completed) await track('task_completed');
}

export const updateTask = tasks.updateTask;
export const deleteTask = tasks.softDeleteTask;
