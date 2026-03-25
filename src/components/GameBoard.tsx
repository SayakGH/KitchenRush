import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameState } from '../types/game';
import { OrderCard } from './OrderCard';
import { IngredientPalette } from './IngredientPalette';
import { Trophy, Zap } from 'lucide-react';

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
      const t = setTimeout(() => setShowFlash(false), 1200);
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
            initial={{ opacity: 0, y: -16, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            className="absolute top-14 inset-x-0 flex justify-center pointer-events-none z-20"
          >
            <span className="bg-orange-400 text-white font-fredoka text-lg px-5 py-1.5 rounded-full shadow-lg">
              🔥 {multiplier}× COMBO!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HUD ── */}
      <div className="flex-none flex items-center justify-between px-3 py-2 mx-3 mt-2 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-yellow-400 rounded-xl flex items-center justify-center">
            <Trophy size={15} className="text-white" />
          </div>
          <div>
            <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none">Score</p>
            <p className="font-fredoka text-base text-slate-800 leading-snug">{state.score.toLocaleString()}</p>
          </div>
        </div>

        <motion.span
          key={state.combo}
          animate={state.combo > 0 ? { rotate: [-8, 8, -8, 0], scale: [1, 1.25, 1] } : {}}
          transition={{ duration: 0.35 }}
          className="text-2xl select-none"
        >
          🧑‍🍳
        </motion.span>

        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none">Combo</p>
            <motion.p
              key={multiplier}
              initial={{ scale: 1.4, color: '#f97316' }}
              animate={{ scale: 1, color: '#1e293b' }}
              className="font-fredoka text-base text-slate-800 leading-snug"
            >
              ×{multiplier}
            </motion.p>
          </div>
          <div className="w-8 h-8 bg-[#FF6B6B] rounded-xl flex items-center justify-center">
            <Zap size={15} className="text-white" />
          </div>
        </div>
      </div>

      {/* ── Orders — vertical stack, active on top ── */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-3 py-2 flex flex-col gap-2">
        <AnimatePresence mode="popLayout">
          {state.currentOrders.map((order, idx) => (
            <OrderCard key={order.id} order={order} isActive={idx === 0} />
          ))}
        </AnimatePresence>
      </div>

      {/* ── Palette — takes remaining space ── */}
      <div className="flex-1 min-h-0 bg-white border-t border-slate-100 rounded-t-3xl shadow-[0_-4px_16px_rgba(0,0,0,.06)] flex flex-col px-3 pt-3 pb-safe">
        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.18em] mb-2">
          👆 Pick Ingredients
        </p>
        <div className="flex-1 flex items-center">
          <IngredientPalette onSelect={onAddIngredient} nextRequired={nextRequired} />
        </div>
      </div>
    </div>
  );
}
