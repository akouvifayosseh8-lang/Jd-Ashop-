import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, addDoc, updateDoc, doc, deleteDoc, orderBy } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Product, Order } from '../types';
import { formatCurrency, formatDate, cn } from '../lib/utils';
import { Plus, Package, TrendingUp, Users, Settings, Edit2, Trash2, Video, List, Grid, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Dashboard = () => {
  const { user, profile, loading: authLoading } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || profile?.role !== 'seller') return;

    const fetchData = async () => {
      try {
        const prodQ = query(collection(db, 'products'), where('sellerId', '==', user.uid), orderBy('createdAt', 'desc'));
        const orderQ = query(collection(db, 'orders'), where('sellerId', '==', user.uid), orderBy('createdAt', 'desc'));
        
        const [prodSnap, orderSnap] = await Promise.all([getDocs(prodQ), getDocs(orderQ)]);
        
        setProducts(prodSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
        setOrders(orderSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user, profile]);

  if (authLoading) return <div className="p-20 text-center italic">Authentification...</div>;
  if (!user || profile?.role !== 'seller') {
    return (
      <div className="max-w-xl mx-auto py-20 text-center">
        <h2 className="text-3xl font-display mb-4">Devenez Vendeur sur Jd’Ashop</h2>
        <p className="text-neutral-600 mb-8 leading-relaxed">
          Propulsez votre business Jeunesse d’Afrique en vendant vos produits physiques ou numériques sur notre plateforme.
        </p>
        <button className="px-8 py-3 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg">
          Activer mon compte vendeur
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-1 bg-primary-600 rounded-full" />
            <span className="text-primary-600 text-sm font-bold uppercase tracking-widest">Business Center</span>
          </div>
          <h1 className="text-6xl text-white font-black tracking-tighter">Tableau de bord</h1>
          <p className="text-white/40 italic font-light text-lg">Bonjour {profile.displayName}, suivez l'activité de vos produits.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl font-black uppercase tracking-widest text-xs shadow-lg shadow-primary-600/20 hover:bg-primary-700 transition-all active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Nouveau Produit
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl font-black uppercase tracking-widest text-xs shadow-lg shadow-red-600/20 hover:bg-red-700 transition-all active:scale-95">
            <Video className="w-5 h-5" />
            Lancer un Live
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        <div className="p-8 glass-card border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary-600/10 blur-[50px] group-hover:scale-150 transition-transform" />
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 bg-primary-600/20 rounded-2xl flex items-center justify-center text-primary-600 border border-primary-600/20">
              <TrendingUp className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full border border-emerald-400/20 uppercase tracking-widest">+12%</span>
          </div>
          <p className="text-xs text-white/40 uppercase tracking-[0.2em] font-black mb-1">Chiffre d'affaires</p>
          <h3 className="text-3xl font-black text-white">{formatCurrency(orders.reduce((acc, o) => acc + o.totalAmount, 0))}</h3>
        </div>
        
        <div className="p-8 glass-card border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-sky-600/10 blur-[50px] group-hover:scale-150 transition-transform" />
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 bg-sky-600/20 rounded-2xl flex items-center justify-center text-sky-400 border border-sky-400/20">
              <Package className="w-6 h-6" />
            </div>
          </div>
          <p className="text-xs text-white/40 uppercase tracking-[0.2em] font-black mb-1">Produits actifs</p>
          <h3 className="text-3xl font-black text-white">{products.length}</h3>
        </div>

        <div className="p-8 glass-card border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-600/10 blur-[50px] group-hover:scale-150 transition-transform" />
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 bg-emerald-600/20 rounded-2xl flex items-center justify-center text-emerald-400 border border-emerald-400/20">
              <ShoppingBag className="w-6 h-6" />
            </div>
          </div>
          <p className="text-xs text-white/40 uppercase tracking-[0.2em] font-black mb-1">Commandes</p>
          <h3 className="text-3xl font-black text-white">{orders.filter(o => o.status === 'paid').length}</h3>
        </div>

        <div className="p-8 glass-card border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-600/10 blur-[50px] group-hover:scale-150 transition-transform" />
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 bg-rose-600/20 rounded-2xl flex items-center justify-center text-rose-400 border border-rose-400/20">
              <Video className="w-6 h-6" />
            </div>
          </div>
          <p className="text-xs text-white/40 uppercase tracking-[0.2em] font-black mb-1">Portée Live</p>
          <h3 className="text-3xl font-black text-white">1.2k</h3>
        </div>
      </div>

      {/* Main Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Inventory */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex justify-between items-center px-4">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <Package className="w-8 h-8 text-primary-600" />
              Mes Produits
            </h2>
            <div className="flex items-center gap-2 glass p-1.5 rounded-[1rem]">
              <button className="p-2 bg-white/10 shadow-sm rounded-lg text-white"><List className="w-4 h-4" /></button>
              <button className="p-2 text-white/20 hover:bg-white/5 rounded-lg"><Grid className="w-4 h-4" /></button>
            </div>
          </div>
          
          <div className="glass-card border border-white/5 overflow-hidden !rounded-[2.5rem]">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-white/40 border-b border-white/10">
                <tr>
                  <th className="px-8 py-5">Produit</th>
                  <th className="px-8 py-5">Stock</th>
                  <th className="px-8 py-5">Prix</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-white/[0.03] transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <img src={product.imageUrls[0]} className="w-12 h-12 rounded-2xl object-cover bg-white/10 border border-white/10 shadow-xl" />
                        <div>
                          <p className="text-sm font-black text-white line-clamp-1">{product.name}</p>
                          <p className="text-[10px] text-primary-600 font-black uppercase tracking-widest mt-1">{product.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2.5">
                        <div className={cn("w-2 h-2 rounded-full", product.stock > 10 ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : product.stock > 0 ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" : "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]")} />
                        <span className="text-sm font-medium text-white/70">{product.stock} pcs</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 font-black text-sm text-white">{formatCurrency(product.price)}</td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                        <button className="p-2.5 glass border border-white/10 hover:bg-primary-600 hover:text-white transition-all text-white/40 rounded-xl"><Edit2 className="w-4 h-4" /></button>
                        <button className="p-2.5 glass border border-white/10 hover:bg-rose-500 hover:text-white transition-all text-white/40 rounded-xl"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ventes */}
        <div>
          <h2 className="text-3xl font-black text-white mb-8 flex items-center gap-3 px-4">
             <ShoppingBag className="w-8 h-8 text-primary-600" />
             Ventes
          </h2>
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="p-7 glass-card border border-white/5 hover:bg-white/[0.08] transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[10px] font-black text-white/30 uppercase font-mono tracking-widest">ID {order.id.slice(0,8)}</span>
                  <span className={cn("px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border", 
                    order.status === 'paid' ? "bg-sky-500/10 text-sky-400 border-sky-400/20" : 
                    order.status === 'shipped' ? "bg-amber-500/10 text-amber-400 border-amber-400/20" : 
                    "bg-emerald-500/10 text-emerald-400 border-emerald-400/20"
                  )}>
                    {order.status}
                  </span>
                </div>
                <div className="mb-6">
                  <p className="text-sm font-black text-white mb-1 group-hover:text-primary-600 transition-colors uppercase leading-tight">{order.items[0]?.name}</p>
                  <p className="text-xs text-white/40 italic font-light">{order.items.length} article(s) • <span className="text-white font-black not-italic">{formatCurrency(order.totalAmount)}</span></p>
                </div>
                <div className="flex justify-between items-center pt-5 border-t border-white/5">
                  <p className="text-[10px] text-white/20 font-mono">{formatDate(order.createdAt)}</p>
                  <button className="text-[10px] font-black text-primary-600 tracking-widest uppercase group-hover:translate-x-1 transition-transform">Détails</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/80 backdrop-blur-md p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="glass-card w-full max-w-2xl p-12 overflow-auto max-h-[90vh] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)] !rounded-[3rem]"
            >
              <div className="flex justify-between items-center mb-12">
                <h3 className="text-4xl font-black text-white tracking-tighter">Nouveau Produit</h3>
                <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 glass border border-white/10 flex items-center justify-center rounded-full text-white/40 hover:text-white transition-all text-2xl font-light">×</button>
              </div>
              
              <form className="space-y-10" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 px-2 block">Nom du produit</label>
                    <input type="text" placeholder="ex: Collier Masaï Authentique" className="glass-input w-full py-4 px-6 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 px-2 block">Catégorie</label>
                    <select className="glass-input w-full py-4 px-6 rounded-2xl appearance-none bg-white/5">
                      <option className="bg-[#0f172a]">Mode</option>
                      <option className="bg-[#0f172a]">Artisanat</option>
                      <option className="bg-[#0f172a]">Technologie</option>
                      <option className="bg-[#0f172a]">Numérique</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 px-2 block">Description</label>
                  <textarea placeholder="Décrivez votre trésor..." className="glass-input w-full min-h-[120px] py-4 px-6 rounded-2xl" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 px-2 block">Prix (XOF)</label>
                    <input type="number" placeholder="0" className="glass-input w-full py-4 px-6 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 px-2 block">Stock initial</label>
                    <input type="number" placeholder="10" className="glass-input w-full py-4 px-6 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 px-2 block">Type</label>
                    <div className="flex gap-2 p-1 glass rounded-2xl">
                      <button type="button" className="flex-1 py-3 bg-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-xl">Physique</button>
                      <button type="button" className="flex-1 py-3 hover:bg-white/5 text-white/40 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all">Digital</button>
                    </div>
                  </div>
                </div>

                <button type="submit" className="w-full py-6 bg-primary-600 text-white rounded-[2rem] font-black tracking-[0.2em] uppercase text-sm shadow-[0_20px_50px_rgba(245,158,11,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all mt-6">
                  Publier sur le Marché
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
