'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Compass, Eye, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function About() {
  const stats = [
    { label: 'Years of Trust', value: '25+' },
    { label: 'Stitched Designs', value: '1,200+' },
    { label: 'Happy Customers', value: '15,000+' },
    { label: 'Cities Covered', value: '120+' }
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      {/* Page Header */}
      <section className="bg-primary text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent)]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-200">
            Our Heritage & Story
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold tracking-tight">
            About Zahid Fabric
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-20 w-full bg-white">
        
        {/* Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-800 leading-tight">
              Crafting Timeless Elegance Since 2001
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Zahid Fabric is a trusted boutique and fabric store offering premium quality fabrics, stitched and unstitched dresses, and elegant fashion collections for customers seeking quality and style.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              For over two decades, we have remained committed to sourcing the finest cotton yarn, high-grade linen threads, and premium lawn weaves. We believe that a dress is not just apparel, it is an expression of heritage, refinement, and personal style.
            </p>
            <div className="pt-4">
              <Link
                href="/shop"
                className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all text-xs uppercase tracking-wider"
              >
                Browse Our Collections
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-video sm:aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-slate-100">
            <Image
              src="/images/hero_banner.png"
              alt="Premium fabrics rolls in store"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </section>

        {/* Stats Grid */}
        <section className="bg-slate-50 border border-slate-200 rounded-3xl py-12 px-6 sm:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-2">
              <span className="block text-3xl sm:text-4xl font-black text-primary font-serif">
                {stat.value}
              </span>
              <span className="block text-[11px] uppercase tracking-wider font-extrabold text-slate-400">
                {stat.label}
              </span>
            </div>
          ))}
        </section>

        {/* Core Pillars */}
        <section className="space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-800">
              Our Core Principles
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              Behind every yard of fabric is a set of promises we keep to ensure we deliver unmatched value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Vision */}
            <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
              <div className="p-3 bg-accent text-primary rounded-xl w-fit">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-800">Our Vision</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                To be recognized globally as a symbol of premium Pakistani textile craftsmanship and boutique styling, preserving handcraft traditions.
              </p>
            </div>

            {/* Quality */}
            <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
              <div className="p-3 bg-accent text-primary rounded-xl w-fit">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-800">Uncompromised Quality</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every weave passes strict quality inspection for thread strength, print alignment, color fastness, and embroidery detail before dispatch.
              </p>
            </div>

            {/* Community */}
            <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
              <div className="p-3 bg-accent text-primary rounded-xl w-fit">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-800">Client-First Care</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Providing easy cash on delivery, zero-friction exchanges, and transparent customer assistance on WhatsApp, making fashion shopping effortless.
              </p>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
