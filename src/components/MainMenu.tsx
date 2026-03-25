import { motion } from 'framer-motion';
import { ChefHat, Play, Trophy } from 'lucide-react';

interface MainMenuProps {
  onStart: () => void;
  highScore: number;
}

export function MainMenu({ onStart, highScore }: MainMenuProps) {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 12 }}
        className="w-24 h-24 md:w-32 md:h-32 bg-[#FF6B6B] rounded-[2rem] md:rounded-[3rem] flex items-center justify-center mb-6 md:mb-8 shadow-[0_6px_0_0_rgba(0,0,0,0.12)] animate-float"
      >
        <ChefHat size={48} className="text-white md:hidden" />
        <ChefHat size={64} className="text-white hidden md:block" />
      </motion.div>

      <motion.h1
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-fredoka text-5xl md:text-7xl text-slate-900 mb-2 leading-tight"
      >
        Kitchen Rush
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-base md:text-xl text-slate-500 mb-8 md:mb-12"
      >
        The ultimate cooking challenge!
      </motion.p>

      {highScore > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-2 mb-8 bg-yellow-50 px-5 py-2 rounded-full border border-yellow-200"
        >
          <Trophy size={18} className="text-yellow-500" />
          <span className="font-bold text-orange-500 text-sm md:text-base">
            High Score: {highScore.toLocaleString()}
          </span>
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="btn-cute bg-[#FF6B6B] text-white flex items-center gap-3 px-10 py-4 text-xl md:text-2xl"
      >
        <Play size={24} className="fill-current" />
        START COOKING
      </motion.button>

      {/* How to play hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 text-xs text-slate-400 max-w-xs"
      >
        Tap ingredients in the correct order to complete each dish before time runs out!
      </motion.p>
    </div>
  );
}
