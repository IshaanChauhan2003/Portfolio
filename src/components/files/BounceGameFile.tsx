import { useEffect, useRef, useState, useCallback, memo } from 'react';
import { RotateCcw, Trophy, MousePointer2, Keyboard } from 'lucide-react';

const STORAGE_KEY = 'portfolio_bounce_highscore';

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 500;
const PADDLE_WIDTH = 120;
const PADDLE_HEIGHT = 15;
const PADDLE_Y = CANVAS_HEIGHT - 30;
const BALL_RADIUS = 8;
const INITIAL_BALL_SPEED = 5;
const SPEED_INCREMENT = 0.2;

type ControlMode = 'mouse' | 'keyboard';

export const BounceGameFile = memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);

  const isPlaying = useRef(false);
  const isGameOver = useRef(false);
  const score = useRef(0);
  const controlMode = useRef<ControlMode>('keyboard');
  
  const ballRef = useRef({
    x: CANVAS_WIDTH / 2,
    y: 50,
    dx: 0,
    dy: INITIAL_BALL_SPEED,
    speedCap: INITIAL_BALL_SPEED
  });

  const paddleRef = useRef({
    x: CANVAS_WIDTH / 2 - PADDLE_WIDTH / 2,
    vx: 0
  });

  const [highScore, setHighScore] = useState(0);
  const [currentScoreDisplay, setCurrentScoreDisplay] = useState(0);
  const [gameOverUi, setGameOverUi] = useState(false);
  const [gameStartedUi, setGameStartedUi] = useState(false);
  const [activeControl, setActiveControl] = useState<ControlMode>('keyboard');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setHighScore(parseInt(saved, 10));
    }
  }, []);

  const resetGame = () => {
    isGameOver.current = false;
    score.current = 0;
    setCurrentScoreDisplay(0);

    const startX = (CANVAS_WIDTH / 2) + (Math.random() - 0.5) * 100;
    const minAngle = Math.PI / 10;
    const maxAngle = Math.PI / 3.5;
    const side = Math.random() > 0.5 ? 1 : -1;
    const randomAngle = (minAngle + Math.random() * (maxAngle - minAngle)) * side;

    ballRef.current = {
      x: startX,
      y: 50,
      dx: Math.sin(randomAngle) * INITIAL_BALL_SPEED,
      dy: Math.cos(randomAngle) * INITIAL_BALL_SPEED,
      speedCap: INITIAL_BALL_SPEED
    };

    paddleRef.current.x = CANVAS_WIDTH / 2 - PADDLE_WIDTH / 2;
    paddleRef.current.vx = 0;

    setGameOverUi(false);
    setGameStartedUi(true);
    isPlaying.current = true;
  };

  const handleControlChange = (mode: ControlMode) => {
    controlMode.current = mode;
    setActiveControl(mode);
  };

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (controlMode.current !== 'mouse' || !isPlaying.current || isGameOver.current) return;
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = CANVAS_WIDTH / rect.width;
      const mouseX = (e.clientX - rect.left) * scaleX;
      let newPaddleX = mouseX - PADDLE_WIDTH / 2;
      if (newPaddleX < 0) newPaddleX = 0;
      if (newPaddleX + PADDLE_WIDTH > CANVAS_WIDTH) newPaddleX = CANVAS_WIDTH - PADDLE_WIDTH;
      paddleRef.current.x = newPaddleX;
    }
  }, []);

  const update = () => {
    if (isGameOver.current) return;
    const ball = ballRef.current;
    const paddle = paddleRef.current;

    if (controlMode.current === 'keyboard') {
      paddle.x += paddle.vx;
      if (paddle.x < 0) paddle.x = 0;
      if (paddle.x + PADDLE_WIDTH > CANVAS_WIDTH) paddle.x = CANVAS_WIDTH - PADDLE_WIDTH;
    }

    ball.x += ball.dx;
    ball.y += ball.dy;

    if (ball.x - BALL_RADIUS < 0) { ball.x = BALL_RADIUS; ball.dx *= -1; }
    else if (ball.x + BALL_RADIUS > CANVAS_WIDTH) { ball.x = CANVAS_WIDTH - BALL_RADIUS; ball.dx *= -1; }

    if (ball.y - BALL_RADIUS < 0) { ball.y = BALL_RADIUS; ball.dy *= -1; }

    if (ball.y + BALL_RADIUS > CANVAS_HEIGHT) {
      isGameOver.current = true;
      isPlaying.current = false;
      return;
    }

    if (
      ball.dy > 0 &&
      ball.y + BALL_RADIUS >= PADDLE_Y &&
      ball.y - BALL_RADIUS <= PADDLE_Y + PADDLE_HEIGHT &&
      ball.x + BALL_RADIUS >= paddle.x &&
      ball.x - BALL_RADIUS <= paddle.x + PADDLE_WIDTH
    ) {
      const hitPoint = ball.x - (paddle.x + PADDLE_WIDTH / 2);
      let normalizedHit = hitPoint / (PADDLE_WIDTH / 2);
      normalizedHit = Math.max(-1, Math.min(1, normalizedHit));
      const maxBounceAngle = Math.PI / 3;
      const bounceAngle = normalizedHit * maxBounceAngle;
      ball.speedCap = Math.min(16, ball.speedCap + SPEED_INCREMENT);
      ball.dx = ball.speedCap * Math.sin(bounceAngle);
      ball.dy = -ball.speedCap * Math.cos(bounceAngle);
      ball.y = PADDLE_Y - BALL_RADIUS;
      score.current += 1;
    }
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = '#1e1e1e';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.font = 'bold 200px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${score.current}`, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
    ctx.strokeStyle = '#3e3e42';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(0, CANVAS_HEIGHT);
    ctx.lineTo(0, 0);
    ctx.lineTo(CANVAS_WIDTH, 0);
    ctx.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.stroke();
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.roundRect(paddleRef.current.x, PADDLE_Y, PADDLE_WIDTH, PADDLE_HEIGHT, 5);
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = '#ffffff';
    ctx.arc(ballRef.current.x, ballRef.current.y, BALL_RADIUS, 0, Math.PI * 2);
    ctx.fill();
    if (score.current !== currentScoreDisplay) setCurrentScoreDisplay(score.current);
    if (isGameOver.current && !gameOverUi) {
      setGameOverUi(true);
      if (score.current > highScore) {
        setHighScore(score.current);
        localStorage.setItem(STORAGE_KEY, score.current.toString());
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying.current) {
         if ((e.code === 'Space' || e.code === 'Enter')) resetGame();
         return;
      }
      if (controlMode.current === 'keyboard') {
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') paddleRef.current.vx = -10;
        else if (e.code === 'ArrowRight' || e.code === 'KeyD') paddleRef.current.vx = 10;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (controlMode.current === 'keyboard' && (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'ArrowRight' || e.code === 'KeyD')) {
        paddleRef.current.vx = 0;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    const loop = () => {
      if (isPlaying.current) update();
      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) draw(ctx);
      requestRef.current = requestAnimationFrame(loop);
    };
    requestRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  return (
    <div className="flex flex-col h-full bg-[#1e1e1e] p-4 sm:p-8 overflow-y-auto w-full max-w-full">
      <div className="text-gray-300 font-mono mb-6 text-xs border-b border-gray-700 pb-2 flex justify-between shrink-0">
        <div>
           <span className="text-green-500">ishaan</span>
           <span className="text-gray-400">@</span>
           <span className="text-blue-400">portfolio</span>
           <span className="text-gray-400"> ~/games/Bounce.tsx</span>
        </div>
      </div>
      <div className="w-[800px] max-w-full xl:max-w-5xl mx-auto flex flex-col gap-6 items-center shrink-0">
        <div className="flex w-full items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-200 uppercase tracking-widest hidden sm:block">BOUNCE</h2>
          <div className="flex items-center gap-2 bg-[#2d2d2d] p-1.5 rounded-lg border border-gray-700 shadow-sm">
             <span className="text-xs text-gray-400 font-mono pl-2 pr-1 uppercase">Control:</span>
             <button
               onClick={() => handleControlChange('keyboard')}
               className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm transition-all focus:outline-none ${
                 activeControl === 'keyboard' ? 'bg-[#4ade80] text-black shadow-md font-semibold' : 'text-gray-400 hover:text-gray-200 hover:bg-[#3d3d3d]'
               }`}
             >
               <Keyboard size={16} /> Keyboard
             </button>
             <button
               onClick={() => handleControlChange('mouse')}
               className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm transition-all focus:outline-none ${
                 activeControl === 'mouse' ? 'bg-[#4ade80] text-black shadow-md font-semibold' : 'text-gray-400 hover:text-gray-200 hover:bg-[#3d3d3d]'
               }`}
             >
               <MousePointer2 size={16} /> Mouse
             </button>
          </div>
        </div>
        <div 
           className="relative w-full max-w-[800px] h-[500px] shrink-0 rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-[#3e3e42] bg-[#1e1e1e]"
           onMouseMove={handleMouseMove}
           onClick={() => { if (!gameStartedUi || gameOverUi) resetGame() }}
        >
          <div className="absolute top-4 right-6 flex items-center gap-6 font-mono font-bold z-10 select-none">
            {highScore > 0 && (
              <div className="flex items-center gap-2 text-gray-500 text-sm sm:text-lg">
                 <Trophy size={16} className="mb-0.5" />
                 <span>HI {String(highScore).padStart(4, '0')}</span>
              </div>
            )}
            <div className={`text-sm sm:text-2xl ${gameOverUi ? 'text-gray-500' : 'text-gray-200'}`}>
               {String(currentScoreDisplay).padStart(4, '0')}
            </div>
          </div>
          {!gameStartedUi && !gameOverUi && (
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 z-20 backdrop-blur-sm transition-opacity">
                <div className="w-16 h-16 bg-white rounded-full mb-8 shadow-[0_0_30px_#fff]" />
                <h2 className="text-3xl font-bold text-white mb-6 tracking-widest">DEFEND THE FLOOR</h2>
                <div className="flex gap-4">
                  <button 
                    onClick={(e) => { e.stopPropagation(); resetGame(); }}
                    className="px-8 py-3 bg-[#4ade80] hover:bg-[#22c55e] text-black font-extrabold uppercase rounded shadow-[0_0_15px_#4ade80] transition-colors tracking-widest"
                  >
                    Start Game
                  </button>
                </div>
             </div>
          )}
          {gameOverUi && (
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 z-20 backdrop-blur-md">
                <h2 className="text-4xl font-extrabold text-red-500 mb-2 tracking-widest uppercase shadow-black drop-shadow-lg">Dropped!</h2>
                <p className="text-gray-300 text-lg mb-8 font-mono">Bounces: {currentScoreDisplay}</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); resetGame(); }}
                  className="px-8 py-3 bg-[#2d2d30] hover:bg-[#3e3e42] border border-gray-600 rounded text-white font-mono flex items-center gap-2 transition-colors uppercase tracking-wider"
                >
                  <RotateCcw size={18} /> Play Again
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
        <div className="w-full max-w-[800px] bg-[#252526] border border-gray-700/60 p-5 rounded-lg text-sm text-gray-400">
           <h3 className="text-gray-200 font-semibold mb-2 text-base">How to play</h3>
           <ul className="list-disc pl-5 space-y-2">
             <li>Don't let the ball strike the floor! Return it using your paddle board.</li>
             <li>Use the toggle above to play with <strong className="text-gray-300">Keyboard (A & D or Arrows)</strong> or <strong className="text-gray-300">Mouse pointer</strong>.</li>
             <li><strong className="text-white">Pro Tip:</strong> Hitting the ball near the edges of your paddle will result in a sharper bounce angle, letting you control where it flies!</li>
             <li>Speed incrementally climbs on every successful save.</li>
           </ul>
        </div>
      </div>
    </div>
  );
});

BounceGameFile.displayName = 'BounceGameFile';
