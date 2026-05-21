import { Ionicons } from '@expo/vector-icons';
import React, { PropsWithChildren } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleProp, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '@/core/state/app-store';

export function Screen({ children }: PropsWithChildren) {
  const { activeTheme } = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: activeTheme.colors.background }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: Math.max(insets.top + 18, 50),
          paddingBottom: insets.bottom + 132,
        },
      ]}
      showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  );
}

export function LoadingScreen() {
  const { activeTheme } = useAppTheme();
  return (
    <View style={[styles.loading, { backgroundColor: activeTheme.colors.background }]}>
      <ActivityIndicator color={activeTheme.colors.primary} />
      <Text style={[styles.muted, { color: activeTheme.colors.mutedText }]}>Preparando seus dados locais...</Text>
    </View>
  );
}

export function Heading({ title, subtitle }: { title: string; subtitle?: string }) {
  const { activeTheme } = useAppTheme();
  return (
    <View style={styles.heading}>
      <Text style={[styles.title, { color: activeTheme.colors.text }]}>{title}</Text>
      {subtitle ? <Text style={[styles.subtitle, { color: activeTheme.colors.mutedText }]}>{subtitle}</Text> : null}
    </View>
  );
}

export function SectionTitle({ children }: PropsWithChildren) {
  const { activeTheme } = useAppTheme();
  return <Text style={[styles.sectionTitle, { color: activeTheme.colors.text }]}>{children}</Text>;
}

export function Card({
  children,
  style,
  accent = true,
}: PropsWithChildren<{ style?: StyleProp<ViewStyle>; accent?: boolean }>) {
  const { activeTheme } = useAppTheme();
  return (
    <View style={[styles.card, { backgroundColor: activeTheme.colors.surface, borderColor: activeTheme.colors.border }, style]}>
      {accent ? <View style={[styles.accent, { backgroundColor: activeTheme.colors.primary }]} /> : null}
      <View style={styles.cardContent}>{children}</View>
    </View>
  );
}

export function BodyText({ children, muted = false }: PropsWithChildren<{ muted?: boolean }>) {
  const { activeTheme } = useAppTheme();
  return <Text style={[styles.body, { color: muted ? activeTheme.colors.mutedText : activeTheme.colors.text }]}>{children}</Text>;
}

export function ActionButton({
  title,
  icon,
  onPress,
  variant = 'primary',
}: {
  title: string;
  icon?: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
}) {
  const { activeTheme } = useAppTheme();
  const colors = {
    primary: { background: activeTheme.colors.primary, text: activeTheme.colors.primaryText },
    secondary: { background: activeTheme.colors.surfaceAlt, text: activeTheme.colors.text },
    danger: { background: activeTheme.colors.danger, text: '#FFFFFF' },
  }[variant];

  return (
    <Pressable accessibilityRole="button" hitSlop={8} onPress={onPress} style={[styles.button, { backgroundColor: colors.background }]}>
      {icon ? <Ionicons name={icon} size={18} color={colors.text} /> : null}
      <Text style={[styles.buttonText, { color: colors.text }]}>{title}</Text>
    </Pressable>
  );
}

export function LiueBubble({ message, state = 'idle' }: { message: string; state?: 'idle' | 'happy' | 'warning' | 'focus' | 'thinking' | 'sleeping' | 'celebrating' | 'confused' }) {
  const { activeTheme } = useAppTheme();
  return (
    <View style={styles.liueRow}>
      <View style={[styles.liueAvatar, { backgroundColor: activeTheme.colors.purple }]}>
        <Image source={soluImages[state]} style={styles.liueImage} resizeMode="cover" />
        <Text style={styles.liueFallback}>SO</Text>
      </View>
      <View style={[styles.liueBubble, { backgroundColor: activeTheme.colors.surface, borderColor: activeTheme.colors.border }]}>
        <BodyText>{message}</BodyText>
      </View>
    </View>
  );
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
}) {
  const { activeTheme } = useAppTheme();
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: activeTheme.colors.mutedText }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={activeTheme.colors.mutedText}
        style={[
          styles.input,
          {
            color: activeTheme.colors.text,
            backgroundColor: activeTheme.colors.surface,
            borderColor: activeTheme.colors.border,
          },
        ]}
      />
    </View>
  );
}

export function Pill({ children }: PropsWithChildren) {
  const { activeTheme } = useAppTheme();
  return <Text style={[styles.pill, { color: activeTheme.colors.text, backgroundColor: activeTheme.colors.surfaceAlt }]}>{children}</Text>;
}

export function ChoicePill({ children, selected, onPress }: PropsWithChildren<{ selected?: boolean; onPress: () => void }>) {
  const { activeTheme } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: Boolean(selected) }}
      hitSlop={6}
      onPress={onPress}
      style={[
        styles.choicePill,
        {
          backgroundColor: selected ? activeTheme.colors.primary : activeTheme.colors.surfaceAlt,
          borderColor: selected ? activeTheme.colors.primary : activeTheme.colors.border,
        },
      ]}>
      <Text style={[styles.choicePillText, { color: selected ? activeTheme.colors.primaryText : activeTheme.colors.text }]}>{children}</Text>
    </Pressable>
  );
}

const soluImages = {
  idle: require('../../assets/avatars/liues/solu/idle.png'),
  happy: require('../../assets/avatars/liues/solu/happy.png'),
  warning: require('../../assets/avatars/liues/solu/warning.png'),
  focus: require('../../assets/avatars/liues/solu/focus.png'),
  thinking: require('../../assets/avatars/liues/solu/thinking.png'),
  sleeping: require('../../assets/avatars/liues/solu/sleeping.png'),
  celebrating: require('../../assets/avatars/liues/solu/celebrating.png'),
  confused: require('../../assets/avatars/liues/solu/confused.png'),
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 24, gap: 16, minHeight: '100%' },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  heading: { gap: 2 },
  title: { fontSize: 28, lineHeight: 34, fontWeight: '900', letterSpacing: 0 },
  subtitle: { fontSize: 15, lineHeight: 24 },
  sectionTitle: { fontSize: 16, lineHeight: 24, fontWeight: '800' },
  card: { minHeight: 70, borderWidth: 1, borderRadius: 8, padding: 14, overflow: 'hidden' },
  accent: { position: 'absolute', left: 14, top: 14, bottom: 14, width: 6, borderRadius: 3 },
  cardContent: { paddingLeft: 14, gap: 6 },
  body: { fontSize: 15, lineHeight: 22 },
  muted: { fontSize: 14 },
  button: { minHeight: 52, borderRadius: 8, paddingHorizontal: 18, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  buttonText: { fontSize: 15, fontWeight: '700' },
  field: { gap: 6 },
  label: { fontSize: 15, lineHeight: 24, fontWeight: '800' },
  input: { minHeight: 58, borderWidth: 1, borderRadius: 8, paddingHorizontal: 16, fontSize: 15 },
  pill: { alignSelf: 'flex-start', overflow: 'hidden', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6, fontSize: 12, fontWeight: '700' },
  liueRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  liueAvatar: { width: 56, height: 56, borderRadius: 8, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  liueImage: { position: 'absolute', width: '100%', height: '100%' },
  liueFallback: { color: '#FFFFFF', fontSize: 18, fontWeight: '900' },
  liueBubble: { flex: 1, minHeight: 56, borderRadius: 8, borderWidth: 1, justifyContent: 'center', paddingHorizontal: 16 },
  choicePill: { minHeight: 38, borderRadius: 999, borderWidth: 1, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center' },
  choicePillText: { fontSize: 13, fontWeight: '800' },
});
