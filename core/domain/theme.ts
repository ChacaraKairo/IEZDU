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
    border: string;
  };
};

export const themes: AppTheme[] = [
  {
    id: 'light',
    name: 'Claro',
    colors: {
      background: '#F7F4EE',
      surface: '#FFFFFF',
      surfaceAlt: '#ECE7DD',
      text: '#23201C',
      mutedText: '#6E665B',
      primary: '#2F6F73',
      primaryText: '#FFFFFF',
      success: '#3F7D4A',
      warning: '#B7791F',
      danger: '#B94747',
      border: '#DDD5C8',
    },
  },
  {
    id: 'dark',
    name: 'Escuro',
    colors: {
      background: '#171918',
      surface: '#242725',
      surfaceAlt: '#30342F',
      text: '#F2EFE8',
      mutedText: '#B8B0A4',
      primary: '#8BC7B8',
      primaryText: '#10201D',
      success: '#9DCA8B',
      warning: '#E4B95A',
      danger: '#E48383',
      border: '#3B403B',
    },
  },
  {
    id: 'forest',
    name: 'Bosque',
    colors: {
      background: '#EEF3EA',
      surface: '#FFFFFF',
      surfaceAlt: '#DDEAD9',
      text: '#1D2A22',
      mutedText: '#60705F',
      primary: '#557A46',
      primaryText: '#FFFFFF',
      success: '#3F7D4A',
      warning: '#A06D2C',
      danger: '#A64C4C',
      border: '#CAD8C4',
    },
  },
];

export const avatars: { id: AvatarId; name: string; tone: string; symbol: string }[] = [
  { id: 'guide', name: 'Guia', tone: 'Direto e calmo', symbol: '◎' },
  { id: 'spark', name: 'Faísca', tone: 'Energético', symbol: '✦' },
  { id: 'calm', name: 'Sereno', tone: 'Discreto', symbol: '◌' },
];

export function getTheme(themeId: string | null | undefined): AppTheme {
  return themes.find((theme) => theme.id === themeId) ?? themes[0];
}
