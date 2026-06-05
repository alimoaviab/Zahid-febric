'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, PRODUCTS } from '@/data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
}

interface OrderBookingDetails {
  customerName: string;
  phoneNumber: string;
  whatsappNumber: string;
  city: string;
  address: string;
  notes?: string;
}

interface AppContextType {
  // Products & Filtering
  filteredProducts: Product[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  resetFilters: () => void;

  // Cart
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product, size: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateCartQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;

  // Wishlist
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  moveWishlistToCart: (product: Product, size: string) => void;

  // Quick View Modal
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  // Booking System
  isBookingSuccess: boolean;
  bookingDetails: (OrderBookingDetails & { items: CartItem[]; total: number }) | null;
  placeOrder: (details: OrderBookingDetails) => void;
  resetBooking: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 15000]);
  const [sortBy, setSortBy] = useState('default');

  // Cart State (loaded from localStorage on client)
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // Wishlist State (loaded from localStorage on client)
  const [wishlist, setWishlist] = useState<Product[]>([]);

  // Quick View State
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Booking State
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<(OrderBookingDetails & { items: CartItem[]; total: number }) | null>(null);

  // Load cart/wishlist from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('zahid_fabric_cart');
    const savedWishlist = localStorage.getItem('zahid_fabric_wishlist');
    if (savedCart) {
      try { setCart(JSON.parse(savedCart)); } catch (e) { console.error(e); }
    }
    if (savedWishlist) {
      try { setWishlist(JSON.parse(savedWishlist)); } catch (e) { console.error(e); }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('zahid_fabric_cart', JSON.stringify(cart));
  }, [cart]);

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('zahid_fabric_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Filtered Products Logic
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    
    const matchesPrice = product.discountPrice >= priceRange[0] && product.discountPrice <= priceRange[1];
    
    return matchesSearch && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.discountPrice - b.discountPrice;
    }
    if (sortBy === 'price-high') {
      return b.discountPrice - a.discountPrice;
    }
    if (sortBy === 'newest') {
      return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    }
    return 0; // Default ordering
  });

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setPriceRange([0, 15000]);
    setSortBy('default');
  };

  // Cart operations
  const addToCart = (product: Product, size: string, quantity = 1) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      }

      return [...prevCart, { product, quantity, selectedSize: size }];
    });
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prevCart) => prevCart.filter(
      (item) => !(item.product.id === productId && item.selectedSize === size)
    ));
  };

  const updateCartQuantity = (productId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setCart((prevCart) => prevCart.map((item) => {
      if (item.product.id === productId && item.selectedSize === size) {
        return { ...item, quantity };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.product.discountPrice * item.quantity, 0);

  // Wishlist operations
  const toggleWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((item) => item.id === product.id);
      if (exists) {
        return prevWishlist.filter((item) => item.id !== product.id);
      }
      return [...prevWishlist, product];
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  const moveWishlistToCart = (product: Product, size: string) => {
    addToCart(product, size, 1);
    // Remove from wishlist
    setWishlist((prevWishlist) => prevWishlist.filter((item) => item.id !== product.id));
  };

  // Quick View operations
  const openQuickView = (product: Product) => {
    setQuickViewProduct(product);
  };

  const closeQuickView = () => {
    setQuickViewProduct(null);
  };

  // Booking operations
  const placeOrder = (details: OrderBookingDetails) => {
    setBookingDetails({
      ...details,
      items: [...cart],
      total: cartTotal,
    });
    setIsBookingSuccess(true);
    clearCart(); // Clear the cart after placing the order
  };

  const resetBooking = () => {
    setIsBookingSuccess(false);
    setBookingDetails(null);
  };

  return (
    <AppContext.Provider
      value={{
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
        cart,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        isInWishlist,
        moveWishlistToCart,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        isBookingSuccess,
        bookingDetails,
        placeOrder,
        resetBooking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
