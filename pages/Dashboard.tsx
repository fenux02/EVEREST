
import React from 'react';
import { User } from '../types';
import { Link } from 'react-router-dom';

interface Props {
  user: User;
}

const Dashboard: React.FC<Props> = ({ user }) => {
  const getSubStatus = () => {
    if (user.subscription.status === 'active') {
      const end = new Date(user.subscription.endDate!);
      const now = new Date();
      const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      return { label: `Aktiv (${diff} kun qoldi)`, color: 'text-green-500' };
    }
    return { label: 'Faol emas', color: 'text-red-500' };
  };

  const status = getSubStatus();

  const stats = [
    { label: 'O\'rtacha Ball', value: user.scores.reading.length ? (user.scores.reading.reduce((a,b)=>a+b,0)/user.scores.reading.length).toFixed(1) : '0' },
    { label: 'Bajarilgan darslar', value: user.completedModules.length },
    { label: 'Yozilgan Essaylar', value: user.scores.essays.length },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">Hush kelibsiz, {user.name || user.username}! 👋</h1>
          <p className="text-gray-500 font-medium">IELTS natijalaringizni biz bilan yaxshilang.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-5 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-center gap-5">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-2xl">💎</div>
          <div className="text-right">
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Obuna holati</p>
            <p className={`font-black ${status.color}`}>{status.label}</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition">
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">{stat.label}</p>
            <p className="text-4xl font-black">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link to="/lessons" className="group">
          <div className="h-full bg-blue-600 p-8 rounded-[40px] text-white relative overflow-hidden transition-all group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-blue-600/30">
            <div className="relative z-10">
              <span className="text-4xl mb-4 block group-hover:scale-110 transition duration-300">📖</span>
              <h3 className="text-2xl font-bold mb-2">English Lessons</h3>
              <p className="text-blue-100/70 text-sm leading-relaxed">Grammatika va Speaking darslari.</p>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition" />
          </div>
        </Link>

        <Link to="/reading" className="group">
          <div className="h-full bg-emerald-600 p-8 rounded-[40px] text-white relative overflow-hidden transition-all group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-emerald-600/30">
            <div className="relative z-10">
              <span className="text-4xl mb-4 block group-hover:scale-110 transition duration-300">👓</span>
              <h3 className="text-2xl font-bold mb-2">Reading Practice</h3>
              <p className="text-emerald-100/70 text-sm leading-relaxed">A1 dan C2 gacha matnlar.</p>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition" />
          </div>
        </Link>

        <Link to="/writing" className="group">
          <div className="h-full bg-purple-600 p-8 rounded-[40px] text-white relative overflow-hidden transition-all group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-purple-600/30">
            <div className="relative z-10">
              <span className="text-4xl mb-4 block group-hover:scale-110 transition duration-300">✍️</span>
              <h3 className="text-2xl font-bold mb-2">AI Writing</h3>
              <p className="text-purple-100/70 text-sm leading-relaxed">AI yordamida essay tekshirish.</p>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition" />
          </div>
        </Link>

        <Link to="/listening" className="group">
          <div className="h-full bg-orange-500 p-8 rounded-[40px] text-white relative overflow-hidden transition-all group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-orange-500/30">
            <div className="relative z-10">
              <span className="text-4xl mb-4 block group-hover:scale-110 transition duration-300">🎧</span>
              <h3 className="text-2xl font-bold mb-2">Listening</h3>
              <p className="text-orange-100/70 text-sm leading-relaxed">30 ta video darsliklar.</p>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition" />
          </div>
        </Link>
      </div>

      <div className="bg-gray-100 dark:bg-gray-800/50 rounded-[40px] p-10 border border-dashed border-gray-300 dark:border-gray-700">
        <h4 className="text-xl font-bold mb-6">📢 So'nggi yangiliklar</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex gap-5 p-5 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700">
            <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center rounded-2xl shrink-0 text-2xl">🆕</div>
            <div>
              <p className="font-bold mb-1">Yangi Listening darslari!</p>
              <p className="text-sm text-gray-500">Hozirda 30 ta modul to'liq tayyor.</p>
            </div>
          </div>
          <div className="flex gap-5 p-5 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700">
            <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center rounded-2xl shrink-0 text-2xl">📈</div>
            <div>
              <p className="font-bold mb-1">AI Grading yangilandi</p>
              <p className="text-sm text-gray-500">Endi natijalar yanada aniqroq.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
