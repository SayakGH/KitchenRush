import { motion } from 'framer-motion';
import { INGREDIENTS } from '../types/game';

interface IngredientPaletteProps {
  onSelect: (id: string) => void;
  disabled?: boolean;
  nextRequired?: string;
}

// Color mapping to a "candy pill" look
const PILL_COLORS: Record<string, string> = {
  '#FDE68A': 'bg-yellow-100 border-yellow-300',
  '#FCA5A5': 'bg-rose-100   border-rose-300',
  '#6EE7B7': 'bg-emerald-100 border-emerald-300',
  '#F87171': 'bg-red-100    border-red-300',
  '#FBBF24': 'bg-amber-100  border-amber-300',
  '#F59E0B': 'bg-orange-100 border-orange-300',
  '#E2E8F0': 'bg-slate-100  border-slate-300',
  '#BAE6FD': 'bg-sky-100    border-sky-300',
  '#FEF08A': 'bg-lime-100   border-lime-300',
  '#D8B4FE': 'bg-purple-100 border-purple-300',
  '#A3E635': 'bg-green-100  border-green-300',
  '#78716C': 'bg-stone-100  border-stone-300',
};

function getPill(color: string) {
  return PILL_COLORS[color] ?? 'bg-white border-purple-200';
}

export function IngredientPalette({ onSelect, disabled, nextRequired }: IngredientPaletteProps) {
  const items = Object.values(INGREDIENTS);

  return (
    <div className="w-full grid grid-cols-5 gap-2 px-1">
      {items.map((ing) => {
        const isHint = ing.id === nextRequired;
        return (
          <motion.button
            key={ing.id}
            whileTap={{ scale: 0.78 }}
            animate={isHint ? { scale: [1, 1.12, 1] } : { scale: 1 }}
            transition={isHint ? { repeat: Infinity, duration: 0.85 } : {}}
            onClick={() => onSelect(ing.id)}
            disabled={disabled}
            aria-label={ing.name}
            className={[
              'flex flex-col items-center justify-center rounded-2xl border-2 transition-all',
              getPill(ing.color),
              isHint ? 'ring-2 ring-pink-400 ring-offset-1 shadow-md shadow-pink-100' : '',
              disabled ? 'opacity-40 pointer-events-none' : '',
            ].join(' ')}
            style={{ height: 'clamp(58px, 16vw, 74px)' }}
          >
            <span className="text-2xl leading-none">{ing.icon}</span>
            <span className="text-[8px] font-extrabold text-purple-400 uppercase tracking-tight truncate w-full text-center px-0.5 mt-0.5 leading-none">
              {ing.name}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
