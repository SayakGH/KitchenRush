import { INGREDIENTS } from '../types/game';
import { motion } from 'framer-motion';

interface IngredientPaletteProps {
  onSelect: (id: string) => void;
  disabled?: boolean;
}

export function IngredientPalette({ onSelect, disabled }: IngredientPaletteProps) {
  const items = Object.values(INGREDIENTS);
  return (
    <div className="grid gap-2 w-full"
      style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))' }}
    >
      {items.map((ing) => (
        <motion.button
          key={ing.id}
          whileTap={{ scale: 0.88 }}
          onClick={() => onSelect(ing.id)}
          disabled={disabled}
          className="ingredient-btn"
          aria-label={ing.name}
        >
          <span className="text-2xl leading-none">{ing.icon}</span>
          <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tight truncate w-full text-center px-0.5 leading-none">
            {ing.name}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
