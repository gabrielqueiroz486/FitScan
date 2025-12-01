import { MealAnalysis, UserProfile, Badge, DailyStats } from './types';

// LocalStorage helpers for client-side data persistence
export const storage = {
  // Meals
  getMeals: (): MealAnalysis[] => {
    if (typeof window === 'undefined') return [];
    const meals = localStorage.getItem('fitscan_meals');
    return meals ? JSON.parse(meals) : [];
  },

  saveMeal: (meal: MealAnalysis) => {
    const meals = storage.getMeals();
    meals.unshift(meal);
    localStorage.setItem('fitscan_meals', JSON.stringify(meals));
  },

  // Profile
  getProfile: (): UserProfile | null => {
    if (typeof window === 'undefined') return null;
    const profile = localStorage.getItem('fitscan_profile');
    return profile ? JSON.parse(profile) : null;
  },

  saveProfile: (profile: UserProfile) => {
    localStorage.setItem('fitscan_profile', JSON.stringify(profile));
  },

  // Badges
  getBadges: (): Badge[] => {
    if (typeof window === 'undefined') return [];
    const badges = localStorage.getItem('fitscan_badges');
    if (badges) return JSON.parse(badges);
    
    // Default badges
    return [
      { id: '1', name: 'First Scan', description: 'Complete your first meal scan', icon: 'Camera', unlocked: false },
      { id: '2', name: 'Week Warrior', description: 'Track meals for 7 days straight', icon: 'Trophy', unlocked: false },
      { id: '3', name: 'Calorie Master', description: 'Hit your calorie goal 5 times', icon: 'Target', unlocked: false },
      { id: '4', name: 'Protein Power', description: 'Reach 100g protein in a day', icon: 'Zap', unlocked: false },
      { id: '5', name: 'Healthy Streak', description: 'Log 30 meals', icon: 'Award', unlocked: false },
    ];
  },

  saveBadges: (badges: Badge[]) => {
    localStorage.setItem('fitscan_badges', JSON.stringify(badges));
  },

  unlockBadge: (badgeId: string) => {
    const badges = storage.getBadges();
    const badge = badges.find(b => b.id === badgeId);
    if (badge && !badge.unlocked) {
      badge.unlocked = true;
      badge.unlockedAt = new Date();
      storage.saveBadges(badges);
      return badge;
    }
    return null;
  },

  // Daily Stats
  getDailyStats: (): DailyStats[] => {
    if (typeof window === 'undefined') return [];
    const stats = localStorage.getItem('fitscan_daily_stats');
    return stats ? JSON.parse(stats) : [];
  },

  updateDailyStats: (meal: MealAnalysis) => {
    const stats = storage.getDailyStats();
    const today = new Date().toISOString().split('T')[0];
    
    let todayStats = stats.find(s => s.date === today);
    if (!todayStats) {
      todayStats = {
        date: today,
        totalCalories: 0,
        totalProtein: 0,
        totalCarbs: 0,
        totalFat: 0,
        mealsCount: 0,
      };
      stats.push(todayStats);
    }

    todayStats.totalCalories += meal.calories;
    todayStats.totalProtein += meal.protein;
    todayStats.totalCarbs += meal.carbs;
    todayStats.totalFat += meal.fat;
    todayStats.mealsCount += 1;

    localStorage.setItem('fitscan_daily_stats', JSON.stringify(stats));
  },
};
