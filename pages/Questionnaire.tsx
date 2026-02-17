
import React, { useState } from 'react';
import { User, EnglishLevel } from '../types';
import { db } from '../services/db';

interface Props {
  user: User;
  onComplete: (user: User) => void;
}

const Questionnaire: React.FC<Props> = ({ user, onComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    age: '',
    level: 'A1' as EnglishLevel
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedUser: User = {
      ...user,
      name: formData.name,
      surname: formData.surname,
      age: parseInt(formData.age),
      level: formData.level
    };
    db.updateUser(updatedUser);
    onComplete(updatedUser);
    window.location.hash = '/dashboard';
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-center">Profilni to'ldiring</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Ism</label>
              <input 
                type="text" 
                required 
                className="w-full p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 outline-none"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Familiya</label>
              <input 
                type="text" 
                required 
                className="w-full p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 outline-none"
                value={formData.surname}
                onChange={e => setFormData({...formData, surname: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Yoshingiz</label>
            <input 
              type="number" 
              required 
              className="w-full p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 outline-none"
              value={formData.age}
              onChange={e => setFormData({...formData, age: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Ingliz tili darajangiz</label>
            <select 
              className="w-full p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 outline-none"
              value={formData.level}
              onChange={e => setFormData({...formData, level: e.target.value as EnglishLevel})}
            >
              {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(lvl => (
                <option key={lvl} value={lvl}>{lvl}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition">
            Saqlash va Boshlash
          </button>
        </form>
      </div>
    </div>
  );
};

export default Questionnaire;
