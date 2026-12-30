import React from 'react';
import type { DifficultyId, VaultVisualState } from '../types/game';

interface SpriteProps {
  className?: string;
  size?: number;
}

/**
 * 24x24 SNES-style Magic Vault / Boss Entity Sprite
 * States: idle, hit, open-treasure, sealed-gameover
 */
export const MagicVaultSprite: React.FC<{
  state: VaultVisualState;
  className?: string;
  size?: number;
}> = ({ state, className = '', size = 128 }) => {
  const isOpen = state === 'open-treasure';
  const isHit = state === 'hit';
  const isSealed = state === 'sealed-gameover';

  const bodyMain = isHit ? '#ffccd5' : isSealed ? '#3b1d2a' : '#2f3659';
  const bodyShade = isHit ? '#e43b44' : isSealed ? '#241019' : '#1f243d';
  const bodyHighlight = isHit ? '#ffffff' : isSealed ? '#6b293b' : '#4a5588';
  const trimGold = isHit ? '#ffffff' : isSealed ? '#e43b44' : '#ffcd75';
  const trimGoldDark = isHit ? '#e43b44' : isSealed ? '#9e2835' : '#d98a2b';
  const eyeGlow = isHit ? '#ffffff' : isSealed ? '#e43b44' : '#2ce8f5';
  const eyeCore = isHit ? '#e43b44' : isSealed ? '#ffcd75' : '#ffffff';

  if (isOpen) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={className}
      >
        {/* Shadow */}
        <rect x="3" y="21" width="18" height="2" fill="#090a14" opacity="0.7" />
        {/* Open Lid tilted back */}
        <rect x="4" y="2" width="16" height="1" fill="#090a14" />
        <rect x="3" y="3" width="18" height="5" fill="#090a14" />
        <rect x="4" y="3" width="16" height="4" fill="#3a4466" />
        <rect x="5" y="3" width="14" height="1" fill="#5a6988" />
        {/* Lid Gold Trim */}
        <rect x="4" y="3" width="2" height="4" fill="#ffcd75" />
        <rect x="18" y="3" width="2" height="4" fill="#ffcd75" />
        <rect x="11" y="3" width="2" height="4" fill="#ffcd75" />
        <rect x="4" y="6" width="16" height="1" fill="#d98a2b" />

        {/* Radiant Inner Glow & Overflowing Treasure */}
        <rect x="3" y="8" width="18" height="4" fill="#090a14" />
        <rect x="4" y="8" width="16" height="3" fill="#ffeb99" />
        {/* Gold Coins Mound */}
        <rect x="5" y="7" width="3" height="2" fill="#ffcd75" />
        <rect x="6" y="7" width="1" height="1" fill="#ffffff" />
        <rect x="9" y="6" width="5" height="3" fill="#ffcd75" />
        <rect x="10" y="6" width="2" height="1" fill="#ffffff" />
        <rect x="15" y="7" width="4" height="2" fill="#ffcd75" />
        <rect x="16" y="7" width="1" height="1" fill="#ffffff" />
        {/* Gems inside treasure */}
        <rect x="8" y="8" width="2" height="2" fill="#2ce8f5" />
        <rect x="8" y="8" width="1" height="1" fill="#ffffff" />
        <rect x="14" y="8" width="2" height="2" fill="#e43b44" />
        <rect x="14" y="8" width="1" height="1" fill="#ffccd5" />
        <rect x="11" y="9" width="2" height="2" fill="#38b764" />

        {/* Lower Chest Base */}
        <rect x="2" y="11" width="20" height="10" fill="#090a14" />
        <rect x="3" y="12" width="18" height="8" fill="#2f3659" />
        <rect x="3" y="12" width="18" height="1" fill="#4a5588" />
        <rect x="3" y="18" width="18" height="2" fill="#1f243d" />
        {/* Gold Bands */}
        <rect x="3" y="12" width="2" height="8" fill="#ffcd75" />
        <rect x="4" y="12" width="1" height="8" fill="#d98a2b" />
        <rect x="19" y="12" width="2" height="8" fill="#ffcd75" />
        <rect x="20" y="12" width="1" height="8" fill="#d98a2b" />
        {/* Center Unlocked Emblem */}
        <rect x="10" y="12" width="4" height="4" fill="#ffcd75" />
        <rect x="11" y="13" width="2" height="2" fill="#38b764" />

        {/* Floating Sparkles */}
        <rect x="2" y="5" width="1" height="1" fill="#ffcd75" />
        <rect x="21" y="4" width="1" height="1" fill="#2ce8f5" />
        <rect x="12" y="1" width="1" height="1" fill="#ffffff" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {/* Ground Shadow */}
      <rect x="4" y="21" width="16" height="2" fill="#090a14" opacity="0.7" />

      {/* Outer Dark Outline */}
      <rect x="4" y="3" width="16" height="1" fill="#090a14" />
      <rect x="3" y="4" width="18" height="16" fill="#090a14" />
      <rect x="2" y="6" width="20" height="12" fill="#090a14" />

      {/* Main Vault Armor Body */}
      <rect x="4" y="4" width="16" height="15" fill={bodyMain} />
      <rect x="3" y="6" width="18" height="11" fill={bodyMain} />

      {/* Top Bevel Highlight & Bottom Shade */}
      <rect x="5" y="4" width="14" height="2" fill={bodyHighlight} />
      <rect x="4" y="17" width="16" height="2" fill={bodyShade} />

      {/* Corner Gold / Crimson Armored Brackets */}
      <rect x="4" y="4" width="3" height="3" fill={trimGold} />
      <rect x="4" y="6" width="3" height="1" fill={trimGoldDark} />
      <rect x="17" y="4" width="3" height="3" fill={trimGold} />
      <rect x="17" y="6" width="3" height="1" fill={trimGoldDark} />
      <rect x="4" y="16" width="3" height="3" fill={trimGold} />
      <rect x="4" y="18" width="3" height="1" fill={trimGoldDark} />
      <rect x="17" y="16" width="3" height="3" fill={trimGold} />
      <rect x="17" y="18" width="3" height="1" fill={trimGoldDark} />

      {/* Side Rivets / Horns */}
      <rect x="2" y="9" width="2" height="4" fill={trimGoldDark} />
      <rect x="2" y="9" width="1" height="2" fill={trimGold} />
      <rect x="20" y="9" width="2" height="4" fill={trimGoldDark} />
      <rect x="21" y="9" width="1" height="2" fill={trimGold} />

      {/* Crown Rune Crest */}
      <rect x="9" y="2" width="6" height="2" fill="#090a14" />
      <rect x="10" y="2" width="4" height="2" fill={trimGold} />
      <rect x="11" y="3" width="2" height="1" fill={eyeGlow} />

      {/* Inner Vault Door Frame */}
      <rect x="6" y="7" width="12" height="9" fill="#090a14" />
      <rect x="7" y="8" width="10" height="7" fill={bodyShade} />

      {/* Boss Glowing Rune Eyes & Keyhole Core */}
      {/* Left Eye */}
      <rect x="8" y="9" width="2" height="2" fill={eyeGlow} />
      <rect x="8" y="9" width="1" height="1" fill={eyeCore} />
      {/* Right Eye */}
      <rect x="14" y="9" width="2" height="2" fill={eyeGlow} />
      <rect x="14" y="9" width="1" height="1" fill={eyeCore} />

      {/* Center Keyhole / Mouth */}
      <rect x="11" y="11" width="2" height="2" fill={trimGold} />
      <rect x="11" y="13" width="2" height="2" fill={trimGoldDark} />
      <rect x="11" y="12" width="2" height="1" fill="#090a14" />

      {/* Hit Cracks */}
      {isHit && (
        <>
          <rect x="6" y="5" width="1" height="2" fill="#ffffff" />
          <rect x="7" y="7" width="1" height="2" fill="#ffffff" />
          <rect x="16" y="13" width="2" height="1" fill="#ffffff" />
          <rect x="17" y="14" width="1" height="2" fill="#ffffff" />
        </>
      )}

      {/* Crimson Chains & Lock Seal on Game Over */}
      {isSealed && (
        <>
          {/* Diagonal Chains */}
          <rect x="4" y="8" width="2" height="2" fill="#e43b44" />
          <rect x="6" y="10" width="2" height="2" fill="#9e2835" />
          <rect x="16" y="10" width="2" height="2" fill="#9e2835" />
          <rect x="18" y="8" width="2" height="2" fill="#e43b44" />
          <rect x="4" y="14" width="2" height="2" fill="#e43b44" />
          <rect x="6" y="12" width="2" height="2" fill="#9e2835" />
          <rect x="16" y="12" width="2" height="2" fill="#9e2835" />
          <rect x="18" y="14" width="2" height="2" fill="#e43b44" />
          {/* Crimson X Seal over Core */}
          <rect x="10" y="10" width="4" height="4" fill="#090a14" />
          <rect x="10" y="10" width="1" height="1" fill="#e43b44" />
          <rect x="13" y="10" width="1" height="1" fill="#e43b44" />
          <rect x="11" y="11" width="2" height="2" fill="#e43b44" />
          <rect x="10" y="13" width="1" height="1" fill="#e43b44" />
          <rect x="13" y="13" width="1" height="1" fill="#e43b44" />
        </>
      )}
    </svg>
  );
};

