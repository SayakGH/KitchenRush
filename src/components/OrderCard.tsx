import { motion } from 'framer-motion';
import { Order, INGREDIENTS } from '../types/game';
import { Timer } from 'lucide-react';

interface OrderCardProps {
  order: Order;
  isActive: boolean;
}

export function OrderCard({ order, isActive }: OrderCardProps) {
  const progress = (order.timeRemaining / order.maxTime) * 100;
  const isUrgent = order.timeRemaining < 8;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 60, scale: 0.92 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -60, scale: 0.9 }}
      className={[
        "relative flex-shrink-0 rounded-2xl border-2 p-3 flex flex-col gap-2 bg-white select-none",
        isActive
          ? "border-[#FF6B6B]/40 shadow-md"
          : "border-slate-100 opacity-60 scale-95 shadow-sm",
      ].join(' ')}
      style={{
        width: 'clamp(200px, 72vw, 280px)',
        boxShadow: isActive ? '0 4px 16px rgba(255,107,107,0.14)' : undefined,
      }}
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="font-fredoka text-xl text-slate-800 leading-none">{order.foodName}</h3>
        <span className={[
          "flex items-center gap-1 text-sm font-bold",
          isUrgent ? "text-[#FF6B6B] animate-pulse" : "text-slate-400"
        ].join(' ')}>
          <Timer size={14} />
          {Math.ceil(order.timeRemaining)}s
        </span>
      </div>

      {/* Timer bar */}
      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
          className={["h-full rounded-full", isUrgent ? "bg-[#FF6B6B]" : "bg-[#1DD1A1]"].join(' ')}
        />
      </div>

      {/* Ingredient steps */}
      <div className="flex flex-wrap gap-1.5">
        {order.requiredIngredients.map((ingId, idx) => {
          const ing = INGREDIENTS[ingId];
          const done = idx < order.currentIngredients.length;
          const next = idx === order.currentIngredients.length && isActive;
          return (
            <div
              key={`${order.id}-${idx}`}
              className={[
                "w-9 h-9 rounded-xl flex items-center justify-center text-lg border-2 transition-all",
                done  ? "bg-emerald-50 border-emerald-200 opacity-60 scale-90"
                      : "bg-white border-slate-100",
                next  ? "border-[#FF6B6B] scale-110 shadow-sm" : "",
              ].join(' ')}
            >
              {ing?.icon}
            </div>
          );
        })}
      </div>

      {/* Active badge */}
      {isActive && (
        <span className="absolute -top-2 -right-2 bg-[#FF6B6B] text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow">
          NOW
        </span>
      )}
    </motion.div>
  );
}
