import { replaceWithBackupData } from '@/core/data/repositories/backup-repository';
import { validateBackupJson } from './backup-validator';

export async function importBackupFromJson(json: string) {
  const validation = validateBackupJson(json);
  if (!validation.ok) return validation;

  await replaceWithBackupData(validation.backup);
  return validation;
}
