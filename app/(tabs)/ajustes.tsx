import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import { Link, useRouter } from 'expo-router';
import * as Sharing from 'expo-sharing';
import React, { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, View } from 'react-native';

import { ActionButton, BodyText, Card, ChoicePill, Heading, LoadingScreen, Screen, SectionTitle } from '@/core/components/ui';
import { exportBackupData } from '@/core/data/repositories/backup-repository';
import { Language, ReminderWithTask } from '@/core/domain/types';
import { themes, avatars } from '@/core/domain/theme';
import { ensureNotificationPermission } from '@/core/notifications/notification-service';
import { track } from '@/core/services/analytics-service';
import { importBackupFromJson } from '@/core/services/backup-service';
import { summarizeBackup } from '@/core/services/backup-summary';
import { validateBackupJson } from '@/core/services/backup-validator';
import { reminderAgenda } from '@/core/services/reminder-service';
import { useAppStore, useI18n } from '@/core/state/app-store';
import { formatDateLabel, formatDateTimeLabel, isToday, isTomorrow } from '@/core/utils/date';

const languages: { id: Language; label: string }[] = [
  { id: 'pt-BR', label: 'Portugues' },
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Espanol' },
];

const reminderDefaults = [
  { label: 'No horario', value: 0 },
  { label: '10 min', value: 10 },
  { label: '30 min', value: 30 },
  { label: '1 hora', value: 60 },
  { label: '1 dia', value: 1440 },
];