/**
 * 16x16 Classic 16-bit Pixel Heart (Full / Empty)
 */
export const PixelHeart: React.FC<{
  filled: boolean;
  className?: string;
  size?: number;
}> = ({ filled, className = '', size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    {/* Outline */}
    <rect x="3" y="2" width="4" height="1" fill="#090a14" />
    <rect x="9" y="2" width="4" height="1" fill="#090a14" />
    <rect x="2" y="3" width="1" height="1" fill="#090a14" />
    <rect x="7" y="3" width="2" height="1" fill="#090a14" />
    <rect x="13" y="3" width="1" height="1" fill="#090a14" />
    <rect x="1" y="4" width="1" height="4" fill="#090a14" />
    <rect x="14" y="4" width="1" height="4" fill="#090a14" />
    <rect x="2" y="8" width="1" height="2" fill="#090a14" />
    <rect x="13" y="8" width="1" height="2" fill="#090a14" />
    <rect x="3" y="10" width="1" height="1" fill="#090a14" />
    <rect x="12" y="10" width="1" height="1" fill="#090a14" />
    <rect x="4" y="11" width="1" height="1" fill="#090a14" />
    <rect x="11" y="11" width="1" height="1" fill="#090a14" />
    <rect x="5" y="12" width="1" height="1" fill="#090a14" />
    <rect x="10" y="12" width="1" height="1" fill="#090a14" />
    <rect x="6" y="13" width="1" height="1" fill="#090a14" />
    <rect x="9" y="13" width="1" height="1" fill="#090a14" />
    <rect x="7" y="14" width="2" height="1" fill="#090a14" />

    {/* Fill */}
    <rect x="3" y="3" width="4" height="1" fill={filled ? '#e43b44' : '#262b44'} />
    <rect x="9" y="3" width="4" height="1" fill={filled ? '#e43b44' : '#262b44'} />
    <rect x="2" y="4" width="12" height="4" fill={filled ? '#e43b44' : '#262b44'} />
    <rect x="3" y="8" width="10" height="2" fill={filled ? '#e43b44' : '#262b44'} />
    <rect x="4" y="10" width="8" height="1" fill={filled ? '#b82534' : '#1a1c2c'} />
    <rect x="5" y="11" width="6" height="1" fill={filled ? '#b82534' : '#1a1c2c'} />
    <rect x="6" y="12" width="4" height="1" fill={filled ? '#b82534' : '#1a1c2c'} />
    <rect x="7" y="13" width="2" height="1" fill={filled ? '#b82534' : '#1a1c2c'} />

    {/* Pixel Specular Highlight */}
    {filled && (
      <>
        <rect x="3" y="4" width="2" height="1" fill="#ff9eb5" />
        <rect x="3" y="5" width="1" height="2" fill="#ffffff" />
      </>
    )}
  </svg>
);

/**
 * 16x16 Directional Pixel Arrow (up = MAIOR, down = MENOR)
 */
export const PixelArrow: React.FC<{
  direction: 'up' | 'down';
  color?: string;
  className?: string;
  size?: number;
}> = ({ direction, color = '#ffcd75', className = '', size = 20 }) => {
  const isUp = direction === 'up';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      style={isUp ? undefined : { transform: 'rotate(180deg)' }}
    >
      <rect x="7" y="1" width="2" height="1" fill="#090a14" />
      <rect x="5" y="2" width="6" height="2" fill="#090a14" />
      <rect x="3" y="4" width="10" height="2" fill="#090a14" />
      <rect x="1" y="6" width="14" height="3" fill="#090a14" />
      <rect x="5" y="9" width="6" height="6" fill="#090a14" />

      <rect x="7" y="2" width="2" height="2" fill={color} />
      <rect x="5" y="4" width="6" height="2" fill={color} />
      <rect x="3" y="6" width="10" height="2" fill={color} />
      <rect x="6" y="8" width="4" height="6" fill={color} />
      {/* Top highlight */}
      <rect x="7" y="3" width="1" height="2" fill="#ffffff" opacity="0.65" />
    </svg>
  );
};

