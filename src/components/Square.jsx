import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Piece } from './Piece';
import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Square = React.memo(({ square, piece, isDark, isSelected, isPossible, isLastCapture, onSquareClick, pieceTheme, turn, pieceId, onHover }) => {
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseEnter = () => {
        setIsHovered(true);
        if (piece) {
            onHover(`${piece.color === 'w' ? 'WHITE' : 'BLACK'}_${piece.type === 'p' ? 'PAWN' : piece.type === 'r' ? 'ROOK' : piece.type === 'n' ? 'KNIGHT' : piece.type === 'b' ? 'BISHOP' : piece.type === 'q' ? 'QUEEN' : 'KING'}`);
        }
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        onHover(null);
    };

    return (
        <div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={cn(
                "relative aspect-square flex items-center justify-center select-none overflow-visible",
                isDark ? "bg-[var(--cell-dark)]" : "bg-[var(--cell-light)]",
                "concrete-texture transition-all duration-300",
                isSelected && "ring-2 ring-[var(--text-primary)] ring-inset z-40",
                isPossible && "bg-[var(--text-primary)]/10",
                (isHovered && piece || isLastCapture) && "z-50"
            )}
            style={{
                transformStyle: 'preserve-3d',
                zIndex: (isHovered && piece || isLastCapture) ? 50 : (isSelected ? 40 : (isPossible ? 30 : 0))
            }}
        >
            <AnimatePresence>
                {isLastCapture && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                            opacity: [0.3, 0.6, 0.3],
                            scale: [1, 1.1, 1],
                            boxShadow: [
                                "inset 0 0 10px rgba(255,255,255,0.2)",
                                "inset 0 0 30px rgba(255,255,255,0.5)",
                                "inset 0 0 10px rgba(255,255,255,0.2)"
                            ]
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="absolute inset-0 bg-white/20 z-10 pointer-events-none"
                    />
                )}
            </AnimatePresence>

            <div
                onPointerDown={(e) => {
                    e.preventDefault();
                    onSquareClick(square);
                }}
                className="absolute inset-0 z-20 cursor-pointer pointer-events-auto"
                style={{ transform: 'translateZ(25px)' }}
            />

            {isPossible && (
                <div
                    className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
                    style={{ transform: 'translateZ(5px)' }}
                >
                    <div className="w-3 h-3 bg-[var(--text-primary)]/50 rotate-45 border border-[var(--text-primary)]/20 shadow-lg" />
                </div>
            )}

            <AnimatePresence mode="popLayout">
                {piece && (
                    <div key={pieceId} className="w-full h-full pointer-events-none z-0 piece-depth">
                        <Piece
                            id={pieceId}
                            type={piece.type}
                            color={piece.color}
                            isBlackTurn={turn === 'b'}
                            pieceTheme={pieceTheme}
                            isHovered={isHovered}
                        />
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
});

export default Square;
