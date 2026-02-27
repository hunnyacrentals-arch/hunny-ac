
import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Zap, Star, ChevronRight, Wrench } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white pt-24 pb-32 px-4 overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white opacity-5 transform skew-x-12 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-blue-400 opacity-10 blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center space-x-2 bg-blue-500/30 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-8">
            <span className="w-2 h-2 bg-blue-300 rounded-full animate-pulse"></span>
            <span>Delhi's Most Trusted AC Services</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 leading-[1.1]">
            Experience Unmatched <span className="text-blue-300">Cooling Comfort</span> with Hunny AC Rentals and Services
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            Don't let the heat win. Rent premium Split & Window ACs, buy certified units, or get expert repairs instantly.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center">
            <Link to="/rentals" className="bg-white text-blue-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all shadow-2xl shadow-blue-900/30">
              Rent an AC
            </Link>
            <Link to="/repair" className="bg-blue-700 border-2 border-blue-400/50 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-600 transition-all">
              Book Repair Service
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="text-center">
              <p className="text-3xl font-black mb-1">500+</p>
              <p className="text-xs font-semibold text-blue-200 uppercase tracking-widest">Happy Clients</p>
            </div>
            <div className="text-center border-l border-white/10">
              <p className="text-3xl font-black mb-1">24h</p>
              <p className="text-xs font-semibold text-blue-200 uppercase tracking-widest">Support</p>
            </div>
            <div className="text-center border-l border-white/10">
              <p className="text-3xl font-black mb-1">Best</p>
              <p className="text-xs font-semibold text-blue-200 uppercase tracking-widest">Market Prices</p>
            </div>
            <div className="text-center border-l border-white/10">
              <p className="text-3xl font-black mb-1">4.9/5</p>
              <p className="text-xs font-semibold text-blue-200 uppercase tracking-widest">Top Rated</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Premium Services</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard 
              icon={<Zap />}
              title="AC Rentals"
              desc="High-efficiency seasonal rentals with free maintenance and installation."
              link="/rentals"
            />
            <ServiceCard 
              icon={<Wrench />}
              title="Repair & Service"
              desc="Expert troubleshooting for all AC brands with genuine spare parts."
              link="/repair"
            />
            <ServiceCard 
              icon={<ShieldCheck  />}
              title="Certified Sales"
              desc="Certified refurbished ACs with warranty for complete peace of mind."
              link="/shop"
            />
            <ServiceCard 
              icon={<Truck  />}
              title="Buy-Back"
              desc="Instant cash and free pickup for your old, scrap, or used AC units."
              link="/buy-back"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-blue-100 flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Cooling You Can Trust</h2>
              <p className="text-slate-600 mb-8">We don't just provide cooling; we deliver comfort with reliability and zero stress throughout the Delhi summer.</p>
              <div className="space-y-6">
                <FeatureItem title="Same Day Installation" desc="Fastest turnaround in Delhi to ensure you stay cool immediately." />
                <FeatureItem title="Zero Maintenance Costs" desc="Rentals include complete seasonal servicing at no extra cost." />
                <FeatureItem title="Verified Quality" desc="Every unit undergoes a strict 25-point performance check." />
              </div>
            </div>
            <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
              <div className="bg-blue-600 rounded-3xl p-8 text-white text-center">
                <p className="text-4xl font-bold mb-2">10+</p>
                <p className="text-xs uppercase tracking-widest font-bold opacity-80">Years Excellence</p>
              </div>
              <div className="bg-slate-900 rounded-3xl p-8 text-white text-center">
                <p className="text-4xl font-bold mb-2">0</p>
                <p className="text-xs uppercase tracking-widest font-bold opacity-80">Hidden Charges</p>
              </div>
              <div className="bg-white rounded-3xl p-8 border border-blue-100 text-center shadow-sm">
                <p className="text-4xl font-bold text-blue-600 mb-2">1h</p>
                <p className="text-xs uppercase tracking-widest font-bold opacity-80 text-slate-500">Response Time</p>
              </div>
              <div className="bg-blue-100 rounded-3xl p-8 text-center">
                <p className="text-4xl font-bold text-blue-900 mb-2">98%</p>
                <p className="text-xs uppercase tracking-widest font-bold opacity-80 text-blue-700">Satisfied Clients</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ServiceCard: React.FC<{ icon: React.ReactNode; title: string; desc: string; link: string }> = ({ icon, title, desc, link }) => (
  <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all group">
    <div className="mb-6 p-4 bg-blue-50 w-fit rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
    <p className="text-slate-600 text-sm leading-relaxed mb-6">{desc}</p>
    <Link to={link} className="flex items-center text-blue-600 font-bold hover:underline">
      Explore Service <ChevronRight className="h-4 w-4 ml-1" />
    </Link>
  </div>
);

const FeatureItem: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
  <div className="flex items-start space-x-4">
    <div className="bg-blue-600 rounded-full p-1 mt-1">
      <ChevronRight className="h-4 w-4 text-white" />
    </div>
    <div>
      <h4 className="font-bold text-slate-900">{title}</h4>
      <p className="text-slate-600 text-sm">{desc}</p>
    </div>
  </div>
);

export default HomePage;
