'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, Heart, ShoppingCart, Check, Plus, Minus } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';

export default function QuickViewModal() {
  const router = useRouter();
  const { quickViewProduct, closeQuickView, addToCart, isInWishlist, toggleWishlist } = useApp();
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');

  // Reset states when product changes
  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[0] || 'Unstitched');
      setQuantity(1);
      setActiveImage(quickViewProduct.image);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isLiked = isInWishlist(product.id);
  const discountPercent = Math.round(((product.originalPrice - product.discountPrice) / product.originalPrice) * 100);

  const incrementQty = () => setQuantity((prev) => prev + 1);
  const decrementQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
    closeQuickView();
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, quantity);
    closeQuickView();
    router.push('/cart');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-10 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Gallery / Image Panel */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-100 bg-slate-50/50">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white shadow-sm">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-rose-500 px-3 py-1 text-xs font-bold text-white rounded-lg uppercase tracking-wider">
                {discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Thumbnails Gallery */}
          <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
            {product.gallery.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`relative h-16 w-16 shrink-0 rounded-lg overflow-hidden border-2 bg-white ${
                  activeImage === img ? 'border-primary shadow-md' : 'border-transparent hover:border-slate-300'
                } transition-all`}
              >
                <Image
                  src={img}
                  alt={`${product.name} gallery image ${idx}`}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details Panel */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between max-h-[60vh] md:max-h-none">
          <div>
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">
              {product.category}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-800 mt-1 mb-3">
              {product.name}
            </h2>

            {/* Price Row */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-2xl font-black text-primary">
                Rs. {product.discountPrice.toLocaleString()}
              </span>
              {product.originalPrice > product.discountPrice && (
                <span className="text-sm text-slate-400 line-through">
                  Rs. {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* Stock status */}
            <div className="mb-4">
              <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full ${
                product.stockStatus === 'In Stock' 
                  ? 'bg-emerald-50 text-emerald-700' 
                  : product.stockStatus === 'Low Stock'
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-rose-50 text-rose-700'
              }`}>
                <span className="h-1.5 w-1.5 rounded-full bg-current"></span>
                {product.stockStatus}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              {product.description}
            </p>

            {/* Fabric details */}
            <div className="bg-accent/40 rounded-2xl p-4 mb-4 border border-accent/60">
              <h4 className="text-xs font-bold uppercase tracking-wide text-primary mb-2">Fabric Details</h4>
              <ul className="text-xs text-slate-600 space-y-1.5">
                {product.details.map((detail, index) => (
                  <li key={index} className="flex items-start gap-1.5">
                    <Check className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sizes Selection */}
            {product.sizes.length > 0 && (
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  Select Size
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-xs font-bold rounded-xl border-2 transition-all ${
                        selectedSize === size
                          ? 'border-primary bg-primary text-white shadow-sm'
                          : 'border-slate-200 hover:border-slate-400 bg-white text-slate-700'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                Quantity
              </span>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden">
                  <button
                    onClick={decrementQty}
                    className="p-2 hover:bg-slate-100 text-slate-600 transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-bold text-slate-800">
                    {quantity}
                  </span>
                  <button
                    onClick={incrementQty}
                    className="p-2 hover:bg-slate-100 text-slate-600 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-2xl flex items-center justify-center gap-2 transition-all duration-200 shadow-md shadow-primary/20"
            >
              <ShoppingCart className="h-5 w-5" />
              <span>Add to Cart</span>
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-2xl transition-all duration-200"
            >
              Buy Now
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              className={`p-3 rounded-2xl border transition-all ${
                isLiked
                  ? 'border-rose-200 bg-rose-50 text-rose-500'
                  : 'border-slate-200 hover:border-slate-300 text-slate-500 hover:text-slate-700 bg-white'
              }`}
              aria-label="Wishlist"
            >
              <Heart className={`h-5 w-5 ${isLiked ? 'fill-rose-500 stroke-rose-500' : ''}`} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
