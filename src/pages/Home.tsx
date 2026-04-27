import { motion } from 'motion/react';
import { ArrowRight, Video, ShoppingBag, Truck, ShieldCheck, Zap } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Product, LiveStream } from '../types';
import { Link } from 'react-router-dom';

// Placeholder data for design
const MOCK_PRODUCTS: Partial<Product>[] = [
  { id: '1', name: 'Panier d’Osier Artisanal', price: 15000, type: 'physical', imageUrls: ['https://images.unsplash.com/photo-1544441893-675973e31985?w=800&q=80'] },
  { id: '2', name: 'Tissu Kente Premium (5m)', price: 45000, type: 'physical', isPromoted: true, promotionPrice: 38000, imageUrls: ['https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=800&q=80'] },
  { id: '3', name: 'Guide E-commerce Afrique', price: 5000, type: 'digital', imageUrls: ['https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80'] },
  { id: '4', name: 'Sculpture Bronze Benin', price: 120000, type: 'physical', imageUrls: ['https://images.unsplash.com/photo-1577720580479-7d839d829854?w=800&q=80'] },
];

const MOCK_LIVES: Partial<LiveStream>[] = [
  { id: 'l1', title: 'Déballage Nouveautés Mode', sellerName: 'Aminata Style', tiktokUrl: '#' },
  { id: 'l2', title: 'Flash Sale: High Tech', sellerName: 'Abidjan Electronique', tiktokUrl: '#' },
];

export const Home = () => {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=1600&q=80" 
            className="w-full h-full object-cover brightness-[0.3]"
            alt="Hero background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 glass border border-white/20 rounded-full mb-8">
              <span className="w-2 h-2 bg-primary-600 rounded-full animate-pulse" />
              <span className="text-white/80 text-[10px] font-bold tracking-widest uppercase">
                Plateforme Panafricaine Nouvelle Génération
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl text-white mb-8 leading-[0.9] font-black tracking-tighter">
              EXPRIMEZ <br />
              <span className="text-primary-600 drop-shadow-2xl">L'AFRIQUE.</span>
            </h1>
            <p className="text-xl text-white/60 mb-12 max-w-xl leading-relaxed italic font-light">
              Découvrez l'artisanat authentique, vibrez au rythme des lives shopping et connectez-vous aux créateurs de tout le continent.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link 
                to="/marketplace" 
                className="px-10 py-5 bg-primary-600 text-white rounded-2xl font-bold flex items-center gap-3 hover:bg-primary-700 transition-all shadow-2xl shadow-primary-600/30 group"
              >
                Explorer le marché
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/dashboard" 
                className="px-10 py-5 glass text-white rounded-2xl font-bold hover:bg-white/10 transition-all border border-white/20"
              >
                Vendre mes produits
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating live streams preview */}
        <div className="hidden lg:block absolute bottom-12 right-12 z-20">
          <div className="flex gap-5">
            {MOCK_LIVES.map((live, idx) => (
              <motion.div
                key={live.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (idx * 0.2) }}
                className="w-56 glass-card p-4 group cursor-pointer"
              >
                <div className="relative aspect-[9/16] rounded-2xl overflow-hidden mb-4">
                  <div className="absolute top-3 left-3 px-2 py-0.5 bg-red-600 text-white text-[9px] font-bold rounded-lg flex items-center gap-1.5 z-10 shadow-lg animate-pulse">
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    LIVE
                  </div>
                  <img src={`https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=400&q=80&sig=${idx}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="space-y-1">
                  <p className="text-white text-sm font-bold line-clamp-1">{live.title}</p>
                  <p className="text-white/40 text-[10px] font-mono tracking-wider">@{live.sellerName}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 w-full -mt-10 relative z-30">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-4 p-7 glass-card group hover:bg-white/15 transition-all">
            <div className="w-14 h-14 bg-sky-500/20 rounded-2xl flex items-center justify-center text-sky-400 border border-sky-400/20 group-hover:scale-110 transition-transform">
              <Truck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Livraison Rapide</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Partout en Afrique</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-7 glass-card group hover:bg-white/15 transition-all">
            <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 border border-emerald-400/20 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Paiements Sécurisés</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Cartes & Mobile Money</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-7 glass-card group hover:bg-white/15 transition-all">
            <div className="w-14 h-14 bg-amber-500/20 rounded-2xl flex items-center justify-center text-amber-400 border border-amber-400/20 group-hover:scale-110 transition-transform">
              <Zap className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Produits Numériques</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Accès instantané</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-7 glass-card group hover:bg-white/15 transition-all">
            <div className="w-14 h-14 bg-rose-500/20 rounded-2xl flex items-center justify-center text-rose-400 border border-rose-400/20 group-hover:scale-110 transition-transform">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Support Local</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Aidez nos artisans</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex justify-between items-end mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-1 bg-primary-600 rounded-full" />
              <span className="text-primary-600 text-xs font-bold uppercase tracking-widest">Collections Exclusives</span>
            </div>
            <h2 className="text-5xl text-white font-black tracking-tight">Les pépites du moment</h2>
          </div>
          <Link to="/marketplace" className="px-6 py-2.5 glass border border-white/10 rounded-xl text-white/70 font-bold hover:text-white hover:bg-white/10 transition-all text-sm">
            Voir tout le marché
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product as Product} />
          ))}
        </div>
      </section>

      {/* Live Section Preview */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-white/[0.02] -skew-y-3 origin-left" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 text-red-500 mb-8 font-black tracking-widest uppercase text-sm">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-ping" />
                Live Shopping
              </div>
              <h2 className="text-6xl text-white mb-8 font-black leading-[0.95] tracking-tighter">
                VIVEZ <br />
                <span className="italic text-white/20">L’EXPÉRIENCE </span> <br />
                <span className="text-primary-600">EN DIRECT.</span>
              </h2>
              <p className="text-white/40 text-xl mb-12 leading-relaxed max-w-lg font-light">
                Connectez-vous directement avec les vendeurs. Posez vos questions, voyez les produits en direct et bénéficiez de remises exclusives pendant les sessions live.
              </p>
              <Link to="/lives" className="inline-flex items-center gap-3 px-12 py-5 bg-white text-[#0f172a] rounded-2xl font-black hover:bg-primary-600 hover:text-white transition-all shadow-2xl shadow-white/10 group">
                Rejoindre les lives
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            
            <div className="relative">
              <div className="absolute -inset-20 bg-primary-600/30 blur-[150px] opacity-50 rounded-full" />
              <div className="grid grid-cols-2 gap-6 relative">
                <div className="space-y-6 pt-16">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&q=80" 
                    className="w-full aspect-[3/4] object-cover rounded-[2.5rem] shadow-2xl border border-white/10" 
                  />
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    src="https://images.unsplash.com/photo-1549497538-301288c966df?w=400&q=80" 
                    className="w-full aspect-[3/4] object-cover rounded-[2.5rem] shadow-2xl border border-white/10" 
                  />
                </div>
                <div className="space-y-6">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80" 
                    className="w-full aspect-[3/4] object-cover rounded-[2.5rem] shadow-2xl border border-white/10" 
                  />
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80" 
                    className="w-full aspect-[3/4] object-cover rounded-[2.5rem] shadow-2xl border border-white/10" 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
