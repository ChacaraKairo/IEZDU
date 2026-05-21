import { Priority, PriorityResult, TaskWithList } from '@/core/domain/types';
import { isPast, isToday } from '@/core/utils/date';

const priorityScore: Record<Priority, number> = {
  high: 40,
  medium: 24,
  low: 12,
};

export function calculatePriorityQueue(tasks: TaskWithList[], skippedIds: string[] = []): PriorityResult[] {
  const skipped = new Set(skippedIds);

  return tasks
    .filter((task) => isExecutableForFocus(task) && !skipped.has(task.id))
    .map(scoreTask)
    .sort(comparePriorityResults);
}

function isExecutableForFocus(task: TaskWithList) {
  if (task.completed || task.deletedAt) return false;
  if (task.status === 'blocked' || task.status === 'archived') return false;
  if (task.taskType === 'routine_template') return false;
  if (task.taskType === 'milestone' && task.openSubtaskCount > 0) return false;
  return task.taskType === 'task' || task.taskType === 'subtask' || task.taskType === 'routine_instance' || task.taskType === 'milestone';
}

function scoreTask(task: TaskWithList): PriorityResult {
  const reasons: string[] = [];
  let score = 0;

  if (isPast(task.effectiveDate)) {
    score += 60;
    reasons.push('esta atrasada');
  } else if (isToday(task.effectiveDate)) {
    score += 45;
    reasons.push('e para hoje');
  } else if (task.effectiveDate) {
    score += 10;
    reasons.push('tem data futura');
  } else {
    score += 8;
    reasons.push('ainda nao tem data');
  }

  if (task.priority) {
    score += priorityScore[task.priority];
    reasons.push(`prioridade ${priorityLabel(task.priority)}`);
  }

  if (task.estimatedMinutes && task.estimatedMinutes <= 15) {
    score += 12;
    reasons.push('e rapida de concluir');
  } else if (task.estimatedMinutes && task.estimatedMinutes >= 60) {
    score += 4;
    reasons.push('precisa de mais tempo');
  }

  if (task.blockingCount > 0) {
    score += Math.min(24, task.blockingCount * 6);
    reasons.push(`desbloqueia ${task.blockingCount} tarefa(s)`);
  }

  const ageInDays = Math.max(0, (Date.now() - new Date(task.createdAt).getTime()) / 86400000);
  if (ageInDays >= 3) {
    score += Math.min(18, Math.floor(ageInDays));
    reasons.push('esta parada ha alguns dias');
  }

  return { task, score, reasons };
}

function comparePriorityResults(a: PriorityResult, b: PriorityResult) {
  return (
    b.score - a.score ||
    Number(isPast(b.task.effectiveDate)) - Number(isPast(a.task.effectiveDate)) ||
    Number(isToday(b.task.effectiveDate)) - Number(isToday(a.task.effectiveDate)) ||
    priorityValue(b.task.priority) - priorityValue(a.task.priority) ||
    estimateValue(a.task.estimatedMinutes) - estimateValue(b.task.estimatedMinutes) ||
    new Date(a.task.createdAt).getTime() - new Date(b.task.createdAt).getTime()
  );
}

function priorityValue(priority: Priority | null) {
  if (priority === 'high') return 3;
  if (priority === 'medium') return 2;
  if (priority === 'low') return 1;
  return 0;
}

function estimateValue(value: number | null) {
  return value ?? Number.MAX_SAFE_INTEGER;
}

function priorityLabel(priority: Priority) {
  if (priority === 'high') return 'alta';
  if (priority === 'medium') return 'media';
  return 'baixa';
}
