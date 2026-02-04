# BRUTALIST CHESS

A stripped-back, high-fidelity chess experience focused on raw aesthetics and volumetric interaction. Built with React, Vite, and Framer Motion.

![Brutalist Chess Gameplay](/Users/ramkumar/.gemini/antigravity/brain/2f02ebbd-0909-4529-b23f-603baeb0ef27/brutallist_chess_final_verification_v2_1770202684077.webp)

![Final Board State](/Users/ramkumar/.gemini/antigravity/brain/2f02ebbd-0909-4529-b23f-603baeb0ef27/final_board_state_brutalist_chess_1770202757036.png)

## Design Philosophy

This project adheres to a strict "Digital Brutalism" aesthetic. Every interaction is designed to feel deliberate, tactile, and heavy. The UI discards traditional ornamentation in favor of raw typography, high-contrast states, and subtle 3D depth.

### Core Mechanics

- **Volumetric Interaction**: Pieces "rise" on hover, casting dynamic shadows.
- **Precision Movement**: Smooth, spring-based animations coupled with digital "verification" logs.
- **Edition Themes**: Four curated visual modes:
  - **Industrial**: The default high-contrast blueprint.
  - **Geometric**: Abstract primitive shapes.
  - **Schematic**: Technical line-work.
  - **Metallic**: Dual-tone steel finishes (Chrome vs. Onyx).
- **Independent Manifest**: A scrollable command log that keeps essential game data fixed and accessible.
- **Elimination Glow**: Instant visual feedback on capture squares.

## Installation

Ensure you have [Node.js](https://nodejs.org/) installed.

```bash
# Clone the repository
git clone <your-repo-url>
cd brutalist-chess

# Install dependencies
npm install

# Start the development server
npm run dev
```

## How to Play

1. **Start Session**: Click a piece to see available moves marked by digital indicators.
2. **Move**: Click a destination square to execute a move.
3. **Themes**: Use the selectors in the right sidebar to switch piece collections instantly.
4. **Logs**: Monitor the `MANIFEST_LOG` for real-time move verification.
5. **Captured Units**: View defeated pieces in the `ARCHIVE_ELIMINATED` section.

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Animations**: Framer Motion
- **Game Logic**: Chess.js
- **Styling**: Tailwind CSS / Vanilla CSS

## Development

To build the project for production:

```bash
npm run build
```

The production-ready assets will be in the `dist/` folder.
