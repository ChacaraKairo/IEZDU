import { createId } from '@/core/utils/id';
import { nowIso } from '@/core/utils/date';
import { getDatabase } from '@/core/data/database';
import { getSettings } from '@/core/data/repositories/settings-repository';

type AnalyticsPayload = Record<string, string | number | boolean | null>;

export async function track(eventName: string, payload?: AnalyticsPayload) {
  const settings = await getSettings();
  if (!settings.analyticsEnabled) return;

  const db = await getDatabase();
  await db.runAsync(
    `INSERT INTO analytics_events_queue (id, event_name, payload_json, status, attempts, created_at)
     VALUES (?, ?, ?, 'pending', 0, ?)`,
    createId('event'),
    eventName,
    payload ? JSON.stringify(payload) : null,
    nowIso(),
  );
}
