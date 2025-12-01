'use client';

import { useState, useRef } from 'react';
import { Camera, Upload, Loader2, CheckCircle, XCircle, Sparkles } from 'lucide-react';
import { saveMeal } from '@/lib/storage';
import type { NutritionalInfo } from '@/lib/openai';

interface CameraCaptureProps {
  onSuccess: () => void;
}

export default function CameraCapture({ onSuccess }: CameraCaptureProps) {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<NutritionalInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;

    setAnalyzing(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze-food', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image }),
      });

      if (!response.ok) {
        throw new Error('Erro ao analisar imagem');
      }

      const data: NutritionalInfo = await response.json();
      setResult(data);

      // Salvar no histórico
      saveMeal({
        id: Date.now().toString(),
        foodName: data.foodName,
        calories: data.calories,
        protein: data.protein,
        carbs: data.carbs,
        fat: data.fat,
        fiber: data.fiber,
        servingSize: data.servingSize,
        imageUrl: image,
        timestamp: Date.now(),
        date: new Date().toLocaleDateString('pt-BR'),
      });

      // Redirecionar após 2 segundos
      setTimeout(() => {
        onSuccess();
      }, 2000);
    } catch (err) {
      setError('Falha ao analisar a imagem. Tente novamente.');
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Upload Area */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00FF7F]/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
        <div className="relative bg-[#1A1A1A] border-2 border-dashed border-[#00FF7F]/30 rounded-2xl p-8 hover:border-[#00FF7F]/60 transition-all duration-300">
          {!image ? (
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-[#00FF7F]/10 rounded-full mb-4">
                <Camera className="w-10 h-10 text-[#00FF7F]" />
              </div>
              <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Escaneie sua Refeição
              </h2>
              <p className="text-gray-400 mb-6">
                Tire uma foto ou faça upload de uma imagem da sua comida
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00FF7F] to-[#00CC66] text-black font-semibold rounded-xl hover:scale-105 transition-all duration-300 shadow-lg shadow-[#00FF7F]/20"
                >
                  <Upload className="w-5 h-5" />
                  Fazer Upload
                </button>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <img
                src={image}
                alt="Food"
                className="w-full h-64 object-cover rounded-xl"
              />
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setImage(null);
                    setResult(null);
                    setError(null);
                  }}
                  className="flex-1 px-6 py-3 bg-[#0D0D0D] border border-gray-700 text-white font-semibold rounded-xl hover:border-gray-500 transition-all duration-300"
                >
                  Trocar Imagem
                </button>
                <button
                  onClick={analyzeImage}
                  disabled={analyzing}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00FF7F] to-[#00CC66] text-black font-semibold rounded-xl hover:scale-105 transition-all duration-300 shadow-lg shadow-[#00FF7F]/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {analyzing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analisando...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Analisar
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="relative group animate-in slide-in-from-top duration-300">
          <div className="absolute inset-0 bg-red-500/20 rounded-2xl blur-xl"></div>
          <div className="relative bg-[#1A1A1A] border border-red-500/30 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <XCircle className="w-6 h-6 text-red-400" />
              <p className="text-red-400">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="relative group animate-in slide-in-from-bottom duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00FF7F]/20 to-transparent rounded-2xl blur-xl"></div>
          <div className="relative bg-[#1A1A1A] border border-[#00FF7F]/30 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-8 h-8 text-[#00FF7F]" />
              <div>
                <h3 className="text-2xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {result.foodName}
                </h3>
                <p className="text-sm text-gray-400">{result.servingSize}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-[#0D0D0D] rounded-xl p-4 border border-[#00FF7F]/20">
                <p className="text-xs text-gray-400 mb-1">Calorias</p>
                <p className="text-2xl font-bold text-[#00FF7F]">{result.calories}</p>
                <p className="text-xs text-gray-500">kcal</p>
              </div>
              <div className="bg-[#0D0D0D] rounded-xl p-4 border border-blue-500/20">
                <p className="text-xs text-gray-400 mb-1">Proteína</p>
                <p className="text-2xl font-bold text-blue-400">{result.protein}g</p>
              </div>
              <div className="bg-[#0D0D0D] rounded-xl p-4 border border-orange-500/20">
                <p className="text-xs text-gray-400 mb-1">Carboidratos</p>
                <p className="text-2xl font-bold text-orange-400">{result.carbs}g</p>
              </div>
              <div className="bg-[#0D0D0D] rounded-xl p-4 border border-yellow-500/20">
                <p className="text-xs text-gray-400 mb-1">Gordura</p>
                <p className="text-2xl font-bold text-yellow-400">{result.fat}g</p>
              </div>
              <div className="bg-[#0D0D0D] rounded-xl p-4 border border-green-500/20">
                <p className="text-xs text-gray-400 mb-1">Fibra</p>
                <p className="text-2xl font-bold text-green-400">{result.fiber}g</p>
              </div>
              <div className="bg-[#0D0D0D] rounded-xl p-4 border border-purple-500/20">
                <p className="text-xs text-gray-400 mb-1">Confiança</p>
                <p className="text-2xl font-bold text-purple-400">{result.confidence}%</p>
              </div>
            </div>

            <div className="bg-[#00FF7F]/10 border border-[#00FF7F]/30 rounded-xl p-4">
              <p className="text-sm text-center text-[#00FF7F]">
                ✨ Refeição salva no histórico com sucesso!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
