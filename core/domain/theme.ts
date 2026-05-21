import { AvatarId, ThemeId } from './types';

export type AppTheme = {
  id: ThemeId;
  name: string;
  colors: {
    background: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    mutedText: string;
    primary: string;
    primaryText: string;
    success: string;
    warning: string;
    danger: string;
    purple: string;
    dark: string;
    border: string;
  };
};

export const themes: AppTheme[] = [
  {
    id: 'light',
    name: 'Claro',
    colors: {
      background: '#EEF4FA',
      surface: '#FFFFFF',
      surfaceAlt: '#F6F9FD',
      text: '#111827',
      mutedText: '#64748B',
      primary: '#2F63E8',
      primaryText: '#FFFFFF',
      success: '#16A34A',
      warning: '#D97706',
      danger: '#DC2626',
      purple: '#7C3AED',
      dark: '#111827',
      border: '#D8E2F0',
    },
  },
  {
    id: 'dark',
    name: 'Escuro',
    colors: {
      background: '#0B1220',
      surface: '#111827',
      surfaceAlt: '#1F2937',
      text: '#F8FAFC',
      mutedText: '#CBD5E1',
      primary: '#6D8FF3',
      primaryText: '#FFFFFF',
      success: '#4ADE80',
      warning: '#F59E0B',
      danger: '#F87171',
      purple: '#A78BFA',
      dark: '#020617',
      border: '#263244',
    },
  },
  {
    id: 'forest',
    name: 'Floresta',
    colors: {
      background: '#F2F7F4',
      surface: '#FFFFFF',
      surfaceAlt: '#E6F4EC',
      text: '#122018',
      mutedText: '#587065',
      primary: '#16A34A',
      primaryText: '#FFFFFF',
      success: '#15803D',
      warning: '#D97706',
      danger: '#DC2626',
      purple: '#7C3AED',
      dark: '#111827',
      border: '#CFE2D7',
    },
  },
  {
    id: 'minimal',
    name: 'Foco Minimal',
    colors: {
      background: '#F7F8FA',
      surface: '#FFFFFF',
      surfaceAlt: '#EEF0F4',
      text: '#16181D',
      mutedText: '#6B7280',
      primary: '#111827',
      primaryText: '#FFFFFF',
      success: '#0F9F6E',
      warning: '#B45309',
      danger: '#B91C1C',
      purple: '#6D28D9',
      dark: '#030712',
      border: '#E2E8F0',
    },
  },
];

export const avatars: { id: AvatarId; name: string; tone: string; symbol: string; family?: string; description?: string }[] = [
  {
    id: 'solu',
    name: 'Solu',
    tone: 'Acolhedor, leve e encorajador',
    symbol: 'SO',
    family: 'Dream/Nature',
    description: 'Primeiro Liue de teste para acompanhar foco, atrasos e celebracoes locais.',
  },
  { id: 'guide', name: 'Liue Guia', tone: 'Direto e calmo', symbol: 'L1' },
  { id: 'spark', name: 'Liue Energia', tone: 'Energico', symbol: 'L2' },
  { id: 'calm', name: 'Liue Sereno', tone: 'Discreto', symbol: 'L3' },
];

export function getTheme(themeId: string | null | undefined): AppTheme {
  return themes.find((theme) => theme.id === themeId) ?? themes[0];
}
