import { Chess, Move } from 'chess.js';

const pieceValues: Record<string, number> = {
  'p': 10,
  'n': 30,
  'b': 30,
  'r': 50,
  'q': 90,
  'k': 900
};

export const evaluateBoard = (game: Chess): number => {
  let totalEvaluation = 0;
  const board = game.board();
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const piece = board[i][j];
      if (piece) {
        const val = pieceValues[piece.type];
        // Positional bonuses could be added here for a stronger AI, 
        // e.g. center control for knights, but keeping it simple.
        totalEvaluation += piece.color === 'w' ? val : -val;
      }
    }
  }
  return totalEvaluation;
};

const minimax = (game: Chess, depth: number, alpha: number, beta: number, isMaximizing: boolean): number => {
  if (depth === 0) return evaluateBoard(game);

  const possibleMoves = game.moves();
  if (possibleMoves.length === 0) {
    if (game.isCheckmate()) return isMaximizing ? -9999 : 9999;
    if (game.isDraw() || game.isStalemate() || game.isThreefoldRepetition() || game.isInsufficientMaterial()) return 0;
  }

  // Shuffle moves to add some variety if multiple moves have same evaluation
  possibleMoves.sort(() => Math.random() - 0.5);

  if (isMaximizing) {
    let bestVal = -Infinity;
    for (let i = 0; i < possibleMoves.length; i++) {
        const move = possibleMoves[i];
      game.move(move);
      bestVal = Math.max(bestVal, minimax(game, depth - 1, alpha, beta, !isMaximizing));
      game.undo();
      alpha = Math.max(alpha, bestVal);
      if (beta <= alpha) break;
    }
    return bestVal;
  } else {
    let bestVal = Infinity;
    for (let i = 0; i < possibleMoves.length; i++) {
      const move = possibleMoves[i];
      game.move(move);
      bestVal = Math.min(bestVal, minimax(game, depth - 1, alpha, beta, !isMaximizing));
      game.undo();
      beta = Math.min(beta, bestVal);
      if (beta <= alpha) break;
    }
    return bestVal;
  }
};

export const getBestMove = (game: Chess, depth: number = 3): Move | null => {
  const possibleMoves = game.moves({ verbose: true });
  if (possibleMoves.length === 0) return null;

  // Shuffle to randomize tie-breaks
  possibleMoves.sort(() => Math.random() - 0.5);

  let bestMove: Move | null = null;
  const isWhite = game.turn() === 'w';
  
  if (isWhite) {
    let bestVal = -Infinity;
    for (let i = 0; i < possibleMoves.length; i++) {
      const move = possibleMoves[i];
      game.move(move.san);
      const moveVal = minimax(game, depth - 1, -Infinity, Infinity, false);
      game.undo();
      if (moveVal > bestVal || bestMove === null) {
        bestVal = moveVal;
        bestMove = move;
      }
    }
  } else {
    let bestVal = Infinity;
    for (let i = 0; i < possibleMoves.length; i++) {
      const move = possibleMoves[i];
      game.move(move.san);
      const moveVal = minimax(game, depth - 1, -Infinity, Infinity, true);
      game.undo();
      if (moveVal < bestVal || bestMove === null) {
        bestVal = moveVal;
        bestMove = move;
      }
    }
  }
  
  return bestMove;
};

// Async wrapper to avoid blocking the main thread entirely during search
export const getBestMoveAsync = (fen: string, depth: number = 3): Promise<Move | null> => {
  return new Promise((resolve) => {
    // Execute on next tick to allow UI updates (like showing a spinner)
    setTimeout(() => {
      const g = new Chess(fen);
      const move = getBestMove(g, depth);
      resolve(move);
    }, 50);
  });
};
