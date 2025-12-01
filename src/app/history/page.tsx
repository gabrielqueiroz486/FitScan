'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calendar, Flame, TrendingUp, Trash2, Search } from 'lucide-react';
import { storage } from '@/lib/storage';
import { MealAnalysis } from '@/lib/types';

export default function HistoryPage() {
  const [meals, setMeals] = useState<MealAnalysis[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState<string>('all');

  useEffect(() => {
    const loadedMeals = storage.getMeals();
    setMeals(loadedMeals);
  }, []);

  const deleteMeal = (id: string) => {
    const updatedMeals = meals.filter(m => m.id !== id);
    setMeals(updatedMeals);
    localStorage.setItem('fitscan_meals', JSON.stringify(updatedMeals));
  };

  // Filter meals
  const filteredMeals = meals.filter(meal => {
    const matchesSearch = meal.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedDate === 'all') return matchesSearch;
    
    const mealDate = new Date(meal.timestamp).toISOString().split('T')[0];
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    if (selectedDate === 'today') return matchesSearch && mealDate === today;
    if (selectedDate === 'yesterday') return matchesSearch && mealDate === yesterday;
    if (selectedDate === 'week') {
      const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0];
      return matchesSearch && mealDate >= weekAgo;
    }
    
    return matchesSearch;
  });

  // Group meals by date
  const groupedMeals = filteredMeals.reduce((groups, meal) => {
    const date = new Date(meal.timestamp).toLocaleDateString('pt-BR');
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(meal);
    return groups;
  }, {} as Record<string, MealAnalysis[]>);

  // Calculate totals
  const totalCalories = filteredMeals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = filteredMeals.reduce((sum, m) => sum + m.protein, 0);
  const avgCalories = filteredMeals.length > 0 ? Math.round(totalCalories / filteredMeals.length) : 0;

  return (
    <div className="min-h-screen bg-[#0D0D0D] px-4 py-8 md:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-inter font-bold text-white">
            Histórico de Refeições
          </h1>
          <p className="text-white/60 font-inter">Acompanhe sua jornada nutricional</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-2">
            <div className="flex items-center gap-3">
              <div className="bg-[#00FF7F]/10 p-3 rounded-xl">
                <Flame className="w-6 h-6 text-[#00FF7F]" />
              </div>
              <div>
                <p className="text-white/60 text-sm font-inter">Total de Calorias</p>
                <p className="text-2xl font-inter font-bold text-white">{totalCalories}</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-2">
            <div className="flex items-center gap-3">
              <div className="bg-[#00FF7F]/10 p-3 rounded-xl">
                <TrendingUp className="w-6 h-6 text-[#00FF7F]" />
              </div>
              <div>
                <p className="text-white/60 text-sm font-inter">Média por Refeição</p>
                <p className="text-2xl font-inter font-bold text-white">{avgCalories}</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-2">
            <div className="flex items-center gap-3">
              <div className="bg-[#00FF7F]/10 p-3 rounded-xl">
                <Calendar className="w-6 h-6 text-[#00FF7F]" />
              </div>
              <div>
                <p className="text-white/60 text-sm font-inter">Total de Refeições</p>
                <p className="text-2xl font-inter font-bold text-white">{filteredMeals.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Buscar refeições..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0D0D0D] border border-white/20 rounded-xl pl-12 pr-4 py-3 text-white font-inter focus:outline-none focus:border-[#00FF7F]/50 transition-all duration-300"
            />
          </div>

          {/* Date Filter */}
          <div className="flex flex-wrap gap-2">
            {[
              { value: 'all', label: 'Todas' },
              { value: 'today', label: 'Hoje' },
              { value: 'yesterday', label: 'Ontem' },
              { value: 'week', label: 'Semana' }
            ].map((filter) => (
              <button
                key={filter.value}
                onClick={() => setSelectedDate(filter.value)}
                className={`px-4 py-2 rounded-lg font-inter text-sm transition-all duration-300 ${
                  selectedDate === filter.value
                    ? 'bg-[#00FF7F] text-[#0D0D0D] font-bold'
                    : 'bg-[#0D0D0D] text-white/60 hover:text-white border border-white/20'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Meals List */}
        {Object.keys(groupedMeals).length === 0 ? (
          <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-12 text-center space-y-4">
            <div className="bg-[#00FF7F]/10 p-6 rounded-full w-fit mx-auto">
              <Calendar className="w-12 h-12 text-[#00FF7F]" />
            </div>
            <div>
              <p className="text-xl font-inter font-bold text-white">Nenhuma refeição encontrada</p>
              <p className="text-white/60 font-inter">Comece a escanear refeições para construir seu histórico</p>
            </div>
            <Link 
              href="/scan"
              className="inline-block bg-gradient-to-r from-[#00FF7F] to-[#00FF7F]/80 text-[#0D0D0D] font-inter font-bold py-3 px-6 rounded-xl hover:from-[#00FF7F]/90 hover:to-[#00FF7F]/70 transition-all duration-300"
            >
              Escanear Primeira Refeição
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedMeals).map(([date, dateMeals]) => (
              <div key={date} className="space-y-3">
                <h3 className="text-lg font-inter font-bold text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#00FF7F]" />
                  {date}
                </h3>
                <div className="space-y-3">
                  {dateMeals.map((meal) => (
                    <div 
                      key={meal.id}
                      className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-4 hover:border-[#00FF7F]/30 transition-all duration-300 group"
                    >
                      <div className="flex items-start gap-4">
                        {/* Image Thumbnail */}
                        {meal.imageUrl && (
                          <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                            <img 
                              src={meal.imageUrl} 
                              alt={meal.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}

                        {/* Meal Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <h4 className="font-inter font-bold text-white text-lg mb-1">
                                {meal.name}
                              </h4>
                              <p className="text-sm text-white/60 font-inter mb-2">
                                {new Date(meal.timestamp).toLocaleTimeString('pt-BR')}
                              </p>
                              <div className="flex flex-wrap gap-3 text-sm font-inter">
                                <span className="text-[#00FF7F] font-bold">{meal.calories} cal</span>
                                <span className="text-white/60">P: {meal.protein}g</span>
                                <span className="text-white/60">C: {meal.carbs}g</span>
                                <span className="text-white/60">G: {meal.fat}g</span>
                              </div>
                            </div>

                            {/* Delete Button */}
                            <button
                              onClick={() => deleteMeal(meal.id)}
                              className="bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 p-2 rounded-lg transition-all duration-300 opacity-0 group-hover:opacity-100"
                            >
                              <Trash2 className="w-4 h-4 text-red-400" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
