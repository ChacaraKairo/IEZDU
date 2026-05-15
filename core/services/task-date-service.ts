import { TaskWithList } from '@/core/domain/types';
import { isPast, isToday } from '@/core/utils/date';

export function splitTasksByDate(tasks: TaskWithList[]) {
  const openTasks = tasks.filter((task) => !task.completed);

  return {
    overdue: openTasks.filter((task) => isPast(task.effectiveDate)),
    today: openTasks.filter((task) => isToday(task.effectiveDate)),
    noDate: openTasks.filter((task) => !task.effectiveDate),
    completed: tasks.filter((task) => task.completed),
  };
}
