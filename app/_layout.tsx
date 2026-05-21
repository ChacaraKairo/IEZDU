import { ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { AppProvider, useAppTheme } from '@/core/state/app-store';

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootNavigator() {
  const { navigationTheme, activeTheme } = useAppTheme();
  return (
    <ThemeProvider value={navigationTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="listas/[id]" options={{ title: 'Lista', headerBackTitle: 'Voltar' }} />
        <Stack.Screen name="legal/privacidade" options={{ title: 'Privacidade', headerBackTitle: 'Voltar' }} />
        <Stack.Screen name="legal/termos" options={{ title: 'Termos de uso', headerBackTitle: 'Voltar' }} />
        </Stack>
      <StatusBar style={activeTheme.id === 'dark' ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <RootNavigator />
    </AppProvider>
  );
}
