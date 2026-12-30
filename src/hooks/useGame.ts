import { useCallback, useEffect, useRef, useState } from 'react';
import { DIFFICULTIES, THERMAL_CONFIG } from '../constants/difficulties';
import type {
  DifficultyConfig,
  DifficultyId,
  GameScreen,
  GameStatus,
  GuessDirection,
  GuessEntry,
  PlayerStats,
  ThermalLevel,
  VaultVisualState,
} from '../types/game';
import { soundEngine } from '../utils/soundEngine';
import { loadStats, resetStats, saveStats } from '../utils/storage';

function generateSecret(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function calculateThermal(guess: number, secret: number, maxNumber: number): ThermalLevel {
  const absDiff = Math.abs(guess - secret);
  const ratio = absDiff / maxNumber;

  if (ratio <= 0.05 || absDiff <= 2) return 'fervendo';
  if (ratio <= 0.15) return 'quente';
  if (ratio <= 0.35) return 'morno';
  return 'congelando';
}

export function useGame() {
  const [stats, setStats] = useState<PlayerStats>(() => {
    const loaded = loadStats();
    soundEngine.setMuted(loaded.muted);
    return loaded;
  });

  const [screen, setScreen] = useState<GameScreen>('stage-select');
  const [difficultyId, setDifficultyId] = useState<DifficultyId>('normal');
  const [status, setStatus] = useState<GameStatus>('playing');

  const [secretNumber, setSecretNumber] = useState<number>(() =>
    generateSecret(DIFFICULTIES.normal.min, DIFFICULTIES.normal.max),
  );
  const [remainingAttempts, setRemainingAttempts] = useState<number>(DIFFICULTIES.normal.maxAttempts);
  const [currentMin, setCurrentMin] = useState<number>(DIFFICULTIES.normal.min);
  const [currentMax, setCurrentMax] = useState<number>(DIFFICULTIES.normal.max);
  const [guesses, setGuesses] = useState<GuessEntry[]>([]);
  const [inputValue, setInputValue] = useState<string>('');

  const [dialogueText, setDialogueText] = useState<string>('');
  const [dialogueKey, setDialogueKey] = useState<number>(0);

  const [vaultState, setVaultState] = useState<VaultVisualState>('idle');
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [lostHeartIndex, setLostHeartIndex] = useState<number | null>(null);
  const [isNewRecord, setIsNewRecord] = useState<boolean>(false);
  const [lastThermal, setLastThermal] = useState<ThermalLevel | null>(null);
  const [lastDirection, setLastDirection] = useState<Exclude<GuessDirection, 'exact'> | null>(null);

  const hitTimeoutRef = useRef<number | null>(null);
  const shakeTimeoutRef = useRef<number | null>(null);
  const heartTimeoutRef = useRef<number | null>(null);

  const difficulty: DifficultyConfig = DIFFICULTIES[difficultyId];
  const attemptsUsed = difficulty.maxAttempts - remainingAttempts;

  const clearTimers = useCallback(() => {
    if (hitTimeoutRef.current !== null) {
      window.clearTimeout(hitTimeoutRef.current);
      hitTimeoutRef.current = null;
    }
    if (shakeTimeoutRef.current !== null) {
      window.clearTimeout(shakeTimeoutRef.current);
      shakeTimeoutRef.current = null;
    }
    if (heartTimeoutRef.current !== null) {
      window.clearTimeout(heartTimeoutRef.current);
      heartTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const pushDialogue = useCallback((message: string) => {
    setDialogueText(message);
    setDialogueKey((prev) => prev + 1);
  }, []);

  const initRound = useCallback(
    (diffId: DifficultyId) => {
      clearTimers();
      const cfg = DIFFICULTIES[diffId];
      setDifficultyId(diffId);
      setStatus('playing');
      setSecretNumber(generateSecret(cfg.min, cfg.max));
      setRemainingAttempts(cfg.maxAttempts);
      setCurrentMin(cfg.min);
      setCurrentMax(cfg.max);
      setGuesses([]);
      setInputValue('');
      setVaultState('idle');
      setIsShaking(false);
      setLostHeartIndex(null);
      setIsNewRecord(false);
      setLastThermal(null);
      setLastDirection(null);
      pushDialogue(
        `O COFRE GUARDA UM NÚMERO ENTRE ${cfg.min} E ${cfg.max}. QUAL É O SEU PALPITE?`,
      );
    },
    [clearTimers, pushDialogue],
  );

  const selectDifficulty = useCallback(
    (diffId: DifficultyId) => {
      soundEngine.playSelect();
      initRound(diffId);
      setScreen('playing');
    },
    [initRound],
  );

  const goToStageSelect = useCallback(() => {
    clearTimers();
    soundEngine.playKey();
    setScreen('stage-select');
  }, [clearTimers]);

  const restartRound = useCallback(() => {
    soundEngine.playSelect();
    initRound(difficultyId);
  }, [difficultyId, initRound]);

  const appendDigit = useCallback(
    (digit: string) => {
      if (status !== 'playing') return;
      if (!/^[0-9]$/.test(digit)) return;

      const maxDigits = String(difficulty.max).length;
      setInputValue((prev) => {
        if (prev.length >= maxDigits) {
          soundEngine.playInvalid();
          return prev;
        }
        // Prevent leading zeros like "00" or "05"
        if (prev === '0') {
          soundEngine.playKey();
          return digit;
        }
        soundEngine.playKey();
        return prev + digit;
      });
    },
    [difficulty.max, status],
  );

  const backspace = useCallback(() => {
    if (status !== 'playing') return;
    setInputValue((prev) => {
      if (!prev) return prev;
      soundEngine.playKey();
      return prev.slice(0, -1);
    });
  }, [status]);

  const clearInput = useCallback(() => {
    if (status !== 'playing') return;
    setInputValue((prev) => {
      if (!prev) return prev;
      soundEngine.playKey();
      return '';
    });
  }, [status]);

  const submitGuess = useCallback(() => {
    if (status !== 'playing') return;

    const trimmed = inputValue.trim();
    const parsed = Number.parseInt(trimmed, 10);

    if (!trimmed || Number.isNaN(parsed) || parsed < difficulty.min || parsed > difficulty.max) {
      soundEngine.playInvalid();
      pushDialogue(`PALPITE INVÁLIDO! DIGITE ENTRE ${difficulty.min} E ${difficulty.max}.`);
      setInputValue('');
      return;
    }

    if (guesses.some((entry) => entry.value === parsed)) {
      soundEngine.playInvalid();
      pushDialogue(`VOCÊ JÁ TESTOU O NÚMERO ${parsed}! TENTE OUTRO VALOR.`);
      setInputValue('');
      return;
    }

    const nextAttemptsUsed = attemptsUsed + 1;
    const nextRemaining = remainingAttempts - 1;
    setInputValue('');

    // Victory check
    if (parsed === secretNumber) {
      clearTimers();
      soundEngine.playVictory();
      const entry: GuessEntry = {
        id: Date.now(),
        value: parsed,
        direction: 'exact',
        thermal: 'fervendo',
      };
      setGuesses((prev) => [entry, ...prev]);
      setRemainingAttempts(nextRemaining);
      setCurrentMin(parsed);
      setCurrentMax(parsed);
      setLastThermal('fervendo');
      setLastDirection(null);
      setVaultState('open-treasure');
      setStatus('victory');
      pushDialogue(`COFRE ABERTO! VOCÊ DESCOBRIU O NÚMERO ${secretNumber} EM ${nextAttemptsUsed} TENTATIVA${nextAttemptsUsed > 1 ? 'S' : ''}!`);

      setStats((prev) => {
        const previousBest = prev.bestScores[difficultyId];
        const beatRecord = previousBest === null || nextAttemptsUsed < previousBest;
        setIsNewRecord(beatRecord);

        const nextStreak = prev.currentStreak + 1;
        const updated: PlayerStats = {
          ...prev,
          bestScores: {
            ...prev.bestScores,
            [difficultyId]: beatRecord ? nextAttemptsUsed : previousBest,
          },
          totalGames: prev.totalGames + 1,
          totalWins: prev.totalWins + 1,
          currentStreak: nextStreak,
          bestStreak: Math.max(prev.bestStreak, nextStreak),
        };
        saveStats(updated);
        return updated;
      });
      return;
    }

    // Wrong guess
    const direction: Exclude<GuessDirection, 'exact'> = parsed < secretNumber ? 'higher' : 'lower';
    const thermal = calculateThermal(parsed, secretNumber, difficulty.max);
    const thermalMeta = THERMAL_CONFIG[thermal];

    const entry: GuessEntry = {
      id: Date.now(),
      value: parsed,
      direction,
      thermal,
    };

    setGuesses((prev) => [entry, ...prev]);
    setRemainingAttempts(nextRemaining);
    setLastThermal(thermal);
    setLastDirection(direction);

    // Narrow dynamic radar range
    if (direction === 'higher') {
      setCurrentMin((prev) => Math.max(prev, Math.min(parsed + 1, difficulty.max)));
    } else {
      setCurrentMax((prev) => Math.min(prev, Math.max(parsed - 1, difficulty.min)));
    }

    // Trigger physical feedback (screen-shake + lost heart pop)
    clearTimers();
    setLostHeartIndex(nextRemaining);
    heartTimeoutRef.current = window.setTimeout(() => {
      setLostHeartIndex(null);
    }, 420);

    setIsShaking(true);
    shakeTimeoutRef.current = window.setTimeout(() => {
      setIsShaking(false);
    }, 320);

    if (nextRemaining <= 0) {
      soundEngine.playGameOver();
      setVaultState('sealed-gameover');
      setStatus('gameover');
      pushDialogue(`FIM DE JOGO! O COFRE SE SELOU. O NÚMERO SECRETO ERA ${secretNumber}.`);

      setStats((prev) => {
        const updated: PlayerStats = {
          ...prev,
          totalGames: prev.totalGames + 1,
          currentStreak: 0,
        };
        saveStats(updated);
        return updated;
      });
    } else {
      soundEngine.playDamage(thermalMeta.isHot);
      setVaultState('hit');
      hitTimeoutRef.current = window.setTimeout(() => {
        setVaultState('idle');
      }, 320);

      const dirLabel = direction === 'higher' ? 'MAIOR' : 'MENOR';
      pushDialogue(`${thermalMeta.label} O NÚMERO SECRETO É ${dirLabel} QUE ${parsed}.`);
    }
  }, [
    attemptsUsed,
    clearTimers,
    difficulty.max,
    difficulty.min,
    difficultyId,
    guesses,
    inputValue,
    pushDialogue,
    remainingAttempts,
    secretNumber,
    status,
  ]);

  const toggleMute = useCallback(() => {
    setStats((prev) => {
      const nextMuted = !prev.muted;
      soundEngine.setMuted(nextMuted);
      if (!nextMuted) {
        soundEngine.playKey();
      }
      const updated: PlayerStats = { ...prev, muted: nextMuted };
      saveStats(updated);
      return updated;
    });
  }, []);

  const toggleCrt = useCallback(() => {
    soundEngine.playKey();
    setStats((prev) => {
      const updated: PlayerStats = { ...prev, crtEnabled: !prev.crtEnabled };
      saveStats(updated);
      return updated;
    });
  }, []);

  const resetPlayerStats = useCallback(() => {
    soundEngine.playInvalid();
    setStats((prev) => resetStats({ muted: prev.muted, crtEnabled: prev.crtEnabled }));
  }, []);

  return {
    screen,
    difficulty,
    status,
    secretNumber,
    remainingAttempts,
    maxAttempts: difficulty.maxAttempts,
    attemptsUsed,
    currentMin,
    currentMax,
    guesses,
    inputValue,
    dialogueText,
    dialogueKey,
    vaultState,
    isShaking,
    lostHeartIndex,
    isNewRecord,
    lastThermal,
    lastDirection,
    stats,
    selectDifficulty,
    goToStageSelect,
    restartRound,
    appendDigit,
    backspace,
    clearInput,
    submitGuess,
    toggleMute,
    toggleCrt,
    resetPlayerStats,
  };
}
