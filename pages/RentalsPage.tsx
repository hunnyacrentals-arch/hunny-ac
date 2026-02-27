
import React, { useState } from 'react';
import { ACType, ACStatus, ACListing } from '../types';
import { Filter, X, Send, CheckCircle2, MapPin, User, Phone } from 'lucide-react';

const MOCK_LISTINGS: ACListing[] = [
  {
    id: '1',
    type: ACType.WINDOW,
    tonnage: 1.5,
    rent9: 850,
    rent6: 1100,
    rent3: 2200,
    securityDeposit: 6000,
    status: ACStatus.AVAILABLE,
    imageUrl: 'https://www.voltas.com/cdn/shop/files/4011478.png?v=1759481549',
    isForRent: true,
  },
  {
    id: '2',
    type: ACType.SPLIT,
    tonnage: 1.5,
    rent9: 850,
    rent6: 1100,
    rent3: 2200,
    securityDeposit: 6000,
    status: ACStatus.AVAILABLE,
    imageUrl: 'https://www.lg.com/content/dam/channel/wcms/in/split-ac/gallery/offers/US-Q18TNXE-2010X1334.jpg',
    isForRent: true,
  },
  {
    id: '3',
    type: ACType.SPLIT,
    tonnage: 1.0,
    rent9: 800,
    rent6: 1100,
    rent3: 2100,
    securityDeposit: 6000,
    status: ACStatus.AVAILABLE,
    imageUrl: 'https://www.daikinindia.com/sites/default/files/Product%20application/dtkl35.jpg',
    isForRent: true,
  },
  {
    id: '4',
    type: ACType.WINDOW,
    tonnage: 1.0,
    rent9: 800,
    rent6: 1100,
    rent3: 2100,
    securityDeposit: 6000,
    status: ACStatus.AVAILABLE,
    imageUrl: 'https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/hitachi/491265211/0/oNwe-uMW1f-b-73_x6jFv-HITACHI-KAZE-PLUS-RAW312KWD-Air-Conditioner-491265211-i-1-1200Wx1200H.jpeg',
    isForRent: true,
  },
  {
    id: '5',
    type: ACType.WINDOW,
    tonnage: 2.0,
    rent9: 950,
    rent6: 1200,
    rent3: 2300,
    securityDeposit: 6000,
    status: ACStatus.AVAILABLE,
    imageUrl: 'https://vsprod.vijaysales.com/media/catalog/product/2/1/212230_1_.jpg?optimize=medium&fit=bounds&height=500&width=500',
    isForRent: true,
  },
];

const RentalsPage: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('All');
  const [filterTon, setFilterTon] = useState<string>('All');
  const [selectedAC, setSelectedAC] = useState<ACListing | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    message: ''
  });

  const filtered = MOCK_LISTINGS.filter(item => {
    const typeMatch = filterType === 'All' || item.type === filterType;
    const tonMatch = filterTon === 'All' || item.tonnage.toString() === filterTon;
    return typeMatch && tonMatch;
  });

  const openEnquiryForm = (ac: ACListing) => {
    setSelectedAC(ac);
    setIsModalOpen(true);
    setIsSubmitted(false);
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAC) return;

    setIsLoading(true);

    const fullMessage = `
    AC RENTAL ENQUIRY

Type: ${selectedAC.type}
Tonnage: ${selectedAC.tonnage} Ton


Customer Name: ${formData.name}
Phone: ${formData.phone}
Location: ${formData.location}

Additional Notes:
${formData.message}
    `;

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/enquiry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          location: formData.location,
          message: fullMessage,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send enquiry');
      }

      setIsSubmitted(true);
      setFormData({ name: '', phone: '', location: '', message: '' });

    } catch (error) {
      alert('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto relative">
      <div className="mb-12">
  <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
    AC Rentals in Delhi
  </h1>

  <p className="text-slate-600 mb-3">
    Affordable, reliable cooling for your home or office. Maintenance included!
  </p>

  <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-800 text-sm p-3 rounded-md">
    Brand shown is for reference. Actual brand may vary based on availability, 
    but the AC type and ton capacity will match your selected requirement.
  </div>
</div>

      {/* Listings */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((ac) => (
          <div key={ac.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group flex flex-col">
            <div className="relative h-56 overflow-hidden">
              <img src={ac.imageUrl} alt={ac.type} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${ac.status === ACStatus.AVAILABLE ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                {ac.status}
              </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-slate-900">
  {ac.tonnage} Ton {ac.type} AC
</h3>

<p className="text-sm text-slate-500 mb-3">
  Multiple Brands Available
</p>

<div className="space-y-1 mb-4 text-sm">
  <div className="flex justify-between">
    <span>9 Months</span>
    <span className="font-semibold text-blue-600">
      ₹{ac.rent9}/month
    </span>
  </div>

  <div className="flex justify-between">
    <span>6 Months</span>
    <span className="font-semibold text-blue-600">
      ₹{ac.rent6}/month
    </span>
  </div>

  <div className="flex justify-between">
    <span>3 Months</span>
    <span className="font-semibold text-blue-600">
      ₹{ac.rent3}/month
    </span>
  </div>
</div>

<div className="text-center mt-4 mb-3">
  <p className="text-sm text-slate-600">
    Security Deposit: 
    <span className="font-semibold text-slate-900">
      ₹{ac.securityDeposit}
    </span>
  </p>
</div>

              <button
                onClick={() => openEnquiryForm(ac)}
                disabled={ac.status !== ACStatus.AVAILABLE}
                className="mt-auto w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 disabled:bg-gray-400"
              >
                {ac.status === ACStatus.AVAILABLE ? 'Enquire Now' : 'Out of Stock'}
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
                  Rental Enquiry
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
                    placeholder="Delivery Location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full border p-3 rounded-xl"
                  />

                  <textarea
                    rows={3}
                    placeholder="Additional Notes"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full border p-3 rounded-xl"
                  />

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 disabled:bg-gray-400"
                  >
                    {isLoading ? 'Sending...' : 'Send Rental Request'}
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

export default RentalsPage;
