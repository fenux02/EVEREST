
import React from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const SubscriptionModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-gray-800 border border-gray-700 rounded-2xl max-w-4xl w-full p-8 shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-2">Platformadan to'liq foydalanish uchun obuna bo'ling</h2>
          <p className="text-gray-400 text-lg">IELTS Everest bilan natijangizni yangi bosqichga olib chiqing</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1 Month */}
          <div className="bg-gray-900 border border-gray-700 p-6 rounded-xl flex flex-col items-center hover:border-blue-500 transition">
            <h3 className="text-xl font-bold mb-4">1 Oylik</h3>
            <p className="text-3xl font-extrabold text-blue-400 mb-6">20,000 UZS</p>
            <ul className="text-sm text-gray-400 space-y-2 mb-8 text-center">
              <li>Barcha darslar</li>
              <li>Reading amaliyoti</li>
              <li>AI Essay tekshiruvi</li>
            </ul>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); alert("To'lov sahifasiga o'tilmoqda..."); }}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-center"
            >
              Sotib olish
            </a>
          </div>

          {/* 6 Months - Hot deal */}
          <div className="bg-gray-900 border-2 border-yellow-500 p-6 rounded-xl flex flex-col items-center relative transform scale-105 shadow-xl shadow-yellow-500/10">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Chegirma
            </div>
            <h3 className="text-xl font-bold mb-4">6 Oylik</h3>
            <div className="text-center mb-6">
              <p className="text-gray-500 line-through text-lg">120,000 UZS</p>
              <p className="text-4xl font-extrabold text-yellow-500">89,000 UZS</p>
            </div>
            <ul className="text-sm text-gray-400 space-y-2 mb-8 text-center">
              <li>IELTS materiallari</li>
              <li>Shaxsiy mentor (tez kunda)</li>
              <li>Eksklyuziv webinar</li>
            </ul>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); alert("To'lov sahifasiga o'tilmoqda..."); }}
              className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-lg text-center"
            >
              Sotib olish
            </a>
          </div>

          {/* 1 Year */}
          <div className="bg-gray-900 border border-gray-700 p-6 rounded-xl flex flex-col items-center hover:border-purple-500 transition">
            <h3 className="text-xl font-bold mb-4">1 Yillik</h3>
            <p className="text-3xl font-extrabold text-purple-400 mb-6">150,000 UZS</p>
            <ul className="text-sm text-gray-400 space-y-2 mb-8 text-center">
              <li>Eng arzon variant</li>
              <li>Cheksiz essay tekshiruvi</li>
              <li>Yangi modullar</li>
            </ul>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); alert("To'lov sahifasiga o'tilmoqda..."); }}
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg text-center"
            >
              Sotib olish
            </a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button 
            className="text-gray-500 underline text-sm hover:text-gray-300"
            onClick={() => alert("Obuna 24 soat ichida faollashadi. Tasdiqlash kodi uchun administrator bilan bog'laning.")}
          >
            Batafsil ma'lumot
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;
