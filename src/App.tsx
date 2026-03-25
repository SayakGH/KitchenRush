import { AnimatePresence, motion } from 'framer-motion';
import { useGameLoop } from './hooks/useGameLoop';
import { MainMenu } from './components/MainMenu';
import { GameBoard } from './components/GameBoard';
import { GameOver } from './components/GameOver';

function App() {
  const { state, startGame, addIngredient } = useGameLoop();

  return (
    <div className="game-root bg-[#F0F2F5] font-outfit">
      {/* Subtle background blobs - pointer-events:none, won't affect layout */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-16 -left-16 w-64 h-64 bg-red-200/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl" />
      </div>

      <AnimatePresence mode="wait">
        {state.status === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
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
