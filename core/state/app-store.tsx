import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import React, { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { ensureDefaultList, listSummaries } from '@/core/data/repositories/list-repository';
import { allTasks } from '@/core/data/repositories/task-repository';
import { getSettings, setSetting } from '@/core/data/repositories/settings-repository';
import { AppSettings, ListSummary, TaskWithList } from '@/core/domain/types';
import { getTheme } from '@/core/domain/theme';
import { getDictionary } from '@/core/i18n';

type AppContextValue = {
  loading: boolean;
  lists: ListSummary[];
  tasks: TaskWithList[];
  settings: AppSettings;
  refresh: () => Promise<void>;
  updateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => Promise<void>;
};

const fallbackSettings: AppSettings = {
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

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: PropsWithChildren) {
  const [loading, setLoading] = useState(true);
  const [lists, setLists] = useState<ListSummary[]>([]);
  const [tasks, setTasks] = useState<TaskWithList[]>([]);
  const [settings, setSettingsState] = useState<AppSettings>(fallbackSettings);

  const refresh = useCallback(async () => {
    await ensureDefaultList();
    const [nextLists, nextTasks, nextSettings] = await Promise.all([listSummaries(), allTasks(), getSettings()]);
    setLists(nextLists);
    setTasks(nextTasks);
    setSettingsState(nextSettings);
    setLoading(false);
  }, []);

  const updateSetting = useCallback(
    async <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
      await setSetting(key, value === null ? null : String(value));
      await refresh();
    },
    [refresh],
  );

  useEffect(() => {
    refresh().catch((error) => {
      console.error(error);
      setLoading(false);
    });
  }, [refresh]);

  const value = useMemo(
    () => ({ loading, lists, tasks, settings, refresh, updateSetting }),
    [loading, lists, tasks, settings, refresh, updateSetting],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useAppStore must be used inside AppProvider');
  return value;
}

export function useAppTheme() {
  const { settings } = useAppStore();
  const activeTheme = getTheme(settings.activeThemeId);
  const baseTheme = activeTheme.id === 'dark' ? DarkTheme : DefaultTheme;

  return {
    activeTheme,
    navigationTheme: {
      ...baseTheme,
      colors: {
        ...baseTheme.colors,
        primary: activeTheme.colors.primary,
        background: activeTheme.colors.background,
        card: activeTheme.colors.surface,
        text: activeTheme.colors.text,
        border: activeTheme.colors.border,
      },
    },
  };
}

export function useI18n() {
  const { settings } = useAppStore();
  return getDictionary(settings.language);
}
