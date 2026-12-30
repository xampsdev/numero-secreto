export type DifficultyId = 'easy' | 'normal' | 'hardcore';

export interface DifficultyConfig {
  id: DifficultyId;
  name: string;
  min: number;
  max: number;
  maxAttempts: number;
  tag: string;
  accentColor: string;
  description: string;
}

export type ThermalLevel = 'fervendo' | 'quente' | 'morno' | 'congelando';

export type GuessDirection = 'higher' | 'lower' | 'exact';

export interface GuessEntry {
  id: number;
  value: number;
  direction: GuessDirection;
  thermal: ThermalLevel;
}

export type GameStatus = 'playing' | 'victory' | 'gameover';

export type GameScreen = 'stage-select' | 'playing';

export type VaultVisualState = 'idle' | 'hit' | 'open-treasure' | 'sealed-gameover';

export interface BestScores {
  easy: number | null;
  normal: number | null;
  hardcore: number | null;
}

export interface PlayerStats {
  bestScores: BestScores;
  totalGames: number;
  totalWins: number;
  currentStreak: number;
  bestStreak: number;
  muted: boolean;
  crtEnabled: boolean;
}
