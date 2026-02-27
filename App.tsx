
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

// Pages
import HomePage from './pages/HomePage';
import RentalsPage from './pages/RentalsPage';
import ShopPage from './pages/ShopPage';
import BuyBackPage from './pages/BuyBackPage';
import RepairPage from './pages/RepairPage';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/rentals" element={<RentalsPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/buy-back" element={<BuyBackPage />} />
            <Route path="/repair" element={<RepairPage />} />
          </Routes>
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
};

export default App;
