
import React, { useState } from 'react';
import { MOCK_READINGS } from '../constants';
import { EnglishLevel } from '../types';

const Reading: React.FC = () => {
  const [level, setLevel] = useState<EnglishLevel>('B1');
  const [moduleIdx, setModuleIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const filteredReadings = MOCK_READINGS.filter(r => r.level === level);
  const current = filteredReadings[moduleIdx] || filteredReadings[0];

  const handleSubmit = () => {
    setShowResults(true);
  };

  const getScore = () => {
    if (!current) return 0;
    let correct = 0;
    current.questions.forEach((q, i) => {
      if (answers[i] === q.answer) correct++;
    });
    return Math.round((correct / current.questions.length) * 100);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div className="flex overflow-x-auto gap-2 p-1 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
        {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as EnglishLevel[]).map(lvl => (
          <button 
            key={lvl}
            onClick={() => { setLevel(lvl); setShowResults(false); setAnswers({}); }}
            className={`px-8 py-3 rounded-xl font-bold transition shrink-0 ${level === lvl ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {!current ? (
        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700">
          <p className="text-gray-500">Bu daraja uchun hali matnlar qo'shilmadi.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-xl h-fit">
            <h2 className="text-2xl font-bold mb-6">{current.title}</h2>
            <div className="prose dark:prose-invert max-w-none text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              <p className="whitespace-pre-wrap">{current.text}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-xl">
              <h3 className="text-xl font-bold mb-6">Savollar</h3>
              <div className="space-y-8">
                {current.questions.map((q, i) => (
                  <div key={i} className="space-y-3">
                    <p className="font-semibold">{i + 1}. {q.question}</p>
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = q.answer === optIdx;
                        const isSelected = answers[i] === optIdx;
                        let btnClass = "w-full text-left p-4 rounded-xl border transition ";
                        
                        if (showResults) {
                          if (isCorrect) btnClass += "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600";
                          else if (isSelected) btnClass += "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-600";
                          else btnClass += "border-gray-100 dark:border-gray-800 opacity-50";
                        } else {
                          btnClass += isSelected ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600" : "border-gray-200 dark:border-gray-700 hover:border-blue-300";
                        }

                        return (
                          <button 
                            key={optIdx} 
                            disabled={showResults}
                            onClick={() => setAnswers({...answers, [i]: optIdx})}
                            className={btnClass}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {showResults ? (
                <div className="mt-8 p-6 bg-blue-600 text-white rounded-2xl text-center">
                  <p className="text-sm font-bold uppercase opacity-80">Umumiy Ball</p>
                  <p className="text-4xl font-black">{getScore()}%</p>
                  <button 
                    onClick={() => { setShowResults(false); setAnswers({}); }}
                    className="mt-4 px-6 py-2 bg-white text-blue-600 font-bold rounded-lg"
                  >
                    Qayta urinish
                  </button>
                </div>
              ) : (
                <button 
                  onClick={handleSubmit}
                  className="w-full mt-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition"
                >
                  Tekshirish
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reading;
