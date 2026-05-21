import { Task, TaskWithList } from '@/core/domain/types';
import { nowIso } from '@/core/utils/date';
import { createId } from '@/core/utils/id';
import { getDatabase } from '../database';
import { mapTaskWithList, TaskWithListRow } from '../mappers';

const taskSelect = `
  SELECT
    tasks.*,
    lists.title as list_title,
    lists.default_date as list_default_date,
    (
      SELECT COUNT(*) FROM tasks subtasks
      WHERE subtasks.parent_task_id = tasks.id
        AND subtasks.deleted_at IS NULL
        AND subtasks.archived_at IS NULL
        AND subtasks.completed = 0
    ) as open_subtask_count,
    (
      SELECT COUNT(*) FROM tasks subtasks
      WHERE subtasks.parent_task_id = tasks.id
        AND subtasks.deleted_at IS NULL
        AND subtasks.archived_at IS NULL
        AND subtasks.completed = 1
    ) as completed_subtask_count,
    (
      SELECT COUNT(*) FROM task_relations rel
      INNER JOIN tasks blocked ON blocked.id = rel.target_task_id
      WHERE rel.source_task_id = tasks.id
        AND rel.relation_type = 'blocks'
        AND rel.deleted_at IS NULL
        AND blocked.deleted_at IS NULL
        AND blocked.completed = 0
    ) as blocking_count
  FROM tasks
  INNER JOIN lists ON lists.id = tasks.list_id
  WHERE tasks.deleted_at IS NULL
    AND tasks.archived_at IS NULL
    AND lists.deleted_at IS NULL
    AND lists.archived_at IS NULL
`;

export async function allTasks(): Promise<TaskWithList[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<TaskWithListRow>(`
    ${taskSelect}
    ORDER BY tasks.completed ASC, COALESCE(tasks.specific_date, lists.default_date) ASC, tasks.specific_time IS NULL ASC, tasks.specific_time ASC, tasks.created_at DESC
  `);

  return rows.map(mapTaskWithList);
}

export async function tasksForList(listId: string): Promise<TaskWithList[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<TaskWithListRow>(`
    ${taskSelect} AND tasks.list_id = ?
    ORDER BY tasks.completed ASC, COALESCE(tasks.specific_date, lists.default_date) ASC, tasks.specific_time IS NULL ASC, tasks.specific_time ASC, tasks.created_at DESC
  `, listId);

  return rows.map(mapTaskWithList);
}

export async function findTask(id: string): Promise<TaskWithList | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<TaskWithListRow>(`
    ${taskSelect} AND tasks.id = ?
    LIMIT 1
  `, id);

  return row ? mapTaskWithList(row) : null;
}

export async function createTask(input: {
  listId: string;
  description: string;
  specificDate?: string | null;
  specificTime?: string | null;
  priority?: Task['priority'];
  estimatedMinutes?: number | null;
  groupId?: string | null;
  parentTaskId?: string | null;
  taskType?: Task['taskType'];
  status?: Task['status'];
}) {
  const db = await getDatabase();
  const timestamp = nowIso();
  const id = createId('task');

  await db.runAsync(
    `INSERT INTO tasks (
      id, list_id, group_id, parent_task_id, description, note, completed, specific_date, specific_time, priority,
      estimated_minutes, task_type, status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, ?, ?, ?, ?)`,
    id,
    input.listId,
    input.groupId ?? null,
    input.parentTaskId ?? null,
    input.description.trim(),
    null,
    input.specificDate ?? null,
    input.specificTime ?? null,
    input.priority ?? null,
    input.estimatedMinutes ?? null,
    input.taskType ?? 'task',
    input.status ?? 'pending',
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
  specificTime?: string | null;
  priority?: Task['priority'];
  estimatedMinutes?: number | null;
  taskType?: Task['taskType'];
  status?: Task['status'];
  blockedReason?: string | null;
}) {
  const db = await getDatabase();

  await db.runAsync(
    `UPDATE tasks
     SET list_id = ?, description = ?, specific_date = ?, specific_time = ?, priority = ?, estimated_minutes = ?, task_type = COALESCE(?, task_type), status = COALESCE(?, status), blocked_reason = ?, updated_at = ?
     WHERE id = ?`,
    input.listId,
    input.description.trim(),
    input.specificDate ?? null,
    input.specificTime ?? null,
    input.priority ?? null,
    input.estimatedMinutes ?? null,
    input.taskType ?? null,
    input.status ?? null,
    input.blockedReason ?? null,
    nowIso(),
    input.id,
  );
}

export async function setTaskCompleted(id: string, completed: boolean) {
  const db = await getDatabase();
  const timestamp = nowIso();

  await db.runAsync(
    'UPDATE tasks SET completed = ?, completed_at = ?, status = ?, updated_at = ? WHERE id = ?',
    completed ? 1 : 0,
    completed ? timestamp : null,
    completed ? 'completed' : 'pending',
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

export async function createBreakdownGroupWithTasks(input: {
  listId: string;
  title: string;
  items: string[];
  specificDate?: string | null;
  specificTime?: string | null;
  priority?: Task['priority'];
}) {
  const db = await getDatabase();
  const timestamp = nowIso();
  const groupId = createId('group');
  const taskIds = input.items.map(() => createId('task'));

  await db.withTransactionAsync(async () => {
    const parentTaskId = createId('task');

    await db.runAsync(
      `INSERT INTO task_groups (id, list_id, title, source_task_id, created_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, 'breakdown', ?, ?)`,
      groupId,
      input.listId,
      input.title.trim(),
      parentTaskId,
      timestamp,
      timestamp,
    );

    await db.runAsync(
      `INSERT INTO tasks (
        id, list_id, group_id, parent_task_id, description, note, completed, specific_date, specific_time, priority,
        estimated_minutes, manual_order, task_type, status, created_at, updated_at
      ) VALUES (?, ?, ?, NULL, ?, NULL, 0, ?, ?, ?, NULL, NULL, 'milestone', 'pending', ?, ?)`,
      parentTaskId,
      input.listId,
      groupId,
      input.title.trim(),
      input.specificDate ?? null,
      input.specificTime ?? null,
      input.priority ?? null,
      timestamp,
      timestamp,
    );

    for (const [index, description] of input.items.entries()) {
      await db.runAsync(
        `INSERT INTO tasks (
          id, list_id, group_id, parent_task_id, description, note, completed, specific_date, specific_time, priority,
          estimated_minutes, manual_order, task_type, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, NULL, 0, ?, ?, ?, NULL, ?, 'subtask', 'pending', ?, ?)`,
        taskIds[index],
        input.listId,
        groupId,
        parentTaskId,
        description.trim(),
        input.specificDate ?? null,
        input.specificTime ?? null,
        input.priority ?? null,
        index,
        timestamp,
        timestamp,
      );

      await db.runAsync(
        `INSERT INTO task_relations (id, source_task_id, target_task_id, relation_type, created_at)
         VALUES (?, ?, ?, 'generated_from', ?)`,
        createId('rel'),
        parentTaskId,
        taskIds[index],
        timestamp,
      );
    }
  });

  return { groupId, taskIds };
}
