import { getDatabase } from '../database';
import { ListSummary, TaskList } from '@/core/domain/types';
import { createId } from '@/core/utils/id';
import { nowIso } from '@/core/utils/date';
import { ListSummaryRow, mapList, mapListSummary } from '../mappers';

export async function ensureDefaultList() {
  const db = await getDatabase();
  const count = await db.getFirstAsync<{ total: number }>(
    'SELECT COUNT(*) as total FROM lists WHERE deleted_at IS NULL AND archived_at IS NULL',
  );

  if (!count?.total) {
    await createList({ title: 'Entrada', defaultDate: null });
  }
}

export async function listSummaries(): Promise<ListSummary[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<ListSummaryRow>(`
    SELECT
      lists.*,
      COUNT(tasks.id) as total_tasks,
      COALESCE(SUM(CASE WHEN tasks.completed = 1 THEN 1 ELSE 0 END), 0) as completed_tasks
    FROM lists
    LEFT JOIN tasks ON tasks.list_id = lists.id AND tasks.deleted_at IS NULL AND tasks.archived_at IS NULL
    WHERE lists.deleted_at IS NULL AND lists.archived_at IS NULL
    GROUP BY lists.id
    ORDER BY lists.created_at ASC
  `);

  return rows.map(mapListSummary);
}

export async function findList(id: string): Promise<TaskList | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<ListSummaryRow>(
    'SELECT * FROM lists WHERE id = ? AND deleted_at IS NULL AND archived_at IS NULL',
    id,
  );

  return row ? mapList(row) : null;
}

export async function createList(input: { title: string; defaultDate?: string | null }) {
  const db = await getDatabase();
  const timestamp = nowIso();
  const id = createId('list');

  await db.runAsync(
    `INSERT INTO lists (id, title, default_date, color, icon, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    id,
    input.title.trim(),
    input.defaultDate ?? null,
    null,
    null,
    timestamp,
    timestamp,
  );

  return id;
}

export async function updateList(input: { id: string; title: string; defaultDate?: string | null }) {
  const db = await getDatabase();

  await db.runAsync(
    'UPDATE lists SET title = ?, default_date = ?, updated_at = ? WHERE id = ?',
    input.title.trim(),
    input.defaultDate ?? null,
    nowIso(),
    input.id,
  );
}

export async function softDeleteList(id: string) {
  const db = await getDatabase();
  const deletedAt = nowIso();

  await db.withTransactionAsync(async () => {
    await db.runAsync('UPDATE lists SET deleted_at = ?, updated_at = ? WHERE id = ?', deletedAt, deletedAt, id);
    await db.runAsync('UPDATE tasks SET deleted_at = ?, updated_at = ? WHERE list_id = ?', deletedAt, deletedAt, id);
  });
}
