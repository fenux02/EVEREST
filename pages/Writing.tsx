
import React, { useState, useEffect, useRef } from 'react';
import { User, EssaySubmission } from '../types';
import { ESSAY_TOPICS } from '../constants';
import { db } from '../services/db';
import { gradeEssay } from '../services/geminiService';

interface Props {
  user: User;
}

const Writing: React.FC<Props> = ({ user }) => {
  const [topic, setTopic] = useState<{category: string, prompt: string} | null>(null);
  const [essayContent, setEssayContent] = useState('');
  const [timer, setTimer] = useState(20 * 60); // 20 minutes
  const [isStarted, setIsStarted] = useState(false);
  const [isGrading, setIsGrading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (isStarted && timer > 0) {
      timerRef.current = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      handleSubmit();
    }
    return () => clearInterval(timerRef.current);
  }, [isStarted, timer]);

  const handleStart = () => {
    const randomTopic = ESSAY_TOPICS[Math.floor(Math.random() * ESSAY_TOPICS.length)];
    setTopic(randomTopic);
    setIsStarted(true);
    setTimer(20 * 60);
    setResult(null);
    setEssayContent('');
  };

  const handleSubmit = async () => {
    setIsStarted(false);
    setIsGrading(true);
    clearInterval(timerRef.current);

    const grading = await gradeEssay(topic?.prompt || '', essayContent);
    
    const submission: EssaySubmission = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      username: user.username,
      topic: topic?.prompt || '',
      content: essayContent,
      score: grading.ieltsBand,
      grammarEstimation: grading.grammarScore,
      vocabularyLevel: grading.vocabularyLevel,
      wordCount: grading.wordCount,
      submissionDate: new Date().toISOString()
    };

    db.addEssay(submission);
    
    // Update user stats
    const updatedUser = { ...user };
    updatedUser.scores.essays.push(grading.ieltsBand);
    db.updateUser(updatedUser);

    setResult(grading);
    setIsGrading(false);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (isGrading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-6"></div>
        <h2 className="text-2xl font-bold mb-2">Essay tekshirilmoqda...</h2>
        <p className="text-gray-500">IELTS Examiner sizning yozganlaringizni tahlil qilmoqda.</p>
      </div>
    );
  }

  if (result) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom duration-500">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Natija</h2>
            <div className="bg-blue-600 text-white px-6 py-3 rounded-2xl text-4xl font-black">
              {result.ieltsBand.toFixed(1)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl text-center">
              <p className="text-sm text-gray-500 uppercase font-bold">Grammatika</p>
              <p className="text-2xl font-bold">{result.grammarScore}/9</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl text-center">
              <p className="text-sm text-gray-500 uppercase font-bold">Lug'at boyligi</p>
              <p className="text-2xl font-bold">{result.vocabularyLevel}</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl text-center">
              <p className="text-sm text-gray-500 uppercase font-bold">So'zlar soni</p>
              <p className="text-2xl font-bold">{result.wordCount}</p>
            </div>
          </div>

          <div className="prose dark:prose-invert max-w-none bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-700 mb-8 max-h-96 overflow-y-auto">
            <p className="whitespace-pre-wrap">{essayContent}</p>
          </div>

          <button 
            onClick={handleStart}
            className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition"
          >
            Yangi Essay yozish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {!isStarted ? (
        <div className="bg-white dark:bg-gray-800 p-12 rounded-3xl text-center border border-gray-200 dark:border-gray-700 shadow-xl">
          <div className="text-6xl mb-6">📝</div>
          <h2 className="text-3xl font-bold mb-4">IELTS Writing Practice</h2>
          <p className="text-gray-500 max-w-lg mx-auto mb-10">
            Essay yozish qobiliyatingizni IELTS standartlari asosida sinab ko'ring. 
            Timer yakunlangach tizim avtomatik ravishda tekshiradi.
          </p>
          <button 
            onClick={handleStart}
            className="px-10 py-4 bg-blue-600 text-white text-lg font-bold rounded-2xl hover:bg-blue-700 transition transform active:scale-95 shadow-lg shadow-blue-600/30"
          >
            Mavzu olish va Boshlash
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Topic & Instructions */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
              <h3 className="text-xs font-bold text-gray-500 uppercase mb-4">Mavzu: {topic?.category}</h3>
              <p className="text-xl font-bold leading-relaxed">{topic?.prompt}</p>
            </div>
            <div className="bg-blue-600 p-6 rounded-2xl text-white shadow-lg">
              <div className="text-center">
                <p className="text-xs font-bold uppercase opacity-80 mb-1">Qolgan vaqt</p>
                <p className="text-4xl font-mono font-bold">{formatTime(timer)}</p>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
              <h4 className="font-bold mb-2">Yo'riqnoma:</h4>
              <ul className="text-sm text-gray-500 space-y-2 list-disc pl-4">
                <li>Kamida 150-250 so'z yozing.</li>
                <li>Rasmiy uslubda (formal) yozing.</li>
                <li>Grammatika va spellingga e'tibor bering.</li>
              </ul>
            </div>
          </div>

          {/* Right: Editor */}
          <div className="lg:col-span-2 space-y-4">
            <textarea 
              value={essayContent}
              onChange={(e) => setEssayContent(e.target.value)}
              placeholder="Shu yerga yozishni boshlang..."
              className="w-full h-[500px] p-8 rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg outline-none focus:ring-2 focus:ring-blue-500 transition font-serif text-lg leading-relaxed"
            />
            <div className="flex justify-between items-center px-4">
              <span className="text-sm text-gray-500 font-medium">So'zlar soni: {essayContent.trim() ? essayContent.trim().split(/\s+/).length : 0}</span>
              <button 
                onClick={handleSubmit}
                className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition"
              >
                Topshirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Writing;
