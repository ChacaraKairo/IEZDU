import { Language } from '@/core/domain/types';
import { en } from './en';
import { es } from './es';
import { ptBR } from './pt-BR';

const dictionaries = {
  'pt-BR': ptBR,
  en,
  es,
};

export function getDictionary(language: Language) {
  return dictionaries[language] ?? ptBR;
}
