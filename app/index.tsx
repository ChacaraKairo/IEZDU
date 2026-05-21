import { Redirect, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ActionButton, BodyText, Card, Heading, LoadingScreen, Screen } from '@/core/components/ui';
import { useAppStore, useAppTheme } from '@/core/state/app-store';

export default function IndexRoute() {
  const { loading, settings, updateSetting } = useAppStore();
  const { activeTheme } = useAppTheme();
  const router = useRouter();

  if (loading) return <LoadingScreen />;
  if (settings.onboardingCompleted) return <Redirect href="/(tabs)/hoje" />;

  return (
    <Screen>
      <Heading title="IEZDU" subtitle="Seu fluxo local de tarefas, foco, backup, temas e Liue." />

      <View style={[styles.hero, { backgroundColor: activeTheme.colors.purple }]}>
        <Text style={styles.heroText}>Liue</Text>
      </View>

      <Card>
        <BodyText>Comece com uma lista simples, revise o que importa hoje e deixe o foco ordenar a proxima tarefa.</BodyText>
      </Card>

      <View style={styles.footer}>
        <ActionButton title="Comecar" icon="arrow-forward-outline" onPress={() => updateSetting('onboardingCompleted', true)} />
        <ActionButton title="Ver privacidade" variant="secondary" onPress={() => router.push('/legal/privacidade' as never)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignSelf: 'center', width: 166, height: 166, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 20, marginBottom: 18 },
  heroText: { color: '#FFFFFF', fontSize: 28, fontWeight: '900' },
  footer: { marginTop: 'auto', gap: 12 },
});
