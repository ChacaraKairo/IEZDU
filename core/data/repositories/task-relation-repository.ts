import { TaskRelation, TaskRelationType } from '@/core/domain/types';
import { nowIso } from '@/core/utils/date';
import { createId } from '@/core/utils/id';
import { getDatabase } from '../database';
import { mapTaskRelation, TaskRelationRow } from '../mappers';

export async function createTaskRelation(input: {
  sourceTaskId: string;
  targetTaskId: string;
  relationType: TaskRelationType;
}) {
  const db = await getDatabase();
  const id = createId('rel');

  await db.runAsync(
    `INSERT INTO task_relations (id, source_task_id, target_task_id, relation_type, created_at)
     VALUES (?, ?, ?, ?, ?)`,
    id,
    input.sourceTaskId,
    input.targetTaskId,
    input.relationType,
    nowIso(),
  );

  return id;
}

export async function deleteTaskRelation(id: string) {
  const db = await getDatabase();
  await db.runAsync('UPDATE task_relations SET deleted_at = ? WHERE id = ?', nowIso(), id);
}

export async function relationsForTask(taskId: string): Promise<TaskRelation[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<TaskRelationRow>(
    `SELECT * FROM task_relations
     WHERE deleted_at IS NULL
       AND (source_task_id = ? OR target_task_id = ?)
     ORDER BY created_at ASC`,
    taskId,
    taskId,
  );

  return rows.map(mapTaskRelation);
}

export async function dependenciesForTask(taskId: string): Promise<TaskRelation[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<TaskRelationRow>(
    `SELECT * FROM task_relations
     WHERE deleted_at IS NULL
       AND target_task_id = ?
       AND relation_type IN ('depends_on', 'blocks')`,
    taskId,
  );

  return rows.map(mapTaskRelation);
}

export async function blockedTasksForTask(taskId: string): Promise<TaskRelation[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<TaskRelationRow>(
    `SELECT * FROM task_relations
     WHERE deleted_at IS NULL
       AND source_task_id = ?
       AND relation_type IN ('blocks', 'depends_on')`,
    taskId,
  );

  return rows.map(mapTaskRelation);
}
