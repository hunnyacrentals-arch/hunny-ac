
import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

const BuyBackPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    brand: '',
    age: '',
    condition: 'Working Excellent'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/sell`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          location: formData.location,
          brand: formData.brand,
          age: formData.age,
          condition: formData.condition
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send sell request');
      }

      setSubmitted(true);

      setFormData({
        name: '',
        phone: '',
        location: '',
        brand: '',
        age: '',
        condition: 'Working Excellent'
      });

    } catch (error) {
      console.error(error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-24 px-4 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="bg-green-100 text-green-600 p-6 rounded-full mb-6">
          <CheckCircle2 size={64} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-4">Request Initiated!</h2>
        <p className="text-slate-600 max-w-md mb-8">
          Our expert technician will call you shortly after receiving it. Make sure you phone is reachable.
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="text-blue-600 font-bold hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">Sell Your Old AC</h1>
        <p className="text-slate-600 text-lg">Get the best market price and free doorstep removal. Fast, secure, and hassle-free.</p>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl border border-blue-50 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-5">
          <div className="md:col-span-2 bg-blue-600 p-8 md:p-12 text-white">
            <h3 className="text-2xl font-bold mb-6">Our Process</h3>
            <ul className="space-y-8">
              <li className="flex space-x-4">
                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold">1</span>
                <div>
                  <p className="font-bold">Share Details</p>
                  <p className="text-sm text-blue-100">Fill out the form with your AC specs.</p>
                </div>
              </li>
              <li className="flex space-x-4">
                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold">2</span>
                <div>
                  <p className="font-bold">Instant Quote</p>
                  <p className="text-sm text-blue-100">We provide an estimated quote via call/WA.</p>
                </div>
              </li>
              <li className="flex space-x-4">
                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold">3</span>
                <div>
                  <p className="font-bold">Pickup & Cash</p>
                  <p className="text-sm text-blue-100">Free removal and instant payment.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full Name</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Phone Number</label>
                  <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="+91 00000 00000" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Location (Area in Delhi)</label>
                <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Dwarka Sector 12" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">AC Brand</label>
                  <input required type="text" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Voltas" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Age of AC (Years)</label>
                  <input required type="number" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. 3" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Current Condition</label>
                <select value={formData.condition} onChange={e => setFormData({...formData, condition: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Working Excellent</option>
                  <option>Working with Minor Issues</option>
                  <option>Not Working / Faulty</option>
                  <option>Scrap Only</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-slate-800 shadow-xl transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      ></path>
                    </svg>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Initiate Evaluation</span>
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyBackPage;
