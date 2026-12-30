import React, { useEffect } from 'react';
import { THERMAL_CONFIG } from '../constants/difficulties';
import { useTypewriter } from '../hooks/useTypewriter';
import type {
  DifficultyConfig,
  GameStatus,
  GuessDirection,
  GuessEntry,
  ThermalLevel,
  VaultVisualState,
} from '../types/game';
import {
  MagicVaultSprite,
  PixelArrow,
  PixelCrtIcon,
  PixelHeart,
  PixelSoundIcon,
} from './PixelIcons';

interface GameArenaProps {
  difficulty: DifficultyConfig;
  status: GameStatus;
  remainingAttempts: number;
  maxAttempts: number;
  currentMin: number;
  currentMax: number;
  guesses: GuessEntry[];
  inputValue: string;
  dialogueText: string;
  dialogueKey: number;
  vaultState: VaultVisualState;
  isShaking: boolean;
  lostHeartIndex: number | null;
  lastThermal: ThermalLevel | null;
  lastDirection: Exclude<GuessDirection, 'exact'> | null;
  muted: boolean;
  crtEnabled: boolean;
  onBackToStages: () => void;
  onAppendDigit: (digit: string) => void;
  onBackspace: () => void;
  onClear: () => void;
  onSubmitGuess: () => void;
  onToggleMute: () => void;
  onToggleCrt: () => void;
}

const GOLD_PARTICLES = [
  { tx: '-64px', ty: '-58px', color: '#ffcd75', delay: '0ms' },
  { tx: '-34px', ty: '-76px', color: '#2ce8f5', delay: '40ms' },
  { tx: '0px', ty: '-84px', color: '#ffcd75', delay: '20ms' },
  { tx: '38px', ty: '-72px', color: '#38b764', delay: '60ms' },
  { tx: '66px', ty: '-54px', color: '#ffcd75', delay: '30ms' },
  { tx: '-54px', ty: '-22px', color: '#f77622', delay: '80ms' },
  { tx: '58px', ty: '-20px', color: '#ffcd75', delay: '70ms' },
  { tx: '-18px', ty: '-62px', color: '#ffffff', delay: '50ms' },
  { tx: '22px', ty: '-64px', color: '#ffffff', delay: '90ms' },
  { tx: '0px', ty: '-48px', color: '#a855f7', delay: '100ms' },
];

