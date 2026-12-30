import type { DifficultyConfig, DifficultyId, ThermalLevel } from '../types/game';

export const DIFFICULTIES: Record<DifficultyId, DifficultyConfig> = {
  easy: {
    id: 'easy',
    name: 'FÁCIL',
    min: 1,
    max: 50,
    maxAttempts: 7,
    tag: 'TREINO',
    accentColor: '#38b764',
    description: 'Ideal para calibrar seu radar numérico.',
  },
  normal: {
    id: 'normal',
    name: 'NORMAL',
    min: 1,
    max: 100,
    maxAttempts: 8,
    tag: 'CLÁSSICO',
    accentColor: '#3b82f6',
    description: 'O desafio equilibrado do Cofre Mágico.',
  },
  hardcore: {
    id: 'hardcore',
    name: 'HARDCORE',
    min: 1,
    max: 1000,
    maxAttempts: 11,
    tag: 'CHEFE FINAL',
    accentColor: '#e43b44',
    description: 'Precisão binária pura. Sem espaço para erros.',
  },
};

export const DIFFICULTY_LIST: DifficultyConfig[] = [
  DIFFICULTIES.easy,
  DIFFICULTIES.normal,
  DIFFICULTIES.hardcore,
];

export interface ThermalMeta {
  label: string;
  color: string;
  borderColor: string;
  glowColor: string;
  isHot: boolean;
}

export const THERMAL_CONFIG: Record<ThermalLevel, ThermalMeta> = {
  fervendo: {
    label: 'FERVENDO!',
    color: '#e43b44',
    borderColor: '#e43b44',
    glowColor: 'rgba(228, 59, 68, 0.45)',
    isHot: true,
  },
  quente: {
    label: 'QUENTE!',
    color: '#f77622',
    borderColor: '#f77622',
    glowColor: 'rgba(247, 118, 34, 0.4)',
    isHot: true,
  },
  morno: {
    label: 'MORNO',
    color: '#ffcd75',
    borderColor: '#ffcd75',
    glowColor: 'rgba(255, 205, 117, 0.32)',
    isHot: false,
  },
  congelando: {
    label: 'CONGELANDO',
    color: '#3b82f6',
    borderColor: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.35)',
    isHot: false,
  },
};
