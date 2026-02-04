import { useState, useCallback, useRef } from 'react';
import { Chess } from 'chess.js';

export function useChessGame() {
    const chessRef = useRef(new Chess());
    const [fen, setFen] = useState(chessRef.current.fen());
    const [moveHistory, setMoveHistory] = useState([]);
    const [selectedSquare, setSelectedSquare] = useState(null);
    const selectedRef = useRef(null);
    const [possibleMoves, setPossibleMoves] = useState([]);
    const [gameOver, setGameOver] = useState(null);
    const [captured, setCaptured] = useState({ w: [], b: [] });

    const [pieceMap, setPieceMap] = useState(() => {
        const initialMap = {};
        const board = chessRef.current.board();
        board.forEach((row, r) => {
            row.forEach((p, f) => {
                if (p) {
                    const square = String.fromCharCode(97 + f) + (8 - r);
                    initialMap[square] = `${p.type}-${p.color}-${square}`;
                }
            });
        });
        return initialMap;
    });

    const updatePieceMap = useCallback((move) => {
        setPieceMap(prev => {
            const next = { ...prev };
            const pieceId = next[move.from];
            delete next[move.from];
            next[move.to] = pieceId;
            return next;
        });
    }, []);

    const [lastCaptureSquare, setLastCaptureSquare] = useState(null);

    const makeMove = useCallback((move) => {
        try {
            const game = chessRef.current;
            const moveResult = game.move(move);

            if (moveResult) {
                const gameOverStatus = game.isGameOver() ? {
                    winner: game.isCheckmate() ? (game.turn() === 'w' ? 'BLACK' : 'WHITE') : null,
                    reason: game.isCheckmate() ? 'CHECKMATE' :
                        game.isStalemate() ? 'STALEMATE' : 'DRAW'
                } : null;

                setFen(game.fen());
                setMoveHistory(h => [...h, moveResult.san]);
                setSelectedSquare(null);
                selectedRef.current = null;
                setPossibleMoves([]);
                if (gameOverStatus) setGameOver(gameOverStatus);

                // Update piece map for animations
                updatePieceMap(moveResult);

                if (moveResult.captured) {
                    setLastCaptureSquare(moveResult.to);
                    const capturedColor = moveResult.color === 'w' ? 'b' : 'w';
                    setCaptured(prev => ({
                        ...prev,
                        [capturedColor]: [...prev[capturedColor], moveResult.captured]
                    }));
                    // Clear glow after animation duration
                    setTimeout(() => setLastCaptureSquare(null), 1000);
                } else {
                    setLastCaptureSquare(null);
                }
                return true;
            }
            return false;
        } catch (e) {
            console.error("Move Error:", e);
            return false;
        }
    }, [updatePieceMap]);

    const onSquareClick = useCallback((square) => {
        if (gameOver) return;
        const game = chessRef.current;
        const currentSelected = selectedRef.current;

        if (currentSelected && currentSelected !== square) {
            const moveSuccess = makeMove({ from: currentSelected, to: square, promotion: 'q' });
            if (moveSuccess) return;
        }

        const piece = game.get(square);
        if (piece && piece.color === game.turn()) {
            if (currentSelected === square) {
                selectedRef.current = null;
                setSelectedSquare(null);
                setPossibleMoves([]);
            } else {
                selectedRef.current = square;
                setSelectedSquare(square);
                setPossibleMoves(game.moves({ square, verbose: true }).map(m => m.to));
            }
        } else {
            selectedRef.current = null;
            setSelectedSquare(null);
            setPossibleMoves([]);
        }
    }, [gameOver, makeMove]);

    const resetGame = () => {
        chessRef.current = new Chess();
        const newGame = chessRef.current;
        setFen(newGame.fen());
        setMoveHistory([]);
        setSelectedSquare(null);
        setPossibleMoves([]);
        setGameOver(null);
        setCaptured({ w: [], b: [] });
        setLastCaptureSquare(null);
        selectedRef.current = null;

        // Reset piece map
        const initialMap = {};
        const board = newGame.board();
        board.forEach((row, r) => {
            row.forEach((p, f) => {
                if (p) {
                    const square = String.fromCharCode(97 + f) + (8 - r);
                    initialMap[square] = `${p.type}-${p.color}-${square}`;
                }
            });
        });
        setPieceMap(initialMap);
    };

    return {
        chess: chessRef.current,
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
    };
}
