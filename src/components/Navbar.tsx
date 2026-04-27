import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Video, User, Bell, Search, Menu, LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { auth } from '../lib/firebase';
import { signOut, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const { user, profile, unreadCount } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 w-full glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform">
                <img src="/src/assets/logo.png" alt="Jd'Ashop Logo" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="hidden sm:block font-display text-xl font-bold tracking-tight text-white leading-none">
                  Jd’Ashop
                </span>
                <span className="hidden sm:block text-[8px] text-white/40 uppercase tracking-[0.2em] font-black mt-1">
                  Jeunesse d'Afrique
                </span>
              </div>
            </Link>
            
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70">
              <Link to="/marketplace" className="hover:text-primary-600 transition-colors">Marketplace</Link>
              <Link to="/lives" className="hover:text-primary-600 transition-colors flex items-center gap-1.5 group">
                <div className="relative">
                  <Video className="w-4 h-4 text-primary-600" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                </div>
                Live Shopping
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input 
                type="text" 
                placeholder="Chercher un produit..." 
                className="glass-input pl-9 w-48 lg:w-64"
              />
            </div>

            {user ? (
              <div className="flex items-center gap-3">
                <button className="relative p-2 text-white/70 hover:bg-white/10 rounded-full transition-colors">
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-primary-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-[#0f172a]">
                      {unreadCount}
                    </span>
                  )}
                </button>
                
                <Link to="/cart" className="p-2 text-white/70 hover:bg-white/10 rounded-full transition-colors">
                  <ShoppingBag className="w-5 h-5" />
                </Link>

                <div className="relative group">
                  <button className="flex items-center gap-2 p-1 hover:bg-white/10 rounded-full transition-all">
                    <img 
                      src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}`} 
                      alt="Profile" 
                      className="w-8 h-8 rounded-full object-cover border border-white/10 shadow-lg shadow-black/20"
                    />
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-48 glass-card border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all py-2 scale-95 group-hover:scale-100 origin-top-right !rounded-2xl">
                    <div className="px-4 py-2 border-b border-white/5 mb-1">
                      <p className="text-xs text-white/40">Connecté en tant que</p>
                      <p className="text-sm font-semibold truncate text-white">{profile?.displayName || user.displayName}</p>
                    </div>
                    <Link to="/dashboard" className="block px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/10">Tableau de bord</Link>
                    <Link to="/profile" className="block px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/10">Mon profil</Link>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-400/10 transition-colors">Déconnexion</button>
                  </div>
                </div>
              </div>
            ) : (
              <button 
                onClick={handleLogin}
                className="flex items-center gap-2 px-6 py-2 bg-primary-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-primary-600/20 hover:bg-primary-700 hover:scale-105 active:scale-95 transition-all"
              >
                <LogIn className="w-4 h-4" />
                Connexion
              </button>
            )}
            
            <button className="md:hidden p-2 text-white hover:bg-white/10 rounded-full">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
