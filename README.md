# Número Secreto 3.0 — 16-Bit Arcade Edition

Jogo web interativo de adivinhação numérica com estética inspirada na era 16-bit (SNES / Mega Drive). O número secreto atua como um cofre selado: cada palpite incorreto reduz a barra de vida (HP) do jogador e aciona reações visuais, sonoras e dicas dinâmicas em estilo RPG.

**Deploy:** https://xampsdev.github.io/numero-secreto/  
**Repositório:** https://github.com/xampsdev/numero-secreto

---

## Preview

![Preview Desktop](./previa/ns-desktop.png)
<!--![Preview Mobile](./previa/ns-mobile.png)-->

---

## Evolução do Projeto (v2.0 para v3.0)

- **Migração de Stack:** Reescrito de HTML5, CSS3 e JavaScript Vanilla para React 18, TypeScript, Vite e Tailwind CSS.
- **Arquitetura Modular:** Separação de responsabilidades em hooks customizados, máquina de estados do jogo, motor de áudio nativo e camada de persistência.
- **UI/UX e Game Feel:** Interface mobile-first com identidade visual 16-bit, sprites em SVG pixel art (`shape-rendering="crispEdges"`), tipografia arcade (`Press Start 2P` e `Silkscreen`) e feedback físico a cada interação.
- **CI/CD:** Deploy automatizado para o GitHub Pages via GitHub Actions.

---

## Funcionalidades

- **Seleção de Fase (Dificuldades):**
  - **Fácil (Treino):** intervalo de 1 a 50 | 7 tentativas (HP)
  - **Normal (Clássico):** intervalo de 1 a 100 | 8 tentativas (HP)
  - **Hardcore (Chefe Final):** intervalo de 1 a 1000 | 11 tentativas (HP)
- **Game Feel e Feedback Imediato:**
  - Animações de *screen shake* e *hit-flash* no cofre a cada erro.
  - Sistema de proximidade térmica (**Fervendo**, **Quente**, **Morno** e **Congelando**) com alteração de cor e aura.
  - Indicadores direcionais pixelados (**MAIOR** / **MENOR**) e caixa de diálogo RPG com efeito máquina de escrever.
- **Barra de Intervalo Dinâmico (Radar):** Estreitamento visual em tempo real dos limites mínimo e máximo conforme os palpites são registrados.
- **Controles Híbridos:** Suporte completo a teclado físico (`0-9`, `Enter`, `Backspace`, `Escape`) e teclado numérico arcade em tela para uso confortável em dispositivos móveis.
- **Motor de Áudio 16-bit Nativo:** Efeitos sonoros chiptune sintetizados em tempo real via **Web Audio API** (sem dependência de arquivos MP3/WAV), com controle de Mute/Unmute visível na HUD.
- **Histórico e Persistência:** Histórico de palpites por rodada e salvamento local (`localStorage`) de recordes por dificuldade, taxa de vitória e sequência de vitórias (*streak*).
- **Acessibilidade e PWA:** Suporte a `aria-live`, navegação por teclado, respeito a `prefers-reduced-motion` e funcionamento offline via Web App Manifest e Service Worker.

---

## Tecnologias Utilizadas

- **React 18** + **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Web Audio API** (síntese de áudio nativa)
- **LocalStorage API**
- **PWA** (Service Worker e Web App Manifest)
- **GitHub Actions** + **GitHub Pages**

---

## Estrutura do Projeto

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # Pipeline de build e deploy no GitHub Pages
├── public/
│   ├── icon.svg                # Favicon e ícone principal em SVG
│   ├── manifest.webmanifest    # Configuração PWA
│   └── sw.js                   # Service Worker para cache offline
├── src/
│   ├── components/
│   │   ├── EndGameModal.tsx    # Tela de vitória e game over
│   │   ├── GameArena.tsx       # HUD, cofre, radar, diálogo RPG e teclado arcade
│   │   ├── PixelIcons.tsx      # Sprites e ícones pixel art em SVG inline
│   │   └── StageSelect.tsx     # Seleção de dificuldade e estatísticas
│   ├── constants/
│   │   └── difficulties.ts     # Configuração dos modos de jogo
│   ├── hooks/
│   │   ├── useGame.ts          # Lógica principal, validação e estado do jogo
│   │   └── useTypewriter.ts    # Efeito máquina de escrever acessível
│   ├── types/
│   │   └── game.ts             # Tipagens TypeScript do domínio
│   ├── utils/
│   │   ├── soundEngine.ts      # Sintetizador 16-bit com Web Audio API
│   │   └── storage.ts          # Leitura e gravação segura no localStorage
│   ├── index.css               # Diretivas Tailwind e animações 16-bit
│   └── main.tsx                # Ponto de entrada e registro do Service Worker
├── index.html
├── package.json
└── vite.config.ts

```

Autor

Desenvolvido por Alexandre Araujo Pereira (XAN)

GitHub: https://github.com/xampsdev
