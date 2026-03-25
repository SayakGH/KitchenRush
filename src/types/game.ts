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
  ingredients: string[]; // List of ingredient IDs in order
  baseTime: number;
}

export interface Order {
  id: string;
  foodId: string;
  foodName: string;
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
}

export const INGREDIENTS: Record<string, Ingredient> = {
  'bun_bottom': { id: 'bun_bottom', name: 'Bottom Bun', icon: '🍞', color: '#DEB887' },
  'patty': { id: 'patty', name: 'Patty', icon: '🥩', color: '#8B4513' },
  'lettuce': { id: 'lettuce', name: 'Lettuce', icon: '🥬', color: '#32CD32' },
  'tomato': { id: 'tomato', name: 'Tomato', icon: '🍅', color: '#FF6347' },
  'cheese': { id: 'cheese', name: 'Cheese', icon: '🧀', color: '#FFD700' },
  'sauce': { id: 'sauce', name: 'Sauce', icon: '🥫', color: '#FF4500' },
  'pepperoni': { id: 'pepperoni', name: 'Pepperoni', icon: '🍕', color: '#B22222' },
  'batter': { id: 'batter', name: 'Batter', icon: '🥣', color: '#FFF8DC' },
  'potato': { id: 'potato', name: 'Potato', icon: '🥔', color: '#D2B48C' },
  'onion': { id: 'onion', name: 'Onion', icon: '🧅', color: '#DDA0DD' },
  'chutney': { id: 'chutney', name: 'Chutney', icon: '🍯', color: '#ADFF2F' },
  'shell': { id: 'shell', name: 'Shell', icon: '🌮', color: '#F4A460' },
  'meat': { id: 'meat', name: 'Meat', icon: '🍖', color: '#A52A2A' },
  'salsa': { id: 'salsa', name: 'Salsa', icon: '🌶️', color: '#DC143C' },
  'rice': { id: 'rice', name: 'Rice', icon: '🍚', color: '#F0F0F0' },
  'nori': { id: 'nori', name: 'Nori', icon: '🍙', color: '#2F4F4F' },
  'fish': { id: 'fish', name: 'Fish', icon: '🐟', color: '#FA8072' },
  'avocado': { id: 'avocado', name: 'Avocado', icon: '🥑', color: '#556B2F' },
};

export const FOOD_TYPES: FoodType[] = [
  { id: 'burger', name: 'Burger', ingredients: ['bun_bottom', 'patty', 'lettuce', 'tomato', 'cheese'], baseTime: 25 },
  { id: 'pizza', name: 'Pizza', ingredients: ['sauce', 'cheese', 'pepperoni'], baseTime: 20 },
  { id: 'dosa', name: 'Dosa', ingredients: ['batter', 'potato', 'onion', 'chutney'], baseTime: 20 },
  { id: 'taco', name: 'Taco', ingredients: ['shell', 'meat', 'lettuce', 'cheese', 'salsa'], baseTime: 20 },
  { id: 'sushi', name: 'Sushi', ingredients: ['rice', 'nori', 'fish', 'avocado'], baseTime: 25 },
];
