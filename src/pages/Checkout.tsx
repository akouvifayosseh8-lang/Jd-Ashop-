import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { doc, getDoc, addDoc, collection, updateDoc, increment } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { Product, PaymentMethod, Order } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { ShieldCheck, Smartphone, CreditCard, ChevronRight, Loader2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

export const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const { productId, quantity } = location.state || {};
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [paymentStep, setPaymentStep] = useState<'info' | 'processing' | 'success'>('info');
  const [phone, setPhone] = useState(profile?.moovMoneyNumber || profile?.tmoneyNumber || '');

  useEffect(() => {
    if (!productId) {
      navigate('/marketplace');
      return;
    }

    const fetchProduct = async () => {
      const snap = await getDoc(doc(db, 'products', productId));
      if (snap.exists()) {
        setProduct({ id: snap.id, ...snap.data() } as Product);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [productId]);

  const handlePayment = async () => {
    if (!user || !product) return;
    
    setPaymentStep('processing');
    
    // Simulate payment delay
    await new Promise(r => setTimeout(r, 3000));

    try {
      const orderData: Partial<Order> = {
        buyerId: user.uid,
        sellerId: product.sellerId,
        items: [{
          productId: product.id,
          name: product.name,
          quantity: quantity,
          priceAtPurchase: product.isPromoted ? product.promotionPrice! : product.price
        }],
        totalAmount: (product.isPromoted ? product.promotionPrice! : product.price) * quantity,
        status: 'paid',
        paymentMethod: paymentMethod,
        paymentDetails: { phone: paymentMethod !== 'card' ? phone : '**** **** **** 1234' },
        createdAt: new Date()
      };

      await addDoc(collection(db, 'orders'), orderData);
      
      // Update inventory (Transaction not really needed here for demo, just updateDoc)
      await updateDoc(doc(db, 'products', product.id), {
        stock: increment(-quantity)
      });

      setPaymentStep('success');
    } catch (err) {
      console.error(err);
      setPaymentStep('info');
      alert("Erreur lors du paiement. Veuillez réessayer.");
    }
  };

  if (loading) return <div className="p-20 text-center italic">Initialisation du paiement...</div>;
  if (!product) return null;

  const total = (product.isPromoted ? product.promotionPrice! : product.price) * quantity;

  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <AnimatePresence mode="wait">
        {paymentStep === 'info' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16"
          >
            {/* Left: Summary */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl mb-4">Finaliser la commande</h1>
                <p className="text-neutral-500">Business Jeunesse d’Afrique • Checkout Sécurisé</p>
              </div>

              <div className="clay-card p-8 bg-white space-y-6">
                <div className="flex gap-4 items-center">
                  <img src={product.imageUrls[0]} className="w-20 h-20 rounded-2xl object-cover" />
                  <div className="flex-grow">
                    <h3 className="font-bold text-lg">{product.name}</h3>
                    <p className="text-xs text-neutral-400">Quantité: {quantity} • Vendu par {product.sellerName || 'Artisan local'}</p>
                  </div>
                  <p className="font-bold">{formatCurrency(total)}</p>
                </div>
                
                <div className="pt-6 border-t border-neutral-50 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500">Sous-total</span>
                    <span className="font-medium">{formatCurrency(total)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500">Frais de service (2%)</span>
                    <span className="font-medium">{formatCurrency(total * 0.02)}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold pt-4 border-t border-neutral-50 text-primary-900 font-display italic">
                    <span>Total</span>
                    <span>{formatCurrency(total * 1.02)}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-neutral-900 rounded-[2rem] text-white flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-primary-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Garantie Jd’Ashop</h4>
                  <p className="text-[10px] text-neutral-400 italic">Nous retenons le paiement jusqu'à ce que vous receviez votre produit.</p>
                </div>
              </div>
            </div>

            {/* Right: Payment Selection */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl mb-6">Mode de paiement</h2>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { id: 'card', name: 'Carte Bancaire', icon: CreditCard, color: 'bg-blue-100 text-blue-600' },
                    { id: 'moov', name: 'Moov Money', icon: Smartphone, color: 'bg-green-100 text-green-600' },
                    { id: 'tmoney', name: 'T-Money', icon: Smartphone, color: 'bg-orange-100 text-orange-600' },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                      className={cn(
                        "p-6 rounded-2xl border-2 flex items-center gap-4 transition-all text-left",
                        paymentMethod === method.id ? "border-primary-600 bg-primary-50 ring-4 ring-primary-100" : "border-neutral-100 bg-white hover:border-neutral-200"
                      )}
                    >
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", method.color)}>
                        <method.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-grow">
                        <p className="font-bold">{method.name}</p>
                        <p className="text-xs text-neutral-400">Paiement instantané et sécurisé</p>
                      </div>
                      <div className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all", paymentMethod === method.id ? "border-primary-600 bg-primary-600" : "border-neutral-200")}>
                        {paymentMethod === method.id && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {paymentMethod !== 'card' && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="space-y-3 overflow-hidden">
                  <label className="text-xs font-bold text-neutral-400 uppercase px-1">Numéro de téléphone mobile money</label>
                  <input 
                    type="tel" 
                    placeholder="99 00 00 00" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-4 bg-white border border-neutral-200 rounded-xl outline-none focus:ring-2 focus:ring-primary-600 font-bold tracking-widest text-lg"
                  />
                  <p className="text-[10px] text-neutral-500 italic">Vous recevrez un message de confirmation sur votre téléphone.</p>
                </motion.div>
              )}

              <button 
                onClick={handlePayment}
                className="w-full py-5 bg-neutral-900 text-white rounded-2xl font-bold text-lg hover:bg-black transition-all shadow-xl flex items-center justify-center gap-3"
              >
                Confirmer et Payer
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {paymentStep === 'processing' && (
          <motion.div 
            key="processing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="relative mb-8">
              <Loader2 className="w-24 h-24 text-primary-600 animate-spin" />
              {paymentMethod !== 'card' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Smartphone className="w-8 h-8 text-primary-900" />
                </div>
              )}
            </div>
            <h2 className="text-3xl mb-4 font-display">Traitement sécurisé...</h2>
            {paymentMethod !== 'card' ? (
              <p className="text-neutral-500 max-w-sm italic">
                Veuillez valider la transaction sur votre téléphone en saisissant votre code PIN secret.
              </p>
            ) : (
              <p className="text-neutral-500">Vérification de votre carte bancaire auprès de la banque...</p>
            )}
          </motion.div>
        )}

        {paymentStep === 'success' && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-8 shadow-inner">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h1 className="text-5xl mb-6 font-display italic">Paiement réussi !</h1>
            <p className="text-lg text-neutral-600 max-w-md mb-12 leading-relaxed">
              Félicitations ! Votre commande a été transmise à {product.sellerName || 'l\'artisan'}. Vous recevrez une notification dès que le colis sera en route.
            </p>
            <div className="flex gap-4">
              <button onClick={() => navigate('/marketplace')} className="px-8 py-3 p-4 bg-neutral-900 text-white rounded-xl font-bold hover:shadow-lg transition-all">Continuer mes achats</button>
              <button onClick={() => navigate('/dashboard')} className="px-8 py-3 p-4 bg-white border border-neutral-200 text-neutral-900 rounded-xl font-bold hover:bg-neutral-50 transition-all">Suivre la commande</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
