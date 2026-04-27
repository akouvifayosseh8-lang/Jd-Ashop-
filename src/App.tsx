import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Marketplace } from './pages/Marketplace';
import { ProductDetails } from './pages/ProductDetails';
import { LiveFeed } from './pages/LiveFeed';
import { Dashboard } from './pages/Dashboard';
import { Checkout } from './pages/Checkout';
import { seedDatabase } from './services/adminService';
import { useAuth } from './contexts/AuthContext';

function Footer() {
  const { user } = useAuth();
  
  return (
    <footer className="bg-neutral-900 text-neutral-400 py-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1 shadow-2xl">
              <img src="/src/assets/logo.png" alt="Jd'Ashop Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-white text-xl font-bold leading-none">Jd’Ashop</span>
              <span className="text-[8px] text-white/40 uppercase tracking-[0.2em] font-black mt-1">Jeunesse d'Afrique</span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-white/40 italic font-light">
            La place de marché panafricaine où chaque artisan a sa voix. Propulsé par la Jeunesse d’Afrique.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Marketplace</h4>
          <ul className="text-sm space-y-2">
            <li><Link to="/marketplace" className="hover:text-primary-600">Nouveautés</Link></li>
            <li><Link to="/marketplace" className="hover:text-primary-600">Promotions</Link></li>
            <li>
              {user && (
                <button onClick={() => seedDatabase(user.uid)} className="text-[10px] text-primary-500 hover:underline">
                  [DEMO] Seeder des données
                </button>
              )}
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Communauté</h4>
          <ul className="text-sm space-y-2">
            <li><Link to="/dashboard" className="hover:text-primary-600">Vendre sur Jd’Ashop</Link></li>
            <li><Link to="/lives" className="hover:text-primary-600">Live Shopping</Link></li>
            <li><a href="#" className="hover:text-primary-600">Ambassadeurs</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Support</h4>
          <ul className="text-sm space-y-2">
            <li><a href="#" className="hover:text-primary-600">Aide & FAQ</a></li>
            <li><a href="#" className="hover:text-primary-600">Expédition</a></li>
            <li><a href="#" className="hover:text-primary-600">Paiements Mobile</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-neutral-800 text-center text-[10px]">
        &copy; {new Date().getFullYear()} Jd’Ashop - Business Jeunesse d’Afrique. Tous droits réservés.
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-[#0f172a] text-white flex flex-col gradient-bg selection:bg-primary-600/30">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/lives" element={<LiveFeed />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}
