import { Task, TaskWithList } from '@/core/domain/types';
import { nowIso } from '@/core/utils/date';
import { createId } from '@/core/utils/id';
import { getDatabase } from '../database';
import { mapTaskWithList, TaskWithListRow } from '../mappers';

const taskSelect = `
  SELECT tasks.*, lists.title as list_title, lists.default_date as list_default_date
  FROM tasks
  INNER JOIN lists ON lists.id = tasks.list_id
  WHERE tasks.deleted_at IS NULL AND lists.deleted_at IS NULL
`;

export async function allTasks(): Promise<TaskWithList[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<TaskWithListRow>(`
    ${taskSelect}
    ORDER BY tasks.completed ASC, tasks.created_at DESC
  `);

  return rows.map(mapTaskWithList);
}

export async function tasksForList(listId: string): Promise<TaskWithList[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<TaskWithListRow>(`
    ${taskSelect} AND tasks.list_id = ?
    ORDER BY tasks.completed ASC, tasks.created_at DESC
  `, listId);

  return rows.map(mapTaskWithList);
}

export async function createTask(input: {
  listId: string;
  description: string;
  specificDate?: string | null;
  priority?: Task['priority'];
  estimatedMinutes?: number | null;
  groupId?: string | null;
}) {
  const db = await getDatabase();
  const timestamp = nowIso();
  const id = createId('task');

  await db.runAsync(
    `INSERT INTO tasks (
      id, list_id, group_id, description, note, completed, specific_date, priority,
      estimated_minutes, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?, ?, ?)`,
    id,
    input.listId,
    input.groupId ?? null,
    input.description.trim(),
    null,
    input.specificDate ?? null,
    input.priority ?? null,
    input.estimatedMinutes ?? null,
    timestamp,
    timestamp,
  );

  return id;
}

export async function updateTask(input: {
  id: string;
  listId: string;
  description: string;
  specificDate?: string | null;
  priority?: Task['priority'];
  estimatedMinutes?: number | null;
}) {
  const db = await getDatabase();

  await db.runAsync(
    `UPDATE tasks
     SET list_id = ?, description = ?, specific_date = ?, priority = ?, estimated_minutes = ?, updated_at = ?
     WHERE id = ?`,
    input.listId,
    input.description.trim(),
    input.specificDate ?? null,
    input.priority ?? null,
    input.estimatedMinutes ?? null,
    nowIso(),
    input.id,
  );
}

export async function setTaskCompleted(id: string, completed: boolean) {
  const db = await getDatabase();
  const timestamp = nowIso();

  await db.runAsync(
    'UPDATE tasks SET completed = ?, completed_at = ?, updated_at = ? WHERE id = ?',
    completed ? 1 : 0,
    completed ? timestamp : null,
    timestamp,
    id,
  );
}

export async function softDeleteTask(id: string) {
  const db = await getDatabase();
  const timestamp = nowIso();

  await db.runAsync('UPDATE tasks SET deleted_at = ?, updated_at = ? WHERE id = ?', timestamp, timestamp, id);
}

export async function createTaskGroup(input: { listId: string; title: string; sourceTaskId?: string | null }) {
  const db = await getDatabase();
  const timestamp = nowIso();
  const id = createId('group');

  await db.runAsync(
    `INSERT INTO task_groups (id, list_id, title, source_task_id, created_by, created_at, updated_at)
     VALUES (?, ?, ?, ?, 'breakdown', ?, ?)`,
    id,
    input.listId,
    input.title.trim(),
    input.sourceTaskId ?? null,
    timestamp,
    timestamp,
  );

  return id;
}
