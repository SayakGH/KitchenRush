import { useState, useEffect, useCallback } from 'react';
import { GameState, Order, FOOD_TYPES } from '../types/game';

const INITIAL_STATE: GameState = {
  status: 'menu',
  score: 0,
  highScore: 0,
  combo: 0,
  ordersCompleted: 0,
  currentOrders: [],
  nextOrderAt: 0,
};

const COMBO_MULTIPLIER_STEPS = 3;
const MAX_COMBO_MULTIPLIER = 5;

export function useGameLoop() {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem('kitchen-rush-highscore');
    return { ...INITIAL_STATE, highScore: saved ? parseInt(saved, 10) : 0 };
  });

  // timerRef removed as it was unused

  const generateOrder = useCallback((difficulty: number): Order => {
    // Increase complexity as difficulty grows
    const availableFood = difficulty < 5 
      ? FOOD_TYPES.slice(0, 2) // Burger, Pizza
      : difficulty < 10 
        ? FOOD_TYPES.slice(0, 4) // + Dosa, Taco
        : FOOD_TYPES; // All

    const foodType = availableFood[Math.floor(Math.random() * availableFood.length)];
    
    // More aggressive time reduction: -1s every 3 orders, min 7s
    const timeReduction = Math.floor(difficulty / 3);
    const maxTime = Math.max(7, foodType.baseTime - timeReduction);

    return {
      id: Math.random().toString(36).substr(2, 9),
      foodId: foodType.id,
      foodName: foodType.name,
      requiredIngredients: [...foodType.ingredients],
      currentIngredients: [],
      timeRemaining: maxTime,
      maxTime: maxTime,
    };
  }, []);

  const startGame = useCallback(() => {
    setState(prev => ({
      ...INITIAL_STATE,
      status: 'playing',
      highScore: prev.highScore,
      currentOrders: [generateOrder(0)],
      nextOrderAt: Date.now() + 4000, // Faster first spawn
    }));
  }, [generateOrder]);

  const endGame = useCallback(() => {
    setState(prev => {
      const newHighScore = Math.max(prev.score, prev.highScore);
      localStorage.setItem('kitchen-rush-highscore', newHighScore.toString());
      return { ...prev, status: 'gameOver', highScore: newHighScore };
    });
  }, []);

  const addIngredient = useCallback((ingredientId: string) => {
    setState(prev => {
      if (prev.status !== 'playing' || prev.currentOrders.length === 0) return prev;

      const currentOrder = prev.currentOrders[0];
      const nextRequired = currentOrder.requiredIngredients[currentOrder.currentIngredients.length];

      if (nextRequired === ingredientId) {
        // Correct ingredient
        const newCurrentIngredients = [...currentOrder.currentIngredients, ingredientId];
        const isCompleted = newCurrentIngredients.length === currentOrder.requiredIngredients.length;

        let newScore = prev.score + (10 * (Math.min(Math.floor(prev.combo / COMBO_MULTIPLIER_STEPS) + 1, MAX_COMBO_MULTIPLIER)));
        let newCombo = prev.combo + 1;
        let newOrdersCompleted = prev.ordersCompleted;
        let newCurrentOrders = [...prev.currentOrders];

        if (isCompleted) {
          newScore += 50 * (Math.min(Math.floor(prev.combo / COMBO_MULTIPLIER_STEPS) + 1, MAX_COMBO_MULTIPLIER));
          newOrdersCompleted += 1;
          newCurrentOrders.shift(); // Remove completed order
          
          // If no orders left, spawn one immediately
          if (newCurrentOrders.length === 0) {
            newCurrentOrders.push(generateOrder(newOrdersCompleted));
          }
        } else {
          newCurrentOrders[0] = { ...currentOrder, currentIngredients: newCurrentIngredients };
        }

        return {
          ...prev,
          score: newScore,
          combo: newCombo,
          ordersCompleted: newOrdersCompleted,
          currentOrders: newCurrentOrders,
        };
      } else {
        // Wrong ingredient - Penalty & Break Combo
        return {
          ...prev,
          combo: 0,
          currentOrders: prev.currentOrders.map((order, i) => 
            i === 0 ? { ...order, timeRemaining: Math.max(0, order.timeRemaining - 3) } : order
          ),
        };
      }
    });
  }, [generateOrder]);

  // Game Loop
  useEffect(() => {
    if (state.status !== 'playing') return;

    const interval = setInterval(() => {
      setState(prev => {
        if (prev.status !== 'playing') return prev;

        const now = Date.now();
        // Faster clock tick for smoother countdowns
        let newCurrentOrders = prev.currentOrders.map(order => ({
          ...order,
          timeRemaining: Math.max(0, order.timeRemaining - 0.05),
        }));

        // Check for failed orders
        if (newCurrentOrders.some(order => order.timeRemaining <= 0)) {
          const newHighScore = Math.max(prev.score, prev.highScore);
          localStorage.setItem('kitchen-rush-highscore', newHighScore.toString());
          return { ...prev, status: 'gameOver', highScore: newHighScore };
        }

        // Spawn new orders - Difficulty based spawn rate
        if (now >= prev.nextOrderAt && newCurrentOrders.length < 3) {
          newCurrentOrders.push(generateOrder(prev.ordersCompleted));
          // Spawn rate increases: starts at 6s, goes down to 2.5s
          const spawnDelay = Math.max(2500, 6000 - prev.ordersCompleted * 150);
          return {
            ...prev,
            currentOrders: newCurrentOrders,
            nextOrderAt: now + spawnDelay,
          };
        }

        return { ...prev, currentOrders: newCurrentOrders };
      });
    }, 50); // 20fps for logic

    return () => clearInterval(interval);
  }, [state.status, generateOrder]);

  return {
    state,
    startGame,
    endGame,
    addIngredient,
  };
}
