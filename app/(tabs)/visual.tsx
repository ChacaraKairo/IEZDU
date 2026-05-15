import React from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { BodyText, Card, Heading, LoadingScreen, Pill, Screen } from '@/core/components/ui';
import { avatars, themes } from '@/core/domain/theme';
import { useAppStore } from '@/core/state/app-store';

export default function VisualScreen() {
  const { loading, settings, updateSetting } = useAppStore();

  if (loading) return <LoadingScreen />;

  return (
    <Screen>
      <Heading title="Personalizar" subtitle="Temas, avatar e modo de visualização ficam salvos localmente." />

      <View style={styles.section}>
        <Heading title="Temas" />
        {themes.map((theme) => (
          <Pressable key={theme.id} onPress={() => updateSetting('activeThemeId', theme.id)}>
            <Card>
              <BodyText>{theme.name}</BodyText>
              <Pill>{settings.activeThemeId === theme.id ? 'Ativo' : 'Tocar para aplicar'}</Pill>
            </Card>
          </Pressable>
        ))}
      </View>

      <Card>
        <View style={styles.switchRow}>
          <View>
            <BodyText>Avatar companion</BodyText>
            <BodyText muted>Mensagens contextuais em Hoje e Foco.</BodyText>
          </View>
          <Switch value={settings.avatarEnabled} onValueChange={(value) => updateSetting('avatarEnabled', value)} />
        </View>
      </Card>

      <View style={styles.section}>
        <Heading title="Avatar" />
        {avatars.map((avatar) => (
          <Pressable key={avatar.id} onPress={() => updateSetting('activeAvatarId', avatar.id)}>
            <Card>
              <BodyText>{avatar.symbol} {avatar.name}</BodyText>
              <BodyText muted>{avatar.tone}</BodyText>
              <Pill>{settings.activeAvatarId === avatar.id ? 'Ativo' : 'Tocar para escolher'}</Pill>
            </Card>
          </Pressable>
        ))}
      </View>

      <View style={styles.section}>
        <Heading title="Visualização" />
        <View style={styles.row}>
          <Pressable onPress={() => updateSetting('defaultViewMode', 'list')}><Pill>{settings.defaultViewMode === 'list' ? '✓ Lista' : 'Lista'}</Pill></Pressable>
          <Pressable onPress={() => updateSetting('defaultViewMode', 'compact')}><Pill>{settings.defaultViewMode === 'compact' ? '✓ Compacta' : 'Compacta'}</Pill></Pressable>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
