
import React, { useState } from 'react';
import { db } from '../services/db';
import { User } from '../types';
import { ADMIN_CREDENTIALS } from '../constants';

interface Props {
  onLogin: (user: User) => void;
}

const Landing: React.FC<Props> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      // Check admin
      if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        let adminUser = db.getUsers().find(u => u.username === username);
        if (!adminUser) {
          adminUser = {
            id: 'admin_id',
            username,
            registrationDate: new Date().toISOString(),
            subscription: { type: '1_year', status: 'active' },
            // Added listening: [] to satisfy User type requirement
            scores: { reading: [], grammar: [], essays: [], listening: [] },
            completedModules: [],
            dailyTimeSpent: 0,
            lastActivity: new Date().toISOString(),
            isAdmin: true
          };
          db.addUser(adminUser);
        }
        onLogin(adminUser);
        return;
      }

      const users = db.getUsers();
      // u.password is now recognized because it was added to the User type
      const user = users.find(u => u.username === username && u.password === password); // Simple check as requested
      if (user) {
        onLogin(user);
      } else {
        setError("Foydalanuvchi topilmadi yoki parol noto'g'ri");
      }
    } else {
      const users = db.getUsers();
      if (users.some(u => u.username === username)) {
        setError("Bu username allaqachon mavjud");
        return;
      }

      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        username,
        // password property is now valid on User type
        password,
        registrationDate: new Date().toISOString(),
        subscription: { type: 'none', status: 'inactive' },
        // Added listening: [] to satisfy User type requirement
        scores: { reading: [], grammar: [], essays: [], listening: [] },
        completedModules: [],
        dailyTimeSpent: 0,
        lastActivity: new Date().toISOString()
      };
      db.addUser(newUser);
      window.location.hash = '/questionnaire';
      onLogin(newUser);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="flex-1 bg-blue-600 flex flex-col justify-center p-8 md:p-24 text-white">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">IELTS EVEREST</h1>
        <p className="text-xl md:text-2xl text-blue-100 max-w-lg mb-12">
          Ingliz tilini professional darajada o'rganing. 
          Bizning platforma orqali IELTS sertifikatini osonlik bilan qo'lga kiriting.
        </p>
        <div className="flex gap-4">
          <div className="flex -space-x-3">
            {[1,2,3,4].map(i => (
              <img key={i} src={`https://picsum.photos/seed/${i}/100/100`} className="w-12 h-12 rounded-full border-4 border-blue-600" alt="user" />
            ))}
          </div>
          <div>
            <p className="font-bold">2,500+ O'quvchilar</p>
            <p className="text-blue-200 text-sm">Har kuni darslarni yakunlashmoqda</p>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white dark:bg-gray-900 flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-2">{isLogin ? "Hush kelibsiz" : "Ro'yxatdan o'tish"}</h2>
            <p className="text-gray-500">Iltimos, ma'lumotlaringizni kiriting</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Parol</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button 
              type="submit" 
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition shadow-lg shadow-blue-600/20"
            >
              {isLogin ? "Tizimga kirish" : "Ro'yxatdan o'tish"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-blue-600 font-semibold hover:underline"
            >
              {isLogin ? "Hali hisobingiz yo'qmi? Ro'yxatdan o'ting" : "Hisobingiz bormi? Tizimga kiring"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
