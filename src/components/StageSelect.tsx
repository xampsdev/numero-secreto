import React, { useState } from 'react';
import { DIFFICULTY_LIST } from '../constants/difficulties';
import type { DifficultyId, PlayerStats } from '../types/game';
import {
  DifficultyEmblem,
  MagicVaultSprite,
  PixelCrtIcon,
  PixelHeart,
  PixelSoundIcon,
  PixelStatsIcon,
  PixelTrophy,
} from './PixelIcons';
import { PWAInstallButton } from './PWAControls';

interface StageSelectProps {
  stats: PlayerStats;
  onSelectDifficulty: (id: DifficultyId) => void;
  onToggleMute: () => void;
  onToggleCrt: () => void;
  onResetStats: () => void;
}

export const StageSelect: React.FC<StageSelectProps> = ({
  stats,
  onSelectDifficulty,
  onToggleMute,
  onToggleCrt,
  onResetStats,
}) => {
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const winRate =
    stats.totalGames > 0 ? Math.round((stats.totalWins / stats.totalGames) * 100) : 0;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-5 sm:px-6 sm:py-8">
      {/* Top Arcade Bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 pb-6">
        <div className="flex items-center gap-3">
          <span className="font-arcade text-xs sm:text-sm tracking-wide text-[#ffcd75] whitespace-nowrap">
            NÚMERO SECRETO 3.0
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <PWAInstallButton />

          <button
            type="button"
            onClick={() => {
              setConfirmReset(false);
              setShowStatsModal(true);
            }}
            className="pixel-btn inline-flex min-h-[40px] items-center gap-2 bg-[#262b44] px-3 py-2 font-arcade text-[10px] text-[#f4f4f4] whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Abrir estatísticas do jogador"
          >
            <PixelStatsIcon size={16} />
            <span className="hidden sm:inline">ESTATÍSTICAS</span>
          </button>

          <button
            type="button"
            onClick={onToggleCrt}
            className="pixel-btn inline-flex min-h-[40px] min-w-[40px] items-center justify-center bg-[#262b44] px-2.5 py-2 cursor-pointer"
            aria-label={stats.crtEnabled ? 'Desativar efeito CRT' : 'Ativar efeito CRT'}
            aria-pressed={stats.crtEnabled}
            title={stats.crtEnabled ? 'CRT: Ligado' : 'CRT: Desligado'}
          >
            <PixelCrtIcon active={stats.crtEnabled} size={18} />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="pixel-btn inline-flex min-h-[40px] min-w-[40px] items-center justify-center bg-[#262b44] px-2.5 py-2 cursor-pointer"
            aria-label={stats.muted ? 'Ativar áudio 16-bit' : 'Silenciar áudio 16-bit'}
            aria-pressed={stats.muted}
            title={stats.muted ? 'Som: Mudo' : 'Som: Ligado'}
          >
            <PixelSoundIcon muted={stats.muted} size={18} />
          </button>
        </div>
      </header>

      {/* Title & Magic Vault Hero */}
      <section className="flex flex-col items-center text-center pt-2 pb-7 sm:pb-9">
        <div className="relative mb-4 flex items-center justify-center">
          <div
            className="pointer-events-none absolute h-28 w-28 opacity-45 blur-xl"
            style={{ background: 'radial-gradient(circle, #2ce8f5 0%, transparent 70%)' }}
            aria-hidden="true"
          />
          <MagicVaultSprite
            state="idle"
            size={104}
            className="animate-vault-float relative z-10"
          />
        </div>

        <p className="font-rpg text-xs sm:text-sm tracking-widest text-[#2ce8f5]">
          EDIÇÃO ARCADE 16-BIT
        </p>
        <h1 className="mt-2 font-arcade text-xl sm:text-3xl leading-snug text-[#ffcd75] [text-wrap:balance]">
          SELECIONE A FASE
        </h1>
        <p className="mt-3 max-w-xl font-rpg text-sm sm:text-base text-[#c0cbdc] leading-relaxed">
          O número secreto está selado no Cofre Mágico. Escolha o desafio e abra o tesouro antes
          que seus corações acabem.
        </p>

        {/* Compact Quick Stats Line (Unboxed clean metadata) */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-rpg text-xs sm:text-sm text-[#8b9bb4] tabular-nums">
          <span>
            VITÓRIAS: <strong className="text-[#38b764]">{stats.totalWins}</strong>
          </span>
          <span aria-hidden="true">/</span>
          <span>
            TAXA: <strong className="text-[#ffcd75]">{winRate}%</strong>
          </span>
          <span aria-hidden="true">/</span>
          <span>
            SEQUÊNCIA: <strong className="text-[#2ce8f5]">{stats.currentStreak}</strong>
          </span>
        </div>
      </section>

      {/* 3 Selectable Stage Cards */}
      <section aria-label="Fases de dificuldade" className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {DIFFICULTY_LIST.map((stage) => {
          const bestScore = stats.bestScores[stage.id];
          return (
            <article
              key={stage.id}
              className="pixel-box group flex flex-col justify-between p-5 transition-transform duration-150 hover:-translate-y-1"
            >
              <div>
                {/* Top Row: Emblem + Tag */}
                <div className="flex items-start justify-between gap-3">
                  <div className="pixel-box-mid flex h-14 w-14 items-center justify-center p-2">
                    <DifficultyEmblem difficulty={stage.id} size={38} />
                  </div>
                  <span
                    className="font-arcade text-[9px] tracking-wider"
                    style={{ color: stage.accentColor }}
                  >
                    {stage.tag}
                  </span>
                </div>

                {/* Mode Title & Description */}
                <h2
                  className="mt-4 font-arcade text-base sm:text-lg"
                  style={{ color: stage.accentColor }}
                >
                  {stage.name}
                </h2>
                <p className="mt-2 font-rpg text-xs sm:text-sm text-[#c0cbdc] leading-snug">
                  {stage.description}
                </p>

                {/* Stage Specs */}
                <dl className="mt-5 space-y-2.5 border-t-2 border-[#262b44] pt-4 font-rpg text-sm tabular-nums">
                  <div className="flex items-center justify-between">
                    <dt className="text-[#8b9bb4]">INTERVALO</dt>
                    <dd className="font-arcade text-xs text-[#f4f4f4]">
                      {stage.min} A {stage.max}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between">
                    <dt className="text-[#8b9bb4]">VIDA (HP)</dt>
                    <dd className="flex items-center gap-1.5 font-arcade text-xs text-[#e43b44]">
                      <PixelHeart filled size={16} />
                      <span>{stage.maxAttempts}</span>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between">
                    <dt className="text-[#8b9bb4]">RECORDE</dt>
                    <dd className="flex items-center gap-1.5 font-arcade text-[10px] text-[#ffcd75]">
                      <PixelTrophy size={15} />
                      <span>
                        {bestScore !== null
                          ? `${bestScore} TENT.`
                          : '---'}
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Start Stage Button */}
              <button
                type="button"
                onClick={() => onSelectDifficulty(stage.id)}
                className="pixel-btn mt-6 w-full py-3.5 font-arcade text-xs text-[#090a14] whitespace-nowrap cursor-pointer"
                style={{ backgroundColor: stage.accentColor }}
              >
                ▶ INICIAR {stage.name}
              </button>
            </article>
          );
        })}
      </section>

      {/* Statistics Modal */}
      {showStatsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="stats-modal-title"
        >
          <div className="pixel-box w-full max-w-md p-6">
            <div className="flex items-center justify-between gap-4 border-b-2 border-[#262b44] pb-4">
              <div className="flex items-center gap-2.5">
                <PixelTrophy size={22} />
                <h2 id="stats-modal-title" className="font-arcade text-sm text-[#ffcd75]">
                  ESTATÍSTICAS
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowStatsModal(false)}
                className="pixel-btn bg-[#262b44] px-3 py-1.5 font-arcade text-[10px] text-[#f4f4f4] cursor-pointer"
                aria-label="Fechar estatísticas"
              >
                X
              </button>
            </div>

            {/* Summary KPIs */}
            <div className="mt-5 grid grid-cols-2 gap-3 tabular-nums">
              <div className="pixel-box-mid p-3 text-center">
                <div className="font-rpg text-[11px] text-[#8b9bb4]">PARTIDAS</div>
                <div className="mt-1 font-arcade text-base text-[#f4f4f4]">
                  {stats.totalGames}
                </div>
              </div>
              <div className="pixel-box-mid p-3 text-center">
                <div className="font-rpg text-[11px] text-[#8b9bb4]">TAXA VITÓRIA</div>
                <div className="mt-1 font-arcade text-base text-[#38b764]">{winRate}%</div>
              </div>
              <div className="pixel-box-mid p-3 text-center">
                <div className="font-rpg text-[11px] text-[#8b9bb4]">SEQUÊNCIA ATUAL</div>
                <div className="mt-1 font-arcade text-base text-[#2ce8f5]">
                  {stats.currentStreak}
                </div>
              </div>
              <div className="pixel-box-mid p-3 text-center">
                <div className="font-rpg text-[11px] text-[#8b9bb4]">MELHOR SEQUÊNCIA</div>
                <div className="mt-1 font-arcade text-base text-[#ffcd75]">
                  {stats.bestStreak}
                </div>
              </div>
            </div>

            {/* Records Per Mode */}
            <div className="mt-5 border-t-2 border-[#262b44] pt-4">
              <h3 className="font-arcade text-[10px] text-[#c0cbdc]">
                RECORDES POR FASE (MENOS TENTATIVAS)
              </h3>
              <ul className="mt-3 space-y-2 font-rpg text-sm tabular-nums">
                {DIFFICULTY_LIST.map((stage) => {
                  const score = stats.bestScores[stage.id];
                  return (
                    <li
                      key={stage.id}
                      className="flex items-center justify-between bg-[#141626] px-3 py-2"
                    >
                      <span style={{ color: stage.accentColor }}>{stage.name}</span>
                      <span className="font-arcade text-xs text-[#ffcd75]">
                        {score !== null ? `${score} TENT.` : 'SEM RECORDE'}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Reset Data with 2-Step Confirmation */}
            <div className="mt-6 flex flex-col gap-3 border-t-2 border-[#262b44] pt-4">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="pixel-btn w-full bg-[#262b44] py-2.5 font-arcade text-[10px] text-[#e43b44] cursor-pointer"
                >
                  RESETAR DADOS
                </button>
              ) : (
                <div className="space-y-2">
                  <p className="text-center font-rpg text-xs text-[#e43b44]">
                    TEM CERTEZA? TODOS OS RECORDES SERÃO APAGADOS.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onResetStats();
                        setConfirmReset(false);
                      }}
                      className="pixel-btn bg-[#e43b44] py-2.5 font-arcade text-[10px] text-[#f4f4f4] cursor-pointer"
                    >
                      CONFIRMAR
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="pixel-btn bg-[#262b44] py-2.5 font-arcade text-[10px] text-[#f4f4f4] cursor-pointer"
                    >
                      CANCELAR
                    </button>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowStatsModal(false)}
                className="pixel-btn w-full bg-[#ffcd75] py-3 font-arcade text-xs text-[#090a14] cursor-pointer"
              >
                VOLTAR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
