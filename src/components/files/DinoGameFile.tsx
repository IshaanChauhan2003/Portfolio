import { useEffect, useRef, useState, memo } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';
import * as Sprites from '../../data/dinoSprites';

const STORAGE_KEY = 'portfolio_dino_highscore';

// Game Constants
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 300;
const GROUND_Y = 250;
const BASE_SPEED = 6;
const MAX_SPEED = 14;
const GRAVITY = 0.6;
const JUMP_STRENGTH = -11;
const SCALE = 2.5;

// Hitboxes for Dino
const DINO_HITBOX_STAND_W = 44;
const DINO_HITBOX_STAND_H = 47;
const DINO_HITBOX_DUCK_W = 85; 
const DINO_HITBOX_DUCK_H = 25;

type ObstacleType = 'cactus_small' | 'cactus_large' | 'bird_high' | 'bird_low';

interface Obstacle {
  x: number;
  y: number;
  width: number;
  height: number;
  type: ObstacleType;
  passed: boolean;
  spriteBase: string[];
}

export const DinoGameFile = memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);
  
  // Game State Refs
  const isPlaying = useRef(false);
  const isGameOver = useRef(false);
  const score = useRef(0);
  const gameSpeed = useRef(BASE_SPEED);
  const obstacles = useRef<Obstacle[]>([]);
  const frameCount = useRef(0);
  
  // Dino State
  const dinoRef = useRef({
    x: 50,
    y: GROUND_Y - DINO_HITBOX_STAND_H,
    width: DINO_HITBOX_STAND_W,
    height: DINO_HITBOX_STAND_H,
    dy: 0,
    isJumping: false,
    isDucking: false
  });

  const [highScore, setHighScore] = useState(0);
  const [currentScoreDisplay, setCurrentScoreDisplay] = useState(0);
  const [gameOverUi, setGameOverUi] = useState(false);
  const [gameStartedUi, setGameStartedUi] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setHighScore(parseInt(saved, 10));
    }
  }, []);

  const resetGame = () => {
    isPlaying.current = true;
    isGameOver.current = false;
    score.current = 0;
    gameSpeed.current = BASE_SPEED;
    obstacles.current = [];
    frameCount.current = 0;
    
    dinoRef.current = {
      ...dinoRef.current,
      y: GROUND_Y - DINO_HITBOX_STAND_H,
      width: DINO_HITBOX_STAND_W,
      height: DINO_HITBOX_STAND_H,
      dy: 0,
      isJumping: false,
      isDucking: false
    };

    setGameOverUi(false);
    setGameStartedUi(true);
  };

  const jump = () => {
    if (!isPlaying.current) {
      if (!isGameOver.current || (isGameOver.current && gameOverUi)) {
        resetGame();
      }
      return;
    }
    if (!dinoRef.current.isJumping && !dinoRef.current.isDucking) {
      dinoRef.current.dy = JUMP_STRENGTH;
      dinoRef.current.isJumping = true;
    }
  };

  const duck = (isDown: boolean) => {
    if (!isPlaying.current || isGameOver.current) return;
    
    if (isDown) {
      if (!dinoRef.current.isDucking) {
        dinoRef.current.isDucking = true;
        dinoRef.current.height = DINO_HITBOX_DUCK_H;
        dinoRef.current.width = DINO_HITBOX_DUCK_W;
        if (dinoRef.current.isJumping) {
           dinoRef.current.dy += 2; // fast fall
        } else {
           dinoRef.current.y = GROUND_Y - DINO_HITBOX_DUCK_H; 
        }
      }
    } else {
      if (dinoRef.current.isDucking) {
        dinoRef.current.isDucking = false;
        dinoRef.current.height = DINO_HITBOX_STAND_H;
        dinoRef.current.width = DINO_HITBOX_STAND_W;
        if (!dinoRef.current.isJumping) {
           dinoRef.current.y = GROUND_Y - DINO_HITBOX_STAND_H;
        }
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        jump();
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        duck(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        duck(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameOverUi]);

  const spawnObstacle = () => {
    const types: ObstacleType[] = ['cactus_small', 'cactus_large', 'bird_high', 'bird_low'];
    let availableTypes = score.current < 300 ? ['cactus_small', 'cactus_large'] : types;
    
    const randomType = availableTypes[Math.floor(Math.random() * availableTypes.length)] as ObstacleType;
    
    let spriteBase = Sprites.CACTUS_SMALL;
    let y = GROUND_Y;
    
    if (randomType === 'cactus_small') {
      spriteBase = Sprites.CACTUS_SMALL;
      y = GROUND_Y - (spriteBase.length * SCALE);
    } else if (randomType === 'cactus_large') {
      spriteBase = Sprites.CACTUS_LARGE;
      y = GROUND_Y - (spriteBase.length * SCALE);
    } else if (randomType === 'bird_high') {
      spriteBase = Sprites.BIRD_1;
      y = GROUND_Y - 75; // high bird
    } else if (randomType === 'bird_low') {
      spriteBase = Sprites.BIRD_1;
      y = GROUND_Y - 35; // low bird
    }

    const width = spriteBase[0].length * SCALE;
    const height = spriteBase.length * SCALE;

    obstacles.current.push({
      x: CANVAS_WIDTH,
      y, width, height, type: randomType, passed: false, spriteBase
    });
  };

  const checkCollision = (dino: typeof dinoRef.current, obs: Obstacle) => {
    const paddingX = 8;
    const paddingY = 8;
    return (
      dino.x < obs.x + obs.width - paddingX &&
      dino.x + dino.width > obs.x + paddingX &&
      dino.y < obs.y + obs.height - paddingY &&
      dino.y + dino.height > obs.y + paddingY
    );
  };

  const update = () => {
    if (isGameOver.current) return;

    const dino = dinoRef.current;
    
    dino.y += dino.dy;
    
    // Gravity
    const maxDrop = GROUND_Y - dino.height;
    if (dino.y < maxDrop) {
      dino.dy += GRAVITY;
      dino.isJumping = true;
    } else {
      dino.dy = 0;
      dino.isJumping = false;
      dino.y = maxDrop;
    }

    for (let i = 0; i < obstacles.current.length; i++) {
      const obs = obstacles.current[i];
      obs.x -= gameSpeed.current;

      if (checkCollision(dino, obs)) {
        isGameOver.current = true;
        isPlaying.current = false;
      }

      if (!obs.passed && obs.x + obs.width < dino.x) {
        obs.passed = true;
        score.current += 10;
      }
    }

    obstacles.current = obstacles.current.filter(obs => obs.x + obs.width > 0);

    frameCount.current++;
    const spawnRate = Math.max(50, 100 - Math.floor(score.current / 50)); 
    if (frameCount.current > spawnRate) {
      spawnObstacle();
      frameCount.current = 0;
    }

    if (score.current <= 500) {
      const newSpeed = BASE_SPEED + Math.floor(score.current / 50) * 0.8;
      gameSpeed.current = Math.min(MAX_SPEED, newSpeed);
    } else {
      gameSpeed.current = MAX_SPEED; 
    }

    score.current += 0.1;
  };

  const drawPixelSprite = (ctx: CanvasRenderingContext2D, sprite: string[], startX: number, startY: number) => {
    ctx.fillStyle = '#ffffff';
    for (let r = 0; r < sprite.length; r++) {
      const row = sprite[r];
      const limit = Math.min(row.length, 50); 
      for (let c = 0; c < limit; c++) {
        if (row[c] === '█') {
          ctx.fillRect(startX + c * SCALE, startY + r * SCALE, SCALE, SCALE);
        }
      }
    }
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = '#2d2d2d';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.strokeStyle = '#555';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.lineTo(CANVAS_WIDTH, GROUND_Y);
    ctx.stroke();

    const dino = dinoRef.current;
    let dinoSprite = Sprites.DINO_STAND;
    if (dino.isDucking) {
      dinoSprite = (Math.floor(Date.now() / 150) % 2 === 0) ? Sprites.DINO_DUCK_1 : Sprites.DINO_DUCK_2;
    } else if (dino.isJumping) {
      dinoSprite = Sprites.DINO_STAND; 
    } else if (isPlaying.current) {
      dinoSprite = (Math.floor(Date.now() / 100) % 2 === 0) ? Sprites.DINO_RUN_1 : Sprites.DINO_RUN_2;
    }

    const visualYOffset = 20 * SCALE; 
    const feetY = dino.y + dino.height;
    const spriteDrawY = feetY - visualYOffset;
    const spriteDrawX = dino.isDucking ? dino.x - (8 * SCALE) : dino.x;

    drawPixelSprite(ctx, dinoSprite, spriteDrawX, spriteDrawY);

    for (const obs of obstacles.current) {
      let renderSprite = obs.spriteBase;
      if (obs.type === 'bird_high' || obs.type === 'bird_low') {
        renderSprite = (Math.floor(Date.now() / 150) % 2 === 0) ? Sprites.BIRD_1 : Sprites.BIRD_2;
      }
      drawPixelSprite(ctx, renderSprite, obs.x, obs.y);
    }

    const currentRoundedScore = Math.floor(score.current);
    if (currentRoundedScore % 5 === 0) {
       setCurrentScoreDisplay(currentRoundedScore);
    }

    if (isGameOver.current && !gameOverUi) {
      setGameOverUi(true);
      const finalScore = Math.floor(score.current);
      if (finalScore > highScore) {
        setHighScore(finalScore);
        localStorage.setItem(STORAGE_KEY, finalScore.toString());
      }
    }
  };

  useEffect(() => {
    const loop = () => {
      if (isPlaying.current) {
        update();
      }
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
    <div className="flex flex-col h-full bg-[#1e1e1e] p-4 sm:p-8 overflow-y-auto">
      <div className="text-gray-300 font-mono mb-4 text-xs border-b border-gray-700 pb-2 flex justify-between">
        <div>
           <span className="text-green-500">ishaan</span>
           <span className="text-gray-400">@</span>
           <span className="text-blue-400">portfolio</span>
           <span className="text-gray-400"> ~/games/Dinosaur.tsx</span>
        </div>
      </div>

      <div className="w-full max-w-4xl mx-auto flex flex-col gap-6">
        <div className="relative w-full rounded-xl overflow-hidden shadow-2xl border-2 border-gray-700 bg-[#2d2d2d] aspect-[800/300]"
             onClick={jump}>
          
          <div className="absolute top-4 right-6 flex items-center gap-6 font-mono font-bold z-10 select-none">
            {highScore > 0 && (
              <div className="flex items-center gap-2 text-gray-500 text-sm sm:text-lg">
                 <Trophy size={16} className="mb-0.5" />
                 <span>HI {String(highScore).padStart(5, '0')}</span>
              </div>
            )}
            <div className={`text-sm sm:text-2xl ${gameOverUi ? 'text-gray-500' : 'text-gray-200'}`}>
               {String(currentScoreDisplay).padStart(5, '0')}
            </div>
          </div>

          {!gameStartedUi && !gameOverUi && (
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 z-20 transition-opacity">
                <span className="animate-bounce text-5xl mb-4 font-mono font-bold text-white tracking-widest break-all px-10 text-center">T-REX</span>
                <h2 className="text-2xl font-bold text-white mb-2 tracking-widest">NO INTERNET / MINIGAME</h2>
                <p className="text-gray-300 font-mono">Press <kbd className="px-2 py-1 bg-gray-800 rounded">Space</kbd> or <span className="font-bold text-blue-400 border-b border-blue-400 pb-0.5">Click</span> to Play</p>
             </div>
          )}

          {gameOverUi && (
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 z-20">
                <h2 className="text-3xl font-bold text-red-500 mb-4 tracking-widest uppercase">Game Over</h2>
                <p className="text-white text-xl mb-6 font-mono">Score: {String(currentScoreDisplay).padStart(5, '0')}</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); resetGame(); }}
                  className="px-6 py-2 bg-[#2d2d30] hover:bg-[#3e3e42] border border-gray-600 rounded-md text-white font-mono flex items-center gap-2 transition-colors"
                >
                  <RotateCcw size={18} /> Restart
                </button>
             </div>
          )}

          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            className="w-full h-full object-contain pointer-events-none image-rendering-pixelated"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>

        <div className="bg-[#252526] border border-gray-700/60 p-5 rounded-lg text-sm text-gray-400">
           <h3 className="text-gray-200 font-semibold mb-2 text-base">How to play</h3>
           <ul className="list-disc pl-5 space-y-1">
             <li>Hit <strong className="text-gray-300">Spacebar</strong>, <strong className="text-gray-300">Up Arrow</strong>, or simply <strong className="text-gray-300">Tap/Click the game screen</strong> to jump.</li>
             <li>Hold <strong className="text-gray-300">Down Arrow</strong> to duck under low-flying birds. Your bounding box strictly shrinks!</li>
             <li>Colliding with a tree or bird ends the game.</li>
             <li>Score goes up endlessly and locally saves your highest score. Speed automatically increases until score reaches 500.</li>
             <li>Graphics styled after the original pixel-art sprite sheet in classic chrome white!</li>
           </ul>
        </div>
      </div>
    </div>
  );
});

DinoGameFile.displayName = 'DinoGameFile';
