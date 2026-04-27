import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { LiveStream } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Eye, User, Share2, Heart, MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export const LiveFeed = () => {
  const [lives, setLives] = useState<LiveStream[]>([]);
  const [activeLiveIdx, setActiveLiveIdx] = useState(0);

  useEffect(() => {
    const q = query(collection(db, 'lives'), where('status', '==', 'live'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LiveStream));
      setLives(data);
    });
    return () => unsubscribe();
  }, []);

  // Mock some lives if none exists for demo
  const displayLives = lives.length > 0 ? lives : [
    { id: 'm1', sellerName: 'Aminata.Bijoux', title: 'Nouvelle collection Or 18k! ✨', tiktokUrl: 'https://player.vimeo.com/video/510888127?autoplay=1&loop=1&muted=1' },
    { id: 'm2', sellerName: 'TechAfrique', title: 'Top 5 Gadgets 2024 ⚡', tiktokUrl: 'https://player.vimeo.com/video/336492161?autoplay=1&loop=1&muted=1' },
    { id: 'm3', sellerName: 'Mama.Saveur', title: 'Secret des épices du Togo 🌶️', tiktokUrl: 'https://player.vimeo.com/video/259411563?autoplay=1&loop=1&muted=1' },
  ] as any[];

  return (
    <div className="h-[calc(100vh-64px)] bg-black flex items-center justify-center overflow-hidden">
      <div className="relative h-full aspect-[9/16] max-w-full bg-neutral-900 shadow-2xl md:rounded-3xl overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={displayLives[activeLiveIdx]?.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="absolute inset-0"
          >
            {/* Mock TikTok Player */}
            <iframe 
              src={displayLives[activeLiveIdx]?.tiktokUrl}
              className="w-full h-full border-none pointer-events-none"
              allow="autoplay; fullscreen"
              title="Live Stream"
            />

            {/* UI Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />
            
            <div className="absolute top-6 left-6 right-6 flex justify-between items-start pointer-events-auto">
              <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md p-1 pr-4 rounded-full border border-white/10">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${displayLives[activeLiveIdx]?.sellerName}`} className="w-8 h-8 rounded-full border border-white/20" />
                <div>
                  <p className="text-white text-xs font-bold leading-none mb-1">{displayLives[activeLiveIdx]?.sellerName}</p>
                  <p className="text-primary-400 text-[8px] font-bold uppercase tracking-widest">En Direct</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-red-600 text-white rounded-lg text-[10px] font-bold">
                <Eye className="w-3 h-3" />
                1.2k
              </div>
            </div>

            <div className="absolute right-6 bottom-32 flex flex-col gap-6 pointer-events-auto">
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-primary-600 transition-all backdrop-blur-md">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <span className="text-white text-[10px] font-bold uppercase tracking-widest leading-none">12.5k</span>
              </button>
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-primary-600 transition-all backdrop-blur-md">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <span className="text-white text-[10px] font-bold uppercase tracking-widest leading-none">428</span>
              </button>
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-primary-600 transition-all backdrop-blur-md">
                  <Share2 className="w-6 h-6 text-white" />
                </div>
                <span className="text-white text-[10px] font-bold uppercase tracking-widest leading-none">Partager</span>
              </button>
            </div>

            <div className="absolute left-6 bottom-10 right-28 pointer-events-auto">
              <h3 className="text-white font-bold text-lg mb-4 line-clamp-2">
                {displayLives[activeLiveIdx]?.title}
              </h3>
              <div className="flex items-center gap-3 p-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10">
                <img src="https://images.unsplash.com/photo-1544441893-675973e31985?w=200&q=80" className="w-12 h-12 rounded-xl object-cover" />
                <div className="flex-grow">
                  <p className="text-white text-xs font-bold truncate mb-1">Panier d’Osier Artisanal</p>
                  <p className="text-primary-400 text-xs font-bold">12 500 XOF</p>
                </div>
                <button className="p-2 bg-primary-600 text-white rounded-lg shadow-lg">
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons for Demo */}
        <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between p-4 opacity-0 hover:opacity-100 transition-opacity">
          <button 
            onClick={() => setActiveLiveIdx(prev => (prev > 0 ? prev - 1 : displayLives.length - 1))}
            className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white"
          >
            ←
          </button>
          <button 
             onClick={() => setActiveLiveIdx(prev => (prev < displayLives.length - 1 ? prev + 1 : 0))}
             className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
};
