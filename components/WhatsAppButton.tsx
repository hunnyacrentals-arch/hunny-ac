
import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/919540148905?text=${encodeURIComponent("Hi Hunny AC Rentals, I am interested in your services.")}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-40">
      <a
        href="tel:9540148905"
        className="bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform md:hidden"
        aria-label="Call Now"
      >
        <Phone className="h-6 w-6" />
      </a>
      <button
        onClick={handleWhatsApp}
        className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform animate-bounce-slow"
        aria-label="WhatsApp Chat"
      >
        <MessageCircle className="h-7 w-7" />
      </button>
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default WhatsAppButton;
