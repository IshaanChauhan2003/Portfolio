import { useState, useEffect, memo } from 'react';
import { Chess } from 'chess.js';
import type { Square } from 'chess.js';
import { getBestMoveAsync } from '../../hooks/useChessAI';
import { RotateCcw, Lightbulb, User, Cpu } from 'lucide-react';

const INITIAL_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const STORAGE_KEY = 'portfolio_chess_save';
const HINT_STORAGE_KEY = 'portfolio_chess_hints_used';
const MAX_HINTS = 5;

// Unicode mapping for chess pieces
const PIECE_UNICODE: Record<string, string> = {
  p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚',
  P: '♙', N: '♘', B: '♗', R: '♖', Q: '♕', K: '♔'
};

export const ChessGameFile = memo(() => {
  const [game, setGame] = useState(new Chess());
  const [fen, setFen] = useState(INITIAL_FEN);
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [possibleMoves, setPossibleMoves] = useState<string[]>([]);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [gameStatus, setGameStatus] = useState("Your turn (White)");
  
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintBlink, setHintBlink] = useState<{ from: string, to: string } | null>(null);
  const [isGeneratingHint, setIsGeneratingHint] = useState(false);

  // Initialize from storage on mount
  useEffect(() => {
    try {
      const savedFen = localStorage.getItem(STORAGE_KEY);
      if (savedFen) {
        const testGame = new Chess(savedFen);
        setGame(testGame);
        setFen(savedFen);
      }
      
      const savedHints = localStorage.getItem(HINT_STORAGE_KEY);
      if (savedHints) {
        setHintsUsed(parseInt(savedHints, 10));
      }
    } catch (e) {
      console.error("Error loading chess save", e);
      // Fallback: reset if save is corrupt
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  // Make an AI move when it's Black's turn
  useEffect(() => {
    if (game.turn() === 'b' && !game.isGameOver()) {
      const makeAiMove = async () => {
        setIsAiThinking(true);
        setGameStatus("AI is thinking...");
        
        try {
          const depth = 3; // Difficulty easily tweaked here
          const bestMove = await getBestMoveAsync(game.fen(), depth);
          
          if (bestMove) {
            const newGame = new Chess(game.fen());
            newGame.move(bestMove.san);
            setGame(newGame);
            setFen(newGame.fen());
            localStorage.setItem(STORAGE_KEY, newGame.fen());
          }
        } catch (e) {
          console.error("AI Error:", e);
        } finally {
          setIsAiThinking(false);
        }
      };
      
      makeAiMove();
    }
    
    updateGameStatus();
  }, [fen]); // Run when board fen changes

  const updateGameStatus = () => {
    if (game.isCheckmate()) {
      setGameStatus(`Checkmate! ${game.turn() === 'w' ? 'Black' : 'White'} wins!`);
    } else if (game.isDraw() || game.isStalemate() || game.isThreefoldRepetition() || game.isInsufficientMaterial()) {
      setGameStatus("Game ended in a draw.");
    } else if (game.inCheck()) {
      setGameStatus("Check!");
    } else {
      setGameStatus(game.turn() === 'w' ? "Your turn (White)" : "AI's turn (Black)");
    }
  };

  const handleSquareClick = (square: Square) => {
    if (game.isGameOver() || isAiThinking || game.turn() === 'b') return;

    // If clicking a square with a white piece, select it
    const piece = game.get(square);
    if (piece && piece.color === 'w') {
      setSelectedSquare(square);
      // Find possible destination squares
      const moves = game.moves({ square, verbose: true });
      setPossibleMoves(moves.map(m => m.to));
      // Clear hint when selecting a piece
      setHintBlink(null);
      return;
    }

    // If a piece is selected and clicking an empty square or opponent's piece, try to move
    if (selectedSquare) {
      if (possibleMoves.includes(square)) {
        try {
          const newGame = new Chess(game.fen());
          // Handle promotion by defaulting to Queen (q) for simplicity in standard UI
          const moveData = {
            from: selectedSquare,
            to: square,
            promotion: 'q' 
          };
          
          newGame.move(moveData);
          setGame(newGame);
          setFen(newGame.fen());
          localStorage.setItem(STORAGE_KEY, newGame.fen());
          setSelectedSquare(null);
          setPossibleMoves([]);
          setHintBlink(null);
        } catch (e) {
          // Invalid move or promotion error 
          setSelectedSquare(null);
          setPossibleMoves([]);
        }
      } else {
        setSelectedSquare(null);
        setPossibleMoves([]);
      }
    }
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to restart the game?")) {
      const newGame = new Chess(INITIAL_FEN);
      setGame(newGame);
      setFen(INITIAL_FEN);
      localStorage.setItem(STORAGE_KEY, INITIAL_FEN);
      setSelectedSquare(null);
      setPossibleMoves([]);
      setHintBlink(null);
    }
  };

  const handleHint = async () => {
    if (hintsUsed >= MAX_HINTS || game.isGameOver() || isAiThinking || game.turn() === 'b' || isGeneratingHint) {
      return;
    }

    setIsGeneratingHint(true);
    try {
      const bestMove = await getBestMoveAsync(game.fen(), 3);
      if (bestMove) {
        setHintBlink({ from: bestMove.from, to: bestMove.to });
        
        const newHintsUsed = hintsUsed + 1;
        setHintsUsed(newHintsUsed);
        localStorage.setItem(HINT_STORAGE_KEY, newHintsUsed.toString());
      }
    } catch (e) {
      console.error("Hint generation failed:", e);
    } finally {
      setIsGeneratingHint(false);
    }
  };

  const renderBoard = () => {
    const board = game.board(); // 8x8 array based on current fen
    const squares = [];
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const isLight = (r + f) % 2 === 0;
        const squareId = `${files[f]}${8 - r}` as Square;
        const piece = board[r][f];
        
        // Colors & States
        const isSelected = selectedSquare === squareId;
        const isPossibleMove = possibleMoves.includes(squareId);
        const isHintSource = hintBlink?.from === squareId;
        const isHintTarget = hintBlink?.to === squareId;
        
        let bgClass = isLight ? "bg-[#e2d5c4] text-[#8e6b52]" : "bg-[#b08b68] text-[#f8eddf]";
        
        // Highlights
        if (isSelected) {
          bgClass = "bg-yellow-400/80";
        } else if (isHintSource || isHintTarget) {
          bgClass = "bg-emerald-400 animate-pulse";
        }

        squares.push(
          <div 
            key={squareId} 
            className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex items-center justify-center cursor-pointer relative ${bgClass} transition-colors`}
            onClick={() => handleSquareClick(squareId)}
          >
            {/* Rank / File labels for edge squares */}
            {f === 0 && <span className="absolute top-[2px] left-[2px] text-[10px] font-bold opacity-60 pointer-events-none">{8 - r}</span>}
            {r === 7 && <span className="absolute bottom-[0px] right-[4px] text-[10px] font-bold opacity-60 pointer-events-none">{files[f]}</span>}
            
            {/* Valid move indicator */}
            {isPossibleMove && !piece && (
              <div className="absolute w-3 h-3 bg-black/20 rounded-full" />
            )}
            {isPossibleMove && piece && (
              <div className="absolute w-full h-full border-4 border-black/20 rounded-full" />
            )}

            {/* Render Piece */}
            {piece && (
              <span 
                className={`text-3xl sm:text-4xl select-none filter drop-shadow-md z-10 ${piece.color === 'w' ? 'text-white drop-shadow-[0_2px_1px_rgba(0,0,0,0.6)]' : 'text-black drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]'}`}
              >
                {PIECE_UNICODE[piece.color === 'w' ? piece.type.toUpperCase() : piece.type]}
              </span>
            )}
          </div>
        );
      }
    }

    return squares;
  };

  return (
    <div className="flex flex-col h-full bg-[#1e1e1e] p-4 sm:p-8 overflow-y-auto">
      <div className="text-gray-300 font-mono mb-4 text-xs border-b border-gray-700 pb-2">
        <span className="text-green-500">ishaan</span>
        <span className="text-gray-400">@</span>
        <span className="text-blue-400">portfolio</span>
        <span className="text-gray-400"> ~/games/Chess.tsx</span>
      </div>

      <div className="flex flex-col xl:flex-row gap-8 items-start max-w-5xl mx-auto w-full">
        {/* Left Side: Chess Board */}
        <div className="flex-1 flex flex-col items-center xl:items-end w-full">
          <div className="bg-[#2d2d2d] p-3 sm:p-4 rounded-xl shadow-2xl border border-gray-700/50">
            {/* Opponent UI */}
            <div className="flex justify-between w-full mb-3 px-2 text-gray-300 items-center">
              <div className="flex items-center gap-2 font-medium">
                <div className="p-1.5 bg-gray-700 rounded-md"><Cpu size={16} /></div>
                <span>Stockfish-lite (AI)</span>
              </div>
              <div className="text-xs px-2 py-1 bg-gray-800 rounded text-gray-400 border border-gray-700">BLACK</div>
            </div>

            {/* The Actual Board */}
            <div className="grid grid-cols-8 grid-rows-8 border-4 border-[#3d2c20] shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
              {renderBoard()}
            </div>

            {/* Player UI */}
            <div className="flex justify-between w-full mt-3 px-2 text-gray-300 items-center">
              <div className="flex items-center gap-2 font-medium">
                <div className="p-1.5 bg-blue-600/30 text-blue-400 rounded-md"><User size={16} /></div>
                <span>You</span>
              </div>
              <div className="text-xs px-2 py-1 bg-gray-800 rounded text-gray-400 border border-gray-700">WHITE</div>
            </div>
          </div>
        </div>

        {/* Right Side: Game Info & Controls */}
        <div className="flex-1 w-full flex flex-col gap-4">
          <div className="bg-[#252526] border border-gray-700/60 p-5 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold text-gray-200 mb-1 flex items-center gap-2">
              JavaScript Chess
            </h2>
            <p className="text-gray-400 text-sm mb-6">Play a locally-stored game against a minimal Minimax AI system.</p>
            
            <div className={`p-3 rounded border mb-6 text-center shadow-inner font-medium text-sm transition-colors ${
              game.isCheckmate() ? 'bg-red-900/30 border-red-500/50 text-red-400' :
              game.inCheck() ? 'bg-orange-900/30 border-orange-500/50 text-orange-400' :
              isAiThinking ? 'bg-indigo-900/30 border-indigo-500/50 text-indigo-300' :
              'bg-[#1e1e1e] border-gray-700 text-green-400'
            }`}>
              {gameStatus}
              {isAiThinking && <span className="ml-2 animate-pulse">...</span>}
            </div>

            <div className="space-y-3">
              <button 
                onClick={handleHint}
                disabled={hintsUsed >= MAX_HINTS || game.isGameOver() || isAiThinking || game.turn() === 'b' || isGeneratingHint}
                className="w-full flex items-center justify-between px-4 py-2.5 bg-[#2d2d30] hover:bg-[#3e3e42] disabled:opacity-50 disabled:cursor-not-allowed border border-gray-600 rounded text-gray-200 text-sm transition-colors"
                title={hintsUsed >= MAX_HINTS ? "No hints remaining" : "Get a hint for the best move"}
              >
                <div className="flex items-center gap-2">
                  <Lightbulb size={16} className={hintsUsed < MAX_HINTS ? "text-yellow-400" : "text-gray-500"} />
                  <span>Get AI Hint</span>
                </div>
                <span className="bg-[#1e1e1e] px-2 py-0.5 rounded text-xs">
                  {MAX_HINTS - hintsUsed}/{MAX_HINTS} left
                </span>
              </button>

              <button 
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-red-900/30 hover:bg-red-900/50 border border-red-800/50 rounded text-red-300 text-sm transition-colors"
              >
                <RotateCcw size={16} />
                <span>Restart Game</span>
              </button>
            </div>
          </div>
          
          <div className="bg-[#1e1e1e] p-4 border-l-2 border-blue-500/50 text-xs text-gray-400 shadow-sm rounded-r">
            <p className="mb-1"><span className="text-gray-300 font-semibold">Rules:</span> Standard chess rules apply. Pawn promotion automatically resolves to a Queen for simplicity.</p>
            <p><span className="text-gray-300 font-semibold">Saves:</span> Your game state and hint limits are automatically saved securely to localStorage.</p>
          </div>
        </div>
      </div>
    </div>
  );
});

ChessGameFile.displayName = 'ChessGameFile';
