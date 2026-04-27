import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Star, Heart, Share2, Tag } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className }) => {
  const isDiscounted = product.isPromoted && product.promotionPrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("group glass-card overflow-hidden h-full flex flex-col transition-all hover:scale-[1.02] hover:shadow-primary-600/10", className)}
    >
      <Link to={`/product/${product.id}`} className="relative block aspect-[4/5] overflow-hidden">
        <img
          src={product.imageUrls[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=60'}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {product.type === 'digital' && (
          <div className="absolute top-3 left-3 px-2 py-1 bg-sky-500/80 backdrop-blur-md text-white text-[10px] font-bold rounded-lg flex items-center gap-1 shadow-lg">
            <Tag className="w-3 h-3" />
            NUMÉRIQUE
          </div>
        )}
        {isDiscounted && (
          <div className="absolute top-3 right-3 px-2 py-1 bg-primary-600 shadow-lg shadow-primary-600/20 text-white text-[10px] font-bold rounded-lg">
            PROMO
          </div>
        )}
        <button className="absolute bottom-3 right-3 p-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-primary-600 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
          <Heart className="w-4 h-4" />
        </button>
      </Link>

      <div className="p-4 flex-grow flex flex-col">
        <div className="flex items-center gap-1 mb-2">
          {[1, 2, 3, 4].map((i) => (
            <Star key={i} className="w-3 h-3 fill-primary-600 text-primary-600" />
          ))}
          <Star className="w-3 h-3 text-white/20" />
          <span className="text-[10px] text-white/40 ml-1">(12)</span>
        </div>
        
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="text-sm font-sans font-semibold text-white line-clamp-1 mb-1 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-secondary-400 font-mono line-clamp-1 mb-4 opacity-70">
          📍 {product.sellerName || 'Vendeur Local'}
        </p>

        <div className="mt-auto flex items-center justify-between pt-2 border-t border-white/5">
          <div className="flex flex-col">
            {isDiscounted ? (
              <>
                <span className="text-[10px] text-white/30 line-through">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-lg font-bold text-primary-600">
                  {formatCurrency(product.promotionPrice!)}
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-white">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>
          
          <button className="p-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all hover:shadow-lg hover:shadow-primary-600/20 active:scale-95">
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
