'use client';

import { useEffect, useState } from 'react';
import { Flame, TrendingUp, Target, Award, Zap } from 'lucide-react';
import { getTodayCalories, getWeeklyData, getProfile, getMeals } from '@/lib/storage';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [todayCalories, setTodayCalories] = useState(0);
  const [weeklyData, setWeeklyData] = useState<{ day: string; calories: number }[]>([]);
  const [dailyGoal, setDailyGoal] = useState(2000);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setMounted(true);
    setTodayCalories(getTodayCalories());
    setWeeklyData(getWeeklyData());
    const profile = getProfile();
    setDailyGoal(profile.dailyCalorieGoal);
    
    // Calcular streak (dias consecutivos atingindo meta)
    const meals = getMeals();
    let currentStreak = 0;
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toLocaleDateString('pt-BR');
      const dayMeals = meals.filter(m => m.date === dateStr);
      const dayCalories = dayMeals.reduce((sum, m) => sum + m.calories, 0);
      
      if (dayCalories >= profile.dailyCalorieGoal * 0.8) {
        currentStreak++;
      } else {
        break;
      }
    }
    setStreak(currentStreak);
  }, []);

  const progress = Math.min((todayCalories / dailyGoal) * 100, 100);
  const remaining = Math.max(dailyGoal - todayCalories, 0);

  // Função de formatação consistente
  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  if (!mounted) {
    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-[#1A1A1A] border border-gray-800 rounded-2xl p-6 animate-pulse">
              <div className="h-20"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Calorias Hoje */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00FF7F]/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
          <div className="relative bg-[#1A1A1A] border border-[#00FF7F]/20 rounded-2xl p-6 hover:border-[#00FF7F]/40 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-[#00FF7F]/10 rounded-xl">
                <Flame className="w-6 h-6 text-[#00FF7F]" />
              </div>
              <span className="text-xs text-gray-400 bg-[#0D0D0D] px-3 py-1 rounded-full">Hoje</span>
            </div>
            <h3 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {formatNumber(todayCalories)}
            </h3>
            <p className="text-sm text-gray-400">calorias consumidas</p>
            <div className="mt-4 h-2 bg-[#0D0D0D] rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#00FF7F] to-[#00CC66] transition-all duration-500 rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">{progress.toFixed(0)}% da meta diária</p>
          </div>
        </div>

        {/* Meta Restante */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
          <div className="relative bg-[#1A1A1A] border border-blue-500/20 rounded-2xl p-6 hover:border-blue-500/40 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <Target className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-xs text-gray-400 bg-[#0D0D0D] px-3 py-1 rounded-full">Meta</span>
            </div>
            <h3 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {formatNumber(remaining)}
            </h3>
            <p className="text-sm text-gray-400">calorias restantes</p>
            <div className="mt-4 flex items-center gap-2">
              <div className="flex-1 h-2 bg-[#0D0D0D] rounded-full"></div>
              <span className="text-xs text-blue-400 font-medium">{dailyGoal} kcal</span>
            </div>
          </div>
        </div>

        {/* Streak */}
        <div className="relative group sm:col-span-2 lg:col-span-1">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
          <div className="relative bg-[#1A1A1A] border border-orange-500/20 rounded-2xl p-6 hover:border-orange-500/40 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-orange-500/10 rounded-xl">
                <Zap className="w-6 h-6 text-orange-400" fill="currentColor" />
              </div>
              <span className="text-xs text-gray-400 bg-[#0D0D0D] px-3 py-1 rounded-full">Sequência</span>
            </div>
            <h3 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {streak} dias
            </h3>
            <p className="text-sm text-gray-400">mantendo a meta</p>
            <div className="mt-4 flex items-center gap-1">
              {[...Array(7)].map((_, i) => (
                <div 
                  key={i}
                  className={`flex-1 h-2 rounded-full transition-all duration-300 ${
                    i < streak ? 'bg-orange-400' : 'bg-[#0D0D0D]'
                  }`}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Gráfico Semanal */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00FF7F]/10 to-transparent rounded-2xl blur-xl"></div>
        <div className="relative bg-[#1A1A1A] border border-[#00FF7F]/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Progresso Semanal
              </h2>
              <p className="text-sm text-gray-400">Últimos 7 dias</p>
            </div>
            <div className="p-3 bg-[#00FF7F]/10 rounded-xl">
              <TrendingUp className="w-6 h-6 text-[#00FF7F]" />
            </div>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis 
                  dataKey="day" 
                  stroke="#666"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#666"
                  style={{ fontSize: '12px' }}
                />
                <Bar 
                  dataKey="calories" 
                  radius={[8, 8, 0, 0]}
                >
                  {weeklyData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`}
                      fill={entry.calories >= dailyGoal * 0.8 ? '#00FF7F' : '#666'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-[#00FF7F]"></div>
              <span>Meta atingida</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-[#666]"></div>
              <span>Abaixo da meta</span>
            </div>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent rounded-2xl blur-xl"></div>
        <div className="relative bg-[#1A1A1A] border border-purple-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <Award className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Conquistas
              </h2>
              <p className="text-sm text-gray-400">Continue assim!</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: 'Iniciante', desc: 'Primeira análise', unlocked: true, color: 'from-green-400 to-emerald-500' },
              { name: 'Consistente', desc: '7 dias seguidos', unlocked: streak >= 7, color: 'from-blue-400 to-cyan-500' },
              { name: 'Dedicado', desc: '30 dias seguidos', unlocked: streak >= 30, color: 'from-purple-400 to-pink-500' },
              { name: 'Mestre', desc: '100 análises', unlocked: getMeals().length >= 100, color: 'from-orange-400 to-red-500' },
            ].map((badge, i) => (
              <div 
                key={i}
                className={`relative p-4 rounded-xl border transition-all duration-300 ${
                  badge.unlocked 
                    ? 'bg-gradient-to-br ' + badge.color + ' border-white/20 hover:scale-105' 
                    : 'bg-[#0D0D0D] border-gray-700 opacity-50'
                }`}
              >
                <div className="text-center">
                  <Award className={`w-8 h-8 mx-auto mb-2 ${badge.unlocked ? 'text-white' : 'text-gray-600'}`} />
                  <h4 className="text-sm font-bold mb-1">{badge.name}</h4>
                  <p className="text-xs text-gray-300">{badge.desc}</p>
                </div>
                {badge.unlocked && (
                  <div className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
