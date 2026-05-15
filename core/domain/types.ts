export type Priority = 'low' | 'medium' | 'high';
export type ViewMode = 'list' | 'compact';
export type ThemeId = 'light' | 'dark' | 'forest';
export type AvatarId = 'guide' | 'spark' | 'calm';

export type TaskList = {
  id: string;
  title: string;
  defaultDate: string | null;
  color: string | null;
  icon: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type Task = {
  id: string;
  listId: string;
  groupId: string | null;
  description: string;
  note: string | null;
  completed: boolean;
  completedAt: string | null;
  specificDate: string | null;
  priority: Priority | null;
  estimatedMinutes: number | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type TaskWithList = Task & {
  listTitle: string;
  listDefaultDate: string | null;
  effectiveDate: string | null;
  dateSource: 'task' | 'list' | 'none';
};

export type ListSummary = TaskList & {
  totalTasks: number;
  completedTasks: number;
};

export type TaskGroup = {
  id: string;
  listId: string;
  title: string;
  sourceTaskId: string | null;
  createdBy: 'breakdown' | 'manual' | 'system';
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type AppSettings = {
  onboardingCompleted: boolean;
  analyticsEnabled: boolean;
  notificationsEnabled: boolean;
  activeThemeId: ThemeId;
  activeAvatarId: AvatarId;
  avatarEnabled: boolean;
  defaultViewMode: ViewMode;
  lastBackupAt: string | null;
  lastImportAt: string | null;
};

export type PriorityResult = {
  task: TaskWithList;
  score: number;
  reasons: string[];
};

export type BreakdownSuggestion = {
  shouldSuggest: boolean;
  reason: string | null;
  items: string[];
};
