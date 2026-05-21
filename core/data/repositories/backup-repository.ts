import { getDatabase } from '../database';
import { setSetting } from './settings-repository';
import { nowIso } from '@/core/utils/date';

export const backupTables = ['lists', 'tasks', 'tags', 'list_tags', 'task_groups', 'task_relations', 'recurrence_rules', 'reminders', 'settings'] as const;

const insertOrder: BackupTable[] = ['lists', 'tags', 'task_groups', 'tasks', 'task_relations', 'list_tags', 'recurrence_rules', 'reminders', 'settings'];
const deleteOrder: BackupTable[] = ['reminders', 'recurrence_rules', 'task_relations', 'tasks', 'task_groups', 'list_tags', 'tags', 'lists', 'settings'];
const softDeleteTables = new Set<BackupTable>(['lists', 'tasks', 'tags', 'task_groups', 'task_relations', 'recurrence_rules', 'reminders']);

export type BackupTable = (typeof backupTables)[number];
export type BackupData = Record<BackupTable, Record<string, SQLiteBindValue>[]>;

export type IEZDUBackup = {
  app: 'IEZDU';
  backupVersion: 1;
  exportedAt: string;
  data: BackupData;
};

export async function exportBackupData(): Promise<IEZDUBackup> {
  const db = await getDatabase();
  const data = {} as BackupData;

  for (const table of backupTables) {
    const where = softDeleteTables.has(table) ? ' WHERE deleted_at IS NULL' : '';
    data[table] = await db.getAllAsync<Record<string, SQLiteBindValue>>(`SELECT * FROM ${table}${where}`);
  }

  const exportedAt = nowIso();
  await setSetting('lastBackupAt', exportedAt);

  return {
    app: 'IEZDU',
    backupVersion: 1,
    exportedAt,
    data,
  };
}

export async function replaceWithBackupData(backup: IEZDUBackup) {
  const db = await getDatabase();
  const importedAt = nowIso();

  await db.withTransactionAsync(async () => {
    for (const table of deleteOrder) {
      await db.runAsync(`DELETE FROM ${table}`);
    }

    for (const table of insertOrder) {
      const rows = backup.data[table] ?? [];
      for (const row of rows) {
        const insertRow = table === 'task_groups' ? { ...row, source_task_id: null } : row;
        const keys = Object.keys(insertRow);
        if (!keys.length) continue;
        const placeholders = keys.map(() => '?').join(', ');
        await db.runAsync(
          `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders})`,
          ...keys.map((key) => insertRow[key]),
        );
      }
    }

    for (const group of backup.data.task_groups) {
      if (group.source_task_id) {
        await db.runAsync('UPDATE task_groups SET source_task_id = ? WHERE id = ?', group.source_task_id, group.id);
      }
    }

    await db.runAsync(
      `INSERT INTO settings (key, value, updated_at)
       VALUES ('last_import_at', ?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
      importedAt,
      importedAt,
    );
  });
}

type SQLiteBindValue = string | number | null;
