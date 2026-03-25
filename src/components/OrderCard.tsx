import { motion } from 'framer-motion';
import { Order, INGREDIENTS } from '../types/game';
import { Timer } from 'lucide-react';

interface OrderCardProps {
  order: Order;
  isActive: boolean;
}

const MOOD_STYLE: Record<string, { bg: string; border: string; bar: string }> = {
  happy:   { bg: 'bg-emerald-50',  border: 'border-emerald-300', bar: 'bg-emerald-400' },
  neutral: { bg: 'bg-yellow-50',   border: 'border-yellow-300',  bar: 'bg-yellow-400'  },
  angry:   { bg: 'bg-red-50',      border: 'border-red-300',     bar: 'bg-red-400'     },
};
const MOOD_EMOJI = { happy: '😊', neutral: '😐', angry: '😤' };

export function OrderCard({ order, isActive }: OrderCardProps) {
  const progress = (order.timeRemaining / order.maxTime) * 100;
  const isUrgent = order.timeRemaining < 7;
  const mood = order.customerMood;
  const style = isActive ? MOOD_STYLE[mood] : { bg: 'bg-slate-50', border: 'border-slate-200', bar: 'bg-slate-300' };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 50, scale: 0.92 }}
      animate={{ opacity: 1, x: 0, scale: isActive ? 1 : 0.93 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ type: 'spring', damping: 20, stiffness: 240 }}
      /* Card fills the fixed-height container fully */
      className={[
        'w-full rounded-3xl border-2 p-3 flex flex-col gap-2 select-none relative',
        style.bg, style.border,
        isActive ? 'shadow-md' : 'opacity-60',
      ].join(' ')}
    >
      {/* ── Customer + dish name + timer ── */}
      <div className="flex items-start gap-2 flex-none">
        {/* COOK NOW badge — inline so it never gets clipped */}
        <div className="flex-1 flex items-start gap-2 min-w-0">
          <motion.div
            animate={isUrgent ? { rotate: [-6, 6, -6, 6, 0] } : {}}
            transition={{ repeat: isUrgent ? Infinity : 0, duration: 0.45 }}
            className="text-3xl leading-none flex-shrink-0 mt-0.5"
          >
            {order.customerChar}
          </motion.div>
          <div className="flex-1 min-w-0">
            <p className="font-fredoka text-[15px] text-slate-800 leading-tight truncate">
              {order.foodEmoji} {order.foodName}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-sm leading-none">{MOOD_EMOJI[mood]}</span>
              <span className={['flex items-center gap-0.5 text-xs font-bold leading-none',
                isUrgent ? 'text-red-500' : 'text-slate-400'].join(' ')}>
                <Timer size={10} className={isUrgent ? 'animate-pulse' : ''} />
                {Math.ceil(order.timeRemaining)}s
              </span>
            </div>
          </div>
        </div>
        {/* COOK NOW badge — top right, inside padding */}
        {isActive && (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex-shrink-0 bg-orange-400 text-white text-[9px] font-bold px-2 py-1 rounded-full shadow self-start"
          >
            NOW
          </motion.span>
        )}
      </div>

      {/* ── Timer bar ── */}
      <div className="h-1.5 w-full bg-white/70 rounded-full overflow-hidden flex-none">
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
          className={['h-full rounded-full transition-colors', style.bar].join(' ')}
        />
      </div>

      {/* ── Ingredient steps ── */}
      <div className="flex-1 flex items-center">
        <div className="flex items-center gap-1.5 flex-wrap">
          {order.requiredIngredients.map((ingId, idx) => {
            const ing = INGREDIENTS[ingId];
            const done = idx < order.currentIngredients.length;
            const next = isActive && idx === order.currentIngredients.length;
            return (
              <motion.div
                key={`${order.id}-${idx}`}
                animate={next ? { scale: [1, 1.14, 1] } : {}}
                transition={{ repeat: next ? Infinity : 0, duration: 0.85 }}
                className={[
                  'relative w-10 h-10 rounded-xl flex items-center justify-center text-xl border-2',
                  done ? 'bg-white/80 border-emerald-300 opacity-70' : 'bg-white border-slate-200',
                  next ? 'border-orange-400 shadow shadow-orange-100 z-10' : '',
                ].join(' ')}
              >
                {ing?.icon}
                {/* Done checkmark */}
                {done && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold"
                  >
                    ✓
                  </motion.span>
                )}
              </motion.div>
            );
          })}

          {/* Step counter */}
          <span className="ml-auto text-[10px] font-bold text-slate-300 font-mono self-end">
            {order.currentIngredients.length}/{order.requiredIngredients.length}
          </span>
        </div>
      </div>

    </motion.div>
  );
}
