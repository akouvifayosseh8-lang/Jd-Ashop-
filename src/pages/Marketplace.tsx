import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { Search, Filter, SlidersHorizontal, ArrowUpDown, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

export const Marketplace = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(20));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => 
    (category === 'all' || p.category === category) &&
    (p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-1 bg-primary-600 rounded-full" />
            <span className="text-primary-600 text-sm font-bold uppercase tracking-widest">Marché Global</span>
          </div>
          <h1 className="text-6xl text-white font-black tracking-tighter">Marketplace</h1>
          <p className="text-white/40 italic font-light text-lg">Trouvez les meilleurs produits de la Jeunesse d’Afrique.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <div className="relative flex-grow md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input 
              type="text" 
              placeholder="Rechercher un produit, artisan..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="glass-input pl-11 w-full"
            />
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 glass border border-white/10 rounded-xl text-sm font-bold text-white/70 hover:text-white transition-all">
            <Filter className="w-4 h-4" />
            Filtres
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 glass border border-white/10 rounded-xl text-sm font-bold text-white/70 hover:text-white transition-all">
            <ArrowUpDown className="w-4 h-4" />
            Trier
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Filters Sidebar */}
        <aside className="hidden lg:block space-y-10">
          <div className="glass-card p-8 border border-white/5">
            <h3 className="text-white font-black uppercase text-xs tracking-[0.2em] mb-6 flex items-center gap-3">
              <SlidersHorizontal className="w-4 h-4 text-primary-600" />
              Catégories
            </h3>
            <div className="space-y-1.5">
              {['all', 'Artisanat', 'Mode', 'Technologie', 'Numérique', 'Alimentation'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm capitalize transition-all ${category === cat ? 'bg-primary-600 text-white font-bold shadow-lg shadow-primary-600/20' : 'text-white/50 hover:text-white hover:bg-white/5'}`}
                >
                  {cat === 'all' ? 'Tout voir' : cat}
                </button>
              ))}
            </div>

            <div className="mt-10">
              <h3 className="text-white font-black uppercase text-xs tracking-[0.2em] mb-6">Tranche de Prix</h3>
              <input type="range" className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-primary-600" />
              <div className="flex justify-between text-[10px] text-white/30 mt-3 font-mono">
                <span>0 XOF</span>
                <span>1M+ XOF</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 bg-primary-600/10 border border-primary-600/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary-600/20 blur-[60px] group-hover:scale-150 transition-transform" />
            <h4 className="text-white font-black text-xl mb-3 leading-tight">Besoin d'un <br /> conseil ?</h4>
            <p className="text-sm text-white/50 mb-6 leading-relaxed">Nos experts vous aident à choisir les meilleurs produits locaux.</p>
            <button className="w-full py-3 bg-white text-[#0f172a] rounded-xl text-xs font-black uppercase tracking-widest hover:bg-primary-600 hover:text-white transition-all shadow-xl">Contactez-nous</button>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="glass-card aspect-[4/6] animate-pulse bg-white/5" />
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-white/20">
              <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-10 h-10 opacity-50" />
              </div>
              <p className="text-xl font-light italic">Aucun trésor trouvé pour cette recherche.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
