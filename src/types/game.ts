export type GameStatus = 'menu' | 'playing' | 'paused' | 'gameOver';

export interface Ingredient {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface FoodType {
  id: string;
  name: string;
  emoji: string;
  ingredients: string[];
  baseTime: number;
}

export interface Order {
  id: string;
  foodId: string;
  foodName: string;
  foodEmoji: string;
  customerMood: 'happy' | 'neutral' | 'angry';
  customerChar: string;
  requiredIngredients: string[];
  currentIngredients: string[];
  timeRemaining: number;
  maxTime: number;
}

export interface GameState {
  status: GameStatus;
  score: number;
  highScore: number;
  combo: number;
  ordersCompleted: number;
  currentOrders: Order[];
  nextOrderAt: number;
  lastAction: 'correct' | 'wrong' | 'complete' | null;
}

// ─── 15 ingredients ───
export const INGREDIENTS: Record<string, Ingredient> = {
  bun:       { id: 'bun',       name: 'Bun',       icon: '🍞', color: '#FDE68A' },
  patty:     { id: 'patty',     name: 'Patty',     icon: '🥩', color: '#FCA5A5' },
  lettuce:   { id: 'lettuce',   name: 'Lettuce',   icon: '🥬', color: '#6EE7B7' },
  cheese:    { id: 'cheese',    name: 'Cheese',    icon: '🧀', color: '#FDE68A' },
  sauce:     { id: 'sauce',     name: 'Sauce',     icon: '🥫', color: '#FCA5A5' },
  pepperoni: { id: 'pepperoni', name: 'Pepperoni', icon: '🍖', color: '#F87171' },
  shell:     { id: 'shell',     name: 'Shell',     icon: '🌮', color: '#FBBF24' },
  meat:      { id: 'meat',      name: 'Meat',      icon: '🥓', color: '#F59E0B' },
  rice:      { id: 'rice',      name: 'Rice',      icon: '🍚', color: '#E2E8F0' },
  fish:      { id: 'fish',      name: 'Fish',      icon: '🐟', color: '#BAE6FD' },
  // ─── 5 new ingredients ───
  egg:       { id: 'egg',       name: 'Egg',       icon: '🍳', color: '#FEF08A' },
  mushroom:  { id: 'mushroom',  name: 'Mushroom',  icon: '🍄', color: '#D8B4FE' },
  avocado:   { id: 'avocado',   name: 'Avocado',   icon: '🥑', color: '#A3E635' },
  shrimp:    { id: 'shrimp',    name: 'Shrimp',    icon: '🦐', color: '#FCA5A5' },
  nori:      { id: 'nori',      name: 'Nori',      icon: '🟫', color: '#78716C' },
};

// ─── Customer characters ───
export const CUSTOMERS = ['👧', '👦', '🧔', '👩', '🧑', '👴', '👵', '🧒'];

// ─── 10 recipes with random-feel variety, 2–5 steps each ───
// Each recipe is defined as a BASE set — the game loop picks a random
// valid subset (keeping at least 2 required) to create variation.
export const FOOD_TYPES: FoodType[] = [
  { id: 'burger',      name: 'Burger',       emoji: '🍔', ingredients: ['bun', 'patty', 'lettuce', 'cheese'],           baseTime: 22 },
  { id: 'pizza',       name: 'Pizza',        emoji: '🍕', ingredients: ['sauce', 'cheese', 'pepperoni', 'mushroom'],     baseTime: 20 },
  { id: 'taco',        name: 'Taco',         emoji: '🌮', ingredients: ['shell', 'meat', 'lettuce', 'cheese'],           baseTime: 18 },
  { id: 'sushi',       name: 'Sushi Roll',   emoji: '🍣', ingredients: ['rice', 'nori', 'fish', 'avocado'],              baseTime: 18 },
  { id: 'shrimp_rice', name: 'Shrimp Rice',  emoji: '🍤', ingredients: ['rice', 'shrimp', 'egg'],                        baseTime: 16 },
  { id: 'avobun',      name: 'Avo Bun',      emoji: '🥙', ingredients: ['bun', 'avocado', 'lettuce'],                    baseTime: 15 },
  { id: 'egg_bowl',    name: 'Egg Bowl',     emoji: '🥣', ingredients: ['rice', 'egg', 'mushroom'],                      baseTime: 16 },
  { id: 'fish_taco',   name: 'Fish Taco',    emoji: '🌯', ingredients: ['shell', 'fish', 'avocado', 'sauce'],            baseTime: 18 },
  { id: 'mush_burger', name: 'Mush Burger',  emoji: '🍔', ingredients: ['bun', 'patty', 'mushroom', 'cheese'],           baseTime: 20 },
  { id: 'shrimp_roll', name: 'Shrimp Roll',  emoji: '🍱', ingredients: ['nori', 'rice', 'shrimp'],                       baseTime: 15 },
];
