import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Link } from 'expo-router';
import React from 'react';
import { Alert, Switch, View } from 'react-native';

import { ActionButton, BodyText, Card, Heading, LoadingScreen, Screen } from '@/core/components/ui';
import { exportBackupData } from '@/core/data/repositories/backup-repository';
import { useAppStore } from '@/core/state/app-store';
import { formatDateLabel } from '@/core/utils/date';

export default function SettingsScreen() {
  const { loading, settings, updateSetting, refresh } = useAppStore();

  if (loading) return <LoadingScreen />;

  async function exportBackup() {
    try {
      const backup = await exportBackupData();
      const file = new File(Paths.document, `iezdu-backup-${Date.now()}.json`);
      file.write(JSON.stringify(backup, null, 2));
      if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(file.uri);
      await refresh();
    } catch {
      Alert.alert('Backup não exportado', 'Não foi possível gerar o arquivo de backup.');
    }
  }

  return (
    <Screen>
      <Heading title="Ajustes" subtitle="Privacidade, backup e preferências do app offline." />

      <Card>
        <Heading title="Backup" />
        <BodyText muted>Último backup: {formatDateLabel(settings.lastBackupAt)}</BodyText>
        <ActionButton title="Exportar JSON" icon="download-outline" onPress={exportBackup} />
        <BodyText muted>A importação validada fica como próximo passo da base de backup.</BodyText>
      </Card>

      <Card>
        <Heading title="Privacidade" />
        <BodyText>Seus dados principais ficam neste dispositivo. Analytics não coleta conteúdo de tarefas, listas ou tags.</BodyText>
        <SettingSwitch label="Analytics opcional" value={settings.analyticsEnabled} onValueChange={(value) => updateSetting('analyticsEnabled', value)} />
      </Card>

      <Card>
        <Heading title="Notificações" />
        <SettingSwitch label="Lembretes locais" value={settings.notificationsEnabled} onValueChange={(value) => updateSetting('notificationsEnabled', value)} />
        <BodyText muted>O agendamento nativo dos lembretes será conectado na próxima fatia.</BodyText>
      </Card>

      <Card>
        <Heading title="Sobre" />
        <Link href={'/legal/privacidade' as never}><BodyText>Política de privacidade</BodyText></Link>
        <Link href={'/legal/termos' as never}><BodyText>Termos de uso</BodyText></Link>
        <BodyText muted>Versão 1.0.0</BodyText>
      </Card>
    </Screen>
  );
}

function SettingSwitch({ label, value, onValueChange }: { label: string; value: boolean; onValueChange: (value: boolean) => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <BodyText>{label}</BodyText>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}
