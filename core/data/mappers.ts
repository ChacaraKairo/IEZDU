import { ListSummary, Task, TaskList, TaskWithList } from '@/core/domain/types';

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
  description: string;
  note: string | null;
  completed: number;
  completed_at: string | null;
  specific_date: string | null;
  priority: Task['priority'];
  estimated_minutes: number | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type TaskWithListRow = TaskRow & {
  list_title: string;
  list_default_date: string | null;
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
    description: row.description,
    note: row.note,
    completed: row.completed === 1,
    completedAt: row.completed_at,
    specificDate: row.specific_date,
    priority: row.priority,
    estimatedMinutes: row.estimated_minutes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    deletedAt: row.deleted_at,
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
  };
}
