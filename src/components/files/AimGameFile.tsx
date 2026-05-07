import { useEffect, useRef, useState, useCallback, memo } from 'react';
import { RotateCcw, Trophy, Target } from 'lucide-react';

const STORAGE_KEY = 'portfolio_aim_highscore';

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 500;
const TILE_RADIUS = 25;
const GAME_DURATION = 60; // seconds

interface Tile {
  id: number;
  x: number;
  y: number;
  radius: number;
  color: string;
  spawnTime: number;
}

export const AimGameFile = memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);

  // Core Game State (Refs)
  const isPlaying = useRef(false);
  const isGameOver = useRef(false);
  const score = useRef(0);
  const misses = useRef(0);
  const timeLeft = useRef(GAME_DURATION);
  const lastTime = useRef(0);
  
  // Entity State
  const tiles = useRef<Tile[]>([]);
  const mousePos = useRef({ x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2 });

  // UI State
  const [highScore, setHighScore] = useState(0);
  const [currentScoreDisplay, setCurrentScoreDisplay] = useState(0);
  const [accuracyDisplay, setAccuracyDisplay] = useState(100);
  const [timeDisplay, setTimeDisplay] = useState(GAME_DURATION);
  const [gameOverUi, setGameOverUi] = useState(false);
  const [gameStartedUi, setGameStartedUi] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setHighScore(parseInt(saved, 10));
    }
  }, []);

  const spawnTile = (id: number): Tile => {
    return {
      id,
      x: TILE_RADIUS + Math.random() * (CANVAS_WIDTH - TILE_RADIUS * 2),
      y: TILE_RADIUS + Math.random() * (CANVAS_HEIGHT - TILE_RADIUS * 2),
      radius: TILE_RADIUS,
      color: '#4ade80', // Neon green
      spawnTime: Date.now()
    };
  };

  const resetGame = () => {
    isGameOver.current = false;
    score.current = 0;
    misses.current = 0;
    timeLeft.current = GAME_DURATION;
    lastTime.current = Date.now();
    
    // Spawn 3 initial tiles
    tiles.current = [spawnTile(1), spawnTile(2), spawnTile(3)];

    setCurrentScoreDisplay(0);
    setAccuracyDisplay(100);
    setTimeDisplay(GAME_DURATION);
    setGameOverUi(false);
    setGameStartedUi(true);
    isPlaying.current = true;
  };

  const calculateAccuracy = () => {
    const totalShots = score.current + misses.current;
    if (totalShots === 0) return 100;
    return Math.floor((score.current / totalShots) * 100);
  };

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = CANVAS_WIDTH / rect.width;
      const scaleY = CANVAS_HEIGHT / rect.height;
      mousePos.current = {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
      };
    }
  }, []);

  const handleClick = () => {
    if (!isPlaying.current) return;

    const { x, y } = mousePos.current;
    let hit = false;

    // Check collision with tiles (using distance formula)
    for (let i = 0; i < tiles.current.length; i++) {
      const tile = tiles.current[i];
      const dist = Math.sqrt((x - tile.x) ** 2 + (y - tile.y) ** 2);
      
      if (dist <= tile.radius) {
        // HIT!
        score.current += 1;
        tiles.current[i] = spawnTile(tile.id); // Respawn this tile
        hit = true;
        break;
      }
    }

    if (!hit) {
      misses.current += 1;
    }

    // Sync UI
    setCurrentScoreDisplay(score.current);
    setAccuracyDisplay(calculateAccuracy());
  };

  const update = () => {
    if (isGameOver.current) return;

    const now = Date.now();
    const deltaTime = (now - lastTime.current) / 1000;
    lastTime.current = now;

    if (isPlaying.current) {
      timeLeft.current -= deltaTime;
      if (timeLeft.current <= 0) {
        timeLeft.current = 0;
        isGameOver.current = true;
        isPlaying.current = false;
      }
      
      const newTime = Math.ceil(timeLeft.current);
      if (newTime !== timeDisplay) {
         setTimeDisplay(newTime);
      }
    }
  };

  const drawCrosshair = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    const size = 15;
    const thickness = 2;

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = thickness;
    
    // Horizontal line
    ctx.beginPath();
    ctx.moveTo(x - size, y);
    ctx.lineTo(x + size, y);
    ctx.stroke();

    // Vertical line
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    ctx.lineTo(x, y + size);
    ctx.stroke();

    // Dot in center
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x - 1, y - 1, 2, 2);
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    // Fill background
    ctx.fillStyle = '#1e1e1e';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Draw Grid (Subtle background pattern)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i < CANVAS_WIDTH; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, CANVAS_HEIGHT);
      ctx.stroke();
    }
    for (let j = 0; j < CANVAS_HEIGHT; j += 50) {
      ctx.beginPath();
      ctx.moveTo(0, j);
      ctx.lineTo(CANVAS_WIDTH, j);
      ctx.stroke();
    }

    // Draw Tiles
    for (const tile of tiles.current) {
      // Outer Glow
      ctx.shadowBlur = 15;
      ctx.shadowColor = tile.color;
      
      ctx.beginPath();
      ctx.arc(tile.x, tile.y, tile.radius, 0, Math.PI * 2);
      ctx.fillStyle = tile.color;
      ctx.fill();
      
      // Inner circle
      ctx.beginPath();
      ctx.arc(tile.x, tile.y, tile.radius * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fill();

      // Reset shadow
      ctx.shadowBlur = 0;
    }

    // Draw Crosshair
    drawCrosshair(ctx, mousePos.current.x, mousePos.current.y);

    if (isGameOver.current && !gameOverUi) {
      setGameOverUi(true);
      if (score.current > highScore) {
        setHighScore(score.current);
        localStorage.setItem(STORAGE_KEY, score.current.toString());
      }
    }
  };

  useEffect(() => {
    const loop = () => {
      update();
      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) draw(ctx);
      requestRef.current = requestAnimationFrame(loop);
    };

    requestRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col h-full bg-[#1e1e1e] p-4 sm:p-8 overflow-y-auto w-full max-w-full cursor-none">
      <div className="text-gray-300 font-mono mb-6 text-xs border-b border-gray-700 pb-2 flex justify-between shrink-0">
        <div>
           <span className="text-green-500">ishaan</span>
           <span className="text-gray-400">@</span>
           <span className="text-blue-400">portfolio</span>
           <span className="text-gray-400"> ~/games/AimTrainer.tsx</span>
        </div>
      </div>

      <div className="w-[800px] max-w-full mx-auto flex flex-col gap-4 items-center shrink-0">
        
        {/* Game Header Stats */}
        <div className="flex w-full items-center justify-between bg-[#2d2d2d] p-4 rounded-xl border border-gray-700">
           <div className="flex gap-8">
              <div className="flex flex-col">
                 <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Time Left</span>
                 <span className={`text-xl font-mono ${timeDisplay <= 10 ? 'text-red-500 animate-pulse' : 'text-white'}`}>{timeDisplay}s</span>
              </div>
              <div className="flex flex-col border-l border-gray-700 pl-8">
                 <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Hits</span>
                 <span className="text-xl font-mono text-green-400">{currentScoreDisplay}</span>
              </div>
              <div className="flex flex-col border-l border-gray-700 pl-8">
                 <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Accuracy</span>
                 <span className="text-xl font-mono text-blue-400">{accuracyDisplay}%</span>
              </div>
           </div>
           
           <h2 className="text-xl font-black text-white italic tracking-tighter hidden sm:block">AIM LABS <span className="text-green-500">FREZNY</span></h2>
        </div>

        {/* Game Canvas Container */}
        <div 
           className="relative w-full max-w-[800px] h-[500px] shrink-0 rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-[#3e3e42] bg-[#1e1e1e]"
           onMouseMove={handleMouseMove}
           onClick={handleClick}
        >
          {!gameStartedUi && !gameOverUi && (
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 z-20 backdrop-blur-sm transition-opacity cursor-default">
                <Target size={64} className="text-green-500 mb-6 animate-pulse" />
                <h2 className="text-3xl font-extrabold text-white mb-2 tracking-widest uppercase">Tile Frenzy</h2>
                <p className="text-gray-400 mb-8 font-mono">Warm up your aim. 3 targets. 60 seconds.</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); resetGame(); }}
                  className="px-10 py-4 bg-green-500 hover:bg-green-400 text-black font-black uppercase rounded-lg shadow-[0_0_20px_rgba(74,222,128,0.4)] transition-all hover:scale-105"
                >
                  Enter Training
                </button>
             </div>
          )}

          {gameOverUi && (
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-20 backdrop-blur-md cursor-default">
                <h2 className="text-5xl font-black text-white mb-2 tracking-tighter uppercase italic">Session <span className="text-red-500">Ended</span></h2>
                
                <div className="grid grid-cols-2 gap-4 my-8 w-full max-w-sm">
                   <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 text-center">
                      <p className="text-[10px] text-gray-500 uppercase font-bold">Total Hits</p>
                      <p className="text-3xl font-mono text-white">{currentScoreDisplay}</p>
                   </div>
                   <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 text-center">
                      <p className="text-[10px] text-gray-500 uppercase font-bold">Accuracy</p>
                      <p className="text-3xl font-mono text-white">{accuracyDisplay}%</p>
                   </div>
                </div>

                <div className="flex items-center gap-2 mb-8 text-yellow-500 font-mono">
                   <Trophy size={20} />
                   <span>Personal Best: {highScore} Hits</span>
                </div>

                <button 
                  onClick={(e) => { e.stopPropagation(); resetGame(); }}
                  className="px-8 py-3 bg-[#2d2d30] hover:bg-[#3e3e42] border border-gray-600 rounded-md text-white font-mono flex items-center gap-2 transition-colors uppercase tracking-wider"
                >
                  <RotateCcw size={18} /> Restart Session
                </button>
             </div>
          )}

          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            className="w-full h-full object-contain pointer-events-none"
          />
        </div>

        {/* Instructions */}
        <div className="w-full text-center text-xs text-gray-500 font-mono mt-2">
           TIP: FOCUS ON THE CENTER OF THE TILES TO MAXIMIZE TRAINING EFFICIENCY. CLICK ANYWHERE TO START.
        </div>
      </div>
    </div>
  );
});

AimGameFile.displayName = 'AimGameFile';
