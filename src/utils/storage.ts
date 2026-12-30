import type { PlayerStats } from '../types/game';

export const STORAGE_KEY = 'numero_secreto_v3_data';

export const DEFAULT_STATS: PlayerStats = {
  bestScores: {
    easy: null,
    normal: null,
    hardcore: null,
  },
  totalGames: 0,
  totalWins: 0,
  currentStreak: 0,
  bestStreak: 0,
  muted: false,
  crtEnabled: true,
};

function sanitizeScore(value: unknown): number | null {
  return typeof value === 'number' && Number.isInteger(value) && value > 0 ? value : null;
}

function sanitizeCount(value: unknown): number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 ? value : 0;
}

export function loadStats(): PlayerStats {
  if (typeof window === 'undefined') return { ...DEFAULT_STATS, bestScores: { ...DEFAULT_STATS.bestScores } };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATS, bestScores: { ...DEFAULT_STATS.bestScores } };

    const parsed = JSON.parse(raw) as Partial<PlayerStats> | null;
    if (!parsed || typeof parsed !== 'object') {
      return { ...DEFAULT_STATS, bestScores: { ...DEFAULT_STATS.bestScores } };
    }

    const best = parsed.bestScores ?? DEFAULT_STATS.bestScores;

    return {
      bestScores: {
        easy: sanitizeScore(best.easy),
        normal: sanitizeScore(best.normal),
        hardcore: sanitizeScore(best.hardcore),
      },
      totalGames: sanitizeCount(parsed.totalGames),
      totalWins: sanitizeCount(parsed.totalWins),
      currentStreak: sanitizeCount(parsed.currentStreak),
      bestStreak: sanitizeCount(parsed.bestStreak),
      muted: typeof parsed.muted === 'boolean' ? parsed.muted : false,
      crtEnabled: typeof parsed.crtEnabled === 'boolean' ? parsed.crtEnabled : true,
    };
  } catch {
    return { ...DEFAULT_STATS, bestScores: { ...DEFAULT_STATS.bestScores } };
  }
}

export function saveStats(stats: PlayerStats): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota / private-browsing errors gracefully
  }
}

export function resetStats(preservePrefs?: { muted: boolean; crtEnabled: boolean }): PlayerStats {
  const next: PlayerStats = {
    bestScores: { easy: null, normal: null, hardcore: null },
    totalGames: 0,
    totalWins: 0,
    currentStreak: 0,
    bestStreak: 0,
    muted: preservePrefs?.muted ?? false,
    crtEnabled: preservePrefs?.crtEnabled ?? true,
  };
  saveStats(next);
  return next;
}
