'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Eye, ShoppingCart } from 'lucide-react';
import { Product } from '@/data/products';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const { isInWishlist, toggleWishlist, addToCart, openQuickView } = useApp();

  const isLiked = isInWishlist(product.id);
  const discountPercent = Math.round(((product.originalPrice - product.discountPrice) / product.originalPrice) * 100);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Default to first size (Unstitched or S)
    const defaultSize = product.sizes[0] || 'Unstitched';
    addToCart(product, defaultSize, 1);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes[0] || 'Unstitched';
    addToCart(product, defaultSize, 1);
    router.push('/cart');
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      
      {/* Product Image & Badges Container */}
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute top-3 right-3 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-sm shadow-md text-slate-500 hover:text-rose-500 hover:scale-110 active:scale-95 transition-all duration-200"
          aria-label="Add to Wishlist"
        >
          <Heart className={`h-5 w-5 ${isLiked ? 'fill-rose-500 stroke-rose-500' : 'stroke-slate-600'}`} />
        </button>

        {/* Promo / Category Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isNew && (
            <span className="bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white rounded-md shadow-sm">
              New
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-rose-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white rounded-md shadow-sm">
              -{discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Hover Quick Actions Overlay */}
        <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => openQuickView(product)}
            className="p-3 bg-white hover:bg-primary hover:text-white rounded-full text-slate-700 shadow-lg scale-90 group-hover:scale-100 transition-all duration-300"
            title="Quick View"
          >
            <Eye className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-4">
        {/* Category */}
        <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1">
          {product.category}
        </p>

        {/* Product Title */}
        <h3 className="font-serif text-lg font-bold text-slate-800 line-clamp-1 mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Description Snippet */}
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
          {product.description}
        </p>

        {/* Stock Status Indicator */}
        <div className="mb-3">
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
            product.stockStatus === 'In Stock' 
              ? 'bg-emerald-50 text-emerald-700' 
              : product.stockStatus === 'Low Stock'
              ? 'bg-amber-50 text-amber-700'
              : 'bg-rose-50 text-rose-700'
          }`}>
            • {product.stockStatus}
          </span>
        </div>

        {/* Pricing Panel */}
        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
          <div className="flex flex-col">
            {product.originalPrice > product.discountPrice && (
              <span className="text-xs text-slate-400 line-through">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-lg font-extrabold text-primary">
              Rs. {product.discountPrice.toLocaleString()}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 bg-primary/10 hover:bg-primary text-primary hover:text-white p-2 rounded-xl text-xs font-bold transition-all duration-200"
            title="Add to Cart"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add</span>
          </button>
        </div>

        {/* Buy Now CTA */}
        <button
          onClick={handleBuyNow}
          className="mt-3 w-full bg-slate-900 hover:bg-primary text-white text-xs font-bold py-2 rounded-xl transition-all duration-200 shadow-sm"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
