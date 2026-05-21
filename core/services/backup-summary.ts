import { IEZDUBackup } from '@/core/data/repositories/backup-repository';

export function summarizeBackup(backup: IEZDUBackup) {
  return {
    exportedAt: backup.exportedAt,
    lists: backup.data.lists.length,
    tasks: backup.data.tasks.length,
    tags: backup.data.tags.length,
    groups: backup.data.task_groups.length,
    recurrenceRules: backup.data.recurrence_rules.length,
    reminders: backup.data.reminders.length,
  };
}
