import { Reminder, ReminderWithTask } from '@/core/domain/types';
import { nowIso } from '@/core/utils/date';
import { createId } from '@/core/utils/id';
import { getDatabase } from '../database';
import { mapReminder, mapReminderWithTask, ReminderRow, ReminderWithTaskRow } from '../mappers';

export async function activeReminderForTask(taskId: string): Promise<Reminder | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<ReminderRow>(
    `SELECT * FROM reminders
     WHERE task_id = ? AND active = 1 AND deleted_at IS NULL
     ORDER BY remind_at DESC
     LIMIT 1`,
    taskId,
  );

  return row ? mapReminder(row) : null;
}

export async function upcomingReminders(): Promise<ReminderWithTask[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<ReminderWithTaskRow>(`
    SELECT
      reminders.*,
      tasks.description as task_description,
      COALESCE(tasks.specific_date, lists.default_date) as task_date,
      tasks.specific_time as task_time,
      lists.title as list_title
    FROM reminders
    INNER JOIN tasks ON tasks.id = reminders.task_id
    INNER JOIN lists ON lists.id = tasks.list_id
    WHERE reminders.deleted_at IS NULL
      AND reminders.active = 1
      AND reminders.status = 'scheduled'
      AND tasks.deleted_at IS NULL
      AND tasks.completed = 0
      AND lists.deleted_at IS NULL
    ORDER BY reminders.remind_at ASC
  `);

  return rows.map(mapReminderWithTask);
}

export async function saveScheduledReminder(input: {
  taskId: string;
  remindAt: string;
  advanceMinutes: number;
  notificationId: string | null;
  status?: Reminder['status'];
}) {
  const db = await getDatabase();
  const timestamp = nowIso();
  const id = createId('rem');

  await db.withTransactionAsync(async () => {
    await db.runAsync(
      `UPDATE reminders
       SET active = 0, status = ?, deleted_at = COALESCE(deleted_at, ?), updated_at = ?
       WHERE task_id = ? AND active = 1 AND deleted_at IS NULL`,
      input.status === 'permission_denied' ? 'permission_denied' : 'cancelled',
      timestamp,
      timestamp,
      input.taskId,
    );
    await db.runAsync(
      `INSERT INTO reminders (
        id, task_id, remind_at, advance_minutes, notification_id, status, active, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)`,
      id,
      input.taskId,
      input.remindAt,
      input.advanceMinutes,
      input.notificationId,
      input.status ?? 'scheduled',
      timestamp,
      timestamp,
    );
  });

  return id;
}

export async function cancelRemindersForTask(taskId: string, status: Reminder['status'] = 'cancelled') {
  const db = await getDatabase();
  const timestamp = nowIso();
  await db.runAsync(
    `UPDATE reminders
     SET active = 0, status = ?, deleted_at = COALESCE(deleted_at, ?), updated_at = ?
     WHERE task_id = ? AND active = 1 AND deleted_at IS NULL`,
    status,
    timestamp,
    timestamp,
    taskId,
  );
}
