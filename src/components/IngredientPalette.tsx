import { motion } from 'framer-motion';
import { INGREDIENTS } from '../types/game';

interface IngredientPaletteProps {
  onSelect: (id: string) => void;
  disabled?: boolean;
  nextRequired?: string; // ID of the next required ingredient (for hint)
}

const COLORS: Record<string, string> = {
  '#FDE68A': 'bg-yellow-100 border-yellow-300',
  '#FCA5A5': 'bg-red-100 border-red-300',
  '#6EE7B7': 'bg-emerald-100 border-emerald-300',
  '#F87171': 'bg-red-100 border-red-300',
  '#FBBF24': 'bg-yellow-100 border-yellow-300',
  '#F59E0B': 'bg-amber-100 border-amber-300',
  '#E2E8F0': 'bg-slate-100 border-slate-300',
  '#BAE6FD': 'bg-sky-100 border-sky-300',
};

const getBtnColor = (color: string) => COLORS[color] ?? 'bg-slate-100 border-slate-200';

export function IngredientPalette({ onSelect, disabled, nextRequired }: IngredientPaletteProps) {
  const items = Object.values(INGREDIENTS);

  return (
    <div className="w-full grid grid-cols-5 gap-2 px-1">
      {items.map((ing) => {
        const isHint = ing.id === nextRequired;
        return (
          <motion.button
            key={ing.id}
            whileTap={{ scale: 0.82 }}
            animate={isHint ? { scale: [1, 1.1, 1] } : { scale: 1 }}
            transition={isHint ? { repeat: Infinity, duration: 0.8 } : {}}
            onClick={() => onSelect(ing.id)}
            disabled={disabled}
            aria-label={ing.name}
            className={[
              'flex flex-col items-center justify-center rounded-2xl border-2 transition-all',
              getBtnColor(ing.color),
              isHint ? 'ring-2 ring-orange-400 ring-offset-1 shadow-md shadow-orange-100' : '',
              disabled ? 'opacity-40 pointer-events-none' : 'active:scale-90',
            ].join(' ')}
            style={{ height: 'clamp(62px, 17vw, 78px)' }}
          >
            <span className="text-2xl leading-none">{ing.icon}</span>
            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-tight truncate w-full text-center px-1 mt-0.5 leading-none">
              {ing.name}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
