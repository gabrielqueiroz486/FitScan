'use client';

import { useEffect, useState } from 'react';
import { User, Target, TrendingUp, Award, Save, Edit2 } from 'lucide-react';
import { storage } from '@/lib/storage';
import { UserProfile, Badge } from '@/lib/types';

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: 25,
    weight: 70,
    height: 170,
    goal: 'maintain' as 'lose' | 'maintain' | 'gain',
    dailyCalorieTarget: 2000,
  });

  useEffect(() => {
    const loadedProfile = storage.getProfile();
    const loadedBadges = storage.getBadges();
    
    if (loadedProfile) {
      setProfile(loadedProfile);
      setFormData(loadedProfile);
    } else {
      setIsEditing(true);
    }
    
    setBadges(loadedBadges);
  }, []);

  const handleSave = () => {
    const newProfile: UserProfile = {
      ...formData,
      dailyCalorieTarget: calculateCalorieTarget(formData),
    };
    
    storage.saveProfile(newProfile);
    setProfile(newProfile);
    setIsEditing(false);
  };

  const calculateCalorieTarget = (data: typeof formData): number => {
    // Simple BMR calculation (Mifflin-St Jeor)
    const bmr = 10 * data.weight + 6.25 * data.height - 5 * data.age + 5;
    const activityMultiplier = 1.55; // Moderate activity
    let tdee = bmr * activityMultiplier;
    
    if (data.goal === 'lose') tdee -= 500;
    if (data.goal === 'gain') tdee += 500;
    
    return Math.round(tdee);
  };

  const unlockedBadges = badges.filter(b => b.unlocked);
  const lockedBadges = badges.filter(b => !b.unlocked);

  return (
    <div className="min-h-screen bg-[#0D0D0D] px-4 py-8 md:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-inter font-bold text-white">
            Perfil
          </h1>
          <p className="text-white/60 font-inter">Gerencie suas metas e conquistas</p>
        </div>

        {/* Profile Card */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-[#00FF7F] to-[#00FF7F]/70 p-4 rounded-2xl">
                <User className="w-8 h-8 text-[#0D0D0D]" />
              </div>
              <div>
                <h2 className="text-2xl font-inter font-bold text-white">
                  {profile?.name || 'Configure seu perfil'}
                </h2>
                <p className="text-white/60 font-inter text-sm">
                  {profile ? `${profile.age} anos` : 'Complete suas informações'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-[#00FF7F]/10 border border-[#00FF7F]/30 hover:bg-[#00FF7F]/20 p-3 rounded-xl transition-all duration-300"
            >
              <Edit2 className="w-5 h-5 text-[#00FF7F]" />
            </button>
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-inter text-white/80">Nome</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#0D0D0D] border border-white/20 rounded-xl px-4 py-3 text-white font-inter focus:outline-none focus:border-[#00FF7F]/50 transition-all duration-300"
                    placeholder="Seu nome"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-inter text-white/80">Idade</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                    className="w-full bg-[#0D0D0D] border border-white/20 rounded-xl px-4 py-3 text-white font-inter focus:outline-none focus:border-[#00FF7F]/50 transition-all duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-inter text-white/80">Peso (kg)</label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: parseInt(e.target.value) })}
                    className="w-full bg-[#0D0D0D] border border-white/20 rounded-xl px-4 py-3 text-white font-inter focus:outline-none focus:border-[#00FF7F]/50 transition-all duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-inter text-white/80">Altura (cm)</label>
                  <input
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: parseInt(e.target.value) })}
                    className="w-full bg-[#0D0D0D] border border-white/20 rounded-xl px-4 py-3 text-white font-inter focus:outline-none focus:border-[#00FF7F]/50 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-inter text-white/80">Objetivo</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'lose', label: 'Perder' },
                    { value: 'maintain', label: 'Manter' },
                    { value: 'gain', label: 'Ganhar' }
                  ].map((goal) => (
                    <button
                      key={goal.value}
                      onClick={() => setFormData({ ...formData, goal: goal.value as 'lose' | 'maintain' | 'gain' })}
                      className={`py-3 px-4 rounded-xl font-inter transition-all duration-300 ${
                        formData.goal === goal.value
                          ? 'bg-[#00FF7F] text-[#0D0D0D] font-bold'
                          : 'bg-[#0D0D0D] text-white/60 border border-white/20 hover:text-white'
                      }`}
                    >
                      {goal.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSave}
                className="w-full bg-gradient-to-r from-[#00FF7F] to-[#00FF7F]/80 hover:from-[#00FF7F]/90 hover:to-[#00FF7F]/70 text-[#0D0D0D] font-inter font-bold py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                Salvar Perfil
              </button>
            </div>
          ) : profile ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#0D0D0D] rounded-xl p-4 text-center">
                <p className="text-2xl font-inter font-bold text-white">{profile.weight}kg</p>
                <p className="text-sm text-white/60 font-inter">Peso</p>
              </div>
              <div className="bg-[#0D0D0D] rounded-xl p-4 text-center">
                <p className="text-2xl font-inter font-bold text-white">{profile.height}cm</p>
                <p className="text-sm text-white/60 font-inter">Altura</p>
              </div>
              <div className="bg-[#0D0D0D] rounded-xl p-4 text-center">
                <p className="text-2xl font-inter font-bold text-[#00FF7F]">{profile.dailyCalorieTarget}</p>
                <p className="text-sm text-white/60 font-inter">Meta Diária</p>
              </div>
              <div className="bg-[#0D0D0D] rounded-xl p-4 text-center">
                <p className="text-2xl font-inter font-bold text-white capitalize">
                  {profile.goal === 'lose' ? 'Perder' : profile.goal === 'maintain' ? 'Manter' : 'Ganhar'}
                </p>
                <p className="text-sm text-white/60 font-inter">Objetivo</p>
              </div>
            </div>
          ) : null}
        </div>

        {/* Achievements */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-[#00FF7F]" />
            <h3 className="text-xl font-inter font-bold text-white">Conquistas</h3>
          </div>

          {/* Unlocked Badges */}
          {unlockedBadges.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-sm font-inter text-white/60 uppercase tracking-wide">Desbloqueadas</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {unlockedBadges.map((badge) => (
                  <div 
                    key={badge.id}
                    className="bg-gradient-to-r from-[#00FF7F]/20 to-[#00FF7F]/10 border border-[#00FF7F]/30 rounded-xl p-4 space-y-2"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">🏆</div>
                      <div className="flex-1">
                        <p className="font-inter font-bold text-white">{badge.name}</p>
                        <p className="text-sm text-white/60 font-inter">{badge.description}</p>
                      </div>
                    </div>
                    {badge.unlockedAt && (
                      <p className="text-xs text-[#00FF7F] font-inter">
                        Desbloqueada em {new Date(badge.unlockedAt).toLocaleDateString('pt-BR')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Locked Badges */}
          {lockedBadges.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-sm font-inter text-white/60 uppercase tracking-wide">Bloqueadas</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lockedBadges.map((badge) => (
                  <div 
                    key={badge.id}
                    className="bg-[#0D0D0D] border border-white/10 rounded-xl p-4 space-y-2 opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-3xl grayscale">🏆</div>
                      <div className="flex-1">
                        <p className="font-inter font-bold text-white">{badge.name}</p>
                        <p className="text-sm text-white/60 font-inter">{badge.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Stats Summary */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-4">
          <h3 className="text-xl font-inter font-bold text-white">Suas Estatísticas</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#0D0D0D] rounded-xl p-4 space-y-2">
              <Target className="w-6 h-6 text-[#00FF7F]" />
              <p className="text-2xl font-inter font-bold text-white">{storage.getMeals().length}</p>
              <p className="text-sm text-white/60 font-inter">Total de Scans</p>
            </div>
            <div className="bg-[#0D0D0D] rounded-xl p-4 space-y-2">
              <TrendingUp className="w-6 h-6 text-[#00FF7F]" />
              <p className="text-2xl font-inter font-bold text-white">{unlockedBadges.length}/{badges.length}</p>
              <p className="text-sm text-white/60 font-inter">Badges Conquistadas</p>
            </div>
            <div className="bg-[#0D0D0D] rounded-xl p-4 space-y-2">
              <Award className="w-6 h-6 text-[#00FF7F]" />
              <p className="text-2xl font-inter font-bold text-white">
                {Math.round((unlockedBadges.length / badges.length) * 100)}%
              </p>
              <p className="text-sm text-white/60 font-inter">Conclusão</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
