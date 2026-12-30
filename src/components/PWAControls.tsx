import React, { useState } from 'react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        className="pixel-btn inline-flex items-center gap-2 bg-[#38b764] px-3 py-2 font-arcade text-[10px] text-[#090a14] whitespace-nowrap shrink-0 cursor-pointer"
        aria-label="Instalar aplicativo Número Secreto 3.0"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="7" y="2" width="2" height="7" fill="#090a14" />
          <rect x="4" y="6" width="8" height="2" fill="#090a14" />
          <rect x="6" y="8" width="4" height="2" fill="#090a14" />
          <rect x="2" y="12" width="12" height="2" fill="#090a14" />
        </svg>
        INSTALAR
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="pixel-btn inline-flex items-center gap-2 bg-[#262b44] px-3 py-2 font-arcade text-[10px] text-[#ffcd75] whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Como instalar no iPhone ou iPad"
        >
          INSTALAR iOS
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="pixel-box w-full max-w-sm p-6 text-left">
              <h3 id="ios-install-title" className="font-arcade text-xs text-[#ffcd75]">
                INSTALAR NO iPHONE / iPAD
              </h3>
              <ol className="mt-4 space-y-3 font-rpg text-sm text-[#f4f4f4] leading-relaxed">
                <li>1. Toque no botão COMPARTILHAR na barra do Safari.</li>
                <li>2. Role para baixo e toque em ADICIONAR À TELA DE INÍCIO.</li>
                <li>3. Confirme para jogar em tela cheia, inclusive offline.</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="pixel-btn mt-6 w-full bg-[#ffcd75] py-3 font-arcade text-[11px] text-[#090a14] cursor-pointer"
              >
                FECHAR
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pixel-box fixed bottom-4 left-4 z-50 px-3 py-2 font-arcade text-[10px] text-[#ffcd75]"
    >
      MODO OFFLINE ATIVO
    </div>
  );
};
