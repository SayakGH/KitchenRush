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
  const comboMultiplier = Math.min(Math.floor(state.combo / 3) + 1, 5);

  return (
    <div className="h-full w-full flex flex-col overflow-hidden">

      {/* ── HUD ── */}
      <div className="flex-none flex justify-between items-center mx-3 mt-2 px-4 py-2 bg-white/95 rounded-2xl border border-slate-100 shadow-sm">
        {/* Score */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-yellow-400 rounded-xl flex items-center justify-center shadow-[0_3px_0_0_rgba(0,0,0,0.12)]">
            <Trophy size={16} className="text-white" />
          </div>
          <div>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">Score</p>
            <p className="text-base font-fredoka text-slate-800 leading-tight">{state.score.toLocaleString()}</p>
          </div>
        </div>

        {/* Difficulty indicator */}
        <div className="flex flex-col items-center">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Orders</p>
          <p className="text-base font-fredoka text-slate-600">{state.ordersCompleted}</p>
        </div>

        {/* Combo */}
        <div className="flex items-center gap-2">
          <div>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none text-right">Combo</p>
            <motion.p
              key={state.combo}
              initial={{ scale: 1.4, color: '#FF6B6B' }}
              animate={{ scale: 1, color: '#1e293b' }}
              className="text-base font-fredoka text-slate-800 leading-tight text-right"
            >
              ×{comboMultiplier}
            </motion.p>
          </div>
          <div className="w-8 h-8 bg-[#FF6B6B] rounded-xl flex items-center justify-center shadow-[0_3px_0_0_rgba(0,0,0,0.12)]">
            <Zap size={16} className="text-white" />
          </div>
        </div>
      </div>

      {/* ── Orders Queue ── */}
      <div className="flex-1 min-h-0 flex items-center py-2 px-3">
        <div className="flex gap-3 overflow-x-auto no-scrollbar w-full pb-1">
          <AnimatePresence mode="popLayout">
            {state.currentOrders.map((order, idx) => (
              <OrderCard
                key={order.id}
                order={order}
                isActive={idx === 0}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Kitchen Station ── */}
      <div className="flex-none bg-white/95 border-t border-slate-100 rounded-t-3xl shadow-[0_-4px_16px_rgba(0,0,0,0.06)] px-3 pt-3 pb-4">
        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.18em] mb-2">
          Kitchen Station
        </p>
        <IngredientPalette onSelect={onAddIngredient} />
      </div>
    </div>
  );
}