/**
 * 16x16 Sound Toggle Icon (on / muted)
 */
export const PixelSoundIcon: React.FC<{
  muted: boolean;
  className?: string;
  size?: number;
}> = ({ muted, className = '', size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    {/* Speaker Cone */}
    <rect x="2" y="6" width="3" height="4" fill={muted ? '#8b9bb4' : '#ffcd75'} />
    <rect x="5" y="5" width="1" height="6" fill={muted ? '#8b9bb4' : '#ffcd75'} />
    <rect x="6" y="4" width="1" height="8" fill={muted ? '#8b9bb4' : '#ffcd75'} />
    <rect x="7" y="3" width="2" height="10" fill={muted ? '#6c7a96' : '#f77622'} />
    <rect x="7" y="3" width="1" height="10" fill={muted ? '#8b9bb4' : '#ffcd75'} />

    {muted ? (
      <>
        {/* Red X */}
        <rect x="10" y="5" width="1" height="1" fill="#e43b44" />
        <rect x="14" y="5" width="1" height="1" fill="#e43b44" />
        <rect x="11" y="6" width="1" height="1" fill="#e43b44" />
        <rect x="13" y="6" width="1" height="1" fill="#e43b44" />
        <rect x="12" y="7" width="1" height="2" fill="#e43b44" />
        <rect x="11" y="9" width="1" height="1" fill="#e43b44" />
        <rect x="13" y="9" width="1" height="1" fill="#e43b44" />
        <rect x="10" y="10" width="1" height="1" fill="#e43b44" />
        <rect x="14" y="10" width="1" height="1" fill="#e43b44" />
      </>
    ) : (
      <>
        {/* Cyan Sound Waves */}
        <rect x="10" y="6" width="1" height="4" fill="#2ce8f5" />
        <rect x="11" y="5" width="1" height="1" fill="#2ce8f5" />
        <rect x="11" y="10" width="1" height="1" fill="#2ce8f5" />
        <rect x="13" y="4" width="1" height="8" fill="#38b764" />
        <rect x="12" y="3" width="1" height="1" fill="#38b764" />
        <rect x="12" y="12" width="1" height="1" fill="#38b764" />
      </>
    )}
  </svg>
);

/**
 * 16x16 Difficulty Emblems (Easy: Emerald Slime/Star, Normal: Blue Shield/Sword, Hardcore: Crowned Skull)
 */
export const DifficultyEmblem: React.FC<{
  difficulty: DifficultyId;
  className?: string;
  size?: number;
}> = ({ difficulty, className = '', size = 36 }) => {
  if (difficulty === 'easy') {
    // 16-bit Emerald Star Slime
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={className}
      >
        <rect x="6" y="1" width="4" height="1" fill="#090a14" />
        <rect x="4" y="2" width="8" height="2" fill="#090a14" />
        <rect x="2" y="4" width="12" height="9" fill="#090a14" />
        <rect x="3" y="13" width="10" height="1" fill="#090a14" />
        {/* Slime Body */}
        <rect x="6" y="2" width="4" height="2" fill="#63c74d" />
        <rect x="4" y="4" width="8" height="2" fill="#63c74d" />
        <rect x="3" y="6" width="10" height="5" fill="#38b764" />
        <rect x="4" y="11" width="8" height="2" fill="#25714c" />
        {/* Highlight */}
        <rect x="5" y="4" width="2" height="2" fill="#a7f070" />
        <rect x="5" y="4" width="1" height="1" fill="#ffffff" />
        {/* Cute Arcade Eyes */}
        <rect x="5" y="8" width="2" height="2" fill="#090a14" />
        <rect x="5" y="8" width="1" height="1" fill="#ffffff" />
        <rect x="9" y="8" width="2" height="2" fill="#090a14" />
        <rect x="9" y="8" width="1" height="1" fill="#ffffff" />
        {/* Sparkle Star */}
        <rect x="13" y="2" width="1" height="3" fill="#ffcd75" />
        <rect x="12" y="3" width="3" height="1" fill="#ffcd75" />
      </svg>
    );
  }

  if (difficulty === 'normal') {
    // 16-bit Knight Shield + Crossed Sword Emblem
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={className}
      >
        {/* Outline */}
        <rect x="3" y="1" width="10" height="1" fill="#090a14" />
        <rect x="2" y="2" width="12" height="7" fill="#090a14" />
        <rect x="3" y="9" width="10" height="3" fill="#090a14" />
        <rect x="5" y="12" width="6" height="2" fill="#090a14" />
        <rect x="7" y="14" width="2" height="1" fill="#090a14" />

        {/* Gold Border */}
        <rect x="3" y="2" width="10" height="7" fill="#ffcd75" />
        <rect x="4" y="9" width="8" height="2" fill="#d98a2b" />
        <rect x="6" y="11" width="4" height="2" fill="#d98a2b" />
        <rect x="7" y="13" width="2" height="1" fill="#ffcd75" />

        {/* Ice Blue Shield Field */}
        <rect x="4" y="3" width="8" height="5" fill="#3b82f6" />
        <rect x="5" y="8" width="6" height="2" fill="#2563eb" />
        <rect x="6" y="10" width="4" height="2" fill="#1d4ed8" />

        {/* Pixel Sword Center */}
        <rect x="7" y="3" width="2" height="7" fill="#f4f4f4" />
        <rect x="8" y="3" width="1" height="7" fill="#2ce8f5" />
        <rect x="5" y="8" width="6" height="1" fill="#ffcd75" />
        <rect x="7" y="9" width="2" height="2" fill="#f77622" />
      </svg>
    );
  }

  // Hardcore: 16-bit Crowned Boss Skull
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {/* Gold Boss Crown */}
      <rect x="4" y="1" width="1" height="3" fill="#ffcd75" />
      <rect x="7" y="1" width="2" height="3" fill="#ffcd75" />
      <rect x="11" y="1" width="1" height="3" fill="#ffcd75" />
      <rect x="4" y="3" width="8" height="2" fill="#d98a2b" />
      <rect x="5" y="3" width="6" height="1" fill="#ffcd75" />
      <rect x="7" y="3" width="2" height="1" fill="#e43b44" />

      {/* Skull Outline */}
      <rect x="3" y="5" width="10" height="7" fill="#090a14" />
      <rect x="2" y="6" width="12" height="5" fill="#090a14" />
      <rect x="4" y="12" width="8" height="3" fill="#090a14" />

      {/* Skull Bone */}
      <rect x="4" y="5" width="8" height="6" fill="#f4f4f4" />
      <rect x="3" y="6" width="10" height="4" fill="#f4f4f4" />
      <rect x="4" y="10" width="8" height="1" fill="#c0cbdc" />
      <rect x="5" y="11" width="6" height="3" fill="#f4f4f4" />

      {/* Glowing Crimson Boss Eyes */}
      <rect x="4" y="7" width="3" height="2" fill="#090a14" />
      <rect x="5" y="8" width="1" height="1" fill="#e43b44" />
      <rect x="9" y="7" width="3" height="2" fill="#090a14" />
      <rect x="10" y="8" width="1" height="1" fill="#e43b44" />

      {/* Nose & Teeth */}
      <rect x="7" y="10" width="2" height="1" fill="#090a14" />
      <rect x="6" y="12" width="1" height="2" fill="#090a14" />
      <rect x="9" y="12" width="1" height="2" fill="#090a14" />
    </svg>
  );
};

