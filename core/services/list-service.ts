import * as lists from '@/core/data/repositories/list-repository';
import { track } from './analytics-service';

export async function createTaskList(input: { title: string; defaultDate?: string | null }) {
  if (!input.title.trim()) throw new Error('Informe um nome para a lista.');
  const id = await lists.createList(input);
  await track('list_created', { hasDefaultDate: Boolean(input.defaultDate) });
  return id;
}

export async function updateTaskList(input: { id: string; title: string; defaultDate?: string | null }) {
  if (!input.title.trim()) throw new Error('Informe um nome para a lista.');
  await lists.updateList(input);
  await track('list_updated', { hasDefaultDate: Boolean(input.defaultDate) });
}

export async function deleteTaskList(id: string) {
  await lists.softDeleteList(id);
  await track('list_deleted');
}

export const getTaskList = lists.findList;
