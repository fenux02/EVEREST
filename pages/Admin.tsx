
import React, { useState, useEffect } from 'react';
import { db } from '../services/db';
import { User, EssaySubmission } from '../types';

const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'essays' | 'subscriptions' | 'activity'>('users');
  const [users, setUsers] = useState<User[]>(db.getUsers());
  const [essays, setEssays] = useState<EssaySubmission[]>(db.getEssays());
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [editUser, setEditUser] = useState<User | null>(null);

  useEffect(() => {
    setUsers(db.getUsers());
    setEssays(db.getEssays());
  }, []);

  const handleGiveSubscription = (type: User['subscription']['type']) => {
    if (!selectedUser) return;
    const now = new Date();
    let endDate = new Date();
    if (type === '1_month') endDate.setMonth(now.getMonth() + 1);
    if (type === '6_months') endDate.setMonth(now.getMonth() + 6);
    if (type === '1_year') endDate.setFullYear(now.getFullYear() + 1);

    const updatedUser: User = {
      ...selectedUser,
      subscription: { type, status: 'active', startDate: now.toISOString(), endDate: endDate.toISOString() }
    };
    db.updateUser(updatedUser);
    setUsers(db.getUsers());
    setSelectedUser(updatedUser);
  };

  const handleRemoveSubscription = () => {
    if (!selectedUser) return;
    const updatedUser: User = {
      ...selectedUser,
      subscription: { type: 'none', status: 'inactive' }
    };
    db.updateUser(updatedUser);
    setUsers(db.getUsers());
    setSelectedUser(updatedUser);
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm("Haqiqatan ham bu foydalanuvchini o'chirmoqchimisiz?")) {
      db.deleteUser(userId);
      setUsers(db.getUsers());
    }
  };

  const toggleBlockUser = (user: User) => {
    const updatedUser = { ...user, isBlocked: !user.isBlocked };
    db.updateUser(updatedUser);
    setUsers(db.getUsers());
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editUser) {
      db.updateUser(editUser);
      setUsers(db.getUsers());
      setEditUser(null);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <span className="p-2 bg-red-600 text-white rounded-lg text-sm">ADMIN</span>
          Platforma boshqaruvi
        </h1>
        <div className="flex bg-white dark:bg-gray-800 p-1 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-x-auto">
          {(['users', 'subscriptions', 'essays', 'activity'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition whitespace-nowrap ${activeTab === tab ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-100'}`}
            >
              {tab === 'users' ? 'Foydalanuvchilar' : tab === 'essays' ? 'Essaylar' : tab === 'subscriptions' ? 'Obunalar' : 'Faoliyat'}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-xl overflow-hidden">
        {activeTab === 'users' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 dark:bg-gray-900 text-gray-400 text-[10px] font-bold uppercase tracking-widest border-b border-gray-100 dark:border-gray-800">
                <tr>
                  <th className="p-6">Foydalanuvchi</th>
                  <th className="p-6">Ma'lumotlar</th>
                  <th className="p-6">Holat</th>
                  <th className="p-6">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {users.map(u => (
                  <tr key={u.id} className={`group hover:bg-gray-50 dark:hover:bg-gray-700/30 transition ${u.isBlocked ? 'opacity-50' : ''}`}>
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center font-bold text-blue-600">
                          {u.username[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-lg">{u.username}</p>
                          <p className="text-xs text-gray-500">{u.name} {u.surname}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="space-y-1">
                        <p className="text-xs font-medium"><span className="text-gray-400">Parol:</span> {u.password}</p>
                        <p className="text-xs font-medium"><span className="text-gray-400">Daraja:</span> {u.level || 'A1'}</p>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${u.isBlocked ? 'bg-red-500 text-white' : u.subscription.status === 'active' ? 'bg-green-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                        {u.isBlocked ? 'Bloklangan' : u.subscription.status === 'active' ? 'Obunachi' : 'Oddiy'}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <button onClick={() => setEditUser(u)} className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-blue-600 hover:text-white transition">✏️</button>
                        <button onClick={() => toggleBlockUser(u)} className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-orange-600 hover:text-white transition">{u.isBlocked ? '🔓' : '🚫'}</button>
                        <button onClick={() => handleDeleteUser(u.id)} className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-red-600 hover:text-white transition">🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'subscriptions' && (
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-bold text-lg">Foydalanuvchini tanlang</h3>
                <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  {users.map(u => (
                    <button
                      key={u.id}
                      onClick={() => setSelectedUser(u)}
                      className={`w-full flex items-center justify-between p-4 rounded-2xl border transition ${selectedUser?.id === u.id ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 shadow-md' : 'border-gray-100 dark:border-gray-800 hover:border-blue-300'}`}
                    >
                      <span className="font-bold">{u.username}</span>
                      <span className="text-xs text-gray-500">{u.subscription.status === 'active' ? 'Aktiv' : 'Faol emas'}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                {selectedUser ? (
                  <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-700 sticky top-4">
                    <h3 className="text-2xl font-bold mb-2">{selectedUser.username}</h3>
                    <p className="text-gray-500 mb-8">Obunani boshqarish paneli</p>
                    
                    <div className="space-y-6">
                      <div className="flex justify-between p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm">
                        <span className="text-gray-500 font-medium">Hozirgi holat:</span>
                        <span className={`font-bold ${selectedUser.subscription.status === 'active' ? 'text-green-500' : 'text-red-500'}`}>
                          {selectedUser.subscription.status === 'active' ? selectedUser.subscription.type.toUpperCase() : 'YUKLANMAGAN'}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <button onClick={() => handleGiveSubscription('1_month')} className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl font-bold hover:border-blue-500 transition">+1 Oylik</button>
                        <button onClick={() => handleGiveSubscription('6_months')} className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl font-bold hover:border-blue-500 transition">+6 Oylik</button>
                        <button onClick={() => handleGiveSubscription('1_year')} className="p-4 bg-blue-600 text-white rounded-2xl font-bold col-span-2 shadow-lg shadow-blue-600/20">+1 Yillik</button>
                        <button onClick={handleRemoveSubscription} className="p-4 bg-red-600/10 text-red-600 rounded-2xl font-bold col-span-2 border border-red-600/20 hover:bg-red-600 hover:text-white transition">Obunani bekor qilish / To'xtatish</button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-500 text-center italic border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl">
                    Foydalanuvchi ma'lumotlarini ko'rish uchun <br/>ro'yxatdan birini tanlang
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'essays' && (
          <div className="p-8">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {essays.map(e => (
                <div key={e.id} className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-6 rounded-3xl flex flex-col hover:shadow-lg transition">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-bold text-blue-500">@{e.username}</span>
                    <span className="text-[10px] text-gray-400 uppercase font-bold">{new Date(e.submissionDate).toLocaleDateString()}</span>
                  </div>
                  <h4 className="font-bold text-lg mb-4 line-clamp-2">{e.topic}</h4>
                  <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl text-sm text-gray-500 italic mb-6 flex-1 max-h-40 overflow-y-auto custom-scrollbar">
                    "{e.content}"
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-gray-800">
                    <div className="bg-blue-600 text-white px-4 py-1.5 rounded-xl font-black text-lg">
                      {e.score.toFixed(1)}
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Words</p>
                      <p className="font-bold">{e.wordCount}</p>
                    </div>
                  </div>
                </div>
              ))}
              {essays.length === 0 && <p className="col-span-full text-center text-gray-500 py-20 italic">Hali birorta essay topshirilmagan.</p>}
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 dark:bg-gray-900 text-gray-400 text-[10px] font-bold uppercase border-b border-gray-100 dark:border-gray-800">
                <tr>
                  <th className="p-6">Foydalanuvchi</th>
                  <th className="p-6">Bajarilgan modullar</th>
                  <th className="p-6">O'rtacha Ball</th>
                  <th className="p-6">Oxirgi faoliyat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {users.map(u => (
                  <tr key={u.id}>
                    <td className="p-6 font-bold">{u.username}</td>
                    <td className="p-6 text-sm">{u.completedModules.length} ta</td>
                    <td className="p-6">
                      <div className="w-32 bg-gray-100 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-blue-600 h-full" 
                          style={{ width: `${u.scores.reading.length ? (u.scores.reading.reduce((a,b)=>a+b,0)/u.scores.reading.length) : 0}%` }}
                        />
                      </div>
                    </td>
                    <td className="p-6 text-xs text-gray-500">{new Date(u.lastActivity).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit User Modal */}
      {editUser && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 max-w-md w-full border border-gray-200 dark:border-gray-700 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Foydalanuvchini tahrirlash</h2>
            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-gray-500">Username</label>
                <input 
                  className="w-full p-3 bg-gray-50 dark:bg-gray-900 rounded-xl mt-1 border border-gray-200 dark:border-gray-700 outline-none"
                  value={editUser.username}
                  onChange={e => setEditUser({...editUser, username: e.target.value})}
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-500">Parol</label>
                <input 
                  className="w-full p-3 bg-gray-50 dark:bg-gray-900 rounded-xl mt-1 border border-gray-200 dark:border-gray-700 outline-none"
                  value={editUser.password}
                  onChange={e => setEditUser({...editUser, password: e.target.value})}
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setEditUser(null)} className="flex-1 py-3 bg-gray-100 dark:bg-gray-700 font-bold rounded-xl">Bekor qilish</button>
                <button type="submit" className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20">Saqlash</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
