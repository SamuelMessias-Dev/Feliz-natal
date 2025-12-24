
import React, { useState, useCallback, useEffect } from 'react';
import { generateChristmasMessage } from './services/geminiService';
import { AppState } from './types';
import Snowfall from './components/Snowfall';

const App: React.FC = () => {
  const [message, setMessage] = useState<string>('');
  const [status, setStatus] = useState<AppState>(AppState.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setStatus(AppState.LOADING);
    setError(null);
    try {
      const result = await generateChristmasMessage();
      setMessage(result);
      setStatus(AppState.SUCCESS);
    } catch (err) {
      setError('Houve um pequeno erro ao preparar sua mensagem. Por favor, tente novamente.');
      setStatus(AppState.ERROR);
    }
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message);
    alert('Mensagem copiada para a área de transferência!');
  };

  // Generate an initial message on mount
  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen snow-bg text-slate-200 flex flex-col items-center justify-center p-4 relative">
      <Snowfall />

      <div className="z-10 w-full max-w-2xl bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
        <header className="text-center mb-10">
          <div className="inline-block p-3 bg-red-900/40 rounded-full mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
          <h1 className="serif-font text-4xl md:text-5xl font-bold text-white mb-1">Natal de Luz</h1>
          <p className="text-red-400 font-semibold text-xl serif-font mb-2 italic">Mensagem do Samuel para você</p>
          <p className="text-slate-400 text-sm">Inspirado em versículos bíblicos de amor e paz.</p>
        </header>

        <main className="space-y-8">
          {status === AppState.LOADING ? (
            <div className="flex flex-col items-center py-20 space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
              <p className="text-slate-400 animate-pulse">Samuel está preparando algo especial...</p>
            </div>
          ) : status === AppState.ERROR ? (
            <div className="text-center py-10">
              <p className="text-red-400 mb-6">{error}</p>
              <button 
                onClick={handleGenerate}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-full transition-all shadow-lg hover:shadow-red-900/50"
              >
                Tentar Novamente
              </button>
            </div>
          ) : (
            <div className="animate-fadeIn">
              <div className="bg-slate-900/50 rounded-2xl p-6 md:p-8 border border-white/5 shadow-inner relative group">
                <div className="serif-font text-xl md:text-2xl leading-relaxed text-slate-100 whitespace-pre-wrap">
                  {message}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button 
                  onClick={handleGenerate}
                  className="flex-1 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold py-4 px-6 rounded-2xl transition-all shadow-lg hover:shadow-emerald-900/50 flex items-center justify-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Nova Mensagem
                </button>
                <button 
                  onClick={copyToClipboard}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-6 rounded-2xl transition-all border border-white/10 flex items-center justify-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m-3 8h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                  Copiar Texto
                </button>
              </div>
            </div>
          )}
        </main>

        <footer className="mt-12 text-center text-slate-500 text-sm">
          <p>Desejamos um Natal abençoado e cheio da presença de Deus.</p>
        </footer>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 text-slate-600 text-xs uppercase tracking-widest">
        <span>Amor</span>
        <span>•</span>
        <span>Esperança</span>
        <span>•</span>
        <span>Paz</span>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
