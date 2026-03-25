# Kitchen Rush - Technical & Product Requirements Document

## Executive Summary

**Kitchen Rush** is a fast-paced, mobile-first cooking game where players race against time to fulfill food orders by selecting ingredients in the correct sequence. The game combines quick decision-making with pattern recognition, creating an addictive gameplay loop that scales in difficulty.

---

## 1. Product Requirements Document (PRD)

### 1.1 Vision & Goals

**Vision:** Create an engaging, accessible cooking game that provides instant gratification while challenging players to improve their speed and accuracy.

**Goals:**
- Deliver a fun, immediately playable experience requiring no tutorial
- Create a progression system that keeps players engaged for 10+ minutes per session
- Build a mobile-first experience that works seamlessly on all devices
- Establish foundation for future competitive/social features

### 1.2 Target Audience

**Primary:** Casual mobile gamers aged 16-35 who enjoy:
- Quick, bite-sized gaming sessions
- Skill-based progression
- Food/cooking themed content
- Time management challenges

**Secondary:** Anyone looking for a stress-relieving, fast-paced distraction

### 1.3 Core User Stories

1. **As a player**, I want to quickly understand how to play so I can start having fun immediately
2. **As a player**, I want clear visual feedback so I know if I'm doing well
3. **As a player**, I want increasing difficulty so the game stays challenging
4. **As a competitive player**, I want to track my high score so I can try to beat it
5. **As a mobile user**, I want smooth touch interactions so the game feels responsive

### 1.4 Feature Requirements

#### MVP Features (Phase 1)

**Core Gameplay:**
- ✅ Order display system showing food name and required ingredients
- ✅ Ingredient selection interface with visual buttons
- ✅ Order queue (1-3 orders visible at once)
- ✅ Timer per order with visual countdown
- ✅ Correct/incorrect feedback system
- ✅ Score tracking with combo multipliers
- ✅ Game over state with final score

**Food Types (MVP):**
1. **Burger** - Bun, Patty, Lettuce, Tomato, Cheese, Bun
2. **Pizza** - Dough, Sauce, Cheese, Pepperoni
3. **Dosa** - Batter, Potato, Onion, Chutney
4. **Taco** - Shell, Meat, Lettuce, Cheese, Salsa
5. **Sushi** - Rice, Nori, Fish, Avocado

**Penalties & Rewards:**
- Wrong ingredient: -5 seconds, breaks combo
- Correct ingredient: +10 points × combo multiplier
- Completed order: +50 bonus points
- Combo system: +1 multiplier every 3 correct orders (max 5×)

**UI/UX:**
- Mobile-first responsive design
- Large, tappable buttons (min 44×44px)
- High-contrast color coding
- Smooth animations and transitions
- Haptic feedback (where supported)
- Sound effects (optional, with mute toggle)

#### Future Features (Phase 2+)

**Progression:**
- Level system with difficulty scaling
- Unlockable recipes (10+ additional dishes)
- Daily challenges
- Achievement system

**Social/Competitive:**
- Local leaderboard (localStorage)
- Global leaderboard (requires backend)
- Friend challenges
- Share score to social media

**Gameplay Enhancements:**
- Power-ups (time freeze, slow-mo, auto-complete)
- "Rush Hour" mode with multiple simultaneous orders
- Recipe customization/variants
- Kitchen upgrades/themes

**Monetization (Optional):**
- Ad-supported free version
- Premium unlock ($2.99) - removes ads, exclusive recipes
- Cosmetic purchases (kitchen themes, ingredient skins)

### 1.5 Success Metrics

**Engagement:**
- Average session length: 5+ minutes
- Return rate (Day 7): >30%
- Orders completed per session: 15+

**Performance:**
- Time to interactive: <2 seconds
- 60fps gameplay on mid-range mobile devices
- <500KB initial bundle size

**Quality:**
- Crash rate: <0.1%
- Average user rating: 4.5+/5
- Task completion rate: >80% finish first order

### 1.6 Design Principles

1. **Instant Clarity** - Players should understand core loop within 5 seconds
2. **Feel Fast** - Animations should be snappy (<200ms), feedback immediate
3. **Visual Hierarchy** - Active order always prominent
4. **Forgiving** - First few orders should be easy to build confidence
5. **Juicy** - Every action should have satisfying visual/audio feedback

---

## 2. Technical Requirements Document (TRD)

### 2.1 Technology Stack

**Frontend:**
- **Framework:** React 18+ with Hooks
- **Build Tool:** Vite (fast dev server, optimized builds)
- **Styling:** CSS-in-JS or Tailwind CSS (for rapid iteration)
- **State Management:** React useState/useReducer (Redux unnecessary for MVP)
- **Animations:** CSS transitions + Framer Motion for complex animations
- **Icons/Assets:** SVG inline or icon library (Lucide React)

**Backend (Future):**
- **Framework:** Express.js + Node.js
- **Database:** PostgreSQL (relational data for leaderboards)
- **Caching:** Redis (for high-score queries)
- **API:** RESTful JSON API
- **Auth:** JWT tokens
- **Hosting:** Vercel/Railway/Render

