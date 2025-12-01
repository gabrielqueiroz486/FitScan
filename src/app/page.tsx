'use client';

import { useState, useEffect } from 'react';
import { Camera, TrendingUp, History, Settings, Award, Users, Zap } from 'lucide-react';
import Dashboard from '@/components/fitscan/Dashboard';
import CameraCapture from '@/components/fitscan/CameraCapture';
import MealHistory from '@/components/fitscan/MealHistory';
import ProfileSettings from '@/components/fitscan/ProfileSettings';
import { getProfile } from '@/lib/storage';

type Tab = 'dashboard' | 'camera' | 'history' | 'profile';

export default function FitScanApp() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [userName, setUserName] = useState('Usuário');

  useEffect(() => {
    const profile = getProfile();
    setUserName(profile.name);
  }, []);

  const tabs = [
    { id: 'dashboard' as Tab, icon: TrendingUp, label: 'Dashboard' },
    { id: 'camera' as Tab, icon: Camera, label: 'Escanear' },
    { id: 'history' as Tab, icon: History, label: 'Histórico' },
    { id: 'profile' as Tab, icon: Settings, label: 'Perfil' },
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-lg border-b border-[#00FF7F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-[#00FF7F] blur-xl opacity-50 rounded-full"></div>
                <Zap className="w-8 h-8 sm:w-10 sm:h-10 text-[#00FF7F] relative" fill="#00FF7F" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Fit<span className="text-[#00FF7F]">Scan</span>
                </h1>
                <p className="text-xs text-gray-400 hidden sm:block">Análise Inteligente de Calorias</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="hidden sm:flex items-center gap-2 bg-[#1A1A1A] px-4 py-2 rounded-full border border-[#00FF7F]/20">
                <Award className="w-5 h-5 text-[#00FF7F]" />
                <span className="text-sm font-medium">Nível 5</span>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#00FF7F] to-[#00CC66] flex items-center justify-center font-bold text-lg border-2 border-[#00FF7F]/30">
                {userName.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'camera' && <CameraCapture onSuccess={() => setActiveTab('history')} />}
        {activeTab === 'history' && <MealHistory />}
        {activeTab === 'profile' && <ProfileSettings onUpdate={(name) => setUserName(name)} />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#0D0D0D]/95 backdrop-blur-lg border-t border-[#00FF7F]/10 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-around h-20">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'text-[#00FF7F] scale-110'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <div className={`relative ${isActive ? 'animate-pulse' : ''}`}>
                    {isActive && (
                      <div className="absolute inset-0 bg-[#00FF7F] blur-lg opacity-50 rounded-full"></div>
                    )}
                    <Icon className={`w-6 h-6 relative ${isActive ? 'drop-shadow-[0_0_8px_rgba(0,255,127,0.8)]' : ''}`} />
                  </div>
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
