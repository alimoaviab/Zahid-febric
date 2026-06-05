'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message details are required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      {/* Page Header */}
      <section className="bg-primary text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent)]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-200">
            Let&rsquo;s Connect
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold tracking-tight">
            Contact Us
          </h1>
        </div>
      </section>

      {/* Main Container */}
      <main className="flex-1 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 w-full bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Business Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-800">
                Get In Touch With Zahid Fabric
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Have questions about fabric rolls, stitched sizing, bulk orders, or custom designs? Fill in the form or contact us via WhatsApp, phone, or email. We will reply within 24 hours.
              </p>
            </div>

            {/* Information Cards */}
            <div className="space-y-4">
              {/* WhatsApp Card */}
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/25 transition-all group"
              >
                <div className="p-3 bg-emerald-50 group-hover:bg-emerald-100 text-emerald-600 rounded-xl transition-all">
                  <MessageSquare className="h-6 w-6 fill-current stroke-none" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">WhatsApp Support</h4>
                  <p className="text-sm font-bold text-slate-700">+92 300 1234567</p>
                  <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">Click to chat instantly</span>
                </div>
              </a>

              {/* Call Card */}
              <a
                href="tel:+923001234567"
                className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-primary/20 hover:bg-primary/5 transition-all group"
              >
                <div className="p-3 bg-accent text-primary rounded-xl transition-all">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Phone Call</h4>
                  <p className="text-sm font-bold text-slate-700">+92 300 1234567</p>
                  <span className="text-[10px] text-slate-450 font-medium block mt-0.5">Monday to Saturday (10 AM - 9 PM)</span>
                </div>
              </a>

              {/* Email Card */}
              <a
                href="mailto:info@zahidfabric.com"
                className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-primary/20 hover:bg-primary/5 transition-all group"
              >
                <div className="p-3 bg-accent text-primary rounded-xl transition-all">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Email Inquiries</h4>
                  <p className="text-sm font-bold text-slate-700">info@zahidfabric.com</p>
                  <span className="text-[10px] text-slate-450 font-medium block mt-0.5">Response within 24 hours</span>
                </div>
              </a>

              {/* Address Card */}
              <div className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 bg-slate-50/50">
                <div className="p-3 bg-slate-200/50 text-slate-600 rounded-xl">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Boutique Address</h4>
                  <p className="text-sm font-bold text-slate-700">Zahid Fabric, Main Bazaar, Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
              <h3 className="font-serif text-xl font-bold text-slate-800 mb-6 pb-3 border-b border-slate-200">
                Send Us a Message
              </h3>

              {isSubmitted ? (
                // Form Success state
                <div className="p-6 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="inline-flex p-3 bg-emerald-50 text-emerald-500 rounded-full">
                    <CheckCircle2 className="h-12 w-12" />
                  </div>
                  <h4 className="font-bold text-lg text-slate-800">Inquiry Sent Successfully!</h4>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
                    Thank you for contacting Zahid Fabric. Our representative will review your message and get back to you shortly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-2.5 rounded-xl text-xs transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full p-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white ${
                          errors.name ? 'border-rose-300' : 'border-slate-200'
                        }`}
                        placeholder="e.g. Ayesha Khan"
                      />
                      {errors.name && (
                        <p className="text-[10px] font-bold text-rose-500">{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full p-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white ${
                          errors.email ? 'border-rose-300' : 'border-slate-200'
                        }`}
                        placeholder="e.g. name@domain.com"
                      />
                      {errors.email && (
                        <p className="text-[10px] font-bold text-rose-500">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full p-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
                      placeholder="e.g. 03001234567"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full p-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white ${
                        errors.message ? 'border-rose-300' : 'border-slate-200'
                      }`}
                      placeholder="Write your inquiry or question in detail..."
                    />
                    {errors.message && (
                      <p className="text-[10px] font-bold text-rose-500">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>

            {/* Google Map Mock Section */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Store Location Map
              </h4>
              <div className="relative h-60 w-full rounded-3xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm flex items-center justify-center">
                {/* SVG mock map design */}
                <svg className="absolute inset-0 h-full w-full opacity-35" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  {/* Mock roads and rivers */}
                  <path d="M 0 100 Q 200 120 400 90 T 800 110" fill="none" stroke="#0057D9" strokeWidth="6" />
                  <path d="M 120 0 L 220 300" fill="none" stroke="#ffffff" strokeWidth="3" />
                  <path d="M 0 220 L 800 220" fill="none" stroke="#ffffff" strokeWidth="4" />
                  <path d="M 380 0 L 380 300" fill="none" stroke="#ffffff" strokeWidth="3" />
                </svg>

                <div className="relative z-10 flex flex-col items-center space-y-2 text-center p-6">
                  <div className="p-3 bg-primary text-white rounded-full shadow-lg shadow-primary/40 animate-bounce">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <h4 className="font-serif text-base font-bold text-white">Zahid Fabric Boutique Store</h4>
                  <p className="text-[11px] text-slate-350 max-w-xs">
                    Main Bazaar, near Commercial Zone, Lahore, Pakistan
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-white hover:bg-slate-100 text-slate-900 font-bold px-4 py-1.5 rounded-lg text-[10px] transition-all"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
