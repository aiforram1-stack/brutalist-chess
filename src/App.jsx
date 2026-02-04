import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import ChessBoard from './components/ChessBoard';
import { useChessGame } from './hooks/useChessGame';
import { useBoardTilt } from './hooks/useBoardTilt';

export default function App() {
    const {
        chess,
        fen,
        moveHistory,
        selectedSquare,
        possibleMoves,
        gameOver,
        captured,
        pieceMap,
        onSquareClick,
        resetGame,
        lastCaptureSquare
    } = useChessGame();

    const { rotateX, rotateY } = useBoardTilt();
    const [theme, setTheme] = useState('dark');
    const [pieceTheme, setPieceTheme] = useState('industrial');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    return (
        <div className="h-[100dvh] w-full flex flex-col md:flex-row overflow-hidden font-brutalist uppercase transition-colors duration-500 bg-[var(--bg-color)] select-none">
            <Sidebar
                theme={theme}
                setTheme={setTheme}
                resetGame={resetGame}
                moveHistory={moveHistory}
                captured={captured}
                pieceTheme={pieceTheme}
                setPieceTheme={setPieceTheme}
                gameOver={gameOver}
                turn={fen.split(' ')[1]}
            />

            <ChessBoard
                chess={chess}
                fen={fen}
                selectedSquare={selectedSquare}
                possibleMoves={possibleMoves}
                onSquareClick={onSquareClick}
                pieceTheme={pieceTheme}
                pieceMap={pieceMap}
                rotateX={rotateX}
                rotateY={rotateY}
                lastCaptureSquare={lastCaptureSquare}
            />

            <AnimatePresence>
                {gameOver && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-12"
                    >
                        <h2 className="text-[10vw] font-black italic tracking-tighter mb-4 text-white text-center">
                            {gameOver.winner ? `${gameOver.winner}_WON` : 'DRAW'}
                        </h2>
                        <button
                            onPointerDown={resetGame}
                            className="px-12 py-5 bg-white text-black font-black text-xl hover:bg-concrete-grey transition-all"
                            aria-label="Reset Session"
                        >
                            RESET_SESSION
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
