import React from 'react';
import { EndGameModal } from './components/EndGameModal';
import { GameArena } from './components/GameArena';
import { OfflineIndicator } from './components/PWAControls';
import { StageSelect } from './components/StageSelect';
import { useGame } from './hooks/useGame';

export const App: React.FC = () => {
  const game = useGame();
  const currentYear = new Date().getFullYear();

  return (
    <div className="arcade-grid-bg relative flex min-h-screen flex-col text-[#f4f4f4]">
      {/* Toggleable Low-Opacity CRT Scanlines */}
      {game.stats.crtEnabled && <div className="crt-scanlines" aria-hidden="true" />}

      {/* Main Content */}
      <main className="relative z-10 flex flex-1 flex-col">
        {game.screen === 'stage-select' ? (
          <StageSelect
            stats={game.stats}
            onSelectDifficulty={game.selectDifficulty}
            onToggleMute={game.toggleMute}
            onToggleCrt={game.toggleCrt}
            onResetStats={game.resetPlayerStats}
          />
        ) : (
          <GameArena
            difficulty={game.difficulty}
            status={game.status}
            remainingAttempts={game.remainingAttempts}
            maxAttempts={game.maxAttempts}
            currentMin={game.currentMin}
            currentMax={game.currentMax}
            guesses={game.guesses}
            inputValue={game.inputValue}
            dialogueText={game.dialogueText}
            dialogueKey={game.dialogueKey}
            vaultState={game.vaultState}
            isShaking={game.isShaking}
            lostHeartIndex={game.lostHeartIndex}
            lastThermal={game.lastThermal}
            lastDirection={game.lastDirection}
            muted={game.stats.muted}
            crtEnabled={game.stats.crtEnabled}
            onBackToStages={game.goToStageSelect}
            onAppendDigit={game.appendDigit}
            onBackspace={game.backspace}
            onClear={game.clearInput}
            onSubmitGuess={game.submitGuess}
            onToggleMute={game.toggleMute}
            onToggleCrt={game.toggleCrt}
          />
        )}
      </main>

      {/* Victory / Game Over Modal Overlay */}
      {game.screen === 'playing' && game.status !== 'playing' && (
        <EndGameModal
          status={game.status}
          difficulty={game.difficulty}
          secretNumber={game.secretNumber}
          attemptsUsed={game.attemptsUsed}
          isNewRecord={game.isNewRecord}
          currentStreak={game.stats.currentStreak}
          onPlayAgain={game.restartRound}
          onChangeStage={game.goToStageSelect}
        />
      )}

      {/* Offline Connectivity Indicator */}
      <OfflineIndicator />

      {/* Minimal 16-Bit Footer */}
      <footer className="relative z-10 border-t-2 border-[#1a1c2c] px-4 py-4 text-center font-rpg text-xs text-[#8b9bb4]">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-1 sm:flex-row sm:gap-4">
          <span>
            Criado por{' '}
            <a
              href="https://github.com/xampsdev"
              target="_blank"
              rel="noreferrer"
              className="pixel-focus font-arcade text-[10px] text-[#ffcd75] underline decoration-[#ffcd75]/50 underline-offset-4 hover:text-[#2ce8f5]"
            >
              XAN
            </a>
          </span>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span>Número Secreto 3.0 © {currentYear}</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
