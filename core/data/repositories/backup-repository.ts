import { getDatabase } from '../database';
import { setSetting } from './settings-repository';
import { nowIso } from '@/core/utils/date';

const backupTables = ['lists', 'tasks', 'tags', 'list_tags', 'task_groups', 'recurrence_rules', 'reminders', 'settings'];

export async function exportBackupData() {
  const db = await getDatabase();
  const data: Record<string, unknown[]> = {};

  for (const table of backupTables) {
    data[table] = await db.getAllAsync(`SELECT * FROM ${table}`);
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

export async function replaceWithBackupData(backup: { backupVersion: number; data: Record<string, unknown[]> }) {
  if (backup.backupVersion !== 1) {
    throw new Error('Versão de backup não suportada.');
  }

  const db = await getDatabase();

  await db.withTransactionAsync(async () => {
    for (const table of [...backupTables].reverse()) {
      await db.runAsync(`DELETE FROM ${table}`);
    }

    for (const table of backupTables) {
      const rows = backup.data[table] ?? [];
      for (const row of rows as Record<string, unknown>[]) {
        const keys = Object.keys(row);
        const placeholders = keys.map(() => '?').join(', ');
        await db.runAsync(
          `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders})`,
          ...keys.map((key) => row[key] as SQLiteBindValue),
        );
      }
    }
  });

  await setSetting('lastImportAt', nowIso());
}

type SQLiteBindValue = string | number | null;
