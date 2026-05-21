import * as SQLite from 'expo-sqlite';

let databasePromise: Promise<SQLite.SQLiteDatabase> | null = null;

const migrations = [
  {
    version: 1,
    name: 'base_schema',
    sql: `
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        applied_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS lists (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        default_date TEXT,
        color TEXT,
        icon TEXT,
        archived_at TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        deleted_at TEXT
      );

      CREATE TABLE IF NOT EXISTS task_groups (
        id TEXT PRIMARY KEY,
        list_id TEXT NOT NULL,
        title TEXT NOT NULL,
        source_task_id TEXT,
        created_by TEXT NOT NULL DEFAULT 'breakdown',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        deleted_at TEXT,
        FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE,
        FOREIGN KEY (source_task_id) REFERENCES tasks(id) ON DELETE SET NULL
      );

      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY,
        list_id TEXT NOT NULL,
        group_id TEXT,
        description TEXT NOT NULL,
        note TEXT,
        completed INTEGER NOT NULL DEFAULT 0,
        completed_at TEXT,
        specific_date TEXT,
        priority TEXT,
        estimated_minutes INTEGER,
        manual_order INTEGER,
        is_recurring_instance INTEGER NOT NULL DEFAULT 0,
        recurrence_instance_date TEXT,
        archived_at TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        deleted_at TEXT,
        FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE,
        FOREIGN KEY (group_id) REFERENCES task_groups(id) ON DELETE SET NULL
      );

      CREATE TABLE IF NOT EXISTS tags (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        color TEXT,
        archived_at TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        deleted_at TEXT
      );

      CREATE TABLE IF NOT EXISTS list_tags (
        list_id TEXT NOT NULL,
        tag_id TEXT NOT NULL,
        created_at TEXT NOT NULL,
        PRIMARY KEY (list_id, tag_id),
        FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE,
        FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS recurrence_rules (
        id TEXT PRIMARY KEY,
        task_id TEXT NOT NULL,
        frequency TEXT NOT NULL,
        interval_value INTEGER NOT NULL DEFAULT 1,
        start_date TEXT NOT NULL,
        next_occurrence_at TEXT NOT NULL,
        time_of_day TEXT,
        active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        deleted_at TEXT,
        FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS reminders (
        id TEXT PRIMARY KEY,
        task_id TEXT NOT NULL,
        remind_at TEXT NOT NULL,
        notification_id TEXT,
        active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        deleted_at TEXT,
        FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS theme_packs (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        version INTEGER NOT NULL,
        source TEXT NOT NULL,
        theme_json TEXT NOT NULL,
        installed_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        deleted_at TEXT
      );

      CREATE TABLE IF NOT EXISTS avatar_packs (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        version INTEGER NOT NULL,
        source TEXT NOT NULL,
        manifest_json TEXT NOT NULL,
        installed_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        deleted_at TEXT
      );

      CREATE TABLE IF NOT EXISTS analytics_events_queue (
        id TEXT PRIMARY KEY,
        event_name TEXT NOT NULL,
        payload_json TEXT,
        status TEXT NOT NULL DEFAULT 'pending',
        attempts INTEGER NOT NULL DEFAULT 0,
        last_error TEXT,
        created_at TEXT NOT NULL,
        sent_at TEXT
      );

      CREATE INDEX IF NOT EXISTS idx_lists_deleted_at ON lists(deleted_at);
      CREATE INDEX IF NOT EXISTS idx_tasks_list_id ON tasks(list_id);
      CREATE INDEX IF NOT EXISTS idx_tasks_completed ON tasks(completed);
      CREATE INDEX IF NOT EXISTS idx_tasks_specific_date ON tasks(specific_date);
      CREATE INDEX IF NOT EXISTS idx_tasks_deleted_at ON tasks(deleted_at);
      CREATE INDEX IF NOT EXISTS idx_task_groups_list_id ON task_groups(list_id);
      CREATE INDEX IF NOT EXISTS idx_analytics_events_status ON analytics_events_queue(status);
    `,
  },
  {
    version: 2,
    name: 'missing_indexes',
    sql: `
      CREATE INDEX IF NOT EXISTS idx_tasks_group_id ON tasks(group_id);
      CREATE INDEX IF NOT EXISTS idx_task_groups_deleted_at ON task_groups(deleted_at);
      CREATE INDEX IF NOT EXISTS idx_recurrence_rules_task_id ON recurrence_rules(task_id);
      CREATE INDEX IF NOT EXISTS idx_recurrence_rules_next_occurrence_at ON recurrence_rules(next_occurrence_at);
      CREATE INDEX IF NOT EXISTS idx_recurrence_rules_active ON recurrence_rules(active);
      CREATE INDEX IF NOT EXISTS idx_reminders_task_id ON reminders(task_id);
      CREATE INDEX IF NOT EXISTS idx_reminders_remind_at ON reminders(remind_at);
      CREATE INDEX IF NOT EXISTS idx_reminders_active ON reminders(active);
      CREATE INDEX IF NOT EXISTS idx_list_tags_tag_id ON list_tags(tag_id);
      CREATE INDEX IF NOT EXISTS idx_tags_deleted_at ON tags(deleted_at);
      CREATE INDEX IF NOT EXISTS idx_tags_name ON tags(name);
    `,
  },
  {
    version: 3,
    name: 'task_time_and_reminder_metadata',
    sql: `
      ALTER TABLE tasks ADD COLUMN specific_time TEXT;
      ALTER TABLE reminders ADD COLUMN advance_minutes INTEGER NOT NULL DEFAULT 0;
      ALTER TABLE reminders ADD COLUMN status TEXT NOT NULL DEFAULT 'scheduled';
      CREATE INDEX IF NOT EXISTS idx_tasks_specific_time ON tasks(specific_time);
      CREATE INDEX IF NOT EXISTS idx_reminders_status ON reminders(status);
    `,
  },
  {
    version: 4,
    name: 'task_relationship_model',
    sql: `
      ALTER TABLE tasks ADD COLUMN parent_task_id TEXT;
      ALTER TABLE tasks ADD COLUMN task_type TEXT NOT NULL DEFAULT 'task';
      ALTER TABLE tasks ADD COLUMN status TEXT NOT NULL DEFAULT 'pending';
      ALTER TABLE tasks ADD COLUMN blocked_reason TEXT;
      ALTER TABLE tasks ADD COLUMN recurrence_template_id TEXT;

      UPDATE tasks
      SET status = CASE WHEN completed = 1 THEN 'completed' ELSE 'pending' END
      WHERE status IS NULL OR status = 'pending';

      CREATE TABLE IF NOT EXISTS task_relations (
        id TEXT PRIMARY KEY,
        source_task_id TEXT NOT NULL,
        target_task_id TEXT NOT NULL,
        relation_type TEXT NOT NULL,
        created_at TEXT NOT NULL,
        deleted_at TEXT,
        FOREIGN KEY (source_task_id) REFERENCES tasks(id) ON DELETE CASCADE,
        FOREIGN KEY (target_task_id) REFERENCES tasks(id) ON DELETE CASCADE
      );

      CREATE INDEX IF NOT EXISTS idx_tasks_parent_task_id ON tasks(parent_task_id);
      CREATE INDEX IF NOT EXISTS idx_tasks_task_type ON tasks(task_type);
      CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
      CREATE INDEX IF NOT EXISTS idx_tasks_recurrence_template_id ON tasks(recurrence_template_id);
      CREATE INDEX IF NOT EXISTS idx_task_relations_source ON task_relations(source_task_id);
      CREATE INDEX IF NOT EXISTS idx_task_relations_target ON task_relations(target_task_id);
      CREATE INDEX IF NOT EXISTS idx_task_relations_type ON task_relations(relation_type);
    `,
  },
];

export async function getDatabase() {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync('iezdu.db').then(async (db) => {
      await db.execAsync('PRAGMA foreign_keys = ON;');
      await runMigrations(db);
      return db;
    });
  }

  return databasePromise;
}

async function runMigrations(db: SQLite.SQLiteDatabase) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      applied_at TEXT NOT NULL
    );
  `);

  for (const migration of migrations) {
    const applied = await db.getFirstAsync<{ version: number }>(
      'SELECT version FROM schema_migrations WHERE version = ?',
      migration.version,
    );

    if (!applied) {
      await db.withTransactionAsync(async () => {
        await db.execAsync(migration.sql);
        await db.runAsync(
          'INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)',
          migration.version,
          migration.name,
          new Date().toISOString(),
        );
      });
    }
  }
}
