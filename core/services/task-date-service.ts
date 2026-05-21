import { TaskWithList } from '@/core/domain/types';
import { compareTaskDateTime, isFuture, isPast, isToday, isTomorrow } from '@/core/utils/date';

export function splitTasksByDate(tasks: TaskWithList[]) {
  const openTasks = tasks.filter((task) => !task.completed).sort(compareTaskDateTime);
  const executableTasks = openTasks.filter((task) => task.taskType !== 'routine_template' && !(task.taskType === 'milestone' && task.openSubtaskCount > 0));

  return {
    overdue: executableTasks.filter((task) => isPast(task.effectiveDate) && task.status !== 'blocked'),
    today: executableTasks.filter((task) => isToday(task.effectiveDate) && task.status !== 'blocked'),
    tomorrow: executableTasks.filter((task) => isTomorrow(task.effectiveDate) && task.status !== 'blocked'),
    upcoming: executableTasks.filter((task) => isFuture(task.effectiveDate) && !isTomorrow(task.effectiveDate) && task.status !== 'blocked'),
    noDate: executableTasks.filter((task) => !task.effectiveDate && task.status !== 'blocked'),
    blocked: openTasks.filter((task) => task.status === 'blocked'),
    milestones: openTasks.filter((task) => task.taskType === 'milestone'),
    completed: tasks.filter((task) => task.completed).sort(compareTaskDateTime),
  };
}