**DevOps:**
- **Hosting (Frontend):** Vercel, Netlify, or Cloudflare Pages
- **Version Control:** Git + GitHub
- **CI/CD:** GitHub Actions (automated testing + deployment)
- **Monitoring:** Sentry (error tracking), Vercel Analytics

### 2.2 System Architecture

```
┌─────────────────────────────────────────┐
│          Client (Browser)               │
│  ┌───────────────────────────────────┐  │
│  │   React Application               │  │
│  │  ├─ Game State Manager            │  │
│  │  ├─ Order Generator                │  │
│  │  ├─ Timer Controller               │  │
│  │  ├─ Score Calculator               │  │
│  │  └─ UI Components                  │  │
│  └───────────────────────────────────┘  │
│         ↕ (localStorage for scores)     │
└─────────────────────────────────────────┘
                ↕ (Future: HTTP/WebSocket)
┌─────────────────────────────────────────┐
│     Backend API (Phase 2)               │
│  ┌───────────────────────────────────┐  │
│  │   Express Server                  │  │
│  │  ├─ Auth Middleware                │  │
│  │  ├─ Leaderboard API                │  │
│  │  ├─ User Profile API               │  │
│  │  └─ Challenge System               │  │
│  └───────────────────────────────────┘  │
│         ↕                                │
│  ┌───────────────────────────────────┐  │
│  │   PostgreSQL Database             │  │
│  │  ├─ Users Table                    │  │
│  │  ├─ Scores Table                   │  │
│  │  └─ Achievements Table             │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

### 2.3 Data Models

#### Game State (Frontend)

```typescript
interface GameState {
  status: 'menu' | 'playing' | 'paused' | 'gameOver';
  score: number;
  highScore: number;
  combo: number;
  ordersCompleted: number;
  currentOrders: Order[];
}

interface Order {
  id: string;
  foodName: string;
  ingredients: string[];
  requiredIngredients: string[];
  timeRemaining: number;
  maxTime: number;
  currentStep: number;
}

interface GameConfig {
  initialOrderTime: number; // 30 seconds
  minOrderTime: number; // 10 seconds
  timeDecreasePerLevel: number; // -1 second per 5 orders
  maxSimultaneousOrders: number; // 3
  wrongIngredientPenalty: number; // -5 seconds
  comboBreakPenalty: boolean; // true
}
```

#### Database Schema (Future Backend)

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  last_played TIMESTAMP
);

-- Scores
CREATE TABLE scores (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  score INTEGER NOT NULL,
  orders_completed INTEGER,
  max_combo INTEGER,
  game_duration INTEGER, -- seconds
  played_at TIMESTAMP DEFAULT NOW(),
  INDEX(user_id, score DESC),
  INDEX(score DESC, played_at DESC)
);

-- Achievements
CREATE TABLE achievements (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  achievement_type VARCHAR(50),
  unlocked_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, achievement_type)
);
```

### 2.4 Core Algorithms

#### Order Generation

```javascript
function generateOrder(difficulty) {
  const foodTypes = ['burger', 'pizza', 'dosa', 'taco', 'sushi'];
  const foodType = foodTypes[Math.floor(Math.random() * foodTypes.length)];
  
  const recipes = {
    burger: ['bun_bottom', 'patty', 'lettuce', 'tomato', 'cheese', 'bun_top'],
    pizza: ['dough', 'sauce', 'cheese', 'pepperoni'],
    dosa: ['batter', 'potato', 'onion', 'chutney'],
    taco: ['shell', 'meat', 'lettuce', 'cheese', 'salsa'],
    sushi: ['rice', 'nori', 'fish', 'avocado']
  };
  
  const baseTime = 30;
  const timeReduction = Math.floor(difficulty / 5);
  const maxTime = Math.max(10, baseTime - timeReduction);
  
  return {
    id: generateId(),
    foodName: foodType,
    requiredIngredients: recipes[foodType],
    ingredients: [],
    timeRemaining: maxTime,
    maxTime: maxTime,
    currentStep: 0
  };
}
```

#### Score Calculation

```javascript
function calculateScore(action, gameState) {
  const { combo, score } = gameState;
  
  switch(action.type) {
    case 'CORRECT_INGREDIENT':
      const basePoints = 10;
      const multiplier = Math.min(Math.floor(combo / 3) + 1, 5);
      return score + (basePoints * multiplier);
    
    case 'ORDER_COMPLETED':
      const bonusPoints = 50;
      const completionBonus = bonusPoints * Math.min(Math.floor(combo / 3) + 1, 5);
      return score + completionBonus;
    
    case 'WRONG_INGREDIENT':
      // No points added, combo resets elsewhere
      return score;
    
    default:
      return score;
  }
}
```

#### Difficulty Scaling

