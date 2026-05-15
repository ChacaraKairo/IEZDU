import * as lists from '@/core/data/repositories/list-repository';

export async function createTaskList(input: { title: string; defaultDate?: string | null }) {
  if (!input.title.trim()) throw new Error('Informe um nome para a lista.');
  return lists.createList(input);
}

export async function updateTaskList(input: { id: string; title: string; defaultDate?: string | null }) {
  if (!input.title.trim()) throw new Error('Informe um nome para a lista.');
  await lists.updateList(input);
}

export async function deleteTaskList(id: string) {
  await lists.softDeleteList(id);
}

export const getTaskList = lists.findList;
