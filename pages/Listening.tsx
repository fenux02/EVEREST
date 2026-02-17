
import React, { useState, useEffect } from 'react';
import { MOCK_LISTENING } from '../constants';
import { ListeningModule } from '../types';

const Listening: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [selectedModule, setSelectedModule] = useState<ListeningModule | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setSelectedModule(MOCK_LISTENING[0]);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleFinish = () => {
    if (!selectedModule) return;
    let correct = 0;
    selectedModule.questions.forEach((q, i) => {
      if (answers[i] === q.answer) correct++;
    });
    setScore(Math.round((correct / selectedModule.questions.length) * 100));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Module Sidebar */}
        <div className="w-full lg:w-72 shrink-0 space-y-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
          <h2 className="text-xl font-bold px-2 sticky top-0 bg-gray-50 dark:bg-gray-900 py-2">Modullar (30)</h2>
          {MOCK_LISTENING.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => { setSelectedModule(m); setScore(null); setAnswers({}); }}
              className={`w-full text-left p-4 rounded-xl transition border ${selectedModule?.id === m.id ? 'bg-blue-600 text-white border-blue-600 shadow-lg' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-blue-400'}`}
            >
              <p className="text-[10px] font-bold uppercase opacity-70 mb-1">Module {idx + 1}</p>
              <p className="text-sm font-semibold line-clamp-1">{m.title}</p>
            </button>
          ))}
        </div>

        {/* Content Area */}
        {selectedModule && (
          <div className="flex-1 space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-xl">
              {/* Video Placeholder */}
              <div className="aspect-video bg-black flex items-center justify-center relative group">
                <div className="text-gray-500 text-center">
                  <span className="text-6xl block mb-2">🎬</span>
                  <p className="text-sm font-mono">{selectedModule.videoSrc}video_lesson_{selectedModule.id}.mp4</p>
                  <p className="text-xs mt-4 opacity-50">Video darslik bu yerda ko'rinadi</p>
                </div>
                {/* Play Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition cursor-pointer">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                    <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2"></div>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <h1 className="text-2xl font-bold mb-4">{selectedModule.title}</h1>
                <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 mb-8">
                  <h3 className="font-bold text-sm uppercase text-gray-500 mb-2">Transkript:</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{selectedModule.transcript}</p>
                </div>

                <div className="space-y-8">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <span>📝</span> Video bo'yicha savollar
                  </h3>
                  {selectedModule.questions.map((q, i) => (
                    <div key={i} className="space-y-4">
                      <p className="font-semibold">{i + 1}. {q.question}</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {q.options.map((opt, optIdx) => (
                          <button
                            key={optIdx}
                            onClick={() => setAnswers({ ...answers, [i]: optIdx })}
                            className={`p-4 rounded-xl border text-left transition ${answers[i] === optIdx ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-100'}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}

                  {score !== null ? (
                    <div className="bg-blue-600 text-white p-8 rounded-2xl text-center">
                      <p className="text-sm uppercase font-bold opacity-80">Sizning natijangiz</p>
                      <p className="text-4xl font-black">{score}%</p>
                    </div>
                  ) : (
                    <button
                      onClick={handleFinish}
                      className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-600/20"
                    >
                      Natijani tekshirish
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listening;
