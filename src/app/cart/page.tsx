'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingCart, ShieldCheck, CheckCircle2, MessageSquare } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useApp } from '@/context/AppContext';

export default function Cart() {
  const {
    cart,
    cartTotal,
    removeFromCart,
    updateCartQuantity,
    isBookingSuccess,
    bookingDetails,
    placeOrder,
    resetBooking,
  } = useApp();

  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    whatsappNumber: '',
    city: '',
    address: '',
    notes: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Reset booking state when leaving the page or on mount
  useEffect(() => {
    return () => {
      resetBooking();
    };
  }, [resetBooking]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.customerName.trim()) newErrors.customerName = 'Name is required';
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.address.trim()) newErrors.address = 'Full address is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    placeOrder(formData);
  };

  // Shipping Fee Logic: Free if total > 10,000, otherwise Rs. 250
  const shippingFee = cartTotal >= 10000 ? 0 : 250;
  const grandTotal = cartTotal + shippingFee;

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const productsSummary = cart
    .map((item) => `${item.product.name} (${item.selectedSize}) x ${item.quantity}`)
    .join(', ');

  // Success view
  if (isBookingSuccess && bookingDetails) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-4 py-16 sm:py-24">
          <div className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-xl text-center space-y-6 animate-in zoom-in-95 duration-300">
            <div className="inline-flex p-4 bg-emerald-50 text-emerald-500 rounded-full">
              <CheckCircle2 className="h-16 w-16" />
            </div>
            
            <div className="space-y-2">
              <h1 className="font-serif text-3xl font-extrabold text-slate-800">
                Order Booked Successfully!
              </h1>
              <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider">
                Thank you for ordering from Zahid Fabric. Our team will contact you shortly.
              </p>
            </div>

            {/* Summary Panel */}
            <div className="bg-slate-50 rounded-2xl p-6 text-left border border-slate-100 divide-y divide-slate-200 space-y-3">
              <div className="pb-3 text-sm">
                <span className="font-bold text-slate-500 block mb-1">Customer Name:</span>
                <span className="font-bold text-slate-800">{bookingDetails.customerName}</span>
              </div>
              <div className="py-3 text-sm">
                <span className="font-bold text-slate-500 block mb-1">Contact Details:</span>
                <span className="font-semibold text-slate-800">Phone: {bookingDetails.phoneNumber}</span>
                {bookingDetails.whatsappNumber && (
                  <span className="block text-slate-600">WhatsApp: {bookingDetails.whatsappNumber}</span>
                )}
              </div>
              <div className="py-3 text-sm">
                <span className="font-bold text-slate-500 block mb-1">Shipping Address:</span>
                <span className="text-slate-700">{bookingDetails.address}, {bookingDetails.city}</span>
              </div>
              <div className="py-3 text-sm">
                <span className="font-bold text-slate-500 block mb-1">Order Items:</span>
                <ul className="space-y-1 mt-1 text-xs text-slate-600 font-medium">
                  {bookingDetails.items.map((item, idx) => (
                    <li key={idx} className="flex justify-between">
                      <span>• {item.product.name} ({item.selectedSize})</span>
                      <span className="font-bold">x {item.quantity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-3 text-sm flex justify-between items-center font-bold">
                <span className="text-slate-800 text-base">Grand Total:</span>
                <span className="text-primary text-xl font-extrabold">Rs. {bookingDetails.total.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/shop"
                onClick={resetBooking}
                className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-md"
              >
                Continue Shopping
              </Link>
              <a
                href={`https://wa.me/923001234567?text=Hi%20Zahid%20Fabric,%20I%20have%20just%20placed%20an%20order%20for%20Rs.%20${bookingDetails.total}.%20My%20Name%20is%20${encodeURIComponent(bookingDetails.customerName)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="h-4 w-4 fill-white stroke-none" />
                <span>Confirm on WhatsApp</span>
              </a>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 w-full">
        <h1 className="font-serif text-3xl font-extrabold text-slate-800 mb-8 border-b border-slate-200 pb-4">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          // Empty Cart State
          <div className="bg-white border border-slate-200/80 rounded-3xl p-16 text-center shadow-sm flex flex-col items-center justify-center space-y-5">
            <div className="p-4 bg-accent text-primary rounded-full">
              <ShoppingCart className="h-12 w-12" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-slate-800">
              Your Shopping Cart is Empty
            </h2>
            <p className="text-sm text-slate-500 max-w-sm">
              Looks like you haven&rsquo;t added any premium fabrics or boutique dresses to your cart yet.
            </p>
            <Link
              href="/shop"
              className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3.5 rounded-xl text-sm shadow-md transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          // Cart Items and Checkout layout
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Items list */}
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wider mb-2">Cart Items ({cart.length})</h2>
              
              {cart.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}`}
                  className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex gap-4 items-center"
                >
                  {/* Thumbnail */}
                  <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>

                  {/* Info details */}
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
                      {item.product.category}
                    </span>
                    <h3 className="font-serif text-base font-extrabold text-slate-800 truncate mb-1">
                      {item.product.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 mb-2">
                      Size: <span className="text-primary font-bold">{item.selectedSize}</span>
                    </p>
                    
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-extrabold text-primary">
                        Rs. {item.product.discountPrice.toLocaleString()}
                      </span>
                      {item.product.originalPrice > item.product.discountPrice && (
                        <span className="text-[11px] text-slate-400 line-through">
                          Rs. {item.product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions (Qty adjust & Remove) */}
                  <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
                    {/* Quantity controls */}
                    <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
                        className="p-1.5 hover:bg-slate-100 text-slate-600 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-slate-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                        className="p-1.5 hover:bg-slate-100 text-slate-600 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                      className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* Order Summary & Checkout Form */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Summary card */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 pb-3 border-b border-slate-100">
                  Order Summary
                </h2>

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between font-semibold text-slate-600">
                    <span>Items Subtotal:</span>
                    <span>Rs. {cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-slate-600">
                    <span>Shipping Fee:</span>
                    <span>
                      {shippingFee === 0 ? (
                        <span className="text-emerald-600 font-bold uppercase">Free Shipping</span>
                      ) : (
                        `Rs. ${shippingFee}`
                      )}
                    </span>
                  </div>
                  
                  {/* Shipping discount alert */}
                  {cartTotal < 10000 && (
                    <div className="text-[10px] font-semibold text-primary bg-accent/40 border border-accent/60 p-2.5 rounded-lg">
                      Add items worth <span className="font-extrabold">Rs. {(10000 - cartTotal).toLocaleString()}</span> more to unlock <span className="uppercase">Free Shipping</span>!
                    </div>
                  )}

                  <div className="flex justify-between text-base font-extrabold text-slate-800 pt-3 border-t border-slate-150">
                    <span>Grand Total:</span>
                    <span className="text-primary text-lg font-black">Rs. {grandTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Order Booking Form */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 pb-3 border-b border-slate-100">
                  Complete Order Booking Form
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Customer Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Customer Name *
                    </label>
                    <input
                      type="text"
                      name="customerName"
                      placeholder="e.g. Ayesha Khan"
                      value={formData.customerName}
                      onChange={handleChange}
                      className={`w-full p-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-50/50 ${
                        errors.customerName ? 'border-rose-300' : 'border-slate-200'
                      }`}
                    />
                    {errors.customerName && (
                      <p className="text-[10px] font-bold text-rose-500">{errors.customerName}</p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      placeholder="e.g. 03001234567"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className={`w-full p-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-50/50 ${
                        errors.phoneNumber ? 'border-rose-300' : 'border-slate-200'
                      }`}
                    />
                    {errors.phoneNumber && (
                      <p className="text-[10px] font-bold text-rose-500">{errors.phoneNumber}</p>
                    )}
                  </div>

                  {/* WhatsApp Number */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      WhatsApp Number (Optional)
                    </label>
                    <input
                      type="tel"
                      name="whatsappNumber"
                      placeholder="e.g. 03001234567"
                      value={formData.whatsappNumber}
                      onChange={handleChange}
                      className="w-full p-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-50/50"
                    />
                  </div>

                  {/* City */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      placeholder="e.g. Lahore, Karachi, Islamabad"
                      value={formData.city}
                      onChange={handleChange}
                      className={`w-full p-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-50/50 ${
                        errors.city ? 'border-rose-300' : 'border-slate-200'
                      }`}
                    />
                    {errors.city && (
                      <p className="text-[10px] font-bold text-rose-500">{errors.city}</p>
                    )}
                  </div>

                  {/* Full Address */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Shipping Address *
                    </label>
                    <textarea
                      name="address"
                      rows={3}
                      placeholder="Street address, house number, apartment, neighborhood..."
                      value={formData.address}
                      onChange={handleChange}
                      className={`w-full p-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-50/50 ${
                        errors.address ? 'border-rose-300' : 'border-slate-200'
                      }`}
                    />
                    {errors.address && (
                      <p className="text-[10px] font-bold text-rose-500">{errors.address}</p>
                    )}
                  </div>

                  {/* Autofilled Fields */}
                  <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100 text-[10px] font-bold text-slate-500">
                    <div>
                      <span>QUANTITY</span>
                      <span className="block text-slate-800 text-sm font-extrabold mt-0.5">{totalQuantity} Units</span>
                    </div>
                    <div>
                      <span>PRODUCT DETAILS</span>
                      <span className="block text-slate-800 text-[10px] font-semibold truncate mt-0.5" title={productsSummary}>
                        {productsSummary}
                      </span>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Order Notes (Optional)
                    </label>
                    <textarea
                      name="notes"
                      rows={2}
                      placeholder="e.g. Call before delivery, stitch size preferences, etc..."
                      value={formData.notes}
                      onChange={handleChange}
                      className="w-full p-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-50/50"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="h-5 w-5" />
                    <span>Place Order (Cash on Delivery)</span>
                  </button>
                </form>

              </div>

            </div>

          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
