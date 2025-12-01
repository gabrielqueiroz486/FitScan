'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, Upload, Loader2, X } from 'lucide-react';
import { analyzeFoodImage } from '@/lib/openai';
import { storage } from '@/lib/storage';
import { MealAnalysis } from '@/lib/types';

export default function ScanPage() {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleImageCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Por favor, selecione um arquivo de imagem válido');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('O tamanho da imagem deve ser menor que 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result as string);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!image) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      // Convert data URL to base64
      const base64 = image.split(',')[1];
      
      // Call OpenAI API
      const result = await analyzeFoodImage(base64);

      // Create meal analysis object
      const meal: MealAnalysis = {
        id: Date.now().toString(),
        name: result.name,
        calories: result.calories,
        protein: result.protein,
        carbs: result.carbs,
        fat: result.fat,
        fiber: result.fiber,
        description: result.description,
        timestamp: new Date(),
        imageUrl: image,
      };

      // Save to storage
      storage.saveMeal(meal);
      storage.updateDailyStats(meal);

      // Check for badge unlocks
      const meals = storage.getMeals();
      if (meals.length === 1) {
        storage.unlockBadge('1'); // First Scan
      }
      if (meals.length === 30) {
        storage.unlockBadge('5'); // Healthy Streak
      }

      // Navigate to results
      router.push(`/results?id=${meal.id}`);
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err instanceof Error ? err.message : 'Falha ao analisar imagem. Por favor, tente novamente.');
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] px-4 py-8 md:px-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-inter font-bold text-white">
            Escanear Refeição
          </h1>
          <p className="text-white/60 font-inter">Tire uma foto ou envie uma imagem da sua comida</p>
        </div>

        {/* Image Preview or Upload Area */}
        <div className="bg-[#1A1A1A] border-2 border-dashed border-white/20 rounded-2xl overflow-hidden">
          {image ? (
            <div className="relative">
              <img 
                src={image} 
                alt="Pré-visualização da comida" 
                className="w-full h-[400px] object-cover"
              />
              <button
                onClick={handleReset}
                className="absolute top-4 right-4 bg-[#0D0D0D]/80 backdrop-blur-sm p-2 rounded-full hover:bg-[#0D0D0D] transition-all duration-300"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 px-6 space-y-6">
              <div className="bg-[#00FF7F]/10 p-8 rounded-full">
                <Camera className="w-16 h-16 text-[#00FF7F]" />
              </div>
              <div className="text-center space-y-2">
                <p className="text-xl font-inter font-bold text-white">Nenhuma imagem selecionada</p>
                <p className="text-white/60 font-inter text-sm">
                  Escolha uma imagem para analisar seu conteúdo nutricional
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            <p className="text-red-400 font-inter text-sm">{error}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleImageCapture}
            className="hidden"
            id="camera-input"
          />
          <label
            htmlFor="camera-input"
            className="flex items-center justify-center gap-3 bg-[#1A1A1A] border border-white/20 hover:border-[#00FF7F]/50 rounded-xl p-4 cursor-pointer transition-all duration-300 group"
          >
            <Camera className="w-5 h-5 text-[#00FF7F] group-hover:scale-110 transition-transform duration-300" />
            <span className="font-inter font-bold text-white">Tirar Foto</span>
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageCapture}
            className="hidden"
            id="upload-input"
          />
          <label
            htmlFor="upload-input"
            className="flex items-center justify-center gap-3 bg-[#1A1A1A] border border-white/20 hover:border-[#00FF7F]/50 rounded-xl p-4 cursor-pointer transition-all duration-300 group"
          >
            <Upload className="w-5 h-5 text-[#00FF7F] group-hover:scale-110 transition-transform duration-300" />
            <span className="font-inter font-bold text-white">Enviar Imagem</span>
          </label>
        </div>

        {/* Analyze Button */}
        {image && (
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="w-full bg-gradient-to-r from-[#00FF7F] to-[#00FF7F]/80 hover:from-[#00FF7F]/90 hover:to-[#00FF7F]/70 disabled:from-[#00FF7F]/50 disabled:to-[#00FF7F]/30 text-[#0D0D0D] font-inter font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-[#00FF7F]/20"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analisando com IA...
              </>
            ) : (
              <>
                <Camera className="w-5 h-5" />
                Analisar Nutrição
              </>
            )}
          </button>
        )}

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <div className="text-2xl">🎯</div>
            <p className="text-sm font-inter text-white/80">Análise Precisa</p>
            <p className="text-xs font-inter text-white/50">Detecção nutricional por IA</p>
          </div>
          <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <div className="text-2xl">⚡</div>
            <p className="text-sm font-inter text-white/80">Resultados Instantâneos</p>
            <p className="text-xs font-inter text-white/50">Obtenha dados em segundos</p>
          </div>
          <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <div className="text-2xl">📊</div>
            <p className="text-sm font-inter text-white/80">Detalhamento Completo</p>
            <p className="text-xs font-inter text-white/50">Macros e calorias</p>
          </div>
        </div>
      </div>
    </div>
  );
}
