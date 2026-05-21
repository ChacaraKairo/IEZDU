import { ListSummary, Reminder, ReminderWithTask, Task, TaskList, TaskRelation, TaskRelationType, TaskStatus, TaskType, TaskWithList } from '@/core/domain/types';

type ListRow = {
  id: string;
  title: string;
  default_date: string | null;
  color: string | null;
  icon: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

type TaskRow = {
  id: string;
  list_id: string;
  group_id: string | null;
  parent_task_id: string | null;
  description: string;
  note: string | null;
  completed: number;
  completed_at: string | null;
  specific_date: string | null;
  specific_time: string | null;
  priority: Task['priority'];
  estimated_minutes: number | null;
  task_type: TaskType | null;
  status: TaskStatus | null;
  blocked_reason: string | null;
  recurrence_template_id: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type ReminderRow = {
  id: string;
  task_id: string;
  remind_at: string;
  advance_minutes: number | null;
  notification_id: string | null;
  status: Reminder['status'] | null;
  active: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type ReminderWithTaskRow = ReminderRow & {
  task_description: string;
  task_date: string | null;
  task_time: string | null;
  list_title: string;
};

export type TaskRelationRow = {
  id: string;
  source_task_id: string;
  target_task_id: string;
  relation_type: TaskRelationType;
  created_at: string;
  deleted_at: string | null;
};

export type TaskWithListRow = TaskRow & {
  list_title: string;
  list_default_date: string | null;
  open_subtask_count?: number | null;
  completed_subtask_count?: number | null;
  blocking_count?: number | null;
};

export type ListSummaryRow = ListRow & {
  total_tasks: number;
  completed_tasks: number;
};

export function mapList(row: ListRow): TaskList {
  return {
    id: row.id,
    title: row.title,
    defaultDate: row.default_date,
    color: row.color,
    icon: row.icon,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    deletedAt: row.deleted_at,
  };
}

export function mapListSummary(row: ListSummaryRow): ListSummary {
  return {
    ...mapList(row),
    totalTasks: row.total_tasks,
    completedTasks: row.completed_tasks,
  };
}

export function mapTask(row: TaskRow): Task {
  return {
    id: row.id,
    listId: row.list_id,
    groupId: row.group_id,
    parentTaskId: row.parent_task_id,
    description: row.description,
    note: row.note,
    completed: row.completed === 1,
    completedAt: row.completed_at,
    specificDate: row.specific_date,
    specificTime: row.specific_time,
    priority: row.priority,
    estimatedMinutes: row.estimated_minutes,
    taskType: row.task_type ?? 'task',
    status: row.status ?? (row.completed === 1 ? 'completed' : 'pending'),
    blockedReason: row.blocked_reason,
    recurrenceTemplateId: row.recurrence_template_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    deletedAt: row.deleted_at,
  };
}

export function mapTaskRelation(row: TaskRelationRow): TaskRelation {
  return {
    id: row.id,
    sourceTaskId: row.source_task_id,
    targetTaskId: row.target_task_id,
    relationType: row.relation_type,
    createdAt: row.created_at,
    deletedAt: row.deleted_at,
  };
}

export function mapReminder(row: ReminderRow): Reminder {
  return {
    id: row.id,
    taskId: row.task_id,
    remindAt: row.remind_at,
    advanceMinutes: row.advance_minutes ?? 0,
    notificationId: row.notification_id,
    status: row.status ?? 'scheduled',
    active: row.active === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    deletedAt: row.deleted_at,
  };
}

export function mapReminderWithTask(row: ReminderWithTaskRow): ReminderWithTask {
  return {
    ...mapReminder(row),
    taskDescription: row.task_description,
    taskDate: row.task_date,
    taskTime: row.task_time,
    listTitle: row.list_title,
  };
}

export function mapTaskWithList(row: TaskWithListRow): TaskWithList {
  const task = mapTask(row);
  const effectiveDate = task.specificDate ?? row.list_default_date;

  return {
    ...task,
    listTitle: row.list_title,
    listDefaultDate: row.list_default_date,
    effectiveDate,
    dateSource: task.specificDate ? 'task' : row.list_default_date ? 'list' : 'none',
    openSubtaskCount: row.open_subtask_count ?? 0,
    completedSubtaskCount: row.completed_subtask_count ?? 0,
    blockingCount: row.blocking_count ?? 0,
  };
}
