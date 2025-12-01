export interface MealEntry {
  id: string;
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  servingSize: string;
  imageUrl: string;
  timestamp: number;
  date: string;
}

export interface UserProfile {
  name: string;
  dailyCalorieGoal: number;
  weight: number;
  height: number;
  age: number;
}

const MEALS_KEY = 'fitscan_meals';
const PROFILE_KEY = 'fitscan_profile';

export function saveMeal(meal: MealEntry): void {
  const meals = getMeals();
  meals.unshift(meal);
  localStorage.setItem(MEALS_KEY, JSON.stringify(meals));
}

export function getMeals(): MealEntry[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(MEALS_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function deleteMeal(id: string): void {
  const meals = getMeals().filter(meal => meal.id !== id);
  localStorage.setItem(MEALS_KEY, JSON.stringify(meals));
}

export function getTodayCalories(): number {
  const today = new Date().toLocaleDateString('pt-BR');
  const meals = getMeals();
  return meals
    .filter(meal => meal.date === today)
    .reduce((sum, meal) => sum + meal.calories, 0);
}

export function getWeeklyData(): { day: string; calories: number }[] {
  const meals = getMeals();
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date.toLocaleDateString('pt-BR');
  }).reverse();

  return last7Days.map(date => {
    const dayMeals = meals.filter(meal => meal.date === date);
    const calories = dayMeals.reduce((sum, meal) => sum + meal.calories, 0);
    const dayName = new Date(date.split('/').reverse().join('-')).toLocaleDateString('pt-BR', { weekday: 'short' });
    return { day: dayName, calories };
  });
}

export function saveProfile(profile: UserProfile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function getProfile(): UserProfile {
  if (typeof window === 'undefined') {
    return {
      name: 'Usuário',
      dailyCalorieGoal: 2000,
      weight: 70,
      height: 170,
      age: 25,
    };
  }
  const stored = localStorage.getItem(PROFILE_KEY);
  return stored ? JSON.parse(stored) : {
    name: 'Usuário',
    dailyCalorieGoal: 2000,
    weight: 70,
    height: 170,
    age: 25,
  };
}
