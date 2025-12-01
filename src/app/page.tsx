'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Camera, TrendingUp, Target, Flame, Award } from 'lucide-react';
import { storage } from '@/lib/storage';
import { MealAnalysis, Badge } from '@/lib/types';
import { supabase } from '@/lib/supabase';

export default function Dashboard() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [meals, setMeals] = useState<MealAnalysis[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [todayCalories, setTodayCalories] = useState(0);
  const [todayProtein, setTodayProtein] = useState(0);
  const [weeklyData, setWeeklyData] = useState<number[]>([]);

  useEffect(() => {
    const checkAuth = async () => {
      // Verificar se o Supabase está configurado
      if (!supabase) {
        // Se não tiver Supabase, verificar quiz e permitir acesso
        const quizCompleted = localStorage.getItem('quizCompleted');
        if (!quizCompleted) {
          router.push('/quiz');
          return;
        }
        setIsLoading(false);
        return;
      }

      const { data: { session } } = await supabase.auth.getSession();
      
      // Se não estiver autenticado, verificar se completou o quiz
      if (!session) {
        const quizCompleted = localStorage.getItem('quizCompleted');
        if (!quizCompleted) {
          router.push('/quiz');
          return;
        } else {
          router.push('/login');
          return;
        }
      }
      
      setIsLoading(false);
    };

    checkAuth();
  }, [router]);

  useEffect(() => {
    // Load data
    const loadedMeals = storage.getMeals();
    const loadedBadges = storage.getBadges();
    setMeals(loadedMeals);
    setBadges(loadedBadges);

    // Calculate today's totals
    const today = new Date().toISOString().split('T')[0];
    const todayMeals = loadedMeals.filter(m => 
      new Date(m.timestamp).toISOString().split('T')[0] === today
    );
    
    const calories = todayMeals.reduce((sum, m) => sum + m.calories, 0);
    const protein = todayMeals.reduce((sum, m) => sum + m.protein, 0);
    setTodayCalories(calories);
    setTodayProtein(protein);

    // Generate weekly data (last 7 days)
    const weekly = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      const dateStr = date.toISOString().split('T')[0];
      const dayMeals = loadedMeals.filter(m => 
        new Date(m.timestamp).toISOString().split('T')[0] === dateStr
      );
      return dayMeals.reduce((sum, m) => sum + m.calories, 0);
    });
    setWeeklyData(weekly);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center">
        <div className="text-white text-xl">Carregando...</div>
      </div>
    );
  }

  const dailyTarget = 2000;
  const progress = Math.min((todayCalories / dailyTarget) * 100, 100);
  const maxWeekly = Math.max(...weeklyData, dailyTarget);

  const unlockedBadges = badges.filter(b => b.unlocked);

  return (
    <div className="min-h-screen bg-[#0D0D0D] px-4 py-8 md:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-inter font-bold text-white">
            FitScan
          </h1>
          <p className="text-white/60 font-inter">Acompanhe sua nutrição com análise por IA</p>
        </div>

        {/* Quick Scan CTA */}
        <Link href="/scan">
          <div className="group relative overflow-hidden bg-gradient-to-r from-[#00FF7F]/20 to-[#00FF7F]/10 border border-[#00FF7F]/30 rounded-2xl p-6 hover:border-[#00FF7F]/50 transition-all duration-300 cursor-pointer">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <h2 className="text-xl md:text-2xl font-inter font-bold text-white">Escanear Refeição</h2>
                <p className="text-white/70 text-sm md:text-base font-inter">Obtenha análise nutricional instantânea</p>
              </div>
              <div className="bg-[#00FF7F] p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Camera className="w-8 h-8 text-[#0D0D0D]" />
              </div>
            </div>
          </div>
        </Link>

        {/* Today's Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Calories Card */}
          <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-4 hover:border-[#00FF7F]/30 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-[#00FF7F]/10 p-3 rounded-xl">
                  <Flame className="w-6 h-6 text-[#00FF7F]" />
                </div>
                <div>
                  <p className="text-white/60 text-sm font-inter">Calorias Hoje</p>
                  <p className="text-2xl font-inter font-bold text-white">{todayCalories}</p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-inter">
                <span className="text-white/60">Meta: {dailyTarget}</span>
                <span className="text-[#00FF7F]">{progress.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#00FF7F] to-[#00FF7F]/70 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Protein Card */}
          <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-4 hover:border-[#00FF7F]/30 transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="bg-[#00FF7F]/10 p-3 rounded-xl">
                <TrendingUp className="w-6 h-6 text-[#00FF7F]" />
              </div>
              <div>
                <p className="text-white/60 text-sm font-inter">Proteína</p>
                <p className="text-2xl font-inter font-bold text-white">{todayProtein.toFixed(0)}g</p>
              </div>
            </div>
            <p className="text-white/40 text-sm font-inter">Meta: 150g</p>
          </div>

          {/* Meals Card */}
          <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-4 hover:border-[#00FF7F]/30 transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="bg-[#00FF7F]/10 p-3 rounded-xl">
                <Target className="w-6 h-6 text-[#00FF7F]" />
              </div>
              <div>
                <p className="text-white/60 text-sm font-inter">Refeições Registradas</p>
                <p className="text-2xl font-inter font-bold text-white">{meals.length}</p>
              </div>
            </div>
            <p className="text-white/40 text-sm font-inter">Total</p>
          </div>
        </div>

        {/* Weekly Progress Chart */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-4">
          <h3 className="text-xl font-inter font-bold text-white">Progresso Semanal</h3>
          <div className="flex items-end justify-between gap-2 h-48">
            {weeklyData.map((calories, index) => {
              const height = (calories / maxWeekly) * 100;
              const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
              
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-white/5 rounded-t-lg relative overflow-hidden" style={{ height: '100%' }}>
                    <div 
                      className="absolute bottom-0 w-full bg-gradient-to-t from-[#00FF7F] to-[#00FF7F]/50 rounded-t-lg transition-all duration-500"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className="text-xs text-white/60 font-inter">{days[index]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Badges Section */}
        {unlockedBadges.length > 0 && (
          <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-[#00FF7F]" />
              <h3 className="text-xl font-inter font-bold text-white">Conquistas</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {unlockedBadges.slice(0, 4).map((badge) => (
                <div 
                  key={badge.id}
                  className="bg-[#00FF7F]/10 border border-[#00FF7F]/30 rounded-xl p-4 text-center space-y-2"
                >
                  <div className="text-3xl">🏆</div>
                  <p className="text-sm font-inter font-bold text-white">{badge.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Meals */}
        {meals.length > 0 && (
          <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-inter font-bold text-white">Refeições Recentes</h3>
              <Link href="/history" className="text-[#00FF7F] text-sm font-inter hover:underline">
                Ver Todas
              </Link>
            </div>
            <div className="space-y-3">
              {meals.slice(0, 3).map((meal) => (
                <div 
                  key={meal.id}
                  className="bg-[#0D0D0D] border border-white/10 rounded-xl p-4 hover:border-[#00FF7F]/30 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-inter font-bold text-white">{meal.name}</p>
                      <p className="text-sm text-white/60 font-inter">
                        {new Date(meal.timestamp).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-inter font-bold text-[#00FF7F]">{meal.calories} cal</p>
                      <p className="text-xs text-white/60 font-inter">{meal.protein}g proteína</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
