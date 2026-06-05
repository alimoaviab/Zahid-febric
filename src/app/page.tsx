'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Truck, ShieldCheck, Heart, Award, ArrowRight, Phone } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import QuickViewModal from '@/components/QuickViewModal';
import { PRODUCTS } from '@/data/products';

export default function Home() {
  // Highlight 4 featured products
  const featuredProducts = PRODUCTS.slice(0, 4);

  const features = [
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Premium Quality Fabric",
      desc: "Carefully sourced raw threads and premium weaves ensuring maximum durability and comfort."
    },
    {
      icon: <Truck className="h-8 w-8 text-primary" />,
      title: "Fast Delivery",
      desc: "Swift shipping across Pakistan. Most orders reach within 2-4 working days."
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: "Secure Ordering",
      desc: "Safe cash on delivery verification and secure digital payment gateways."
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Customer Satisfaction",
      desc: "Dedicated support team. Your styling and satisfaction is our number one priority."
    }
  ];

  const testimonials = [
    {
      name: "Ayesha Khan",
      role: "Verified Buyer",
      rating: 5,
      text: "The Premium Lawn suit is exceptionally soft and the digital print chiffon dupatta has such vibrant colors! The fabric quality is top-notch, far exceeding retail brands. Zahid Fabric is now my go-to boutique store.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
    },
    {
      name: "Sana Ahmed",
      role: "Boutique Client",
      rating: 5,
      text: "I bought the Linen Winter suit. The woolen shawl is extremely warm and heavy-quality, and the linen prints are absolutely beautiful. Delivered to Islamabad in just 2 days. Highly recommended!",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    },
    {
      name: "Fatima Ali",
      role: "Regular Customer",
      rating: 5,
      text: "The Boutique Fancy Dress fitted me perfectly! The zari and sequence work are highly detailed and elegant. Everyone at the wedding asked me where I got it. Exceptional work and fast customer service.",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-16 sm:py-24">
            
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left z-10">
              <span className="inline-flex items-center rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold tracking-wider text-primary border border-primary/30 uppercase">
                New Arrivals Available Now
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white">
                Premium Fabrics & <br />
                <span className="text-primary font-serif">Boutique Collection</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Quality Fabric, Elegant Designs, Affordable Prices. Discover unstitched suits and stitched designer boutique dresses tailored to perfection.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/shop"
                  className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-2xl shadow-lg transition-all duration-200 text-center flex items-center justify-center gap-2 hover:translate-x-1"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-8 py-4 rounded-2xl transition-colors text-center"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Hero Banner Image */}
            <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-square w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800 bg-slate-800/50">
              <Image
                src="/images/hero_banner.png"
                alt="Zahid Fabric Premium Boutique Collection"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 bg-white border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-800">
              Why Shop With Us?
            </h2>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
              We combine unmatched quality with exceptional customer service to deliver the best boutique fabrics right to your doorstep.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="mb-4 p-3 bg-accent rounded-2xl">
                  {feature.icon}
                </div>
                <h3 className="font-sans text-base font-bold text-slate-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Customer Favorites
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-800">
                Featured Products
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-primary hover:text-primary-dark font-bold text-sm tracking-wide flex items-center gap-1 group"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Client Feedback
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-800">
              What Our Customers Say
            </h2>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
              Read real reviews from women who have experienced the elegance and premium feel of Zahid Fabric.
            </p>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between p-8 bg-slate-50 rounded-3xl border border-slate-150 relative"
              >
                <div>
                  {/* Stars */}
                  <div className="flex gap-1 text-amber-400 mb-4">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 italic leading-relaxed mb-6">
                    &ldquo;{test.text}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-4 border-t border-slate-200/80 pt-4">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full border border-slate-200">
                    <Image
                      src={test.avatar}
                      alt={test.name}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800">{test.name}</h4>
                    <p className="text-xs text-slate-400">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="bg-primary text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.15),transparent)]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-black tracking-tight">
            Ready to Dress Elegantly?
          </h2>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto">
            Order premium boutique fabrics from our Lawn, Cotton, Linen and Boutique Fancy collections. High quality fabrics, stitched to size or unstitched.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/shop"
              className="w-full sm:w-auto bg-white hover:bg-slate-100 text-primary font-bold px-8 py-3.5 rounded-xl transition-all shadow-md"
            >
              Shop the Collection
            </Link>
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Phone className="h-4 w-4 fill-white stroke-none" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />

      {/* Reusable Overlays */}
      <QuickViewModal />
    </div>
  );
}
