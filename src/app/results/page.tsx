'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Flame, TrendingUp, Wheat, Droplet, Leaf, Share2 } from 'lucide-react';
import { storage } from '@/lib/storage';
import { MealAnalysis } from '@/lib/types';

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [meal, setMeal] = useState<MealAnalysis | null>(null);

  useEffect(() => {
    const id = searchParams.get('id');
    if (!id) {
      router.push('/');
      return;
    }

    const meals = storage.getMeals();
    const foundMeal = meals.find(m => m.id === id);
    
    if (!foundMeal) {
      router.push('/');
      return;
    }

    setMeal(foundMeal);
  }, [searchParams, router]);

  if (!meal) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#00FF7F] border-t-transparent"></div>
      </div>
    );
  }

  const macros = [
    { label: 'Proteína', value: meal.protein, unit: 'g', icon: TrendingUp, color: '#00FF7F' },
    { label: 'Carboidratos', value: meal.carbs, unit: 'g', icon: Wheat, color: '#FFD700' },
    { label: 'Gordura', value: meal.fat, unit: 'g', icon: Droplet, color: '#FF6B6B' },
    { label: 'Fibra', value: meal.fiber, unit: 'g', icon: Leaf, color: '#4ECDC4' },
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D] px-4 py-8 md:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link 
            href="/"
            className="bg-[#1A1A1A] border border-white/20 hover:border-[#00FF7F]/50 p-3 rounded-xl transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-inter font-bold text-white">
              Resultados da Análise
            </h1>
            <p className="text-white/60 font-inter text-sm">
              {new Date(meal.timestamp).toLocaleString('pt-BR')}
            </p>
          </div>
          <button className="bg-[#1A1A1A] border border-white/20 hover:border-[#00FF7F]/50 p-3 rounded-xl transition-all duration-300">
            <Share2 className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Image */}
        {meal.imageUrl && (
          <div className="rounded-2xl overflow-hidden border border-white/10">
            <img 
              src={meal.imageUrl} 
              alt={meal.name}
              className="w-full h-[300px] md:h-[400px] object-cover"
            />
          </div>
        )}

        {/* Meal Name & Description */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-3">
          <h2 className="text-2xl md:text-3xl font-inter font-bold text-white">
            {meal.name}
          </h2>
          <p className="text-white/70 font-inter leading-relaxed">
            {meal.description}
          </p>
        </div>

        {/* Calories Highlight */}
        <div className="bg-gradient-to-r from-[#00FF7F]/20 to-[#00FF7F]/10 border border-[#00FF7F]/30 rounded-2xl p-8 text-center space-y-2">
          <div className="flex items-center justify-center gap-3">
            <Flame className="w-8 h-8 text-[#00FF7F] drop-shadow-[0_0_8px_rgba(0,255,127,0.6)]" />
            <div>
              <p className="text-5xl md:text-6xl font-inter font-bold text-white">
                {meal.calories}
              </p>
              <p className="text-xl text-white/60 font-inter">calorias</p>
            </div>
          </div>
        </div>

        {/* Macros Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {macros.map((macro) => {
            const Icon = macro.icon;
            return (
              <div 
                key={macro.label}
                className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-3 hover:border-white/20 transition-all duration-300"
              >
                <div 
                  className="p-3 rounded-xl w-fit"
                  style={{ backgroundColor: `${macro.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: macro.color }} />
                </div>
                <div>
                  <p className="text-2xl font-inter font-bold text-white">
                    {macro.value}{macro.unit}
                  </p>
                  <p className="text-sm text-white/60 font-inter">{macro.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Nutrition Breakdown */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-4">
          <h3 className="text-xl font-inter font-bold text-white">Composição Nutricional</h3>
          <div className="space-y-3">
            {macros.map((macro) => {
              const total = meal.protein + meal.carbs + meal.fat;
              const percentage = ((macro.value / total) * 100).toFixed(1);
              
              return (
                <div key={macro.label} className="space-y-2">
                  <div className="flex justify-between text-sm font-inter">
                    <span className="text-white/80">{macro.label}</span>
                    <span className="text-white font-bold">{percentage}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ 
                        width: `${percentage}%`,
                        backgroundColor: macro.color
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link 
            href="/scan"
            className="bg-gradient-to-r from-[#00FF7F] to-[#00FF7F]/80 hover:from-[#00FF7F]/90 hover:to-[#00FF7F]/70 text-[#0D0D0D] font-inter font-bold py-4 px-6 rounded-xl transition-all duration-300 text-center shadow-lg shadow-[#00FF7F]/20"
          >
            Escanear Outra Refeição
          </Link>
          <Link 
            href="/history"
            className="bg-[#1A1A1A] border border-white/20 hover:border-[#00FF7F]/50 text-white font-inter font-bold py-4 px-6 rounded-xl transition-all duration-300 text-center"
          >
            Ver Histórico
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#00FF7F] border-t-transparent"></div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}
