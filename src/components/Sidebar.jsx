import React from 'react';
import { RotateCcw, Sun, Moon } from 'lucide-react';
import { SmallPiece } from './Piece';
import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Sidebar = ({
    theme,
    setTheme,
    resetGame,
    moveHistory,
    captured,
    pieceTheme,
    setPieceTheme,
    gameOver,
    turn
}) => {
    return (
        <aside className="w-full md:w-80 h-1/2 md:h-full border-b md:border-b-0 md:border-r border-white/5 flex flex-col z-30 bg-[var(--sidebar-bg)] shadow-2xl transition-colors shrink-0">
            <div className="p-8 border-b border-white/10 flex justify-between items-center bg-black/10 shrink-0">
                <div>
                    <h1 className="text-3xl font-black tracking-tighter leading-none mb-1">
                        BRUTALIST<br />CHESS
                    </h1>
                    <p className="text-[9px] tracking-[0.3em] opacity-40 text-[var(--text-primary)]">
                        VOLUMETRIC / SESSION 01
                    </p>
                </div>
                <button
                    onPointerDown={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
                    className="p-3 hover:bg-white/10 border border-white/10 transition-all rounded-none bg-white/5 shadow-inner"
                    title="Toggle Theme"
                    aria-label="Toggle Theme"
                >
                    {theme === 'dark' ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-blue-600" />}
                </button>
            </div>

            <div className="flex-1 flex flex-col min-h-0 p-8 font-mono text-[11px] custom-scrollbar">
                <div className="flex justify-between items-center mb-6 shrink-0">
                    <h2 className="tracking-widest opacity-40">MANIFEST_LOG</h2>
                    <button
                        onPointerDown={resetGame}
                        className="opacity-40 hover:opacity-100"
                        aria-label="Reset Game"
                    >
                        <RotateCcw size={14} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 mb-6">
                    <div className="space-y-4">
                        {moveHistory.reduce((acc, move, i) => {
                            if (i % 2 === 0) acc.push([move]); else acc[acc.length - 1].push(move);
                            return acc;
                        }, []).map((pair, i) => (
                            <div key={i} className="flex items-center gap-4 py-2 border-b border-white/5 group hover:bg-[var(--hover-bg)] transition-colors px-2 -mx-2">
                                <span className="opacity-20 font-mono text-[9px]">{String(i + 1).padStart(2, '0')}</span>
                                <span className="font-black tracking-tighter">{pair[0]}</span>
                                {pair[1] && <span className="opacity-40">{pair[1]}</span>}
                                <div className="ml-auto opacity-0 group-hover:opacity-100 text-[8px] tracking-widest text-concrete-grey">VERIFIED</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="shrink-0 space-y-6 pt-4 border-t border-white/10">
                    <div>
                        <span className="archive-label">ARCHIVE_ELIMINATED</span>
                        <div className="flex flex-wrap gap-1 min-h-[24px]">
                            {captured.w.map((p, i) => <SmallPiece key={`w-${i}`} type={p} color="w" pieceTheme={pieceTheme} />)}
                            {captured.b.map((p, i) => <SmallPiece key={`b-${i}`} type={p} color="b" pieceTheme={pieceTheme} />)}
                        </div>
                    </div>

                    <div>
                        <span className="archive-label">PIECE_COLLECTION</span>
                        <div className="grid grid-cols-2 gap-2">
                            {['industrial', 'geometric', 'schematic', 'metallic'].map((t) => (
                                <button
                                    key={t}
                                    onPointerDown={() => setPieceTheme(t)}
                                    className={cn(
                                        "p-3 border border-white/5 hover:bg-white/5 text-left transition-all relative block",
                                        pieceTheme === t ? "bg-white/10 border-white/20" : "bg-transparent opacity-40 hover:opacity-100"
                                    )}
                                    aria-label={`Select ${t} piece theme`}
                                >
                                    <div className="text-[8px] tracking-[0.2em] font-black">{t.toUpperCase()}</div>
                                    {pieceTheme === t && <div className="absolute top-1 right-1 w-1 h-1 bg-white" />}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-8 bg-black/5 border-t border-white/5 shrink-0">
                <div className="text-xs opacity-40 mb-2 tracking-widest text-[var(--text-primary)]">MODEL STATUS</div>
                <div className="text-xl font-black italic text-[var(--text-primary)] break-words leading-tight">
                    {gameOver ? gameOver.reason : `EDITION 01: ${turn === 'w' ? "WHITE'S TURN" : "BLACK'S TURN"}`}
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
