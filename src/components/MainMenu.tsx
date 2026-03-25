import { motion } from 'framer-motion';
import { Play, Trophy } from 'lucide-react';

interface MainMenuProps { onStart: () => void; highScore: number; }

const CUSTOMERS = [
  { char: '👧', delay: 0,   color: 'bg-pink-100' },
  { char: '👦', delay: 0.1, color: 'bg-sky-100' },
  { char: '🧔', delay: 0.2, color: 'bg-amber-100' },
];

export function MainMenu({ onStart, highScore }: MainMenuProps) {
  return (
    <div className="h-full w-full flex flex-col items-center justify-between py-8 px-6 overflow-hidden">
      {/* Top section */}
      <div className="flex flex-col items-center text-center gap-4 flex-1 justify-center">
        {/* Chef mascot */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 10 }}
          className="text-7xl select-none animate-float"
        >
          🧑‍🍳
        </motion.div>

        <motion.h1
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="font-fredoka text-5xl md:text-6xl text-slate-900 leading-none"
        >
          Kitchen Rush
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-slate-500 text-sm max-w-xs"
        >
          Tap ingredients in order before the timer runs out!
        </motion.p>

        {highScore > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="flex items-center gap-2 bg-yellow-50 border border-yellow-200 px-4 py-1.5 rounded-full"
          >
            <Trophy size={15} className="text-yellow-500" />
            <span className="font-bold text-orange-500 text-sm">Best: {highScore.toLocaleString()}</span>
          </motion.div>
        )}

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={onStart}
          className="mt-2 flex items-center gap-3 bg-[#FF6B6B] text-white font-fredoka text-2xl px-10 py-4 rounded-3xl shadow-[0_6px_0_rgba(180,60,60,0.6)] active:shadow-[0_2px_0_rgba(180,60,60,0.6)] active:translate-y-1 transition-all"
        >
          <Play size={26} className="fill-white" /> START
        </motion.button>
      </div>

      {/* Waiting customers at the bottom */}
      <div className="flex flex-col items-center gap-2 w-full">
        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Hungry customers waiting…</p>
        <div className="flex gap-4 justify-center">
          {CUSTOMERS.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + c.delay }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ delay: c.delay, duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className={`w-14 h-14 ${c.color} rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-white`}
              >
                {c.char}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
