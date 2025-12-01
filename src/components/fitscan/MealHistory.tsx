'use client';

import { useEffect, useState } from 'react';
import { Trash2, Calendar, TrendingUp } from 'lucide-react';
import { getMeals, deleteMeal, type MealEntry } from '@/lib/storage';

export default function MealHistory() {
  const [meals, setMeals] = useState<MealEntry[]>([]);
  const [filter, setFilter] = useState<'all' | 'today' | 'week'>('all');

  useEffect(() => {
    loadMeals();
  }, [filter]);

  const loadMeals = () => {
    let allMeals = getMeals();
    
    if (filter === 'today') {
      const today = new Date().toLocaleDateString('pt-BR');
      allMeals = allMeals.filter(meal => meal.date === today);
    } else if (filter === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      allMeals = allMeals.filter(meal => {
        const mealDate = new Date(meal.date.split('/').reverse().join('-'));
        return mealDate >= weekAgo;
      });
    }
    
    setMeals(allMeals);
  };

  const handleDelete = (id: string) => {
    if (confirm('Deseja remover esta refeição do histórico?')) {
      deleteMeal(id);
      loadMeals();
    }
  };

  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00FF7F]/20 to-transparent rounded-2xl blur-xl"></div>
        <div className="relative bg-[#1A1A1A] border border-[#00FF7F]/20 rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Histórico de Refeições
              </h2>
              <p className="text-sm text-gray-400">
                {meals.length} refeição(ões) • {totalCalories.toLocaleString()} kcal total
              </p>
            </div>
            <div className="flex gap-2">
              {(['all', 'today', 'week'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    filter === f
                      ? 'bg-[#00FF7F] text-black'
                      : 'bg-[#0D0D0D] text-gray-400 hover:text-white border border-gray-700'
                  }`}
                >
                  {f === 'all' ? 'Todas' : f === 'today' ? 'Hoje' : 'Semana'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Meals List */}
      {meals.length === 0 ? (
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-500/10 to-transparent rounded-2xl blur-xl"></div>
          <div className="relative bg-[#1A1A1A] border border-gray-700 rounded-2xl p-12 text-center">
            <Calendar className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2 text-gray-400">Nenhuma refeição encontrada</h3>
            <p className="text-gray-500">Comece escaneando sua primeira refeição!</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {meals.map((meal) => (
            <div key={meal.id} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00FF7F]/10 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
              <div className="relative bg-[#1A1A1A] border border-[#00FF7F]/20 rounded-2xl overflow-hidden hover:border-[#00FF7F]/40 transition-all duration-300">
                <div className="relative h-48">
                  <img
                    src={meal.imageUrl}
                    alt={meal.foodName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] to-transparent"></div>
                  <button
                    onClick={() => handleDelete(meal.id)}
                    className="absolute top-3 right-3 p-2 bg-red-500/20 backdrop-blur-sm rounded-lg border border-red-500/30 hover:bg-red-500/40 transition-all duration-300"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
                
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        {meal.foodName}
                      </h3>
                      <p className="text-xs text-gray-400">{meal.servingSize}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#00FF7F]">{meal.calories}</p>
                      <p className="text-xs text-gray-400">kcal</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 mb-3">
                    <div className="bg-[#0D0D0D] rounded-lg p-2 text-center border border-blue-500/20">
                      <p className="text-xs text-gray-400">Prot.</p>
                      <p className="text-sm font-bold text-blue-400">{meal.protein}g</p>
                    </div>
                    <div className="bg-[#0D0D0D] rounded-lg p-2 text-center border border-orange-500/20">
                      <p className="text-xs text-gray-400">Carb.</p>
                      <p className="text-sm font-bold text-orange-400">{meal.carbs}g</p>
                    </div>
                    <div className="bg-[#0D0D0D] rounded-lg p-2 text-center border border-yellow-500/20">
                      <p className="text-xs text-gray-400">Gord.</p>
                      <p className="text-sm font-bold text-yellow-400">{meal.fat}g</p>
                    </div>
                    <div className="bg-[#0D0D0D] rounded-lg p-2 text-center border border-green-500/20">
                      <p className="text-xs text-gray-400">Fibra</p>
                      <p className="text-sm font-bold text-green-400">{meal.fiber}g</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{meal.date}</span>
                    <span>{new Date(meal.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
