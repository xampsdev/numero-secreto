import React, { useEffect, useRef } from 'react';
import type { DifficultyConfig, GameStatus } from '../types/game';
import { MagicVaultSprite, PixelTrophy } from './PixelIcons';

interface EndGameModalProps {
  status: Exclude<GameStatus, 'playing'>;
  difficulty: DifficultyConfig;
  secretNumber: number;
  attemptsUsed: number;
  isNewRecord: boolean;
  currentStreak: number;
  onPlayAgain: () => void;
  onChangeStage: () => void;
}

export const EndGameModal: React.FC<EndGameModalProps> = ({
  status,
  difficulty,
  secretNumber,
  attemptsUsed,
  isNewRecord,
  currentStreak,
  onPlayAgain,
  onChangeStage,
}) => {
  const isVictory = status === 'victory';
  const primaryButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    primaryButtonRef.current?.focus();
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="endgame-title"
    >
      <div className="pixel-box w-full max-w-md p-6 text-center">
        {/* Sprite */}
        <div className="relative mx-auto mb-3 flex w-fit items-center justify-center">
          <div
            className="pointer-events-none absolute h-28 w-28 blur-xl"
            style={{
              background: isVictory
                ? 'radial-gradient(circle, rgba(255,205,117,0.5) 0%, transparent 72%)'
                : 'radial-gradient(circle, rgba(228,59,68,0.45) 0%, transparent 72%)',
            }}
            aria-hidden="true"
          />
          <MagicVaultSprite
            state={isVictory ? 'open-treasure' : 'sealed-gameover'}
            size={104}
            className="relative z-10"
          />
        </div>

        {/* Title */}
        <h2
          id="endgame-title"
          className={`font-arcade text-lg sm:text-xl ${
            isVictory ? 'text-[#ffcd75]' : 'text-[#e43b44]'
          }`}
        >
          {isVictory ? 'COFRE ABERTO!' : 'FIM DE JOGO!'}
        </h2>

        <p className="mt-2 font-rpg text-xs sm:text-sm text-[#c0cbdc]">
          {isVictory
            ? `Você dominou a fase ${difficulty.name}!`
            : `Seus corações acabaram na fase ${difficulty.name}.`}
        </p>

        {/* New Record Highlight */}
        {isVictory && isNewRecord && (
          <div className="pixel-box-mid mt-4 inline-flex items-center gap-2 px-4 py-2 font-arcade text-[10px] text-[#ffcd75]">
            <PixelTrophy size={16} />
            <span>NOVO RECORDE!</span>
          </div>
        )}

        {/* Stats Breakdown */}
        <div className="mt-5 grid grid-cols-2 gap-3 tabular-nums">
          <div className="pixel-box-mid p-3">
            <div className="font-rpg text-[11px] text-[#8b9bb4]">NÚMERO SECRETO</div>
            <div className="mt-1 font-arcade text-xl text-[#2ce8f5]">{secretNumber}</div>
          </div>

          {isVictory ? (
            <div className="pixel-box-mid p-3">
              <div className="font-rpg text-[11px] text-[#8b9bb4]">TENTATIVAS</div>
              <div className="mt-1 font-arcade text-xl text-[#38b764]">{attemptsUsed}</div>
            </div>
          ) : (
            <div className="pixel-box-mid p-3">
              <div className="font-rpg text-[11px] text-[#8b9bb4]">SEQUÊNCIA</div>
              <div className="mt-1 font-arcade text-sm text-[#e43b44]">ZERADA</div>
            </div>
          )}
        </div>

        {isVictory && (
          <p className="mt-3 font-rpg text-xs text-[#c0cbdc] tabular-nums">
            SEQUÊNCIA DE VITÓRIAS: <strong className="text-[#ffcd75]">{currentStreak}</strong>
          </p>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            ref={primaryButtonRef}
            type="button"
            onClick={onPlayAgain}
            className={`pixel-btn flex-1 py-3.5 font-arcade text-[11px] whitespace-nowrap cursor-pointer ${
              isVictory
                ? 'bg-[#38b764] text-[#090a14]'
                : 'bg-[#ffcd75] text-[#090a14]'
            }`}
          >
            {isVictory ? 'JOGAR NOVAMENTE' : 'TENTAR NOVAMENTE'}
          </button>

          <button
            type="button"
            onClick={onChangeStage}
            className="pixel-btn flex-1 bg-[#262b44] py-3.5 font-arcade text-[11px] text-[#f4f4f4] whitespace-nowrap cursor-pointer"
          >
            TROCAR FASE
          </button>
        </div>
      </div>
    </div>
  );
};
