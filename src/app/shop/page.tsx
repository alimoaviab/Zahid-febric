'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import QuickViewModal from '@/components/QuickViewModal';
import { useApp } from '@/context/AppContext';
import { CATEGORIES } from '@/data/products';
import { Search, SlidersHorizontal, RefreshCw, ArchiveX } from 'lucide-react';

export default function Shop() {
  const {
    filteredProducts,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
    resetFilters,
  } = useApp();

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    setPriceRange([0, value]);
  };

  const activeFiltersCount = 
    (selectedCategory !== 'All' ? 1 : 0) + 
    (searchQuery !== '' ? 1 : 0) + 
    (priceRange[1] !== 15000 ? 1 : 0) +
    (sortBy !== 'default' ? 1 : 0);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      {/* Hero Banner Section */}
      <section className="bg-primary text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent)]"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Zahid Fabric Catalog
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 uppercase tracking-widest font-semibold max-w-md mx-auto">
            Browse our complete unstitched & ready-to-wear boutique suits
          </p>
        </div>
      </section>

      {/* Main Catalog Section */}
      <main className="flex-1 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Filters - Desktop */}
          <aside className="lg:col-span-1 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm h-fit space-y-6 sticky top-28">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <span className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wider">
                <SlidersHorizontal className="h-4 w-4 text-primary" />
                <span>Filters</span>
              </span>
              {activeFiltersCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="text-xs font-bold text-rose-500 hover:text-rose-600 flex items-center gap-1 transition-colors"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            {/* Search Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Search Product
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Lawn, Cotton, Stitched..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-50/50"
                />
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                Categories
              </label>
              <div className="flex flex-col space-y-1.5 max-h-60 overflow-y-auto pr-1">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`text-left px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      selectedCategory === category
                        ? 'bg-accent text-primary'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Max Price
                </label>
                <span className="text-xs font-extrabold text-primary">
                  Rs. {priceRange[1].toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="15000"
                step="500"
                value={priceRange[1]}
                onChange={handlePriceChange}
                className="w-full accent-primary bg-slate-100 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>Rs. 0</span>
                <span>Rs. 15,000</span>
              </div>
            </div>

            {/* Sort Dropdown inside sidebar on desktop */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full p-2.5 text-xs font-bold rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-50/50 text-slate-700"
              >
                <option value="default">Featured / Default</option>
                <option value="newest">Newest Products</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </aside>

          {/* Catalog Content Area */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Header controls (showing item count and active filter summary) */}
            <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-800">
                  Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
                </p>
                {activeFiltersCount > 0 && (
                  <div className="flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Active:</span>
                    {selectedCategory !== 'All' && (
                      <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                        Cat: {selectedCategory}
                      </span>
                    )}
                    {searchQuery !== '' && (
                      <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                        &ldquo;{searchQuery}&rdquo;
                      </span>
                    )}
                    {priceRange[1] !== 15000 && (
                      <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                        &lt; Rs. {priceRange[1]}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Clear filters trigger for mobile */}
              {activeFiltersCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="sm:hidden text-xs font-bold text-rose-500 hover:underline text-left self-start"
                >
                  Clear All Filters
                </button>
              )}
            </div>

            {/* Product Cards Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              // Empty State
              <div className="bg-white border border-slate-200/80 rounded-3xl p-12 text-center shadow-sm flex flex-col items-center justify-center space-y-4">
                <div className="p-4 bg-rose-50 text-rose-500 rounded-full">
                  <ArchiveX className="h-10 w-10" />
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-800">
                  No Products Found
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 max-w-sm">
                  We couldn&rsquo;t find any items matching your active search filters. Try adjusting your query or price range.
                </p>
                <button
                  onClick={resetFilters}
                  className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-md transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>

        </div>
      </main>

      <Footer />

      {/* Quick View Overlays */}
      <QuickViewModal />
    </div>
  );
}
