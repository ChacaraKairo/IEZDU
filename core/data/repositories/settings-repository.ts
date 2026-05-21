import { AppSettings } from '@/core/domain/types';
import { avatars, themes } from '@/core/domain/theme';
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
  language: 'pt-BR',
  showTaskContentInNotifications: false,
  defaultReminderAdvanceMinutes: 10,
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
  language: 'language',
  showTaskContentInNotifications: 'show_task_content_in_notifications',
  defaultReminderAdvanceMinutes: 'default_reminder_advance_minutes',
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
    activeThemeId: readThemeId(values.get(keyMap.activeThemeId)),
    activeAvatarId: readAvatarId(values.get(keyMap.activeAvatarId)),
    avatarEnabled: values.get(keyMap.avatarEnabled) !== 'false',
    defaultViewMode: (values.get(keyMap.defaultViewMode) as AppSettings['defaultViewMode']) ?? defaults.defaultViewMode,
    language: readLanguage(values.get(keyMap.language)),
    showTaskContentInNotifications: values.get(keyMap.showTaskContentInNotifications) === 'true',
    defaultReminderAdvanceMinutes: readReminderAdvance(values.get(keyMap.defaultReminderAdvanceMinutes)),
    lastBackupAt: values.get(keyMap.lastBackupAt) ?? null,
    lastImportAt: values.get(keyMap.lastImportAt) ?? null,
  };
}

export async function setSetting(key: keyof AppSettings, value: string | boolean | null) {
  const db = await getDatabase();

  if (value === null) {
    await db.runAsync('DELETE FROM settings WHERE key = ?', keyMap[key]);
    return;
  }

  await db.runAsync(
    `INSERT INTO settings (key, value, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
    keyMap[key],
    String(value),
    nowIso(),
  );
}

export async function resetSettings() {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM settings');
}

function readThemeId(value: string | undefined): AppSettings['activeThemeId'] {
  return themes.some((theme) => theme.id === value) ? (value as AppSettings['activeThemeId']) : defaults.activeThemeId;
}

function readAvatarId(value: string | undefined): AppSettings['activeAvatarId'] {
  return avatars.some((avatar) => avatar.id === value) ? (value as AppSettings['activeAvatarId']) : defaults.activeAvatarId;
}

function readLanguage(value: string | undefined): AppSettings['language'] {
  return value === 'en' || value === 'es' || value === 'pt-BR' ? value : defaults.language;
}

function readReminderAdvance(value: string | undefined): number {
  if (!value) return defaults.defaultReminderAdvanceMinutes;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : defaults.defaultReminderAdvanceMinutes;
}