export const GameArena: React.FC<GameArenaProps> = ({
  difficulty,
  status,
  remainingAttempts,
  maxAttempts,
  currentMin,
  currentMax,
  guesses,
  inputValue,
  dialogueText,
  dialogueKey,
  vaultState,
  isShaking,
  lostHeartIndex,
  lastThermal,
  lastDirection,
  muted,
  crtEnabled,
  onBackToStages,
  onAppendDigit,
  onBackspace,
  onClear,
  onSubmitGuess,
  onToggleMute,
  onToggleCrt,
}) => {
  const { displayedText, isTyping } = useTypewriter(dialogueText, dialogueKey, 18);

  // Global physical keyboard listener (0-9, Backspace, Enter, Escape)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (status !== 'playing') return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key >= '0' && event.key <= '9') {
        event.preventDefault();
        onAppendDigit(event.key);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        onBackspace();
      } else if (event.key === 'Enter') {
        // Avoid double-triggering if a non-keypad button (e.g., FASES or Mute) is focused
        const activeTag = document.activeElement?.tagName;
        const isActionButton =
          activeTag === 'BUTTON' &&
          document.activeElement?.getAttribute('data-keypad-submit') !== 'true';
        if (isActionButton) return;
        event.preventDefault();
        onSubmitGuess();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        onClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [status, onAppendDigit, onBackspace, onClear, onSubmitGuess]);

  // Dynamic Range Bar percentages
  const totalSpan = Math.max(1, difficulty.max - difficulty.min + 1);
  const leftPercent = ((currentMin - difficulty.min) / totalSpan) * 100;
  const activeWidthPercent = Math.max(
    4,
    ((currentMax - currentMin + 1) / totalSpan) * 100,
  );
  const clampedLeft = Math.min(leftPercent, 100 - activeWidthPercent);

  const thermalMeta = lastThermal ? THERMAL_CONFIG[lastThermal] : null;
  const auraColor =
    status === 'victory'
      ? 'rgba(255, 205, 117, 0.45)'
      : status === 'gameover'
        ? 'rgba(228, 59, 68, 0.45)'
        : thermalMeta
          ? thermalMeta.glowColor
          : 'rgba(44, 232, 245, 0.25)';

  return (
    <div
      className={`mx-auto flex w-full max-w-5xl flex-1 flex-col px-3 py-3 sm:px-6 sm:py-5 ${
        isShaking ? 'animate-screen-shake' : ''
      }`}
    >
      {/* A. Battle HUD (Top Bar) */}
      <header className="pixel-box mb-4 flex flex-wrap items-center justify-between gap-3 px-3 py-2.5 sm:px-4 sm:py-3">
        {/* Left: Back to Stage Select + Mode Indicator */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToStages}
            className="pixel-btn min-h-[40px] bg-[#262b44] px-3 py-2 font-arcade text-[10px] text-[#ffcd75] whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Voltar para seleção de fases"
          >
            ◀ FASES
          </button>

          <div className="flex flex-col leading-tight">
            <span
              className="font-arcade text-[10px] sm:text-xs whitespace-nowrap"
              style={{ color: difficulty.accentColor }}
            >
              {difficulty.name}
            </span>
            <span className="font-rpg text-[11px] text-[#8b9bb4] tabular-nums whitespace-nowrap">
              {difficulty.min}–{difficulty.max}
            </span>
          </div>
        </div>

        {/* Center: HP Bar (Pixel Hearts) */}
        <div
          className="order-3 flex w-full items-center justify-between gap-2 border-t-2 border-[#262b44] pt-2 sm:order-2 sm:w-auto sm:justify-center sm:border-t-0 sm:pt-0"
          aria-label={`Vida restante: ${remainingAttempts} de ${maxAttempts} corações`}
        >
          <span className="font-arcade text-[10px] text-[#e43b44] shrink-0">HP</span>
          <div className="flex flex-wrap items-center gap-1">
            {Array.from({ length: maxAttempts }).map((_, idx) => {
              const filled = idx < remainingAttempts;
              const isJustLost = lostHeartIndex === idx;
              return (
                <PixelHeart
                  key={idx}
                  filled={filled}
                  size={maxAttempts > 9 ? 18 : 21}
                  className={isJustLost ? 'animate-heart-pop' : ''}
                />
              );
            })}
          </div>
          <span className="font-arcade text-[10px] text-[#f4f4f4] tabular-nums shrink-0">
            {remainingAttempts}/{maxAttempts}
          </span>
        </div>

        {/* Right: CRT + Audio Toggle */}
        <div className="order-2 flex items-center gap-2 sm:order-3">
          <button
            type="button"
            onClick={onToggleCrt}
            className="pixel-btn inline-flex min-h-[40px] min-w-[40px] items-center justify-center bg-[#262b44] p-2 cursor-pointer"
            aria-label={crtEnabled ? 'Desativar efeito CRT' : 'Ativar efeito CRT'}
            aria-pressed={crtEnabled}
            title={crtEnabled ? 'CRT: Ligado' : 'CRT: Desligado'}
          >
            <PixelCrtIcon active={crtEnabled} size={18} />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="pixel-btn inline-flex min-h-[40px] min-w-[40px] items-center justify-center bg-[#262b44] p-2 cursor-pointer"
            aria-label={muted ? 'Ativar áudio 16-bit' : 'Silenciar áudio 16-bit'}
            aria-pressed={muted}
            title={muted ? 'Som: Mudo' : 'Som: Ligado'}
          >
            <PixelSoundIcon muted={muted} size={18} />
          </button>
        </div>
      </header>

      {/* Main Battle Layout: Mobile Stacked / Desktop 2-Column Arcade Cabinet */}
      <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN: Boss Arena + Dynamic Radar + RPG Dialogue */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          {/* B. Boss / Vault Arena */}
          <section
            aria-label="Arena do Cofre Mágico"
            className="pixel-box relative flex min-h-[210px] sm:min-h-[248px] flex-col items-center justify-between overflow-hidden p-4 sm:p-5"
          >
            {/* Arena Top Bar: Boss Name & Thermal Proximity Label */}
            <div className="z-10 flex w-full items-center justify-between gap-2 text-xs">
              <span className="font-arcade text-[10px] text-[#c0cbdc]">
                COFRE MÁGICO
              </span>
              {status === 'victory' ? (
                <span className="font-arcade text-[10px] text-[#ffcd75]">
                  TESOURO LIBERADO
                </span>
              ) : status === 'gameover' ? (
                <span className="font-arcade text-[10px] text-[#e43b44]">
                  COFRE SELADO
                </span>
              ) : thermalMeta ? (
                <span
                  className="font-arcade text-[10px]"
                  style={{ color: thermalMeta.color }}
                >
                  CALOR: {thermalMeta.label}
                </span>
              ) : (
                <span className="font-rpg text-xs text-[#8b9bb4]">
                  AGUARDANDO PALPITE
                </span>
              )}
            </div>

            {/* Center Stage: Vault Sprite + Thermal Aura + Directional Arrow */}
            <div className="relative my-3 flex w-full items-center justify-center gap-5 sm:gap-8">
              {/* Thermal Glow Aura behind Vault */}
              <div
                className="pointer-events-none absolute h-36 w-36 transition-colors duration-200 blur-2xl"
                style={{
                  background: `radial-gradient(circle, ${auraColor} 0%, transparent 72%)`,
                }}
                aria-hidden="true"
              />

              {/* Gold Pixel Particle Burst on Victory */}
              {status === 'victory' && (
                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  aria-hidden="true"
                >
                  {GOLD_PARTICLES.map((p, i) => (
                    <span
                      key={i}
                      className="animate-gold-particle absolute h-2.5 w-2.5"
                      style={
                        {
                          backgroundColor: p.color,
                          animationDelay: p.delay,
                          '--tx': p.tx,
                          '--ty': p.ty,
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </div>
              )}

              {/* Vault / Boss Sprite */}
              <div
                className={`relative z-10 ${
                  vaultState === 'hit'
                    ? 'animate-hit-flash'
                    : vaultState === 'idle'
                      ? 'animate-vault-float'
                      : ''
                }`}
              >
                <MagicVaultSprite state={vaultState} size={120} />
              </div>

              {/* Pulsing Directional Pixel Arrow beside Vault */}
              {lastDirection && status === 'playing' && (
                <div
                  className={`relative z-10 flex flex-col items-center gap-1.5 ${
                    lastDirection === 'higher' ? 'animate-arrow-up' : 'animate-arrow-down'
                  }`}
                >
                  <PixelArrow
                    direction={lastDirection === 'higher' ? 'up' : 'down'}
                    color={thermalMeta?.color ?? '#ffcd75'}
                    size={34}
                  />
                  <span
                    className="font-arcade text-[10px] sm:text-xs"
                    style={{ color: thermalMeta?.color ?? '#ffcd75' }}
                  >
                    {lastDirection === 'higher' ? 'MAIOR' : 'MENOR'}
                  </span>
                </div>
              )}
            </div>

            {/* Subtle Arena Floor Divider */}
            <div className="z-10 flex w-full items-center justify-between font-rpg text-[11px] text-[#8b9bb4] tabular-nums">
              <span>TENTATIVAS: {guesses.length}</span>
              <span>
                ALVO: {status === 'playing' ? '???' : `${currentMin}`}
              </span>
            </div>
          </section>

          {/* C. Dynamic Range Bar (Radar) */}
          <section aria-label="Radar de intervalo numérico" className="pixel-box p-3.5 sm:p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-arcade text-[10px] text-[#2ce8f5]">
                RADAR DE INTERVALO
              </span>
              <span className="font-arcade text-[11px] text-[#38b764] tabular-nums">
                [ {currentMin} — {currentMax} ]
              </span>
            </div>

            <div className="pixel-lcd relative h-6 w-full overflow-hidden p-1">
              {/* Active Narrowed Zone */}
              <div
                className="h-full transition-all duration-200"
                style={{
                  marginLeft: `${clampedLeft}%`,
                  width: `${activeWidthPercent}%`,
                  background:
                    status === 'victory'
                      ? '#ffcd75'
                      : 'linear-gradient(90deg, #38b764 0%, #2ce8f5 100%)',
                }}
              />
            </div>

            <div className="mt-1.5 flex items-center justify-between font-rpg text-[11px] text-[#8b9bb4] tabular-nums">
              <span>{difficulty.min}</span>
              <span>ZONA ATIVA</span>
              <span>{difficulty.max}</span>
            </div>
          </section>

          {/* D. Classic RPG Dialogue Box */}
          <section
            className="pixel-box-rpg min-h-[88px] sm:min-h-[98px] p-4 sm:p-5"
            aria-live="polite"
            role="status"
          >
            <p className="font-rpg text-sm sm:text-base leading-relaxed text-[#f4f4f4]">
              {displayedText}
              {!isTyping && (
                <span
                  className="animate-cursor-blink ml-2 inline-block text-[#ffcd75]"
                  aria-hidden="true"
                >
                  ▼
                </span>
              )}
            </p>
          </section>
        </div>

        {/* RIGHT COLUMN: Arcade LCD + 3x4 Tactile Keypad + Guess History */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* E. Hybrid Controls: LCD Readout + 3x4 Arcade Keypad */}
          <section aria-label="Painel de controle numérico" className="pixel-box p-3.5 sm:p-4">
            {/* Arcade LCD Display */}
            <div className="pixel-lcd mb-3.5 flex items-center justify-between px-4 py-3">
              <span className="font-rpg text-xs text-[#8b9bb4]">PALPITE</span>
              <output
                aria-label="Número digitado"
                className="font-arcade text-2xl sm:text-3xl tracking-widest tabular-nums text-[#ffcd75]"
              >
                {inputValue || '?'}
              </output>
            </div>

            {/* Tactile 3x4 Arcade Keypad */}
            <div className="grid grid-cols-3 gap-2.5">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  disabled={status !== 'playing'}
                  onClick={() => onAppendDigit(digit)}
                  aria-label={`Dígito ${digit}`}
                  className="pixel-btn min-h-[50px] sm:min-h-[54px] bg-[#262b44] font-arcade text-base text-[#f4f4f4] disabled:opacity-45 cursor-pointer"
                >
                  {digit}
                </button>
              ))}

              <button
                type="button"
                disabled={status !== 'playing' || !inputValue}
                onClick={onBackspace}
                aria-label="Apagar último dígito"
                className="pixel-btn min-h-[50px] sm:min-h-[54px] bg-[#e43b44] px-1 font-arcade text-[9px] sm:text-[10px] text-[#f4f4f4] whitespace-nowrap disabled:opacity-45 cursor-pointer"
              >
                APAGAR
              </button>

              <button
                type="button"
                disabled={status !== 'playing'}
                onClick={() => onAppendDigit('0')}
                aria-label="Dígito 0"
                className="pixel-btn min-h-[50px] sm:min-h-[54px] bg-[#262b44] font-arcade text-base text-[#f4f4f4] disabled:opacity-45 cursor-pointer"
              >
                0
              </button>

              <button
                type="button"
                data-keypad-submit="true"
                disabled={status !== 'playing'}
                onClick={onSubmitGuess}
                aria-label="Enviar palpite e atacar cofre"
                className="pixel-btn min-h-[50px] sm:min-h-[54px] bg-[#38b764] px-1 font-arcade text-[9px] sm:text-[10px] text-[#090a14] whitespace-nowrap disabled:opacity-45 cursor-pointer"
              >
                ATACAR
              </button>
            </div>

            <p className="mt-3 hidden text-center font-rpg text-[11px] text-[#8b9bb4] sm:block">
              TECLADO: 0–9 · ENTER (ATACAR) · BACKSPACE · ESC (LIMPAR)
            </p>
          </section>

          {/* F. Guess History */}
          <section aria-label="Histórico de palpites" className="pixel-box p-3.5 sm:p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <h2 className="font-arcade text-[10px] text-[#c0cbdc]">HISTÓRICO</h2>
              <span className="font-rpg text-xs text-[#8b9bb4] tabular-nums">
                {guesses.length} REGISTRO{guesses.length === 1 ? '' : 'S'}
              </span>
            </div>

            {guesses.length === 0 ? (
              <p className="py-2 font-rpg text-xs text-[#8b9bb4]">
                Nenhum palpite enviado ainda nesta rodada.
              </p>
            ) : (
              <ul className="flex max-h-36 flex-wrap gap-2 overflow-y-auto pr-1">
                {guesses.map((entry) => {
                  const meta = THERMAL_CONFIG[entry.thermal];
                  const dirText =
                    entry.direction === 'exact'
                      ? 'ACERTO'
                      : entry.direction === 'higher'
                        ? 'O secreto é maior'
                        : 'O secreto é menor';

                  return (
                    <li
                      key={entry.id}
                      title={`${entry.value} — ${meta.label} (${dirText})`}
                      aria-label={`Palpite ${entry.value}, ${meta.label}, ${dirText}`}
                      className="inline-flex items-center gap-1.5 bg-[#141626] px-2.5 py-1.5 font-arcade text-[11px] tabular-nums"
                      style={{
                        border: `2px solid ${
                          entry.direction === 'exact' ? '#38b764' : meta.borderColor
                        }`,
                        color: entry.direction === 'exact' ? '#ffcd75' : '#f4f4f4',
                      }}
                    >
                      <span>{entry.value}</span>
                      {entry.direction === 'exact' ? (
                        <span className="text-[#38b764]">★</span>
                      ) : (
                        <PixelArrow
                          direction={entry.direction === 'higher' ? 'up' : 'down'}
                          color={meta.color}
                          size={12}
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
