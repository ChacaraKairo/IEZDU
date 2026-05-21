import { getDatabase } from '@/core/data/database';
import { getSettings } from '@/core/data/repositories/settings-repository';
import { createId } from '@/core/utils/id';
import { nowIso } from '@/core/utils/date';

type AnalyticsPayload = Record<string, string | number | boolean | null | undefined>;

const blockedPayloadKeys = new Set([
  'description',
  'taskDescription',
  'title',
  'listTitle',
  'listName',
  'tagName',
  'note',
  'content',
  'text',
  'backupContent',
  'fileContent',
  'userInput',
]);

const allowedEvents = new Set([
  'app_opened',
  'list_created',
  'list_updated',
  'list_deleted',
  'task_created',
  'task_updated',
  'task_completed',
  'task_deleted',
  'focus_view_opened',
  'priority_queue_generated',
  'recommended_task_completed',
  'recommended_task_skipped',
  'task_breakdown_suggested',
  'task_breakdown_accepted',
  'task_breakdown_dismissed',
  'backup_exported',
  'backup_imported',
  'backup_export_failed',
  'backup_import_failed',
  'theme_selected',
  'avatar_selected',
  'error_occurred',
]);

export async function track(eventName: string, payload?: AnalyticsPayload) {
  const settings = await getSettings();
  if (!settings.analyticsEnabled || !allowedEvents.has(eventName)) return;

  const sanitizedPayload = sanitizePayload(payload);
  const db = await getDatabase();

  await db.runAsync(
    `INSERT INTO analytics_events_queue (id, event_name, payload_json, status, attempts, created_at)
     VALUES (?, ?, ?, 'pending', 0, ?)`,
    createId('event'),
    eventName,
    sanitizedPayload ? JSON.stringify(sanitizedPayload) : null,
    nowIso(),
  );
}

export function sanitizePayload(payload?: AnalyticsPayload) {
  if (!payload) return null;

  const sanitized: Record<string, string | number | boolean | null> = {};

  for (const [key, value] of Object.entries(payload)) {
    if (blockedPayloadKeys.has(key) || value === undefined) continue;
    sanitized[key] = value;
  }

  return Object.keys(sanitized).length ? sanitized : null;
}
