import { Ionicons } from '@expo/vector-icons';
import React, { PropsWithChildren } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';

import { useAppTheme } from '@/core/state/app-store';

export function Screen({ children }: PropsWithChildren) {
  const { activeTheme } = useAppTheme();
  return (
    <ScrollView style={[styles.screen, { backgroundColor: activeTheme.colors.background }]} contentContainerStyle={styles.content}>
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

export function Card({ children, style }: PropsWithChildren<{ style?: ViewStyle }>) {
  const { activeTheme } = useAppTheme();
  return <View style={[styles.card, { backgroundColor: activeTheme.colors.surface, borderColor: activeTheme.colors.border }, style]}>{children}</View>;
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
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.button, { backgroundColor: colors.background }]}>
      {icon ? <Ionicons name={icon} size={18} color={colors.text} /> : null}
      <Text style={[styles.buttonText, { color: colors.text }]}>{title}</Text>
    </Pressable>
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

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, paddingBottom: 36, gap: 16 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  heading: { gap: 4 },
  title: { fontSize: 30, fontWeight: '800' },
  subtitle: { fontSize: 15, lineHeight: 21 },
  card: { borderWidth: 1, borderRadius: 8, padding: 16, gap: 10 },
  body: { fontSize: 15, lineHeight: 21 },
  muted: { fontSize: 14 },
  button: { minHeight: 46, borderRadius: 8, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  buttonText: { fontSize: 15, fontWeight: '700' },
  field: { gap: 6 },
  label: { fontSize: 13, fontWeight: '700' },
  input: { minHeight: 46, borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, fontSize: 15 },
  pill: { alignSelf: 'flex-start', overflow: 'hidden', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5, fontSize: 12, fontWeight: '700' },
});
