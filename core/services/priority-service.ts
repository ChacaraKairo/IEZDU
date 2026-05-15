import { PriorityResult, TaskWithList } from '@/core/domain/types';
import { isFuture, isPast, isToday } from '@/core/utils/date';

const priorityScore = {
  high: 40,
  medium: 24,
  low: 12,
};

export function calculatePriorityQueue(tasks: TaskWithList[], skippedIds: string[] = []): PriorityResult[] {
  return tasks
    .filter((task) => !task.completed)
    .map((task) => scoreTask(task, skippedIds.includes(task.id)))
    .sort((a, b) => b.score - a.score);
}

function scoreTask(task: TaskWithList, skipped: boolean): PriorityResult {
  const reasons: string[] = [];
  let score = 0;

  if (isPast(task.effectiveDate)) {
    score += 60;
    reasons.push('está atrasada');
  } else if (isToday(task.effectiveDate)) {
    score += 45;
    reasons.push('é para hoje');
  } else if (isFuture(task.effectiveDate)) {
    score += 10;
    reasons.push('tem data futura');
  } else {
    score += 8;
    reasons.push('ainda não tem data');
  }

  if (task.priority) {
    score += priorityScore[task.priority];
    reasons.push(`prioridade ${priorityLabel(task.priority)}`);
  }

  if (task.estimatedMinutes && task.estimatedMinutes <= 15) {
    score += 12;
    reasons.push('é rápida de concluir');
  } else if (task.estimatedMinutes && task.estimatedMinutes >= 60) {
    score += 4;
    reasons.push('precisa de mais tempo');
  }

  const ageInDays = Math.max(0, (Date.now() - new Date(task.createdAt).getTime()) / 86400000);
  if (ageInDays >= 3) {
    score += Math.min(18, Math.floor(ageInDays));
    reasons.push('está parada há alguns dias');
  }

  if (skipped) {
    score -= 80;
    reasons.push('pulada nesta sessão');
  }

  return { task, score, reasons };
}

function priorityLabel(priority: TaskWithList['priority']) {
  if (priority === 'high') return 'alta';
  if (priority === 'medium') return 'média';
  return 'baixa';
}