export default function SettingsScreen() {
  const { loading, settings, updateSetting, refresh } = useAppStore();
  const t = useI18n();
  const router = useRouter();
  const [permissionLabel, setPermissionLabel] = useState('Nao verificada');
  const [reminders, setReminders] = useState<ReminderWithTask[]>([]);

  useEffect(() => {
    reminderAgenda().then(setReminders).catch(() => setReminders([]));
  }, []);

  if (loading) return <LoadingScreen />;

  async function requestPermission() {
    const permission = await ensureNotificationPermission();
    setPermissionLabel(permission.granted ? 'Permitida' : 'Negada');
    Alert.alert(permission.granted ? 'Notificacoes ativadas' : 'Permissao negada', permission.granted ? 'Agora o IEZDU pode agendar lembretes locais.' : 'Sem permissao do sistema, os lembretes ficam salvos mas nao disparam.');
  }

  async function exportBackup() {
    try {
      const backup = await exportBackupData();
      const file = new File(Paths.document, `iezdu-backup-${Date.now()}.json`);
      file.write(JSON.stringify(backup, null, 2));
      if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(file.uri);
      await track('backup_exported', {
        listCount: backup.data.lists.length,
        taskCount: backup.data.tasks.length,
      });
      await refresh();
      Alert.alert('Backup exportado', 'O arquivo JSON do IEZDU foi gerado com sucesso.');
    } catch {
      await track('backup_export_failed');
      Alert.alert('Backup nao exportado', 'Nao foi possivel gerar o arquivo de backup. Tente novamente.');
    }
  }

  async function pickAndImportBackup() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/json',
        copyToCacheDirectory: true,
      });

      if (result.canceled || !result.assets?.[0]) return;

      const file = new File(result.assets[0].uri);
      const json = await file.text();
      const validation = validateBackupJson(json);

      if (!validation.ok) {
        await track('backup_import_failed', { reason: 'validation' });
        Alert.alert('Backup invalido', validation.message);
        return;
      }

      const summary = summarizeBackup(validation.backup);
      Alert.alert(
        'Substituir dados locais?',
        `Este backup possui ${summary.lists} lista(s), ${summary.tasks} tarefa(s), ${summary.tags} tag(s) e ${summary.groups} grupo(s). Lembretes importados nao serao reagendados automaticamente.`,
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Importar',
            style: 'destructive',
            onPress: async () => {
              const imported = await importBackupFromJson(json);
              if (!imported.ok) {
                await track('backup_import_failed', { reason: 'validation' });
                Alert.alert('Backup invalido', imported.message);
                return;
              }
              await track('backup_imported', { listCount: summary.lists, taskCount: summary.tasks });
              await refresh();
              Alert.alert('Backup importado', 'Dados restaurados. Revise a agenda de lembretes para reagendar o que quiser.');
            },
          },
        ],
      );
    } catch {
      await track('backup_import_failed', { reason: 'unexpected' });
      Alert.alert('Backup nao importado', 'Nao foi possivel restaurar o arquivo selecionado.');
    }
  }

  return (
    <Screen>
      <Heading title={t.screens.settingsTitle} subtitle="Tudo que muda comportamento, privacidade, idioma, backup e visual fica aqui." />

      <SettingsSection title="Conta e perfil">
        <BodyText>Perfil local</BodyText>
        <BodyText muted>O MVP funciona offline e sem login obrigatorio.</BodyText>
        <BodyText muted>Conta futura: backup em nuvem e sincronizacao poderao entrar depois.</BodyText>
      </SettingsSection>

      <SettingsSection title="Idioma">
        <View style={styles.wrap}>
          {languages.map((language) => (
            <ChoicePill key={language.id} selected={settings.language === language.id} onPress={() => updateSetting('language', language.id)}>
              {language.label}
            </ChoicePill>
          ))}
        </View>
      </SettingsSection>

      <SettingsSection title="Notificacoes">
        <SettingSwitch label="Ativar lembretes locais" value={settings.notificationsEnabled} onValueChange={(value) => updateSetting('notificationsEnabled', value)} />
        <SettingSwitch label="Mostrar conteudo das tarefas" value={settings.showTaskContentInNotifications} onValueChange={(value) => updateSetting('showTaskContentInNotifications', value)} />
        <BodyText muted>Permissao do sistema: {permissionLabel}. Lembretes agendados: {reminders.length}.</BodyText>
        <ActionButton title="Pedir permissao" icon="notifications-outline" variant="secondary" onPress={requestPermission} />
        <SectionTitle>Antecedencia padrao</SectionTitle>
        <View style={styles.wrap}>
          {reminderDefaults.map((option) => (
            <ChoicePill key={option.value} selected={settings.defaultReminderAdvanceMinutes === option.value} onPress={() => updateSetting('defaultReminderAdvanceMinutes', option.value)}>
              {option.label}
            </ChoicePill>
          ))}
        </View>
      </SettingsSection>

      <SettingsSection title="Agenda de lembretes">
        <ReminderGroup title="Hoje" reminders={reminders.filter((reminder) => isToday(reminder.remindAt))} />
        <ReminderGroup title="Amanha" reminders={reminders.filter((reminder) => isTomorrow(reminder.remindAt))} />
        <ReminderGroup title="Proximos" reminders={reminders.filter((reminder) => !isToday(reminder.remindAt) && !isTomorrow(reminder.remindAt))} />
      </SettingsSection>

      <SettingsSection title="Privacidade">
        <BodyText>Seus dados principais ficam neste dispositivo. Analytics opcional nao coleta conteudo de tarefas, listas ou tags.</BodyText>
        <SettingSwitch label="Analytics opcional" value={settings.analyticsEnabled} onValueChange={(value) => updateSetting('analyticsEnabled', value)} />
        <Link href={'/legal/privacidade' as never}><BodyText>Politica de privacidade</BodyText></Link>
      </SettingsSection>

      <SettingsSection title="Backup">
        <BodyText muted>Ultimo backup: {formatDateLabel(settings.lastBackupAt)}</BodyText>
        <BodyText muted>Ultima importacao: {formatDateLabel(settings.lastImportAt)}</BodyText>
        <ActionButton title="Exportar JSON" icon="download-outline" onPress={exportBackup} />
        <ActionButton title="Importar JSON" icon="cloud-upload-outline" variant="secondary" onPress={pickAndImportBackup} />
      </SettingsSection>

      <SettingsSection title="Visual">
        <BodyText>Tema ativo: {themes.find((theme) => theme.id === settings.activeThemeId)?.name}</BodyText>
        <BodyText muted>Avatar ativo: {settings.avatarEnabled ? avatars.find((avatar) => avatar.id === settings.activeAvatarId)?.name : 'desativado'}</BodyText>
        <ActionButton title="Abrir Loja Visual" icon="color-palette-outline" variant="secondary" onPress={() => router.push('/(tabs)/visual' as never)} />
      </SettingsSection>

      <SettingsSection title="Sobre">
        <BodyText>IEZDU 1.0.0</BodyText>
        <Link href={'/legal/termos' as never}><BodyText>Termos de uso</BodyText></Link>
        <Pressable onPress={() => Alert.alert('Suporte', 'Para o MVP, registre problemas no seu documento de acompanhamento do projeto.')}>
          <BodyText>Suporte</BodyText>
        </Pressable>
      </SettingsSection>
    </Screen>
  );
}

function SettingsSection({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <View style={styles.section}>
      <SectionTitle>{title}</SectionTitle>
      <Card>{children}</Card>
    </View>
  );
}

function SettingSwitch({ label, value, onValueChange }: { label: string; value: boolean; onValueChange: (value: boolean) => void }) {
  return (
    <View style={styles.switchRow}>
      <BodyText>{label}</BodyText>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}

function ReminderGroup({ title, reminders }: { title: string; reminders: ReminderWithTask[] }) {
  if (!reminders.length) return <BodyText muted>{title}: nenhum lembrete.</BodyText>;
  return (
    <View style={styles.reminderGroup}>
      <BodyText>{title}</BodyText>
      {reminders.map((reminder) => (
        <BodyText key={reminder.id} muted>
          {formatDateTimeLabel(reminder.remindAt, new Date(reminder.remindAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }))} - {reminder.taskDescription}
        </BodyText>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  reminderGroup: { gap: 4 },
});
