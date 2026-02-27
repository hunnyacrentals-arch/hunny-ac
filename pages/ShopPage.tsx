import React, { useState } from 'react';
import { ACType, ACStatus, ACBuyListing } from '../types';
import { ShieldCheck, Zap, X, User, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

const MOCK_SHOP: ACBuyListing[] = [
  { id: 's1', type: ACType.SPLIT, tonnage: 1.5, salePrice: 14000, warrantyMonths: 12, status: ACStatus.AVAILABLE, imageUrl: 'https://bansiwalastores.com/cdn/shop/products/SA137-1_1024x1024.jpg?v=1646649109', isForRent: false },
  { id: 's2', type: ACType.WINDOW, tonnage: 1.5, salePrice: 14000, warrantyMonths: 12, status: ACStatus.AVAILABLE, imageUrl: 'https://kaydeeelectronics.in/cdn/shop/files/glw12c2ywsew-6698a75dcbab8-66dbfa60ce93e.webp?v=1725692557&width=1946', isForRent: false },
  { id: 's3', type: ACType.SPLIT, tonnage: 1.0, salePrice: 11000, warrantyMonths: 12, status: ACStatus.AVAILABLE, imageUrl: 'https://d38zpow4716gp5.cloudfront.net/cayroshop//product/685fb388540e272309db22fc/1751103762146_617lCicAT1L._SL1500.webp', isForRent: false },
  { id: 's4', type: ACType.WINDOW, tonnage: 1.0, salePrice: 11000, warrantyMonths: 12, status: ACStatus.AVAILABLE, imageUrl: 'https://rukmini1.flixcart.com/image/1500/1500/xif0q/air-conditioner-new/r/7/i/no-wfd318p-1-5-2024-window-fixed-speed-blue-star-original-imahagccgbccs46e.jpeg?q=70', isForRent: false },
  { id: 's5', type: ACType.SPLIT, tonnage: 0.75, salePrice: 10000, warrantyMonths: 12, status: ACStatus.AVAILABLE, imageUrl: 'https://tiimg.tistatic.com/fp/1/008/238/electric-1-2-ton-split-air-conditioner-for-home-hotel-855.jpg', isForRent: false },
  { id: 's6', type: ACType.WINDOW, tonnage: 0.75, salePrice: 10000, warrantyMonths: 12, status: ACStatus.AVAILABLE, imageUrl: 'https://m.media-amazon.com/images/I/61euJTkwgIL._AC_UF1000,1000_QL80_.jpg', isForRent: false },
];

const ShopPage: React.FC = () => {
  const [selectedAC, setSelectedAC] = useState<ACBuyListing | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
  });

  const openEnquiryForm = (ac: ACBuyListing) => {
    setSelectedAC(ac);
    setIsModalOpen(true);
    setIsSubmitted(false);
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAC) return;

    setIsLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/buy`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          location: formData.location,
          type: selectedAC.type,
          tonnage: selectedAC.tonnage,
          salePrice: selectedAC.salePrice,
          warrantyMonths: selectedAC.warrantyMonths,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to send purchase request');
      }

      setIsSubmitted(true);
      setFormData({ name: '', phone: '', location: '' });

    } catch (error) {
      console.error(error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-12 bg-slate-900 text-white p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10"><Zap size={200} /></div>
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-black mb-4">Certified Refurbished ACs</h1>
          <p className="text-blue-200 text-lg mb-6">
            Premium units at unbeatable prices. Each AC is tested and certified.
          </p>
          <div className="flex items-center space-x-2 text-sm font-bold bg-white/10 w-fit px-4 py-2 rounded-full">
            <ShieldCheck className="text-green-400" />
            <span>Up to 12 Months Warranty Included</span>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="max-w-6xl mx-auto px-4 mt-6 mb-10">
        <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-800 text-sm p-4 rounded-lg shadow-sm">
          Brand shown is for reference. Actual brand may vary based on availability,
          but AC type and tonnage will match your selection.
        </div>
      </div>

      {/* AC Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_SHOP.map((ac) => (
          <div key={ac.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="relative h-56">
              <img src={ac.imageUrl} alt={ac.type} className="w-full h-full object-cover" />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-4">{ac.type}</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Capacity:</span>
                  <span className="font-semibold text-slate-900">{ac.tonnage} Ton</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Warranty:</span>
                  <span className="font-semibold text-green-600">{ac.warrantyMonths} Months</span>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-between items-baseline">
                  <span className="text-slate-500 text-sm">Selling Price:</span>
                  <span className="text-3xl font-black text-slate-900">
                    ₹{ac.salePrice.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={() => openEnquiryForm(ac)}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800"
              >
                Book Your Unit
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setIsModalOpen(false)}></div>

          <div className="bg-white rounded-3xl p-8 relative z-10 w-full max-w-lg">

            {isSubmitted ? (
              <div className="text-center">
                <CheckCircle2 size={48} className="mx-auto text-green-500 mb-4" />
                <h3 className="text-xl font-bold mb-2">Request Initiated!</h3>
                <p className="text-slate-600 mb-4">
                  Our expert technician will call you shortly after receiving it. Make sure you phone is reachable.
                </p>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="bg-black text-white px-6 py-2 rounded-lg"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-4 right-4"
                >
                  <X />
                </button>

                <h3 className="text-xl font-bold mb-6">
                  Interested In: {selectedAC?.type} ({selectedAC?.tonnage}T)
                </h3>

                <form onSubmit={handleEnquirySubmit} className="space-y-4">

                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border p-3 rounded-xl"
                  />

                  <input
                    required
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full border p-3 rounded-xl"
                  />

                  <input
                    required
                    type="text"
                    placeholder="Location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full border p-3 rounded-xl"
                  />

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 disabled:bg-gray-400"
                  >
                    {isLoading ? 'Sending...' : 'Proceed to Book Unit'}
                  </button>

                </form>
              </>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

export default ShopPage;