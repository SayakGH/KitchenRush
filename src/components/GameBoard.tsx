import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameState } from '../types/game';
import { OrderCard } from './OrderCard';
import { IngredientPalette } from './IngredientPalette';
import { Star, Zap } from 'lucide-react';

interface GameBoardProps {
  state: GameState;
  onAddIngredient: (id: string) => void;
}

export function GameBoard({ state, onAddIngredient }: GameBoardProps) {
  const [showFlash, setShowFlash] = useState(false);
  const multiplier = Math.min(Math.floor(state.combo / 3) + 1, 5);

  const activeOrder = state.currentOrders[0];
  const nextRequired = activeOrder
    ? activeOrder.requiredIngredients[activeOrder.currentIngredients.length]
    : undefined;

  useEffect(() => {
    if (state.combo > 0 && state.combo % 3 === 0) {
      setShowFlash(true);
      const t = setTimeout(() => setShowFlash(false), 1400);
      return () => clearTimeout(t);
    }
  }, [state.combo]);

  return (
    <div className="h-full w-full flex flex-col overflow-hidden relative">

      {/* ── Combo flash ── */}
      <AnimatePresence>
        {showFlash && (
          <motion.div
            key={state.combo}
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            className="absolute top-14 inset-x-0 flex justify-center pointer-events-none z-20"
          >
            <span
              className="font-baloo font-extrabold text-xl px-6 py-2 rounded-full shadow-lg text-white"
              style={{ background: 'linear-gradient(135deg,#F472B6,#A855F7)' }}
            >
              🔥 {multiplier}× COMBO! ✨
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HUD ── */}
      <div
        className="flex-none flex items-center justify-between px-3 py-2 mx-3 mt-2 rounded-3xl shadow-sm border-2"
        style={{
          background: 'rgba(255,255,255,0.85)',
          borderColor: 'rgba(255,142,212,0.3)',
        }}
      >
        {/* Score */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-2xl flex items-center justify-center text-lg shadow"
            style={{ background: 'linear-gradient(135deg,#FDE68A,#FDBA74)' }}>
            <Star size={16} className="text-orange-400 fill-orange-400" />
          </div>
          <div>
            <p className="text-[8px] font-extrabold text-purple-300 uppercase tracking-widest leading-none">Score</p>
            <p className="font-baloo font-extrabold text-lg text-purple-800 leading-snug">{state.score.toLocaleString()}</p>
          </div>
        </div>

        {/* Chef logo — wiggles on combo */}
        <motion.div
          key={state.combo}
          animate={state.combo > 0 ? { rotate: [-10, 10, -10, 0], scale: [1, 1.25, 1] } : {}}
          transition={{ duration: 0.4 }}
          className="w-11 h-11 rounded-2xl overflow-hidden border-2 border-pink-200 shadow"
        >
          <img src="/pwa-512x512.png" alt="Chef" className="w-full h-full object-cover" />
        </motion.div>

        {/* Combo */}
        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-[8px] font-extrabold text-purple-300 uppercase tracking-widest leading-none">Combo</p>
            <motion.p
              key={multiplier}
              initial={{ scale: 1.5, color: '#E879B9' }}
              animate={{ scale: 1, color: '#581C87' }}
              className="font-baloo font-extrabold text-lg text-purple-900 leading-snug"
            >
              ×{multiplier}
            </motion.p>
          </div>
          <div className="w-9 h-9 rounded-2xl flex items-center justify-center shadow"
            style={{ background: 'linear-gradient(135deg,#E879B9,#A855F7)' }}>
            <Zap size={15} className="text-white" />
          </div>
        </div>
      </div>

      {/* ── Orders vertical stack ── */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-3 py-2 flex flex-col gap-2.5">
        <AnimatePresence mode="popLayout">
          {state.currentOrders.map((order, idx) => (
            <OrderCard key={order.id} order={order} isActive={idx === 0} />
          ))}
        </AnimatePresence>
      </div>

      {/* ── Ingredient palette ── */}
      <div
        className="flex-1 min-h-0 border-t-2 rounded-t-3xl flex flex-col px-3 pt-3 pb-safe"
        style={{
          background: 'rgba(255,255,255,0.9)',
          borderColor: 'rgba(255,142,212,0.25)',
          boxShadow: '0 -6px 20px rgba(192,132,252,0.1)',
        }}
      >
        <p className="text-center text-[10px] font-extrabold text-purple-300 uppercase tracking-[0.2em] mb-2">
          👆 Pick an ingredient!
        </p>
        <div className="flex-1 flex items-center">
          <IngredientPalette onSelect={onAddIngredient} nextRequired={nextRequired} />
        </div>
      </div>
    </div>
  );
}
