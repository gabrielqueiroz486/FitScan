'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Sparkles, Loader2 } from 'lucide-react';

type QuizData = {
  name: string;
  age: string;
  experience: string;
  difficulty: string;
  obstacle: string;
  goal: string;
  meals: string;
  email: string;
};

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<QuizData>({
    name: '',
    age: '',
    experience: '',
    difficulty: '',
    obstacle: '',
    goal: '',
    meals: '',
    email: '',
  });

  const updateData = (field: keyof QuizData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    setStep(prev => prev + 1);
  };

  const handleFinish = () => {
    // Salvar dados do quiz no localStorage
    localStorage.setItem('quizCompleted', 'true');
    localStorage.setItem('quizData', JSON.stringify(data));
    
    // Redirecionar para login
    setTimeout(() => {
      router.push('/login');
    }, 500);
  };

  // Step 0: Tela de Abertura
  if (step === 0) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-3xl w-full space-y-8 animate-fade-in">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <Sparkles className="w-16 h-16 text-[#00FF7F] animate-pulse" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Você está prestes a descobrir quantas calorias estão realmente nos seus pratos!
            </h1>
            <p className="text-xl md:text-2xl text-white/80">
              Prepare-se para se surpreender!
            </p>
            <p className="text-lg text-[#00FF7F]">
              Em menos de 3 minutos, mude sua forma de enxergar a alimentação!
            </p>
          </div>
          
          <div className="flex justify-center pt-8">
            <button
              onClick={nextStep}
              className="group bg-[#00FF7F] hover:bg-[#00FF7F]/90 text-[#0D0D0D] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center gap-3"
            >
              Comece sua jornada agora!
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Step 1: Nome
  if (step === 1) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full space-y-8 animate-fade-in">
          <div className="space-y-4">
            <p className="text-[#00FF7F] text-sm font-semibold">PERGUNTA 1 DE 7</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Qual é o seu nome?
            </h2>
          </div>
          
          <input
            type="text"
            value={data.name}
            onChange={(e) => updateData('name', e.target.value)}
            placeholder="Digite seu nome..."
            className="w-full bg-[#1A1A1A] border border-white/20 rounded-xl px-6 py-4 text-white text-lg focus:outline-none focus:border-[#00FF7F] transition-all duration-300"
            autoFocus
          />
          
          <button
            onClick={nextStep}
            disabled={!data.name.trim()}
            className="w-full bg-[#00FF7F] hover:bg-[#00FF7F]/90 disabled:bg-white/10 disabled:cursor-not-allowed text-[#0D0D0D] disabled:text-white/40 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3"
          >
            Continuar
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // Step 2: Idade
  if (step === 2) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full space-y-8 animate-fade-in">
          <div className="space-y-4">
            <p className="text-[#00FF7F] text-sm font-semibold">PERGUNTA 2 DE 7</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Quantos anos de sabedoria você acumula?
            </h2>
          </div>
          
          <input
            type="number"
            value={data.age}
            onChange={(e) => updateData('age', e.target.value)}
            placeholder="Digite sua idade..."
            className="w-full bg-[#1A1A1A] border border-white/20 rounded-xl px-6 py-4 text-white text-lg focus:outline-none focus:border-[#00FF7F] transition-all duration-300"
            autoFocus
          />
          
          <button
            onClick={nextStep}
            disabled={!data.age || parseInt(data.age) < 1}
            className="w-full bg-[#00FF7F] hover:bg-[#00FF7F]/90 disabled:bg-white/10 disabled:cursor-not-allowed text-[#0D0D0D] disabled:text-white/40 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3"
          >
            Continuar
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // Step 3: Experiência com calorias
  if (step === 3) {
    const options = [
      { value: 'expert', label: 'Sim, sou expert nisso!' },
      { value: 'tried', label: 'Tentei, mas foi um desafio.' },
      { value: 'never', label: 'Não, nunca tentei.' },
    ];

    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full space-y-8 animate-fade-in">
          <div className="space-y-4">
            <p className="text-[#00FF7F] text-sm font-semibold">PERGUNTA 3 DE 7</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Você já se aventurou na contagem de calorias antes?
            </h2>
          </div>
          
          <div className="space-y-4">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  updateData('experience', option.value);
                  setTimeout(nextStep, 300);
                }}
                className="w-full bg-[#1A1A1A] hover:bg-[#00FF7F]/10 border border-white/20 hover:border-[#00FF7F] rounded-xl px-6 py-5 text-white text-left text-lg transition-all duration-300 hover:scale-[1.02]"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Step 4: Texto Educativo 1
  if (step === 4) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-3xl w-full space-y-8 animate-fade-in">
          <div className="bg-[#1A1A1A] border border-[#00FF7F]/30 rounded-2xl p-8 md:p-12 space-y-6">
            <div className="inline-block bg-[#00FF7F]/10 p-4 rounded-xl">
              <Sparkles className="w-8 h-8 text-[#00FF7F]" />
            </div>
            <p className="text-2xl md:text-3xl text-white leading-relaxed">
              Saber quantas calorias estão no seu prato não é só uma questão de dietas, é sobre <span className="text-[#00FF7F] font-bold">transformar sua saúde!</span>
            </p>
            <p className="text-xl text-white/80 leading-relaxed">
              Com o nosso aplicativo, esse conhecimento está ao seu alcance, de forma descomplicada e ao seu ritmo!
            </p>
          </div>
          
          <button
            onClick={nextStep}
            className="w-full bg-[#00FF7F] hover:bg-[#00FF7F]/90 text-[#0D0D0D] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3"
          >
            Continuar
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // Step 5: Dificuldade com alimentos saudáveis
  if (step === 5) {
    const options = [
      { value: 'always', label: 'Sempre me confundo.' },
      { value: 'sometimes', label: 'Às vezes é complicado.' },
      { value: 'confident', label: 'Não, tenho segurança nas minhas escolhas.' },
    ];

    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full space-y-8 animate-fade-in">
          <div className="space-y-4">
            <p className="text-[#00FF7F] text-sm font-semibold">PERGUNTA 4 DE 7</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Você sente que é um desafio identificar quais alimentos são realmente saudáveis para você?
            </h2>
          </div>
          
          <div className="space-y-4">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  updateData('difficulty', option.value);
                  setTimeout(nextStep, 300);
                }}
                className="w-full bg-[#1A1A1A] hover:bg-[#00FF7F]/10 border border-white/20 hover:border-[#00FF7F] rounded-xl px-6 py-5 text-white text-left text-lg transition-all duration-300 hover:scale-[1.02]"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Step 6: Maior obstáculo
  if (step === 6) {
    const options = [
      { value: 'time', label: 'Falta de tempo.' },
      { value: 'calories', label: 'Dificuldade em saber as calorias dos alimentos.' },
      { value: 'temptation', label: 'A tentação de comer fora.' },
    ];

    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full space-y-8 animate-fade-in">
          <div className="space-y-4">
            <p className="text-[#00FF7F] text-sm font-semibold">PERGUNTA 5 DE 7</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Qual é o maior obstáculo que você enfrenta para manter uma alimentação equilibrada?
            </h2>
          </div>
          
          <div className="space-y-4">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  updateData('obstacle', option.value);
                  setTimeout(nextStep, 300);
                }}
                className="w-full bg-[#1A1A1A] hover:bg-[#00FF7F]/10 border border-white/20 hover:border-[#00FF7F] rounded-xl px-6 py-5 text-white text-left text-lg transition-all duration-300 hover:scale-[1.02]"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Step 7: Texto Educativo 2
  if (step === 7) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-3xl w-full space-y-8 animate-fade-in">
          <div className="bg-[#1A1A1A] border border-[#00FF7F]/30 rounded-2xl p-8 md:p-12 space-y-6">
            <p className="text-2xl md:text-3xl text-white leading-relaxed">
              <span className="text-[#00FF7F] font-bold">Você não está sozinho!</span> Muitos enfrentam essas batalhas.
            </p>
            <p className="text-xl text-white/80 leading-relaxed">
              Mas, com o nosso apoio, você pode superar essas barreiras!
            </p>
          </div>
          
          <button
            onClick={nextStep}
            className="w-full bg-[#00FF7F] hover:bg-[#00FF7F]/90 text-[#0D0D0D] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3"
          >
            Continuar
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // Step 8: Explicação Científica
  if (step === 8) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-3xl w-full space-y-8 animate-fade-in">
          <div className="bg-gradient-to-br from-[#00FF7F]/20 to-[#00FF7F]/5 border border-[#00FF7F]/40 rounded-2xl p-8 md:p-12 space-y-6">
            <div className="inline-block bg-[#00FF7F] p-4 rounded-xl">
              <Sparkles className="w-8 h-8 text-[#0D0D0D]" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              A Ciência por Trás
            </h3>
            <p className="text-xl text-white leading-relaxed">
              Contar calorias corretamente pode ser a chave para uma vida mais saudável.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              Com tecnologia de ponta, nosso app faz esse trabalho pesado para você, <span className="text-[#00FF7F] font-bold">apenas com uma foto do seu prato!</span>
            </p>
          </div>
          
          <button
            onClick={nextStep}
            className="w-full bg-[#00FF7F] hover:bg-[#00FF7F]/90 text-[#0D0D0D] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3"
          >
            Continuar
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // Step 9: Objetivo
  if (step === 9) {
    const options = [
      { value: 'lose', label: 'Perder peso de forma saudável.' },
      { value: 'gain', label: 'Ganhar massa muscular e definir meu corpo.' },
      { value: 'understand', label: 'Apenas entender melhor minha alimentação.' },
    ];

    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full space-y-8 animate-fade-in">
          <div className="space-y-4">
            <p className="text-[#00FF7F] text-sm font-semibold">PERGUNTA 6 DE 7</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Qual é o seu objetivo ao monitorar suas calorias?
            </h2>
          </div>
          
          <div className="space-y-4">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  updateData('goal', option.value);
                  setTimeout(nextStep, 300);
                }}
                className="w-full bg-[#1A1A1A] hover:bg-[#00FF7F]/10 border border-white/20 hover:border-[#00FF7F] rounded-xl px-6 py-5 text-white text-left text-lg transition-all duration-300 hover:scale-[1.02]"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Step 10: Refeições por dia
  if (step === 10) {
    const options = [
      { value: '1-2', label: '1-2' },
      { value: '3', label: '3' },
      { value: '4+', label: '4 ou mais' },
    ];

    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full space-y-8 animate-fade-in">
          <div className="space-y-4">
            <p className="text-[#00FF7F] text-sm font-semibold">PERGUNTA 7 DE 7</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Quantas refeições você tem dia após dia?
            </h2>
          </div>
          
          <div className="space-y-4">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  updateData('meals', option.value);
                  setTimeout(nextStep, 300);
                }}
                className="w-full bg-[#1A1A1A] hover:bg-[#00FF7F]/10 border border-white/20 hover:border-[#00FF7F] rounded-xl px-6 py-5 text-white text-left text-lg transition-all duration-300 hover:scale-[1.02]"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Step 11: Autoridade e Validação
  if (step === 11) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-3xl w-full space-y-8 animate-fade-in">
          <div className="bg-[#1A1A1A] border border-[#00FF7F]/30 rounded-2xl p-8 md:p-12 space-y-6">
            <p className="text-2xl md:text-3xl text-white leading-relaxed">
              Estudos mostram que quem acompanha suas calorias tem <span className="text-[#00FF7F] font-bold">muito mais chances de atingir suas metas de bem-estar!</span>
            </p>
            <p className="text-xl text-white/80 leading-relaxed">
              E você, está pronto para esse compromisso?
            </p>
          </div>
          
          <button
            onClick={nextStep}
            className="w-full bg-[#00FF7F] hover:bg-[#00FF7F]/90 text-[#0D0D0D] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3"
          >
            Sim, estou pronto!
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // Step 12: Captura de Email
  if (step === 12) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Deseja dicas personalizadas para turbinar sua jornada?
            </h2>
            <p className="text-xl text-white/80">
              Informe seu e-mail e leve sua alimentação ao próximo nível!
            </p>
          </div>
          
          <input
            type="email"
            value={data.email}
            onChange={(e) => updateData('email', e.target.value)}
            placeholder="seu@email.com"
            className="w-full bg-[#1A1A1A] border border-white/20 rounded-xl px-6 py-4 text-white text-lg focus:outline-none focus:border-[#00FF7F] transition-all duration-300"
            autoFocus
          />
          
          <button
            onClick={nextStep}
            disabled={!data.email.includes('@')}
            className="w-full bg-[#00FF7F] hover:bg-[#00FF7F]/90 disabled:bg-white/10 disabled:cursor-not-allowed text-[#0D0D0D] disabled:text-white/40 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3"
          >
            Continuar
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // Step 13: Loading
  if (step === 13) {
    setTimeout(nextStep, 3000);
    
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full space-y-8 animate-fade-in text-center">
          <Loader2 className="w-16 h-16 text-[#00FF7F] animate-spin mx-auto" />
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Estamos processando suas respostas...
          </h2>
          <p className="text-xl text-white/80">
            Um momento, por favor... Preparando uma experiência incrível e personalizada!
          </p>
        </div>
      </div>
    );
  }

  // Step 14: Resultados Personalizados
  if (step === 14) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-3xl w-full space-y-8 animate-fade-in">
          <div className="text-center space-y-4">
            <div className="inline-block bg-[#00FF7F] p-4 rounded-full">
              <Sparkles className="w-12 h-12 text-[#0D0D0D]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Parabéns, {data.name}!
            </h2>
            <p className="text-xl text-white/80">
              Pelo que você nos contou, você está no caminho certo!
            </p>
          </div>

          <div className="bg-[#1A1A1A] border border-[#00FF7F]/30 rounded-2xl p-8 space-y-6">
            <h3 className="text-2xl font-bold text-white">
              Aqui estão algumas dicas para impulsionar sua jornada:
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="bg-[#00FF7F] rounded-full p-1 mt-1">
                  <div className="w-2 h-2" />
                </div>
                <p className="text-lg text-white/90">Comece a registrar suas refeições.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-[#00FF7F] rounded-full p-1 mt-1">
                  <div className="w-2 h-2" />
                </div>
                <p className="text-lg text-white/90">Utilize nosso aplicativo para acompanhar suas calorias de forma fácil.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-[#00FF7F] rounded-full p-1 mt-1">
                  <div className="w-2 h-2" />
                </div>
                <p className="text-lg text-white/90">Tenha paciência e celebre cada pequena vitória!</p>
              </li>
            </ul>
          </div>
          
          <button
            onClick={nextStep}
            className="w-full bg-[#00FF7F] hover:bg-[#00FF7F]/90 text-[#0D0D0D] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3"
          >
            Continuar
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // Step 15: Benefícios Adicionais
  if (step === 15) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-3xl w-full space-y-8 animate-fade-in">
          <div className="bg-gradient-to-br from-[#00FF7F]/20 to-[#00FF7F]/5 border border-[#00FF7F]/40 rounded-2xl p-8 md:p-12 space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Lembre-se, a saúde não é uma dieta passageira, mas um estilo de vida duradouro!
            </h3>
            <p className="text-xl text-white/90">
              Com o nosso aplicativo, você terá:
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="bg-[#00FF7F] rounded-full p-1 mt-1">
                  <div className="w-2 h-2" />
                </div>
                <p className="text-lg text-white/90">Dicas nutricionais práticas todos os dias.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-[#00FF7F] rounded-full p-1 mt-1">
                  <div className="w-2 h-2" />
                </div>
                <p className="text-lg text-white/90">Monitoramento de calorias em tempo real.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-[#00FF7F] rounded-full p-1 mt-1">
                  <div className="w-2 h-2" />
                </div>
                <p className="text-lg text-white/90">Suporte contínuo na palma da sua mão.</p>
              </li>
            </ul>
          </div>
          
          <button
            onClick={nextStep}
            className="w-full bg-[#00FF7F] hover:bg-[#00FF7F]/90 text-[#0D0D0D] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3"
          >
            Continuar
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // Step 16: Prova Social
  if (step === 16) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-3xl w-full space-y-8 animate-fade-in">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Junte-se a mais de <span className="text-[#00FF7F]">10.000 satisfeitos!</span>
            </h2>
            <p className="text-xl text-white/80">
              Veja o que eles têm a dizer:
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-[#1A1A1A] border border-white/20 rounded-2xl p-6 space-y-3">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#00FF7F] text-xl">★</span>
                ))}
              </div>
              <p className="text-lg text-white/90 italic">
                "O aplicativo mudou minha perspectiva sobre alimentação!"
              </p>
              <p className="text-sm text-white/60">- Maria S.</p>
            </div>

            <div className="bg-[#1A1A1A] border border-white/20 rounded-2xl p-6 space-y-3">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#00FF7F] text-xl">★</span>
                ))}
              </div>
              <p className="text-lg text-white/90 italic">
                "Agora faço escolhas inteligentes sem esforço!"
              </p>
              <p className="text-sm text-white/60">- João P.</p>
            </div>
          </div>
          
          <button
            onClick={nextStep}
            className="w-full bg-[#00FF7F] hover:bg-[#00FF7F]/90 text-[#0D0D0D] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3"
          >
            Continuar
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // Step 17: Oferta Final
  if (step === 17) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-8">
        <div className="max-w-3xl w-full space-y-8 animate-fade-in">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Está pronto para transformar ainda mais sua alimentação?
            </h2>
            <p className="text-xl text-white/80">
              Experimente nossa versão completa e desbloqueie recursos incríveis!
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#00FF7F]/20 to-[#00FF7F]/5 border border-[#00FF7F]/40 rounded-2xl p-8 space-y-6">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="bg-[#00FF7F] rounded-full p-1 mt-1">
                  <div className="w-2 h-2" />
                </div>
                <p className="text-lg text-white/90">Análises detalhadas dos alimentos que você ama.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-[#00FF7F] rounded-full p-1 mt-1">
                  <div className="w-2 h-2" />
                </div>
                <p className="text-lg text-white/90">Receitas saudáveis que farão você querer cozinhar!</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-[#00FF7F] rounded-full p-1 mt-1">
                  <div className="w-2 h-2" />
                </div>
                <p className="text-lg text-white/90">Acompanhamento personalizado da sua jornada.</p>
              </li>
            </ul>
          </div>
          
          <button
            onClick={handleFinish}
            className="w-full bg-[#00FF7F] hover:bg-[#00FF7F]/90 text-[#0D0D0D] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3"
          >
            Comece agora e dê o primeiro passo para uma vida mais saudável!
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  return null;
}