/**
 * 16x16 Gold Trophy / Record Icon
 */
export const PixelTrophy: React.FC<SpriteProps> = ({ className = '', size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <rect x="3" y="1" width="10" height="1" fill="#090a14" />
    <rect x="1" y="2" width="14" height="5" fill="#090a14" />
    <rect x="3" y="7" width="10" height="3" fill="#090a14" />
    <rect x="6" y="10" width="4" height="2" fill="#090a14" />
    <rect x="3" y="12" width="10" height="3" fill="#090a14" />

    {/* Handles */}
    <rect x="2" y="3" width="2" height="3" fill="#d98a2b" />
    <rect x="12" y="3" width="2" height="3" fill="#d98a2b" />
    <rect x="2" y="4" width="1" height="1" fill="#090a14" />
    <rect x="13" y="4" width="1" height="1" fill="#090a14" />

    {/* Cup */}
    <rect x="4" y="2" width="8" height="6" fill="#ffcd75" />
    <rect x="5" y="2" width="2" height="5" fill="#fff5cc" />
    <rect x="10" y="2" width="2" height="6" fill="#d98a2b" />
    <rect x="5" y="8" width="6" height="1" fill="#d98a2b" />

    {/* Stem & Base */}
    <rect x="7" y="9" width="2" height="3" fill="#ffcd75" />
    <rect x="4" y="13" width="8" height="1" fill="#f77622" />
    <rect x="5" y="12" width="6" height="1" fill="#ffcd75" />
  </svg>
);

/**
 * 16x16 CRT Scanline Monitor Toggle Icon
 */
export const PixelCrtIcon: React.FC<{ active: boolean; className?: string; size?: number }> = ({
  active,
  className = '',
  size = 18,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <rect x="1" y="2" width="14" height="10" fill={active ? '#2ce8f5' : '#6c7a96'} />
    <rect x="2" y="3" width="12" height="8" fill="#0f0f1b" />
    {/* Scanlines inside monitor */}
    <rect x="3" y="4" width="10" height="1" fill={active ? '#2ce8f5' : '#3a4466'} opacity="0.7" />
    <rect x="3" y="6" width="10" height="1" fill={active ? '#2ce8f5' : '#3a4466'} opacity="0.45" />
    <rect x="3" y="8" width="10" height="1" fill={active ? '#2ce8f5' : '#3a4466'} opacity="0.7" />
    {/* Stand */}
    <rect x="6" y="12" width="4" height="1" fill={active ? '#2ce8f5' : '#6c7a96'} />
    <rect x="4" y="13" width="8" height="1" fill={active ? '#2ce8f5' : '#6c7a96'} />
  </svg>
);

/**
 * 16x16 Stats Bar Chart Icon
 */
export const PixelStatsIcon: React.FC<SpriteProps> = ({ className = '', size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <rect x="2" y="13" width="12" height="2" fill="#ffcd75" />
    <rect x="3" y="8" width="2" height="5" fill="#3b82f6" />
    <rect x="7" y="4" width="2" height="9" fill="#38b764" />
    <rect x="11" y="6" width="2" height="7" fill="#a855f7" />
  </svg>
);
