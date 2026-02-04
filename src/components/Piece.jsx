import React from 'react';
import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export function getPieceIcons(theme) {
    const industrial = {
        p: <path d="M12 2v20M8 6h8M6 22h12" />,
        r: <path d="M4 2v20h16V2h-4v4h-2V2h-4v4H8V2H4z" />,
        n: <path d="M16 22V6C16 4 15 2 12 2s-4 2-4 4v2l-3 3v4l3-2v9h8z" />,
        b: <path d="M12 2L8 6v16h8V6l-4-4z" />,
        q: <path d="M12 2v20M4 2l4 20h8l4-20M12 2l-4 4M12 2l4 4" />,
        k: <path d="M12 2v20M2 12h20M7 7l10 10M17 7L7 17" />,
    };

    const geometric = {
        p: <circle cx="12" cy="12" r="6" />,
        r: <rect x="6" y="6" width="12" height="12" />,
        n: <path d="M6 18L18 6v12H6z" />,
        b: <path d="M12 4l8 16H4z" />,
        q: <path d="M12 2l8 10-8 10-8-10z" />,
        k: <path d="M12 2v20M2 12h20" />,
    };

    const schematic = {
        p: <path d="M12 4v4M10 8h4M8 20h8" />,
        r: <path d="M4 4h16v16H4z" />,
        n: <path d="M12 4L4 12v8h8V4z" />,
        b: <path d="M12 4L6 20h12z" />,
        q: <path d="M4 12L12 4l8 8-8 8z" />,
        k: <path d="M12 4l8 8-8 8-8-8zM12 2v2M2 12h2M22 12h2M12 22v2" />,
    };

    const metallic = {
        p: <path d="M12 2v20M8 6h8M6 22h12M12 10h.01M12 14h.01" />,
        r: <path d="M4 2v20h16V2h-4v4h-2V2h-4v4H8V2H4z M12 12v.01" />,
        n: <path d="M16 22V6C16 4 15 2 12 2s-4 2-4 4v2l-3 3v4l3-2v9h8z M12 10h.01" />,
        b: <path d="M12 2L8 6v16h8V6l-4-4z M12 12h.01" />,
        q: <path d="M12 2v20M4 2l4 20h8l4-20M12 2l-4 4M12 2l4 4 M12 12h.01" />,
        k: <path d="M12 2v20M2 12h20M7 7l10 10M17 7L7 17 M12 12h.01" />,
    };

    return theme === 'geometric' ? geometric : theme === 'schematic' ? schematic : theme === 'metallic' ? metallic : industrial;
}

export function Piece({ type, color, isBlackTurn, pieceTheme, id, isHovered }) {
    const isWhite = color === 'w';
    const icons = getPieceIcons(pieceTheme);
    const isMetallic = pieceTheme === 'metallic';

    return (
        <motion.div
            layoutId={id}
            initial={{ scale: 0.8, opacity: 0, y: 0 }}
            animate={{
                scale: 1,
                opacity: 1,
                y: isHovered ? -8 : 0,
                transition: {
                    y: { type: "spring", stiffness: 300, damping: 20 },
                    default: { type: "spring", stiffness: 250, damping: 25 }
                }
            }}
            exit={{
                scale: 0.5,
                opacity: 0,
                filter: "brightness(2) blur(10px)",
                transition: { duration: 0.2, ease: "easeIn" }
            }}
            transition={{
                type: "spring",
                stiffness: 250,
                damping: 25,
                opacity: { duration: 0.2 }
            }}
            className={cn(
                "w-full h-full flex items-center justify-center pointer-events-none relative",
                !isMetallic && (isWhite ? "text-white filter drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" : "text-black filter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"),
                isMetallic && "metallic-piece",
                !isWhite && !isBlackTurn && "opacity-60"
            )}
            style={{ transformStyle: 'preserve-3d' }}
        >
            <div className="relative w-4/5 h-4/5 flex items-center justify-center" style={{ transform: 'translateZ(10px)' }}>
                {isMetallic && (
                    <div className="absolute inset-0 opacity-40 blur-[2px] translate-y-0.5 translate-x-0.5">
                        <svg viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="4">
                            {icons[type]}
                        </svg>
                    </div>
                )}
                <svg
                    viewBox="0 0 24 24"
                    fill={pieceTheme === 'geometric' ? "currentColor" : "none"}
                    stroke={isMetallic ? (isWhite ? "url(#metallic-gradient-white)" : "url(#metallic-gradient-black)") : "currentColor"}
                    strokeWidth={isMetallic ? "3.5" : "2.5"}
                    className="w-full h-full"
                >
                    {isMetallic && (
                        <defs>
                            <linearGradient id="metallic-gradient-white" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#999', stopOpacity: 1 }} />
                                <stop offset="45%" style={{ stopColor: '#fff', stopOpacity: 1 }} />
                                <stop offset="55%" style={{ stopColor: '#fff', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#999', stopOpacity: 1 }} />
                            </linearGradient>
                            <linearGradient id="metallic-gradient-black" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#111', stopOpacity: 1 }} />
                                <stop offset="45%" style={{ stopColor: '#444', stopOpacity: 1 }} />
                                <stop offset="55%" style={{ stopColor: '#444', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#111', stopOpacity: 1 }} />
                            </linearGradient>
                        </defs>
                    )}
                    {icons[type]}
                </svg>
            </div>

            {/* Subtle floating shadow for the holographic rise */}
            <motion.div
                className="absolute bottom-2 w-1/2 h-1 bg-black/20 blur-sm rounded-full"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                    opacity: isHovered ? 1 : 0,
                    scale: isHovered ? 1.2 : 0.5
                }}
                style={{ transform: 'translateZ(-10px)' }}
            />
        </motion.div>
    );
}

export function SmallPiece({ type, color, pieceTheme }) {
    const icons = getPieceIcons(pieceTheme);
    const isMetallic = pieceTheme === 'metallic';

    return (
        <div className={cn(
            "w-5 h-5 flex items-center justify-center p-0.5 border border-white/5 shadow-sm",
            color === 'w' ? "bg-white text-black" : "bg-black text-white"
        )}>
            <svg viewBox="0 0 24 24" fill={pieceTheme === 'geometric' ? "currentColor" : "none"} stroke={isMetallic ? "url(#metallic-gradient-small)" : "currentColor"} strokeWidth="2.5" className="w-full h-full">
                {isMetallic && (
                    <defs>
                        <linearGradient id="metallic-gradient-small" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style={{ stopColor: '#666', stopOpacity: 1 }} />
                            <stop offset="50%" style={{ stopColor: '#fff', stopOpacity: 1 }} />
                            <stop offset="100%" style={{ stopColor: '#666', stopOpacity: 1 }} />
                        </linearGradient>
                    </defs>
                )}
                {icons[type]}
            </svg>
        </div>
    );
}
