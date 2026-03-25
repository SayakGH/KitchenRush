import { useState, useEffect, useCallback } from 'react';
import { GameState, Order, FOOD_TYPES, CUSTOMERS } from '../types/game';

const INITIAL_STATE: GameState = {
  status: 'menu',
  score: 0,
  highScore: 0,
  combo: 0,
  ordersCompleted: 0,
  currentOrders: [],
  nextOrderAt: 0,
  lastAction: null,
};

const COMBO_STEPS = 3;
const MAX_MULTIPLIER = 5;

export function useGameLoop() {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem('kitchen-rush-highscore');
    return { ...INITIAL_STATE, highScore: saved ? parseInt(saved, 10) : 0 };
  });

  const generateOrder = useCallback((difficulty: number): Order => {
    // Unlock recipe pool gradually — all 10 unlocked by order 6
    const pool = difficulty < 3  ? FOOD_TYPES.slice(0, 3)
               : difficulty < 6  ? FOOD_TYPES.slice(0, 6)
               : FOOD_TYPES;

    const food = pool[Math.floor(Math.random() * pool.length)];
    const timeReduction = Math.floor(difficulty / 3);
    const maxTime = Math.max(7, food.baseTime - timeReduction);

    // Random variation: for recipes with 4+ steps, randomly drop 1 optional step
    // so the same dish feels different each run
    let ingredients = [...food.ingredients];
    if (ingredients.length >= 4 && Math.random() < 0.45) {
      // Drop one of the middle steps (not first or last — those are "signature")
      const dropIdx = 1 + Math.floor(Math.random() * (ingredients.length - 2));
      ingredients = ingredients.filter((_, i) => i !== dropIdx);
    }

    return {
      id: Math.random().toString(36).slice(2, 9),
      foodId: food.id,
      foodName: food.name,
      foodEmoji: food.emoji,
      customerMood: 'happy',
      customerChar: CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)],
      requiredIngredients: ingredients,
      currentIngredients: [],
      timeRemaining: maxTime,
      maxTime,
    };
  }, []);

  const startGame = useCallback(() => {
    setState(prev => ({
      ...INITIAL_STATE,
      status: 'playing',
      highScore: prev.highScore,
      currentOrders: [generateOrder(0)],
      nextOrderAt: Date.now() + 4000,
    }));
  }, [generateOrder]);

  const addIngredient = useCallback((ingredientId: string) => {
    setState(prev => {
      if (prev.status !== 'playing' || prev.currentOrders.length === 0) return prev;
      const [current, ...rest] = prev.currentOrders;
      const nextRequired = current.requiredIngredients[current.currentIngredients.length];

      if (nextRequired === ingredientId) {
        const newCurrent = [...current.currentIngredients, ingredientId];
        const isComplete = newCurrent.length === current.requiredIngredients.length;
        const multiplier = Math.min(Math.floor(prev.combo / COMBO_STEPS) + 1, MAX_MULTIPLIER);
        let score = prev.score + 10 * multiplier;
        let combo = prev.combo + 1;
        let ordersCompleted = prev.ordersCompleted;
        let orders: Order[];

        if (isComplete) {
          score += 50 * multiplier;
          ordersCompleted += 1;
          orders = rest.length === 0
            ? [generateOrder(ordersCompleted)]
            : rest;
        } else {
          orders = [{ ...current, currentIngredients: newCurrent }, ...rest];
        }

        return { ...prev, score, combo, ordersCompleted, currentOrders: orders, lastAction: isComplete ? 'complete' : 'correct' };
      } else {
        // Wrong — penalty
        const penalized = { ...current, timeRemaining: Math.max(0, current.timeRemaining - 3) };
        return { ...prev, combo: 0, currentOrders: [penalized, ...rest], lastAction: 'wrong' };
      }
    });
  }, [generateOrder]);

  // Tick — 20fps
  useEffect(() => {
    if (state.status !== 'playing') return;
    const id = setInterval(() => {
      setState(prev => {
        if (prev.status !== 'playing') return prev;
        const now = Date.now();

        // Update timers + customer moods
        const orders = prev.currentOrders.map(o => {
          const t = Math.max(0, o.timeRemaining - 0.05);
          const ratio = t / o.maxTime;
          const customerMood = (ratio > 0.5 ? 'happy' : ratio > 0.25 ? 'neutral' : 'angry') as Order['customerMood'];
          return { ...o, timeRemaining: t, customerMood };
        });

        // Game over if any order expires
        if (orders.some(o => o.timeRemaining <= 0)) {
          const newHigh = Math.max(prev.score, prev.highScore);
          localStorage.setItem('kitchen-rush-highscore', String(newHigh));
          return { ...prev, status: 'gameOver', highScore: newHigh };
        }

        // Spawn new orders
        const difficulty = prev.ordersCompleted;
        const spawnDelay = Math.max(2500, 6000 - difficulty * 150);
        let nextAt = prev.nextOrderAt;
        if (now >= nextAt && orders.length < 3) {
          orders.push(generateOrder(difficulty));
          nextAt = now + spawnDelay;
        }

        return { ...prev, currentOrders: orders, nextOrderAt: nextAt };
      });
    }, 50);
    return () => clearInterval(id);
  }, [state.status, generateOrder]);

  return { state, startGame, addIngredient };
}
