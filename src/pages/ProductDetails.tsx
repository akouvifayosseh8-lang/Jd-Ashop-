import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { doc, getDoc, collection, getDocs, addDoc, query, orderBy, limit } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { Product, Review, UserProfile } from '../types';
import { formatCurrency, formatDate, cn } from '../lib/utils';
import { ShoppingCart, Star, ShieldCheck, Truck, ChevronLeft, Send, MessageSquare, Heart, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

export const ProductDetails = () => {
  const { id } = useParams();
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [showCopiedBadge, setShowCopiedBadge] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchAll = async () => {
      try {
        const productSnap = await getDoc(doc(db, 'products', id));
        if (productSnap.exists()) {
          setProduct({ id: productSnap.id, ...productSnap.data() } as Product);
        }

        const reviewsQuery = query(collection(db, 'products', id, 'reviews'), orderBy('createdAt', 'desc'), limit(10));
        const reviewsSnap = await getDocs(reviewsQuery);
        setReviews(reviewsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Review)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [id]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShowCopiedBadge(true);
      setTimeout(() => setShowCopiedBadge(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const handleAddReview = async (e: any) => {
    e.preventDefault();
    if (!user || !id || !newReview.comment) return;
    try {
      const reviewData: Partial<Review> = {
        productId: id,
        userId: user.uid,
        userName: profile?.displayName || user.displayName || 'Utilisateur',
        userPhoto: user.photoURL || '',
        rating: newReview.rating,
        comment: newReview.comment,
        createdAt: new Date(),
      };
      const docRef = await addDoc(collection(db, 'products', id, 'reviews'), reviewData);
      setReviews([{ id: docRef.id, ...reviewData } as Review, ...reviews]);
      setNewReview({ rating: 5, comment: '' });
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-20 text-center italic">Chargement du produit...</div>;
  if (!product) return <div className="max-w-7xl mx-auto px-4 py-20 text-center text-red-500 font-bold">Produit non trouvé.</div>;

  const isDiscounted = product.isPromoted && product.promotionPrice;

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-3 px-5 py-2.5 glass border border-white/10 rounded-xl text-sm font-bold text-white/50 hover:text-white transition-all mb-12"
      >
        <ChevronLeft className="w-4 h-4" />
        Retour au marché
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* Images Selection */}
        <div className="space-y-8">
          <div className="aspect-square rounded-[3rem] overflow-hidden glass-card border border-white/10 relative group shadow-[0_40px_100px_rgba(0,0,0,0.4)]">
            <img 
              src={product.imageUrls[activeImage] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'} 
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/60 to-transparent pointer-events-none" />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 px-2 no-scrollbar">
            {product.imageUrls.map((url, i) => (
              <button 
                key={i}
                onClick={() => setActiveImage(i)}
                className={cn(
                  "w-24 aspect-square rounded-2xl overflow-hidden glass border-2 transition-all flex-shrink-0 relative group",
                  activeImage === i 
                    ? "border-primary-600 scale-105 shadow-[0_0_20px_rgba(245,158,11,0.2)]" 
                    : "border-white/10 opacity-40 hover:opacity-100"
                )}
              >
                <img src={url} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#0f172a]/20 group-hover:bg-transparent transition-colors" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col h-full">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-1 bg-primary-600 rounded-full" />
              <Link to="/marketplace" className="text-primary-600 text-xs font-black uppercase tracking-[0.3em] hover:text-white transition-colors">
                {product.category}
              </Link>
            </div>
            
            <h1 className="text-6xl text-white font-black tracking-tighter mb-6 leading-[1.1]">{product.name}</h1>
            
            <div className="flex items-center gap-6 text-sm mb-10">
              <div className="flex items-center gap-1.5 glass border border-white/5 px-3 py-1.5 rounded-full">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn("w-3.5 h-3.5", i < 4 ? "fill-primary-600 text-primary-600" : "text-white/10")} />
                ))}
                <span className="font-black ml-1 text-white text-xs">4.8</span>
              </div>
              <span className="text-white/10 text-xl font-thin">|</span>
              <span className="text-white/30 italic font-light tracking-wide">{reviews.length} témoignages clients</span>
            </div>
            
            <div className="flex items-baseline gap-6 mb-10">
              {isDiscounted ? (
                <>
                  <span className="text-5xl font-black text-primary-600 drop-shadow-[0_0_20px_rgba(245,158,11,0.3)]">{formatCurrency(product.promotionPrice!)}</span>
                  <span className="text-2xl text-white/20 line-through font-light italic">{formatCurrency(product.price)}</span>
                </>
              ) : (
                <span className="text-5xl font-black text-white">{formatCurrency(product.price)}</span>
              )}
            </div>

            <p className="text-white/50 leading-relaxed max-w-lg mb-10 text-lg font-light tracking-wide italic">
              {product.description}
            </p>

            <div className="space-y-6 mb-12">
               <div className="flex items-center gap-6 glass border border-white/5 p-2 rounded-[1.5rem] w-fit shadow-xl shadow-black/20">
                 <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="w-12 h-12 flex items-center justify-center font-light text-2xl text-white/40 hover:text-white transition-colors glass border border-white/10 rounded-xl hover:bg-white/5">-</button>
                 <span className="w-12 text-center font-black text-white text-xl">{quantity}</span>
                 <button onClick={() => setQuantity(q => Math.min(product.stock, q+1))} className="w-12 h-12 flex items-center justify-center font-light text-2xl text-white/40 hover:text-white transition-colors glass border border-white/10 rounded-xl hover:bg-white/5">+</button>
               </div>
               <p className="text-xs text-primary-600/60 uppercase tracking-[0.2em] font-black px-2">
                {product.stock > 0 ? `Stock limité: ${product.stock} pièces` : 'Épuisé'}
               </p>
            </div>

            <div className="flex gap-6 relative">
              <Link
                to="/checkout"
                state={{ productId: product.id, quantity }}
                className="flex-grow py-5 bg-white text-[#0f172a] rounded-[2rem] font-black uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-3 hover:bg-primary-600 hover:text-white transition-all shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <ShoppingCart className="w-5 h-5" />
                Commander maintenant
              </Link>
              
              <button 
                onClick={handleShare}
                className="w-[70px] glass border border-white/10 rounded-[2rem] flex items-center justify-center text-white/40 hover:text-primary-600 hover:border-primary-600/20 transition-all active:scale-[0.8] relative group"
                title="Partager"
              >
                <Share2 className="w-6 h-6" />
                <AnimatePresence>
                  {showCopiedBadge && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: -40 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute left-1/2 -translate-x-1/2 py-2 px-4 bg-primary-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full whitespace-nowrap shadow-xl shadow-primary-600/20"
                    >
                      Lien copié !
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>

              <button className="w-[70px] glass border border-white/10 rounded-[2rem] flex items-center justify-center text-white/40 hover:text-rose-500 hover:border-rose-500/20 transition-all active:scale-[0.8]">
                <Heart className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="mt-auto grid grid-cols-2 gap-6 pt-10 border-t border-white/5">
            <div className="p-5 glass-card border border-white/5 flex items-center gap-4 bg-primary-600/5 group hover:bg-primary-600/10 transition-all">
              <div className="w-12 h-12 glass border border-primary-600/20 rounded-2xl shadow-sm flex items-center justify-center text-primary-600 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] leading-relaxed">Transactions<br /><span className="text-white/60">100% Sécurisées</span></p>
            </div>
            <div className="p-5 glass-card border border-white/5 flex items-center gap-4 bg-white/5 group hover:bg-white/[0.08] transition-all">
              <div className="w-12 h-12 glass border border-white/10 rounded-2xl shadow-sm flex items-center justify-center text-white/30 group-hover:scale-110 transition-transform">
                <Truck className="w-6 h-6" />
              </div>
              <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] leading-relaxed">Livraison<br /><span className="text-white/60">Express d'Afrique</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews and More */}
      <div className="mt-40 grid grid-cols-1 lg:grid-cols-3 gap-24">
        <div className="lg:col-span-2 space-y-16">
          <section>
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-1 bg-white/10 rounded-full" />
              <h2 className="text-4xl font-black text-white tracking-tighter flex items-center gap-4">
                <MessageSquare className="w-8 h-8 text-primary-600" />
                Avis Clients
              </h2>
            </div>
            
            {user && (
              <form onSubmit={handleAddReview} className="mb-16 p-10 glass-card border border-white/10 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/5 blur-[80px] pointer-events-none" />
                <h4 className="text-xl font-black text-white mb-6 tracking-tight">Racontez votre expérience</h4>
                <div className="flex gap-2 mb-8">
                  {[1,2,3,4,5].map(r => (
                    <button 
                      key={r} 
                      type="button" 
                      onClick={() => setNewReview({ ...newReview, rating: r })}
                      className="p-1 hover:scale-125 transition-transform"
                    >
                      <Star className={cn("w-7 h-7 transition-all", r <= newReview.rating ? "fill-primary-600 text-primary-600 drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" : "text-white/10")} />
                    </button>
                  ))}
                </div>
                <textarea 
                  value={newReview.comment}
                  onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                  placeholder="Qu'avez-vous pensé de ce trésor ?"
                  className="glass-input w-full min-h-[120px] mb-8"
                />
                <button 
                  type="submit"
                  disabled={!newReview.comment}
                  className="px-10 py-4 bg-white text-[#0f172a] rounded-2xl font-black uppercase tracking-[0.2em] text-xs flex items-center gap-3 hover:bg-primary-600 hover:text-white transition-all disabled:opacity-30 active:scale-95"
                >
                  Publier l'avis
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}

            <div className="space-y-8">
              {reviews.map((review) => (
                <div key={review.id} className="p-8 glass-card border border-white/5 hover:bg-white/[0.04] transition-all group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img src={review.userPhoto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${review.userId}`} className="w-12 h-12 rounded-2xl border border-white/10 shadow-lg object-cover" />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-[#0f172a] shadow-sm" />
                      </div>
                      <div>
                        <p className="text-md font-black text-white">{review.userName}</p>
                        <p className="text-[10px] text-white/20 font-mono tracking-widest uppercase mt-1">{formatDate(review.createdAt)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 glass border border-white/5 px-2 py-1 rounded-full">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={cn("w-2.5 h-2.5", i < review.rating ? "fill-primary-600 text-primary-600" : "text-white/10")} />
                      ))}
                    </div>
                  </div>
                  <p className="text-white/50 text-md italic font-light leading-relaxed px-2 border-l-2 border-primary-600/20">"{review.comment}"</p>
                </div>
              ))}
              {reviews.length === 0 && <p className="text-white/20 italic text-center py-20 px-8 glass-card border border-white/5 border-dashed">Aucun avis pour le moment. Soyez le premier à partager votre expérience !</p>}
            </div>
          </section>
        </div>

        <aside className="space-y-12">
          <div className="p-10 glass-card bg-primary-600/10 border border-primary-600/20 relative overflow-hidden group !rounded-[3rem]">
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary-600/20 blur-[80px] pointer-events-none" />
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary-600 mb-8 px-2 block">L'Artisan derrière</h4>
            <div className="flex items-center gap-6 mb-10">
              <div className="w-20 h-20 glass border border-white/20 rounded-[2rem] flex items-center justify-center text-4xl overflow-hidden capitalize text-white font-black shadow-2xl relative group">
                {product.sellerName?.[0] || 'V'}
                <div className="absolute inset-0 bg-primary-600 opacity-0 group-hover:opacity-20 transition-opacity" />
              </div>
              <div>
                <p className="font-black text-2xl text-white tracking-tighter leading-tight">{product.sellerName || 'Vendeur Certifié'}</p>
                <div className="mt-2 px-3 py-1 bg-primary-600 text-[9px] font-black rounded-lg uppercase tracking-[0.2em] inline-block shadow-lg shadow-primary-600/30">Alpha Seller</div>
              </div>
            </div>
            <p className="text-md text-white/50 mb-10 italic font-light leading-relaxed">
              "Fier représentant du savoir-faire local. Chaque produit raconte une histoire de passion et d'héritage africain."
            </p>
            <button className="w-full py-5 bg-white text-[#0f172a] rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-primary-600 hover:text-white transition-all shadow-xl active:scale-95">
              Échanger avec l'artisan
            </button>
          </div>

          <div className="p-10 glass-card border border-white/5 !rounded-[3rem]">
             <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/30 mb-6 px-2 block">Partagez ce trésor</h4>
             <div className="flex flex-wrap gap-4">
                {['FB', 'TW', 'IG', 'WA'].map(social => (
                  <button key={social} className="w-12 h-12 glass border border-white/10 rounded-2xl flex items-center justify-center text-[10px] font-black text-white hover:bg-primary-600 hover:border-primary-600 transition-all">
                    {social}
                  </button>
                ))}
                <button 
                  onClick={handleShare}
                  className="px-6 h-12 glass border border-white/10 rounded-2xl flex items-center gap-2 text-[10px] font-black text-white hover:bg-primary-600 hover:border-primary-600 transition-all uppercase tracking-widest"
                >
                  <Share2 className="w-4 h-4" />
                  Copier le lien
                </button>
             </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
