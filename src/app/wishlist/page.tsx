'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Trash2, ShoppingCart, HeartOff } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QuickViewModal from '@/components/QuickViewModal';
import { useApp } from '@/context/AppContext';

export default function Wishlist() {
  const { wishlist, toggleWishlist, moveWishlistToCart } = useApp();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 w-full">
        <h1 className="font-serif text-3xl font-extrabold text-slate-800 mb-8 border-b border-slate-200 pb-4 flex items-center gap-2">
          <Heart className="h-8 w-8 text-rose-500 fill-rose-500" />
          <span>My Wishlist</span>
        </h1>

        {wishlist.length === 0 ? (
          // Empty Wishlist State
          <div className="bg-white border border-slate-200/80 rounded-3xl p-16 text-center shadow-sm flex flex-col items-center justify-center space-y-5 animate-in fade-in duration-300">
            <div className="p-4 bg-rose-50 text-rose-400 rounded-full">
              <HeartOff className="h-12 w-12" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-slate-800">
              Your Wishlist is Empty
            </h2>
            <p className="text-sm text-slate-500 max-w-sm">
              Keep track of premium suits and fabrics you love by clicking the heart button on product cards.
            </p>
            <Link
              href="/shop"
              className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3.5 rounded-xl text-sm shadow-md transition-colors"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          // Wishlist Items Grid
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {wishlist.map((product) => {
              const discountPercent = Math.round(((product.originalPrice - product.discountPrice) / product.originalPrice) * 100);
              const defaultSize = product.sizes[0] || 'Unstitched';
              
              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col h-full"
                >
                  {/* Image wrapper */}
                  <div className="relative aspect-square overflow-hidden bg-slate-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />

                    {/* Delete button */}
                    <button
                      onClick={() => toggleWishlist(product)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-md text-slate-400 hover:text-rose-500 hover:scale-110 active:scale-95 transition-all"
                      title="Remove from Wishlist"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>

                    {discountPercent > 0 && (
                      <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                        -{discountPercent}% OFF
                      </span>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                        {product.category}
                      </span>
                      <h3 className="font-serif text-base font-extrabold text-slate-800 mt-1 mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-base font-black text-primary">
                          Rs. {product.discountPrice.toLocaleString()}
                        </span>
                        {product.originalPrice > product.discountPrice && (
                          <span className="text-xs text-slate-400 line-through">
                            Rs. {product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action button */}
                    <button
                      onClick={() => moveWishlistToCart(product, defaultSize)}
                      className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all duration-200"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      <span>Move to Cart</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
      <QuickViewModal />
    </div>
  );
}
