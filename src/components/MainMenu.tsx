import { motion } from 'framer-motion';
import { Play, Trophy } from 'lucide-react';

interface MainMenuProps { onStart: () => void; highScore: number; }

const CHARACTERS = [
  { emoji: '👩‍🍳', name: 'Chef Lily',   color: 'bg-pink-100   border-pink-300',   delay: 0   },
  { emoji: '🧑‍🍳', name: 'Chef Max',    color: 'bg-purple-100 border-purple-300', delay: 0.1 },
  { emoji: '👧',   name: 'Little Emma', color: 'bg-sky-100    border-sky-300',    delay: 0.2 },
];

export function MainMenu({ onStart, highScore }: MainMenuProps) {
  return (
    <div className="h-full w-full flex flex-col items-center justify-between py-6 px-5 overflow-hidden">

      {/* ── Logo + title ── */}
      <div className="flex flex-col items-center gap-3 flex-1 justify-center">
        <motion.div
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 8, delay: 0.1 }}
          className="w-28 h-28 rounded-3xl overflow-hidden shadow-xl animate-float border-4 border-white"
        >
          <img src="/pwa-512x512.png" alt="Kitchen Rush" className="w-full h-full object-cover" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="font-baloo text-5xl font-extrabold leading-none text-center"
          style={{ color: '#C026D3' }}
        >
          Kitchen Rush
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-purple-400 text-sm font-semibold text-center max-w-xs"
        >
          🍕 Cook yummy food before time runs out! 🍔
        </motion.p>

        {/* High score badge */}
        {highScore > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-2 bg-yellow-100 border-2 border-yellow-300 px-4 py-1.5 rounded-full"
          >
            <Trophy size={16} className="text-yellow-500" />
            <span className="font-baloo font-bold text-yellow-600 text-base">Best: {highScore.toLocaleString()}</span>
          </motion.div>
        )}

        {/* Play button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          whileTap={{ scale: 0.93 }}
          onClick={onStart}
          className="mt-2 btn-cute text-white text-2xl px-12 py-4"
          style={{
            background: 'linear-gradient(135deg, #E879B9, #A855F7)',
            boxShadow: '0 6px 0 #7E22CE, 0 8px 20px rgba(168,85,247,0.4)',
          }}
        >
          <Play size={24} className="fill-white" /> Let's Cook!
        </motion.button>
      </div>

      {/* ── Character row ── */}
      <div className="flex flex-col items-center gap-3 w-full mt-2">
        <p className="text-xs font-bold text-purple-300 uppercase tracking-[0.2em]">
          ✨ Your kitchen crew ✨
        </p>
        <div className="flex gap-4 justify-center">
          {CHARACTERS.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 + c.delay }}
              className="flex flex-col items-center gap-1"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ delay: c.delay, duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className={`w-14 h-14 ${c.color} border-2 rounded-2xl flex items-center justify-center text-3xl shadow-md`}
              >
                {c.emoji}
              </motion.div>
              <span className="text-[9px] font-bold text-purple-400/70 uppercase tracking-tight">{c.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
