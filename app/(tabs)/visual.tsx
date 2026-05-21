import React, { useState } from 'react';
import { Alert, Image, Modal, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionButton, BodyText, Card, Heading, LiueBubble, LoadingScreen, Screen, SectionTitle } from '@/core/components/ui';
import { ThemeId, AvatarId } from '@/core/domain/types';
import { avatars, themes } from '@/core/domain/theme';
import { track } from '@/core/services/analytics-service';
import { useAppStore, useAppTheme, useI18n } from '@/core/state/app-store';

type VisualItem =
  | { id: ThemeId; kind: 'theme'; name: string; category: string; description: string; locked?: boolean }
  | { id: AvatarId; kind: 'avatar'; name: string; category: string; description: string; locked?: boolean };

const themeItems: VisualItem[] = [
  { id: 'light', kind: 'theme', name: 'Tema Claro', category: 'Tema', description: 'Interface clara, leve e com contraste suave.' },
  { id: 'dark', kind: 'theme', name: 'Tema Escuro', category: 'Tema', description: 'Visual escuro para foco noturno.' },
  { id: 'forest', kind: 'theme', name: 'Tema Floresta', category: 'Tema', description: 'Verdes calmos para rotina e planejamento.' },
  { id: 'minimal', kind: 'theme', name: 'Tema Foco Minimal', category: 'Tema', description: 'Menos cor, mais execucao.' },
];

const avatarItems: VisualItem[] = [
  { id: 'solu', kind: 'avatar', name: 'Pacote Solu', category: 'Liue Dream/Nature', description: 'Acolhedor, leve e encorajador. Inclui estados de foco, alerta e celebracao.' },
  ...avatars.filter((avatar) => avatar.id !== 'solu').map((avatar) => ({
    id: avatar.id,
    kind: 'avatar' as const,
    name: avatar.name,
    category: 'Liue',
    description: avatar.tone,
    locked: true,
  })),
];

export default function VisualScreen() {
  const { loading, settings, updateSetting } = useAppStore();
  const { activeTheme } = useAppTheme();
  const t = useI18n();
  const [selected, setSelected] = useState<VisualItem | null>(null);

  if (loading) return <LoadingScreen />;

  async function applyItem(item: VisualItem) {
    if (item.locked) {
      Alert.alert('Item futuro', 'Este pacote esta no catalogo, mas ainda nao esta disponivel no MVP.');
      return;
    }

    if (item.kind === 'theme') {
      await updateSetting('activeThemeId', item.id);
      await track('theme_selected', { themeId: item.id });
      Alert.alert(t.feedback.themeApplied, `${item.name} esta ativo.`);
    } else {
      await updateSetting('activeAvatarId', item.id);
      await updateSetting('avatarEnabled', true);
      await track('avatar_selected', { avatarId: item.id });
      Alert.alert(t.feedback.avatarApplied, 'Solu agora acompanha Hoje, Foco e estados vazios.');
    }
    setSelected(null);
  }

  return (
    <Screen>
      <Heading title={t.screens.visualTitle} subtitle="Catalogo local de temas, Liues e pacotes. Sem pagamentos ou downloads externos no MVP." />
      <LiueBubble state="happy" message="Escolha um visual e eu aplico na hora. O Solu ja esta pronto para teste." />

      <SectionTitle>Destaques</SectionTitle>
      <CatalogCard item={avatarItems[0]} active={settings.activeAvatarId === avatarItems[0].id && settings.avatarEnabled} onPress={() => setSelected(avatarItems[0])} />

      <SectionTitle>Temas</SectionTitle>
      {themeItems.map((item) => (
        <CatalogCard key={item.id} item={item} active={settings.activeThemeId === item.id} onPress={() => setSelected(item)} />
      ))}

      <SectionTitle>Liues</SectionTitle>
      {avatarItems.map((item) => (
        <CatalogCard key={item.id} item={item} active={settings.activeAvatarId === item.id && settings.avatarEnabled} onPress={() => setSelected(item)} />
      ))}

      <Card>
        <View style={styles.switchRow}>
          <View style={styles.flex}>
            <BodyText>Mostrar avatar companion</BodyText>
            <BodyText muted>Controla mensagens do Solu/Liue em Hoje, Foco e orientacoes.</BodyText>
          </View>
          <Switch value={settings.avatarEnabled} onValueChange={(value) => updateSetting('avatarEnabled', value)} />
        </View>
      </Card>

      <SectionTitle>Instalados</SectionTitle>
      <Card>
        <BodyText>{themes.find((theme) => theme.id === settings.activeThemeId)?.name ?? 'Tema ativo'}</BodyText>
        <BodyText muted>Avatar: {avatars.find((avatar) => avatar.id === settings.activeAvatarId)?.name ?? 'Solu'}</BodyText>
      </Card>

      <ItemModal item={selected} onClose={() => setSelected(null)} onApply={applyItem} activeThemeColor={activeTheme.colors.primary} />
    </Screen>
  );
}

