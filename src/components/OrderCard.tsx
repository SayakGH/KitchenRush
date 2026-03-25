import { motion } from 'framer-motion';
import { Order, INGREDIENTS } from '../types/game';
import { Timer } from 'lucide-react';

interface OrderCardProps { order: Order; isActive: boolean; }

const MOOD_STYLE = {
  happy:   { bg: '#F0FDF4', border: '#86EFAC', bar: 'bg-green-400',  label: 'text-green-600' },
  neutral: { bg: '#FEFCE8', border: '#FDE68A', bar: 'bg-yellow-400', label: 'text-yellow-600' },
  angry:   { bg: '#FFF1F2', border: '#FCA5A5', bar: 'bg-red-400',    label: 'text-red-500' },
};
const MOOD_EMOJI = { happy: '😊', neutral: '😐', angry: '😤' };

export function OrderCard({ order, isActive }: OrderCardProps) {
  const progress = (order.timeRemaining / order.maxTime) * 100;
  const isUrgent = order.timeRemaining < 7;
  const mood = order.customerMood;
  const ms = isActive ? MOOD_STYLE[mood] : MOOD_STYLE.happy;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 40, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, scale: isActive ? 1 : 0.95 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ type: 'spring', damping: 20, stiffness: 240 }}
      className="w-full rounded-3xl p-3 flex flex-col gap-2 select-none relative"
      style={{
        background: isActive ? ms.bg : '#F8F7FF',
        border: `2.5px solid ${isActive ? ms.border : '#E9D5FF'}`,
        boxShadow: isActive ? '0 4px 16px rgba(192,132,252,0.15)' : 'none',
        opacity: isActive ? 1 : 0.6,
      }}
    >
      {/* ── Customer row ── */}
      <div className="flex items-start gap-2">
        <div className="flex-1 flex items-start gap-2 min-w-0">
          {/* Customer character */}
          <motion.div
            animate={isUrgent ? { rotate: [-6, 6, -6, 6, 0] } : {}}
            transition={{ repeat: isUrgent ? Infinity : 0, duration: 0.45 }}
            className="text-3xl leading-none flex-shrink-0 mt-0.5"
          >
            {order.customerChar}
          </motion.div>

          <div className="flex-1 min-w-0">
            <p className="font-baloo font-bold text-[16px] text-purple-800 leading-tight truncate">
              {order.foodEmoji} {order.foodName}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-sm leading-none">{MOOD_EMOJI[mood]}</span>
              <span className={['flex items-center gap-0.5 text-xs font-bold',
                isUrgent ? 'text-red-500' : 'text-purple-300'].join(' ')}>
                <Timer size={10} className={isUrgent ? 'animate-pulse' : ''} />
                {Math.ceil(order.timeRemaining)}s
              </span>
            </div>
          </div>
        </div>

        {/* COOK NOW badge */}
        {isActive && (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex-shrink-0 text-white text-[9px] font-baloo font-bold px-2 py-1 rounded-full shadow self-start"
            style={{ background: 'linear-gradient(135deg,#E879B9,#A855F7)' }}
          >
            COOK!
          </motion.span>
        )}
      </div>

      {/* ── Timer bar ── */}
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
          className={['h-full rounded-full', ms.bar].join(' ')}
        />
      </div>

      {/* ── Ingredient bubbles ── */}
      <div className="flex items-center gap-2 flex-wrap">
        {order.requiredIngredients.map((ingId, idx) => {
          const ing = INGREDIENTS[ingId];
          const done = idx < order.currentIngredients.length;
          const next = isActive && idx === order.currentIngredients.length;
          return (
            <motion.div
              key={`${order.id}-${idx}`}
              animate={next ? { scale: [1, 1.18, 1] } : {}}
              transition={{ repeat: next ? Infinity : 0, duration: 0.9 }}
              className="relative w-11 h-11 rounded-2xl flex items-center justify-center text-xl border-2"
              style={{
                background: done ? '#DCFCE7' : 'white',
                borderColor: done ? '#86EFAC' : next ? '#E879B9' : '#E9D5FF',
                boxShadow: next ? '0 0 0 3px rgba(232,121,185,0.25)' : 'none',
                opacity: done ? 0.7 : 1,
              }}
            >
              {ing?.icon}
              {done && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 bg-green-400 text-white rounded-full w-4 h-4 flex items-center justify-center text-[9px] font-bold shadow"
                >
                  ✓
                </motion.span>
              )}
            </motion.div>
          );
        })}
        <span className="ml-auto text-[10px] font-bold text-purple-200 font-mono self-end">
          {order.currentIngredients.length}/{order.requiredIngredients.length}
        </span>
      </div>
    </motion.div>
  );
}
