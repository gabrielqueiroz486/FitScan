'use client';

import { useEffect, useState } from 'react';
import { User, Target, Activity, Save, TrendingUp } from 'lucide-react';
import { getProfile, saveProfile, type UserProfile } from '@/lib/storage';

interface ProfileSettingsProps {
  onUpdate: (name: string) => void;
}

export default function ProfileSettings({ onUpdate }: ProfileSettingsProps) {
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Usuário',
    dailyCalorieGoal: 2000,
    weight: 70,
    height: 170,
    age: 25,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setProfile(getProfile());
  }, []);

  const handleSave = () => {
    saveProfile(profile);
    onUpdate(profile.name);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const calculateBMI = () => {
    const heightInMeters = profile.height / 100;
    const bmi = profile.weight / (heightInMeters * heightInMeters);
    return bmi.toFixed(1);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { text: 'Abaixo do peso', color: 'text-blue-400' };
    if (bmi < 25) return { text: 'Peso normal', color: 'text-[#00FF7F]' };
    if (bmi < 30) return { text: 'Sobrepeso', color: 'text-orange-400' };
    return { text: 'Obesidade', color: 'text-red-400' };
  };

  const bmi = parseFloat(calculateBMI());
  const bmiCategory = getBMICategory(bmi);

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Profile Header */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00FF7F]/20 to-transparent rounded-2xl blur-xl"></div>
        <div className="relative bg-[#1A1A1A] border border-[#00FF7F]/20 rounded-2xl p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00FF7F] to-[#00CC66] flex items-center justify-center text-3xl font-bold border-4 border-[#00FF7F]/30">
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Configurações de Perfil
              </h2>
              <p className="text-sm text-gray-400">Personalize suas informações</p>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Info */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent rounded-2xl blur-xl"></div>
        <div className="relative bg-[#1A1A1A] border border-blue-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <User className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Informações Pessoais
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Nome</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl text-white focus:border-[#00FF7F] focus:outline-none transition-all duration-300"
                placeholder="Seu nome"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Idade</label>
                <input
                  type="number"
                  value={profile.age}
                  onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl text-white focus:border-[#00FF7F] focus:outline-none transition-all duration-300"
                  placeholder="25"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Peso (kg)</label>
                <input
                  type="number"
                  value={profile.weight}
                  onChange={(e) => setProfile({ ...profile, weight: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl text-white focus:border-[#00FF7F] focus:outline-none transition-all duration-300"
                  placeholder="70"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Altura (cm)</label>
                <input
                  type="number"
                  value={profile.height}
                  onChange={(e) => setProfile({ ...profile, height: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl text-white focus:border-[#00FF7F] focus:outline-none transition-all duration-300"
                  placeholder="170"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Goals */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00FF7F]/10 to-transparent rounded-2xl blur-xl"></div>
        <div className="relative bg-[#1A1A1A] border border-[#00FF7F]/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-[#00FF7F]/10 rounded-xl">
              <Target className="w-6 h-6 text-[#00FF7F]" />
            </div>
            <h3 className="text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Meta Diária
            </h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Calorias por dia (kcal)
            </label>
            <input
              type="number"
              value={profile.dailyCalorieGoal}
              onChange={(e) => setProfile({ ...profile, dailyCalorieGoal: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl text-white focus:border-[#00FF7F] focus:outline-none transition-all duration-300"
              placeholder="2000"
            />
            <p className="text-xs text-gray-500 mt-2">
              Recomendação: 1800-2200 kcal para manutenção
            </p>
          </div>
        </div>
      </div>

      {/* BMI Card */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent rounded-2xl blur-xl"></div>
        <div className="relative bg-[#1A1A1A] border border-purple-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <Activity className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Índice de Massa Corporal
            </h3>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-5xl font-bold mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {calculateBMI()}
              </p>
              <p className={`text-lg font-medium ${bmiCategory.color}`}>
                {bmiCategory.text}
              </p>
            </div>
            <TrendingUp className="w-16 h-16 text-purple-400 opacity-20" />
          </div>

          <div className="mt-6 h-2 bg-[#0D0D0D] rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-400 via-[#00FF7F] via-orange-400 to-red-400 transition-all duration-500"
              style={{ width: `${Math.min((bmi / 40) * 100, 100)}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>18.5</span>
            <span>25</span>
            <span>30</span>
            <span>40</span>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-[#00FF7F] to-[#00CC66] text-black font-bold text-lg rounded-xl hover:scale-105 transition-all duration-300 shadow-lg shadow-[#00FF7F]/20"
      >
        <Save className="w-6 h-6" />
        {saved ? 'Salvo com Sucesso!' : 'Salvar Alterações'}
      </button>

      {saved && (
        <div className="relative group animate-in slide-in-from-bottom duration-300">
          <div className="absolute inset-0 bg-[#00FF7F]/20 rounded-2xl blur-xl"></div>
          <div className="relative bg-[#1A1A1A] border border-[#00FF7F]/30 rounded-2xl p-4 text-center">
            <p className="text-[#00FF7F] font-medium">
              ✨ Suas configurações foram salvas!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
