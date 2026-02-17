
import React, { useState } from 'react';
import { MOCK_LESSONS } from '../constants';

const Lessons: React.FC = () => {
  const [selectedLesson, setSelectedLesson] = useState(MOCK_LESSONS[0]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [score, setScore] = useState<number | null>(null);

  const handleFinish = () => {
    let correct = 0;
    selectedLesson.exercises.forEach((ex, i) => {
      if (answers[i] === ex.answer) correct++;
    });
    // Correctly using exercises.length instead of forEach.length
    setScore(Math.round((correct / selectedLesson.exercises.length) * 100) || 100);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-4">
          <h2 className="text-xl font-bold px-2">Darslar</h2>
          {MOCK_LESSONS.map(lesson => (
            <button 
              key={lesson.id}
              onClick={() => { setSelectedLesson(lesson); setScore(null); setAnswers({}); }}
              className={`w-full text-left p-4 rounded-xl transition ${selectedLesson.id === lesson.id ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            >
              <p className="text-xs uppercase font-bold opacity-70 mb-1">{lesson.type}</p>
              <p className="font-semibold">{lesson.title}</p>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-200 dark:border-gray-700 shadow-xl">
          <h1 className="text-3xl font-bold mb-6">{selectedLesson.title}</h1>
          
          <div className="prose dark:prose-invert max-w-none mb-10">
            <p className="text-lg leading-relaxed">{selectedLesson.content}</p>
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl border-l-4 border-blue-500">
              <h4 className="mt-0">Misollar:</h4>
              <ul className="list-none pl-0 space-y-2">
                {selectedLesson.examples.map((ex, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-blue-500">➜</span> {ex}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {selectedLesson.type === 'listening' && (
            <div className="mb-10 p-10 bg-black rounded-2xl text-center text-gray-500 italic">
              Audio placeholder: ./assets/audio_{selectedLesson.id}.mp3
            </div>
          )}

          <div className="space-y-8">
            <h3 className="text-2xl font-bold">Mashqlar</h3>
            {selectedLesson.exercises.map((ex, i) => (
              <div key={i} className="space-y-4">
                <p className="font-semibold text-lg">{i + 1}. {ex.question}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ex.options.map((opt, optIdx) => (
                    <button 
                      key={optIdx}
                      onClick={() => setAnswers({...answers, [i]: optIdx})}
                      className={`p-4 rounded-xl border text-left transition ${answers[i] === optIdx ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {score !== null ? (
              <div className="bg-emerald-600 text-white p-8 rounded-2xl text-center animate-in zoom-in duration-300">
                <h4 className="text-xl font-bold mb-2">Tabriklaymiz!</h4>
                <p className="text-4xl font-black">Natija: {score}%</p>
              </div>
            ) : (
              <button 
                onClick={handleFinish}
                className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition"
              >
                Yakunlash va Tekshirish
              </button>
            )}

            <div className="pt-8 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <div>
                <p className="font-bold">Uyga vazifa</p>
                <p className="text-sm text-gray-500">10 ta yangi so'z va ularning tarjimasi</p>
              </div>
              <a 
                href={selectedLesson.homeworkUrl} 
                target="_blank"
                className="px-6 py-2 bg-gray-100 dark:bg-gray-700 font-bold rounded-lg hover:bg-gray-200 transition"
              >
                Vazifani ochish
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lessons;
