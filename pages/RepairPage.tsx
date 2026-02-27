import React, { useState } from 'react';
import { Wrench, CheckCircle2, Send, Phone, MapPin, Clock, ChevronDown } from 'lucide-react';

const RepairPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    serviceType: '',
    issueType: 'Not Cooling',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/repair`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            address: formData.address,
            serviceType: formData.serviceType,
            issueType: formData.issueType,
            message: formData.message
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to send repair request');
      }

      setSubmitted(true);

      setFormData({
        name: '',
        phone: '',
        address: '',
        serviceType: '',
        issueType: 'Not Cooling',
        message: ''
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
        <div className="bg-blue-100 text-blue-600 p-8 rounded-full mb-8 animate-bounce">
          <CheckCircle2 size={64} />
        </div>
        <h2 className="text-4xl font-black text-slate-900 mb-4">Service Initiated!</h2>
        <p className="text-slate-600 max-w-md mb-8 text-lg">
          Our expert technician will call you shortly after receiving it. Make sure your phone is reachable.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700"
        >
          Book Another Service
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-xl md:text-4xl font-black text-slate-900 mb-6 tracking-tight">
            Expert Home Appliance Repair & Servicing
          </h1>
          <p className="text-slate-500 text-xl max-w-3xl mx-auto leading-relaxed">
            From AC gas filling and circuit repairs to refrigerator, washing machine, and oven servicing — our certified technicians handle all major appliance brands.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-[#0f172a] text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-white/10 p-2 rounded-lg">
                  <Clock className="h-6 w-6 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold">Fast Response</h3>
              </div>
              <p className="text-slate-400 mb-10 leading-relaxed">
                We understand how important your home appliances are.
                Our technicians provide same-day service for ACs,
                refrigerators, washing machines, ovens and other
                electrical appliances.
              </p>

              <div className="space-y-4">
                <div className="bg-white/5 rounded-2xl p-4 flex items-center space-x-4 border border-white/5">
                  <div className="bg-blue-600/20 p-3 rounded-xl">
                    <Phone className="text-blue-400" size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      Emergency Help
                    </p>
                    <p className="text-xl font-bold">95401 48905</p>
                  </div>
                </div>

                <div className="bg-white/5 rounded-2xl p-4 flex items-center space-x-4 border border-white/5">
                  <div className="bg-blue-600/20 p-3 rounded-xl">
                    <MapPin className="text-blue-400" size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      Service Area
                    </p>
                    <p className="text-xl font-bold">Rohini, New Delhi</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#f8faff] p-10 rounded-[2.5rem] border border-blue-50">
              <h4 className="font-bold text-blue-900 text-xl mb-8">Our Repair Specialties:</h4>
              <ul className="space-y-4">
                {[
                  'AC Repair & Gas Filling',
                  'Refrigerator Repair',
                  'Washing Machine Repair',
                  'Microwave / Oven Repair',
                  'Electrical Fault Diagnosis',
                  'Installation & Servicing'
                ].map((item) => (
                  <li key={item} className="flex items-center text-slate-700 font-medium">
                    <Wrench size={16} className="mr-3 text-blue-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN - FORM */}
          <div className="lg:col-span-8">
            <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-10">
                Schedule a Technician Visit
              </h3>

              <form onSubmit={handleSubmit} className="space-y-8">

                {/* Name + Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-700"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-700"
                      placeholder="Enter your phone"
                    />
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">
                    Address / Location
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-700"
                    placeholder="e.g. Sector 7, Dwarka, New Delhi"
                  />
                </div>

                {/* Service Type + Issue Type */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      Service Type
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.serviceType}
                      onChange={(e) =>
                        setFormData({ ...formData, serviceType: e.target.value })
                      }
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-700"
                      placeholder="e.g. AC Repair, Refrigerator Repair, etc."
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      Problem Type
                    </label>
                    <div className="relative">
                      <select
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-700 appearance-none"
                        value={formData.issueType}
                        onChange={(e) =>
                          setFormData({ ...formData, issueType: e.target.value })
                        }
                      >
                        <option>Not Working</option>
                        <option>Not Cooling</option>
                        <option>Not Heating</option>
                        <option>Water Leakage</option>
                        <option>Strange Noise</option>
                        <option>Installation Required</option>
                        <option>Other Issue</option>
                      </select>
                      <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">
                    Additional Details
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none text-slate-700"
                    placeholder="Describe the issue you're facing..."
                  />
                </div>

                {/* SUBMIT BUTTON WITH LOADER */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-xl flex items-center justify-center space-x-3 hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all active:scale-[0.98] mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin h-6 w-6 text-white"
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
                      <span>Request Technician Visit</span>
                      <Send size={22} />
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RepairPage;