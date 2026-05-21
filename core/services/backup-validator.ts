import { backupTables, IEZDUBackup } from '@/core/data/repositories/backup-repository';

export type BackupValidationResult =
  | { ok: true; backup: IEZDUBackup }
  | { ok: false; message: string };

export function validateBackupJson(json: string): BackupValidationResult {
  let parsed: unknown;

  try {
    parsed = JSON.parse(json);
  } catch {
    return { ok: false, message: 'O arquivo selecionado nao e um JSON valido.' };
  }

  if (!isRecord(parsed)) return { ok: false, message: 'O backup precisa ser um objeto JSON.' };
  if (parsed.app !== 'IEZDU') return { ok: false, message: 'Este arquivo nao parece ser um backup do IEZDU.' };
  if (parsed.backupVersion !== 1) return { ok: false, message: 'Versao de backup nao suportada.' };
  if (typeof parsed.exportedAt !== 'string') return { ok: false, message: 'O backup nao informa a data de exportacao.' };
  if (!isRecord(parsed.data)) return { ok: false, message: 'O backup nao possui dados restauraveis.' };

  for (const table of backupTables) {
    if (table === 'task_relations' && parsed.data[table] === undefined) {
      parsed.data[table] = [];
    }

    if (!Array.isArray(parsed.data[table])) {
      return { ok: false, message: `O backup esta incompleto: tabela ${table}.` };
    }
  }

  return { ok: true, backup: parsed as IEZDUBackup };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
