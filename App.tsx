
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { User } from './types';
import { db } from './services/db';
import Landing from './pages/Landing';
import Questionnaire from './pages/Questionnaire';
import Dashboard from './pages/Dashboard';
import Lessons from './pages/Lessons';
import Reading from './pages/Reading';
import Writing from './pages/Writing';
import Listening from './pages/Listening';
import Admin from './pages/Admin';
import SubscriptionModal from './components/SubscriptionModal';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showSubModal, setShowSubModal] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('ie_current_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      const freshUser = db.getUsers().find(u => u.id === parsed.id);
      if (freshUser) {
        if (freshUser.isBlocked) {
          alert("Sizning hisobingiz bloklangan. Administrator bilan bog'laning.");
          handleLogout();
        } else {
          setCurrentUser(freshUser);
        }
      }
    }
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('ie_current_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('ie_current_user');
    window.location.hash = '/';
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Subscription Gate
  const requireSub = (element: React.ReactNode) => {
    if (!currentUser) return <Navigate to="/" />;
    if (currentUser.isAdmin) return element;
    
    // Auto-check expiration logic
    const sub = currentUser.subscription;
    if (sub.status === 'active' && sub.endDate) {
      if (new Date() > new Date(sub.endDate)) {
        // Expired
        const updatedUser = { ...currentUser, subscription: { ...sub, status: 'inactive' as const } };
        db.updateUser(updatedUser);
        setCurrentUser(updatedUser);
      }
    }

    if (currentUser.subscription.status !== 'active') {
      return (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="text-center bg-white dark:bg-gray-800 p-10 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-2xl max-w-md animate-in zoom-in duration-300">
            <div className="text-6xl mb-6">🔒</div>
            <h1 className="text-2xl font-bold mb-4">Bu bo'lim faqat obunachilar uchun</h1>
            <p className="text-gray-500 mb-8">Platformadagi barcha darslar va AI imkoniyatlaridan foydalanish uchun obuna bo'ling.</p>
            <button 
              onClick={() => setShowSubModal(true)}
              className="w-full bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold shadow-xl shadow-blue-600/20 hover:scale-[1.02] active:scale-95 transition"
            >
              Hozir obuna bo'lish
            </button>
          </div>
          <SubscriptionModal isOpen={showSubModal} onClose={() => setShowSubModal(false)} />
        </div>
      );
    }
    return element;
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Router>
          {currentUser && (
            <Navbar 
              user={currentUser} 
              onLogout={handleLogout} 
              onToggleTheme={toggleTheme} 
              isDarkMode={isDarkMode}
              onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            />
          )}

          <div className="flex">
            {currentUser && <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} user={currentUser} />}
            
            <main className={`flex-1 ${currentUser ? 'p-4 md:p-8' : ''}`}>
              <Routes>
                <Route path="/" element={currentUser ? <Navigate to="/dashboard" /> : <Landing onLogin={handleLogin} />} />
                <Route path="/questionnaire" element={currentUser ? <Questionnaire user={currentUser} onComplete={handleLogin} /> : <Navigate to="/" />} />
                <Route path="/dashboard" element={currentUser ? <Dashboard user={currentUser} /> : <Navigate to="/" />} />
                <Route path="/lessons" element={requireSub(<Lessons />)} />
                <Route path="/reading" element={requireSub(<Reading />)} />
                <Route path="/writing" element={requireSub(<Writing user={currentUser!} />)} />
                <Route path="/listening" element={requireSub(<Listening />)} />
                <Route path="/admin" element={currentUser?.isAdmin ? <Admin /> : <Navigate to="/" />} />
              </Routes>
            </main>
          </div>

          <SubscriptionModal isOpen={showSubModal} onClose={() => setShowSubModal(false)} />

          <footer className="py-12 text-center text-gray-500 text-sm border-t border-gray-200 dark:border-gray-800">
            <p className="font-bold text-gray-400 mb-2">IELTS Everest Learning System</p>
            <p>by Kamron developer &copy; {new Date().getFullYear()}</p>
          </footer>
        </Router>
      </div>
    </div>
  );
};

const Navbar: React.FC<{ 
  user: User; 
  onLogout: () => void; 
  onToggleTheme: () => void; 
  isDarkMode: boolean;
  onToggleSidebar: () => void;
}> = ({ user, onLogout, onToggleTheme, isDarkMode, onToggleSidebar }) => {
  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-4">
        <button onClick={onToggleSidebar} className="md:hidden text-gray-500 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <Link to="/dashboard" className="text-xl font-black text-blue-600 dark:text-blue-400 tracking-tighter italic">
          IELTS EVEREST
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {user.isAdmin && (
          <Link to="/admin" className="hidden md:block text-[10px] font-bold uppercase tracking-widest text-red-500 border border-red-500 px-3 py-1.5 rounded-xl hover:bg-red-500 hover:text-white transition">
            Admin Panel
          </Link>
        )}
        <button onClick={onToggleTheme} className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition">
          {isDarkMode ? '☀️' : '🌙'}
        </button>
        <div className="hidden md:flex flex-col items-end border-l border-gray-100 dark:border-gray-700 pl-4">
          <span className="text-sm font-bold">{user.name || user.username}</span>
          <span className="text-[10px] uppercase font-bold text-blue-500">{user.level || 'Boshlovchi'}</span>
        </div>
        <button 
          onClick={onLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-600 transition shadow-lg shadow-red-500/20"
        >
          Chiqish
        </button>
      </div>
    </nav>
  );
};

const Sidebar: React.FC<{ isOpen: boolean; onClose: () => void; user: User }> = ({ isOpen, onClose, user }) => {
  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: '🏠' },
    { to: '/lessons', label: 'Lessons', icon: '📖' },
    { to: '/reading', label: 'Reading', icon: '👓' },
    { to: '/writing', label: 'Writing', icon: '✍️' },
    { to: '/listening', label: 'Listening', icon: '🎧' },
  ];

  return (
    <>
      <aside className={`fixed md:sticky top-16 left-0 h-[calc(100vh-64px)] w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-transform z-30 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6 space-y-3">
          {links.map(link => (
            <Link 
              key={link.to} 
              to={link.to} 
              onClick={onClose}
              className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition font-bold group"
            >
              <span className="text-xl group-hover:scale-110 transition">{link.icon}</span>
              <span className="text-sm">{link.label}</span>
            </Link>
          ))}
          {user.isAdmin && (
            <Link to="/admin" onClick={onClose} className="flex md:hidden items-center gap-4 p-4 rounded-2xl text-red-500 bg-red-500/10 transition font-black">
              <span>⚙️</span>
              <span className="text-sm">Admin Panel</span>
            </Link>
          )}
        </div>

        <div className="absolute bottom-6 left-6 right-6 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-3xl border border-blue-100 dark:border-blue-800/30">
          <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-4">Support</h4>
          <div className="space-y-3">
            <p className="text-xs font-bold flex items-center gap-2">
              <span>📞</span> +998910917725
            </p>
            <a href="https://t.me/Abdllyv_dev" target="_blank" className="text-xs font-bold flex items-center gap-2 text-blue-600 hover:underline">
              <span>✈️</span> @Abdllyv_dev
            </a>
          </div>
        </div>
      </aside>
      {isOpen && <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 md:hidden" onClick={onClose} />}
    </>
  );
};

export default App;
