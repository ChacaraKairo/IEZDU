import { AppSettings } from '@/core/domain/types';
import { nowIso } from '@/core/utils/date';
import { getDatabase } from '../database';

const defaults: AppSettings = {
  onboardingCompleted: false,
  analyticsEnabled: false,
  notificationsEnabled: false,
  activeThemeId: 'light',
  activeAvatarId: 'guide',
  avatarEnabled: true,
  defaultViewMode: 'list',
  lastBackupAt: null,
  lastImportAt: null,
};

const keyMap: Record<keyof AppSettings, string> = {
  onboardingCompleted: 'onboarding_completed',
  analyticsEnabled: 'analytics_enabled',
  notificationsEnabled: 'notifications_enabled',
  activeThemeId: 'active_theme_id',
  activeAvatarId: 'active_avatar_id',
  avatarEnabled: 'avatar_enabled',
  defaultViewMode: 'default_view_mode',
  lastBackupAt: 'last_backup_at',
  lastImportAt: 'last_import_at',
};

export async function getSettings(): Promise<AppSettings> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<{ key: string; value: string }>('SELECT key, value FROM settings');
  const values = new Map(rows.map((row) => [row.key, row.value]));

  return {
    onboardingCompleted: values.get(keyMap.onboardingCompleted) === 'true',
    analyticsEnabled: values.get(keyMap.analyticsEnabled) === 'true',
    notificationsEnabled: values.get(keyMap.notificationsEnabled) === 'true',
    activeThemeId: (values.get(keyMap.activeThemeId) as AppSettings['activeThemeId']) ?? defaults.activeThemeId,
    activeAvatarId: (values.get(keyMap.activeAvatarId) as AppSettings['activeAvatarId']) ?? defaults.activeAvatarId,
    avatarEnabled: values.get(keyMap.avatarEnabled) !== 'false',
    defaultViewMode: (values.get(keyMap.defaultViewMode) as AppSettings['defaultViewMode']) ?? defaults.defaultViewMode,
    lastBackupAt: values.get(keyMap.lastBackupAt) ?? null,
    lastImportAt: values.get(keyMap.lastImportAt) ?? null,
  };
}

export async function setSetting(key: keyof AppSettings, value: string | boolean | null) {
  const db = await getDatabase();

  await db.runAsync(
    `INSERT INTO settings (key, value, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
    keyMap[key],
    value === null ? '' : String(value),
    nowIso(),
  );
}

export async function resetSettings() {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM settings');
}
