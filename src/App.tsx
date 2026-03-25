import { AnimatePresence, motion } from 'framer-motion';
import { useGameLoop } from './hooks/useGameLoop';
import { MainMenu } from './components/MainMenu';
import { GameBoard } from './components/GameBoard';
import { GameOver } from './components/GameOver';

// Decorative floating stars/hearts for the background
function BgDecorations() {
  const items = ['⭐','🌸','✨','💖','🍭','🌈','💫','🎀'];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
      {items.map((s, i) => (
        <span
          key={i}
          className="absolute text-lg opacity-20 animate-float select-none"
          style={{
            left:  `${8 + i * 12}%`,
            top:   `${10 + (i % 3) * 25}%`,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${3 + i * 0.5}s`,
          }}
        >{s}</span>
      ))}
    </div>
  );
}

function App() {
  const { state, startGame, addIngredient } = useGameLoop();

  return (
    <div className="game-root font-nunito">
      <BgDecorations />
      <AnimatePresence mode="wait">
        {state.status === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="h-full w-full"
          >
            <MainMenu onStart={startGame} highScore={state.highScore} />
          </motion.div>
        )}

        {state.status === 'playing' && (
          <motion.div
            key="game"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="h-full w-full"
          >
            <GameBoard state={state} onAddIngredient={addIngredient} />
          </motion.div>
        )}

        {state.status === 'gameOver' && (
          <motion.div
            key="gameOver"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="h-full w-full"
          >
            <GameOver
              score={state.score}
              highScore={state.highScore}
              ordersCompleted={state.ordersCompleted}
              onRestart={startGame}
              onHome={() => window.location.reload()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
