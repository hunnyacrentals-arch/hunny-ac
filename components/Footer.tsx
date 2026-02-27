
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ThermometerSnowflake, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <ThermometerSnowflake className="h-6 w-6 text-blue-400" />
              <span className="text-xl font-bold text-white tracking-tight">HUNNY AC</span>
            </Link>
            <p className="text-sm leading-relaxed mb-4">
              Delhi's most trusted partner for AC rentals, refurbished sales, and repair services. Providing cooling comfort since 2015.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-400 transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/rentals" className="hover:text-blue-400">Rent a Split AC</Link></li>
              <li><Link to="/rentals" className="hover:text-blue-400">Rent a Window AC</Link></li>
              <li><Link to="/shop" className="hover:text-blue-400">Buy Refurbished AC</Link></li>
              <li><Link to="/buy-back" className="hover:text-blue-400">Sell Your Old AC</Link></li>
              <li><Link to="/repair" className="hover:text-blue-400">Repair & Service</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Areas Served</h3>
            <ul className="space-y-2 text-sm">
              <li>Rohini, Delhi</li>
              <li>Pitampura, Delhi</li>
              <li>North-West, Delhi</li>
              
              <li>West Delhi</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-blue-400 shrink-0" />
                <span>+91 95401 48905</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-blue-400 shrink-0" />
                <span className="break-all">hunny.ac.rentals@gmail.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 shrink-0" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Hunny AC Rentals. All rights reserved. Formerly Hunny Electronics.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
