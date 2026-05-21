export type Priority = 'low' | 'medium' | 'high';
export type ViewMode = 'list' | 'compact';
export type ThemeId = 'light' | 'dark' | 'forest' | 'minimal';
export type AvatarId = 'guide' | 'spark' | 'calm' | 'solu';
export type Language = 'pt-BR' | 'en' | 'es';
export type ReminderStatus = 'scheduled' | 'cancelled' | 'delivered' | 'permission_denied';
export type TaskType = 'task' | 'subtask' | 'milestone' | 'routine_template' | 'routine_instance';
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'blocked' | 'archived';
export type TaskRelationType = 'depends_on' | 'blocks' | 'related_to' | 'generated_from';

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
  parentTaskId: string | null;
  description: string;
  note: string | null;
  completed: boolean;
  completedAt: string | null;
  specificDate: string | null;
  specificTime: string | null;
  priority: Priority | null;
  estimatedMinutes: number | null;
  taskType: TaskType;
  status: TaskStatus;
  blockedReason: string | null;
  recurrenceTemplateId: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type TaskWithList = Task & {
  listTitle: string;
  listDefaultDate: string | null;
  effectiveDate: string | null;
  dateSource: 'task' | 'list' | 'none';
  openSubtaskCount: number;
  completedSubtaskCount: number;
  blockingCount: number;
};

export type TaskRelation = {
  id: string;
  sourceTaskId: string;
  targetTaskId: string;
  relationType: TaskRelationType;
  createdAt: string;
  deletedAt: string | null;
};

export type Reminder = {
  id: string;
  taskId: string;
  remindAt: string;
  advanceMinutes: number;
  notificationId: string | null;
  status: ReminderStatus;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type ReminderWithTask = Reminder & {
  taskDescription: string;
  taskDate: string | null;
  taskTime: string | null;
  listTitle: string;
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
  language: Language;
  showTaskContentInNotifications: boolean;
  defaultReminderAdvanceMinutes: number;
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
  template: string;
  score: number;
};
