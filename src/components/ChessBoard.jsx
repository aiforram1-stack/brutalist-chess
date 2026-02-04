import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Square from './Square';

const ChessBoard = ({
    chess,
    fen,
    selectedSquare,
    possibleMoves,
    onSquareClick,
    pieceTheme,
    pieceMap,
    rotateX,
    rotateY,
    lastCaptureSquare
}) => {
    const [hoverInfo, setHoverInfo] = useState(null);

    const board = useMemo(() => {
        const squares = [];
        const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
        const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
        for (let r = 0; r < 8; r++) {
            for (let f = 0; f < 8; f++) {
                const square = files[f] + ranks[r];
                const piece = chess.get(square);
                const turn = fen.split(' ')[1];
                squares.push(
                    <Square
                        key={square}
                        square={square}
                        piece={piece}
                        pieceId={pieceMap[square]}
                        isDark={(r + f) % 2 === 1}
                        isSelected={selectedSquare === square}
                        isPossible={possibleMoves.includes(square)}
                        isLastCapture={lastCaptureSquare === square}
                        onSquareClick={onSquareClick}
                        onHover={setHoverInfo}
                        pieceTheme={pieceTheme}
                        turn={turn}
                    />
                );
            }
        }
        return squares;
    }, [fen, selectedSquare, possibleMoves, onSquareClick, pieceTheme, pieceMap, chess, lastCaptureSquare]);

    return (
        <main className="flex-1 relative flex flex-col items-center justify-center p-4 md:p-12 z-10 scene-3d overflow-hidden">
            <motion.div
                style={{ rotateX, rotateY }}
                className="w-full max-w-[min(70vh,90vw)] aspect-square grid grid-cols-8 p-1 bg-[#111] extruded-board board-3d shadow-2xl transform-gpu"
            >
                {board}
            </motion.div>

            <div className="mt-12 h-4 flex items-center justify-center overflow-visible pointer-events-none z-50">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={hoverInfo || 'none'}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 0.4, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.15 }}
                        className="text-[10px] tracking-[0.4em] font-mono text-[var(--text-primary)] whitespace-nowrap"
                    >
                        {hoverInfo || "---"}
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="absolute inset-0 environmental-shadow pointer-events-none" />
        </main>
    );
};

export default ChessBoard;
