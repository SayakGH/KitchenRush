import { motion } from 'framer-motion';
import { RefreshCcw, Home, Trophy, Target } from 'lucide-react';

interface GameOverProps {
  score: number;
  highScore: number;
  ordersCompleted: number;
  onRestart: () => void;
  onHome: () => void;
}

export function GameOver({ score, highScore, ordersCompleted, onRestart, onHome }: GameOverProps) {
  const isNewHigh = score > 0 && score >= highScore;

  return (
    <div className="h-full w-full flex flex-col items-center justify-center py-8 px-6 overflow-hidden text-center">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 10 }}
        className="text-6xl mb-4 select-none"
      >
        😅
      </motion.div>

      <h2 className="font-fredoka text-4xl text-slate-900 mb-1">Kitchen Closed!</h2>
      <p className="text-slate-500 text-sm mb-6">The hungry customers went home…</p>

      {isNewHigh && (
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="mb-4 text-orange-500 font-fredoka text-xl"
        >
          🎉 New High Score!
        </motion.div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-8 w-full max-w-xs">
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm text-center">
          <Target className="text-blue-400 mb-1 mx-auto" size={22} />
          <p className="text-[10px] font-bold text-slate-400 uppercase">Orders</p>
          <p className="font-fredoka text-2xl text-slate-800">{ordersCompleted}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm text-center">
          <Trophy className="text-yellow-400 mb-1 mx-auto" size={22} />
          <p className="text-[10px] font-bold text-slate-400 uppercase">Score</p>
          <p className="font-fredoka text-2xl text-slate-800">{score.toLocaleString()}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 w-full max-w-xs">
        <button
          onClick={onRestart}
          className="btn-cute bg-[#FF6B6B] text-white flex items-center justify-center gap-2 w-full text-lg"
        >
          <RefreshCcw size={18} /> TRY AGAIN
        </button>
        <button
          onClick={onHome}
          className="btn-cute bg-white text-slate-600 border border-slate-200 flex items-center justify-center gap-2 w-full"
        >
          <Home size={18} /> MENU
        </button>
      </div>
    </div>
  );
}