function CatalogCard({ item, active, onPress }: { item: VisualItem; active: boolean; onPress: () => void }) {
  const { activeTheme } = useAppTheme();
  return (
    <Pressable hitSlop={6} onPress={onPress}>
      <Card accent={false} style={styles.catalogCard}>
        <View style={styles.catalogRow}>
          <Preview item={item} />
          <View style={styles.flex}>
            <Text style={[styles.itemName, { color: activeTheme.colors.text }]}>{item.name}</Text>
            <BodyText muted>{item.category}</BodyText>
            <BodyText muted>{item.description}</BodyText>
            <Text style={[styles.status, { color: active ? activeTheme.colors.success : item.locked ? activeTheme.colors.warning : activeTheme.colors.primary }]}>
              {active ? 'Ativo' : item.locked ? 'Bloqueado futuro' : 'Toque para ver detalhes'}
            </Text>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

function Preview({ item }: { item: VisualItem }) {
  const { activeTheme } = useAppTheme();
  if (item.kind === 'avatar') {
    return (
      <View style={[styles.preview, { backgroundColor: activeTheme.colors.purple }]}>
        <Image source={require('../../assets/avatars/liues/solu/idle.png')} style={styles.previewImage} resizeMode="cover" />
      </View>
    );
  }

  const theme = themes.find((entry) => entry.id === item.id) ?? themes[0];
  return (
    <View style={[styles.preview, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}>
      <View style={[styles.previewBar, { backgroundColor: theme.colors.primary }]} />
      <View style={[styles.previewLine, { backgroundColor: theme.colors.surface }]} />
      <View style={[styles.previewLineSmall, { backgroundColor: theme.colors.surfaceAlt }]} />
    </View>
  );
}

function ItemModal({ item, onClose, onApply, activeThemeColor }: { item: VisualItem | null; onClose: () => void; onApply: (item: VisualItem) => void; activeThemeColor: string }) {
  const insets = useSafeAreaInsets();
  if (!item) return null;

  return (
    <Modal visible animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={[styles.detail, { paddingTop: Math.max(insets.top + 18, 34), paddingBottom: insets.bottom + 18 }]}>
        <Heading title={item.name} subtitle={item.category} />
        <Preview item={item} />
        <Card>
          <BodyText>{item.description}</BodyText>
          <BodyText muted>{item.kind === 'theme' ? 'Inclui cores, superficies e estados de interface.' : 'Inclui avatar e estados: idle, happy, warning, focus, thinking, sleeping, celebrating e confused.'}</BodyText>
        </Card>
        <View style={styles.detailActions}>
          <ActionButton title="Fechar" variant="secondary" onPress={onClose} />
          <ActionButton title={item.locked ? 'Ver futuro' : 'Aplicar'} icon="checkmark-outline" onPress={() => onApply(item)} />
        </View>
        <View style={[styles.detailAccent, { backgroundColor: activeThemeColor }]} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  catalogCard: { minHeight: 126 },
  catalogRow: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  flex: { flex: 1, gap: 4 },
  itemName: { fontSize: 18, lineHeight: 24, fontWeight: '900' },
  status: { fontSize: 13, fontWeight: '900', marginTop: 4 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  preview: { width: 86, height: 86, borderRadius: 8, borderWidth: 1, overflow: 'hidden', padding: 10, justifyContent: 'center' },
  previewImage: { width: '100%', height: '100%' },
  previewBar: { height: 18, borderRadius: 5, marginBottom: 10 },
  previewLine: { height: 20, borderRadius: 5, marginBottom: 8 },
  previewLineSmall: { width: '70%', height: 14, borderRadius: 5 },
  detail: { flex: 1, paddingHorizontal: 24, gap: 16 },
  detailActions: { marginTop: 'auto', flexDirection: 'row', gap: 10 },
  detailAccent: { height: 4, borderRadius: 2 },
});