```javascript
function getDifficultySettings(ordersCompleted) {
  return {
    orderTime: Math.max(10, 30 - Math.floor(ordersCompleted / 5)),
    simultaneousOrders: Math.min(3, 1 + Math.floor(ordersCompleted / 10)),
    availableIngredients: ordersCompleted < 5 ? 8 : 12, // Introduce distractors
    orderSpawnRate: Math.max(3000, 8000 - (ordersCompleted * 100)) // milliseconds
  };
}
```

### 2.5 Performance Requirements

**Target Metrics:**
- **FPS:** 60fps during gameplay (no frame drops)
- **Interaction Response:** <100ms from tap to visual feedback
- **Initial Load:** <2 seconds on 3G connection
- **Memory:** <50MB RAM usage
- **Bundle Size:** <500KB gzipped

**Optimization Strategies:**
- Use `React.memo` for ingredient buttons to prevent unnecessary re-renders
- Debounce/throttle timer updates to reduce render frequency
- Use CSS transforms for animations (GPU-accelerated)
- Lazy load sounds and non-critical assets
- Implement service worker for offline play
- Use `requestAnimationFrame` for smooth timer countdown

### 2.6 Security Considerations

**MVP (Client-Only):**
- Input validation on all user actions
- XSS prevention through React's built-in escaping
- No sensitive data stored (only high scores in localStorage)

**Future (With Backend):**
- HTTPS only
- JWT token authentication with short expiration
- Rate limiting on API endpoints (100 requests/minute)
- Input sanitization on backend
- SQL injection prevention (parameterized queries)
- CORS policy restricting to app domain
- Score validation (server-side replay verification)

### 2.7 Testing Strategy

**Unit Tests:**
- Score calculation logic
- Order generation algorithm
- Timer countdown mechanics
- Input validation

**Integration Tests:**
- Complete order flow
- Game state transitions
- LocalStorage persistence

**E2E Tests (Playwright/Cypress):**
- Full game session from start to game over
- High score saving/loading
- Mobile touch interactions

**Performance Tests:**
- Lighthouse CI (score >90)
- Bundle size monitoring
- Frame rate profiling

### 2.8 Deployment Strategy

**MVP:**
1. Build optimized production bundle: `npm run build`
2. Deploy to Vercel/Netlify via Git integration
3. Configure custom domain
4. Enable HTTPS and CDN caching

**Future (Full Stack):**
1. Frontend: Static hosting (Vercel/Cloudflare Pages)
2. Backend: Container deployment (Railway/Render)
3. Database: Managed PostgreSQL (Supabase/Neon)
4. CI/CD: Automated testing + deployment on merge to main
5. Monitoring: Sentry for errors, Vercel Analytics for usage

### 2.9 API Endpoints (Future)

```
POST   /api/auth/register          # Create new user
POST   /api/auth/login             # Get JWT token
GET    /api/leaderboard/global     # Top 100 scores
GET    /api/leaderboard/friends    # Friend scores
POST   /api/scores                 # Submit new score (validated)
GET    /api/user/profile           # Get user stats
GET    /api/user/achievements      # Get unlocked achievements
POST   /api/challenges/create      # Create friend challenge
GET    /api/challenges/:id         # Get challenge details
```

### 2.10 Timeline & Milestones

**Week 1: MVP Development**
- Day 1-2: Core game loop + order system
- Day 3-4: UI/UX polish + animations
- Day 5: Testing + bug fixes
- Day 6: Deployment + documentation

**Week 2-3: Iteration**
- User testing feedback
- Balance adjustments (timers, scoring)
- Performance optimization
- Additional recipes

**Month 2: Phase 2 Features**
- Backend API development
- Leaderboard integration
- Achievement system
- Social features

---

## 3. Open Questions & Risks

### Questions:
1. Should we include sound effects in MVP? (Impact on bundle size)
2. What's the optimal number of ingredient distractors?
3. Should combo be lost on wrong ingredient or only on timer expiration?
4. Native app vs PWA for mobile distribution?

### Risks:
1. **Difficulty Balancing** - Game might be too easy/hard for different skill levels
   - *Mitigation:* Extensive playtesting, adjustable difficulty modes
   
2. **Performance on Low-End Devices** - Animations might lag on old phones
   - *Mitigation:* Reduced motion mode, performance profiling
   
3. **User Retention** - Repetitive gameplay might not hold attention
   - *Mitigation:* Regular content updates, variety in orders, progression system

4. **Scope Creep** - Feature requests could delay MVP
   - *Mitigation:* Strict MVP definition, backlog prioritization

---

## 4. Appendix

### 4.1 Glossary

- **Order**: A customer request for a specific food item
- **Ingredient**: A component required to complete an order
- **Combo**: Consecutive correct actions without mistakes
- **Multiplier**: Score bonus based on current combo streak

### 4.2 References

- React Documentation: https://react.dev
- Game Design Patterns: https://gameprogrammingpatterns.com
- Mobile UX Best Practices: https://material.io/design

### 4.3 Change Log

| Date | Version | Changes | Author |
|------|---------|---------|--------|
| 2026-03-25 | 1.0 | Initial TRD/PRD | Claude |