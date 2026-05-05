import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  ArrowRight, 
  Star, 
  Leaf, 
  Droplets, 
  ShieldCheck, 
  ArrowUpRight,
  Instagram,
  Facebook,
  Twitter,
  Heart
} from 'lucide-react';

// --- Mock Data (Upgraded with Hover Images) ---
const PRODUCTS = [
  {
    id: 1,
    name: 'Phyto-Active Clarifying Cleanser',
    category: 'Purify',
    price: 42,
    rating: 4.9,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1556228720-1c276f571b9c?q=80&w=800&auto=format&fit=crop',
    tag: 'Bestseller'
  },
  {
    id: 2,
    name: 'Dew Drops Hyaluronic Serum',
    category: 'Hydrate',
    price: 68,
    rating: 4.9,
    reviews: 428,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1611078449942-886f378dfb9f?q=80&w=800&auto=format&fit=crop',
    tag: 'Award Winner'
  },
  {
    id: 3,
    name: 'Barrier Restore Peptide Cream',
    category: 'Nourish',
    price: 58,
    rating: 4.8,
    reviews: 189,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1598440947619-2ce6583d8bc4?q=80&w=800&auto=format&fit=crop',
    tag: ''
  },
  {
    id: 4,
    name: 'Squalane Glow Oil',
    category: 'Treatment',
    price: 55,
    rating: 4.7,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1629198725962-42c2d4948a26?q=80&w=800&auto=format&fit=crop',
    tag: 'Trending'
  }
];

// --- Components ---

const AnnouncementBar = () => (
  <div className="bg-stone-900 text-[#F4F1EC] text-[10px] sm:text-xs uppercase tracking-[0.2em] py-2.5 text-center font-medium">
    Free complimentary shipping on all orders over $50
  </div>
);

const Navbar = ({ cartCount, toggleCart }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />
      <nav className={`fixed w-full z-50 transition-all duration-500 top-[36px] ${isScrolled ? 'bg-white/95 backdrop-blur-md py-4 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]' : 'bg-transparent py-6'}`}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-stone-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>

          {/* Desktop Links Left */}
          <div className="hidden md:flex space-x-10 text-xs uppercase tracking-[0.15em] text-stone-500 font-medium w-1/3">
            <a href="#shop" className="hover:text-stone-900 transition-colors">Shop</a>
            <a href="#rituals" className="hover:text-stone-900 transition-colors">Rituals</a>
            <a href="#about" className="hover:text-stone-900 transition-colors">About</a>
          </div>

          {/* Logo */}
          <div className="text-4xl font-serif text-stone-900 tracking-tight w-1/3 text-center italic font-medium">
            vellura.
          </div>

          {/* Icons Right */}
          <div className="flex space-x-6 text-stone-900 items-center justify-end w-1/3">
            <button className="hidden sm:block hover:opacity-60 transition-opacity"><Search size={22} strokeWidth={1.2} /></button>
            <button className="relative hover:opacity-60 transition-opacity group" onClick={toggleCart}>
              <ShoppingBag size={22} strokeWidth={1.2} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[#8A9A86] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm transform group-hover:scale-110 transition-transform">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-white transition-all duration-500 ease-in-out overflow-hidden border-b border-stone-100 ${isMobileMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col py-8 px-6 space-y-6 text-center text-sm uppercase tracking-[0.2em] text-stone-600">
            <a href="#shop" onClick={() => setIsMobileMenuOpen(false)}>Shop All</a>
            <a href="#rituals" onClick={() => setIsMobileMenuOpen(false)}>Skincare Rituals</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>Our Philosophy</a>
            <a href="#search" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center gap-2"><Search size={16} /> Search</a>
          </div>
        </div>
      </nav>
    </>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-0 bg-[#F4F1EC] overflow-hidden min-h-[90vh] flex items-center">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full flex flex-col lg:flex-row items-center relative z-10">
        
        {/* Text Content */}
        <div className="lg:w-1/2 lg:pr-12 pt-10 lg:pt-0 z-20 text-center lg:text-left order-2 lg:order-1 mt-10 lg:mt-0">
          <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-1.5 rounded-full mb-8 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-[#8A9A86] animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-stone-800">New: Spring Rituals</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-[85px] font-serif text-stone-900 leading-[1.1] tracking-tighter mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Effortless <br />
            <span className="italic text-stone-600 font-light">skin glow.</span>
          </h1>
          
          <p className="text-stone-600 text-lg md:text-xl font-light mb-10 max-w-md mx-auto lg:mx-0 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Elevate your daily routine with high-performance, conscious formulas designed to nurture your skin's natural barrier.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button className="w-full sm:w-auto bg-stone-900 text-white px-10 py-4 uppercase text-xs tracking-[0.2em] font-medium hover:bg-[#8A9A86] transition-all duration-300">
              Shop Skincare
            </button>
            <button className="w-full sm:w-auto border border-stone-300 bg-transparent text-stone-900 px-10 py-4 uppercase text-xs tracking-[0.2em] font-medium hover:border-stone-900 transition-all duration-300">
              Take the Quiz
            </button>
          </div>
        </div>

        {/* Editorial Image Composition */}
        <div className="lg:w-1/2 w-full relative order-1 lg:order-2 animate-fade-in-up">
          <div className="relative aspect-[4/5] sm:aspect-[3/4] lg:aspect-square w-full max-w-lg mx-auto lg:ml-auto">
            <img 
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop" 
              alt="Clean skincare model" 
              className="w-full h-full object-cover rounded-t-full lg:rounded-none lg:rounded-tl-[150px] shadow-2xl"
            />
            {/* Floating Product Image */}
            <div className="absolute -bottom-10 -left-10 lg:left-[-15%] w-48 lg:w-64 hidden sm:block shadow-2xl bg-white p-2">
              <img 
                src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop" 
                alt="Featured product" 
                className="w-full h-auto object-cover"
              />
              <div className="p-3 text-center bg-white border border-t-0 border-stone-100">
                <p className="text-[10px] uppercase tracking-widest text-stone-500 font-semibold">Bestseller</p>
                <p className="font-serif text-sm text-stone-900">Dew Drops Serum</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

const Marquee = () => {
  return (
    <div className="bg-[#8A9A86] py-3 overflow-hidden border-y border-[#7A8A76]">
      <div className="whitespace-nowrap flex items-center animate-marquee">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center text-white/90 text-xs uppercase tracking-[0.2em] font-medium px-8">
            <Star size={12} className="mr-8 fill-current" />
            100% Vegan & Cruelty Free
            <Star size={12} className="mx-8 fill-current" />
            Dermatologist Approved
            <Star size={12} className="mx-8 fill-current" />
            Sustainably Sourced
          </div>
        ))}
      </div>
    </div>
  );
};

const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="group flex flex-col h-full">
      <div className="relative overflow-hidden bg-[#F9F8F6] aspect-[3/4] mb-5 cursor-pointer">
        {/* Badges */}
        {product.tag && (
          <span className="absolute top-3 left-3 z-20 bg-stone-900 text-white text-[9px] uppercase tracking-[0.15em] px-2.5 py-1 font-semibold">
            {product.tag}
          </span>
        )}
        
        {/* Image Swap on Hover */}
        <div className="w-full h-full relative">
          <img 
            src={product.image} 
            alt={product.name} 
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out opacity-100 group-hover:opacity-0 mix-blend-multiply"
          />
          <img 
            src={product.hoverImage} 
            alt={`${product.name} texture`} 
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out opacity-0 group-hover:opacity-100 mix-blend-multiply"
          />
        </div>
        
        {/* Quick Add Button - Absolute bottom, slides up slightly */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-20">
          <button 
            onClick={(e) => { e.stopPropagation(); onAdd(); }}
            className="w-full bg-stone-900/95 backdrop-blur-md text-white py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#8A9A86] transition-colors flex items-center justify-center gap-2 shadow-lg"
          >
            Add to Bag <span className="font-light">— ${product.price}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-grow text-center px-2">
        <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-1.5 font-semibold">{product.category}</p>
        <h3 className="text-stone-900 font-serif text-lg leading-snug mb-2 hover:text-[#8A9A86] cursor-pointer transition-colors flex-grow">
          {product.name}
        </h3>
        <div className="flex justify-center items-center space-x-1.5 mb-2">
          <div className="flex text-stone-900">
            <Star size={10} fill="currentColor" />
            <Star size={10} fill="currentColor" />
            <Star size={10} fill="currentColor" />
            <Star size={10} fill="currentColor" />
            <Star size={10} fill="currentColor" />
          </div>
          <span className="text-[10px] text-stone-500 font-medium">({product.reviews})</span>
        </div>
        <p className="text-stone-900 font-medium">${product.price}</p>
      </div>
    </div>
  );
};

const ShopSection = ({ onAdd }) => {
  return (
    <section className="py-24 md:py-32 bg-white" id="shop">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 tracking-tight mb-4">Trending Now</h2>
            <p className="text-stone-500 font-light text-lg">Curated essentials for your optimal glow.</p>
          </div>
          <a href="#" className="hidden md:inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-stone-900 group">
            <span className="border-b border-transparent group-hover:border-stone-900 transition-colors pb-0.5">Shop All Formulations</span>
            <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
          {PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>
        
        <div className="mt-16 text-center md:hidden">
          <button className="border border-stone-900 text-stone-900 px-8 py-3 uppercase text-xs tracking-[0.2em] font-medium w-full">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

const EditorialHighlight = () => {
  return (
    <section className="py-20 bg-[#F4F1EC]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="bg-white flex flex-col md:flex-row overflow-hidden shadow-sm">
          <div className="md:w-1/2 p-10 md:p-16 lg:p-24 flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#8A9A86] font-bold mb-4">The Science of Glow</span>
            <h2 className="text-3xl md:text-5xl font-serif text-stone-900 leading-tight mb-6">
              Clinically proven, <br/>botanically driven.
            </h2>
            <p className="text-stone-600 font-light text-lg mb-10 leading-relaxed max-w-md">
              We isolate the most active molecules from nature and combine them with clinical-grade actives to create formulas that deliver visible, undeniable results.
            </p>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center text-sm font-medium text-stone-800">
                <ShieldCheck size={18} className="text-[#8A9A86] mr-3" /> Dermatologist Tested & Approved
              </li>
              <li className="flex items-center text-sm font-medium text-stone-800">
                <Droplets size={18} className="text-[#8A9A86] mr-3" /> Formulated for maximum absorption
              </li>
            </ul>
            <div>
              <a href="#" className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-bold text-stone-900 border-b-2 border-stone-900 pb-1 hover:text-[#8A9A86] hover:border-[#8A9A86] transition-colors">
                Read our Ingredients Standard
              </a>
            </div>
          </div>
          <div className="md:w-1/2 min-h-[400px] relative">
            <img 
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1000&auto=format&fit=crop" 
              alt="Skincare application" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const CategoryGrid = () => {
  const cats = [
    { title: 'The Cleansers', image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800&auto=format&fit=crop' },
    { title: 'Targeted Serums', image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=800&auto=format&fit=crop' },
    { title: 'Rich Creams', image: 'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop' }
  ];

  return (
    <section className="py-24 bg-white" id="rituals">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <h2 className="text-3xl font-serif text-stone-900 text-center mb-16">Build Your Routine</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cats.map((cat, i) => (
            <div key={i} className="group relative aspect-[4/5] overflow-hidden cursor-pointer bg-stone-100">
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="w-full h-full object-cover mix-blend-multiply transform group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8 flex justify-between items-end">
                <h3 className="text-2xl font-serif text-stone-900 group-hover:text-white transition-colors duration-500">{cat.title}</h3>
                <div className="bg-white w-10 h-10 rounded-full flex items-center justify-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-lg">
                  <ArrowUpRight size={18} className="text-stone-900" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section className="py-24 bg-[#EBE9E1]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center">
        <div className="flex justify-center text-stone-900 mb-6">
          {[...Array(5)].map((_, idx) => <Star key={idx} size={20} fill="currentColor" className="mx-1" />)}
        </div>
        <h2 className="text-2xl md:text-4xl font-serif text-stone-900 max-w-4xl mx-auto leading-relaxed mb-12">
          "I've tried luxury brands triple the price, but Vellura is the only thing that actually healed my skin barrier. The Dew Drops are literal magic in a bottle."
        </h2>
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-stone-600">— Harper's Bazaar Beauty Award Winner</p>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section className="py-24 bg-white" id="about">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full shadow-xl">
             <img 
              src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1000&auto=format&fit=crop" 
              alt="Vellura Philosophy" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="md:w-1/2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#8A9A86] font-bold block mb-6">Our Philosophy</span>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8 leading-tight">
            Rooted in nature, <br/><span className="italic text-stone-600 font-light">refined by science.</span>
          </h2>
          <div className="space-y-6 text-stone-600 font-light text-lg mb-10">
            <p>
              Vellura was born from a simple belief: your skincare routine should be a moment of uncompromising luxury that delivers real, clinical results. We don't believe in choosing between clean ingredients and high performance.
            </p>
            <p>
              Every formulation is a carefully calibrated blend of active botanicals and clinically proven compounds, designed to restore your skin's natural barrier and unleash its inherent glow.
            </p>
          </div>
          <div className="border-t border-stone-200 pt-8 mt-8">
            <p className="font-serif text-3xl text-stone-900 italic">Elena Vellura</p>
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mt-2">Founder & Formulator</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-950 text-stone-300 pt-20 pb-10 border-t border-stone-900">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          {/* Newsletter Column */}
          <div className="md:col-span-5 pr-0 md:pr-12">
            <h3 className="text-3xl font-serif text-white mb-4 italic">vellura.</h3>
            <p className="font-light text-sm text-stone-400 mb-8 max-w-sm">
              Subscribe for exclusive access to new launches, private sales, and expert skincare guidance. Enjoy 15% off your first order.
            </p>
            <form className="flex border-b border-stone-700 pb-2 group focus-within:border-white transition-colors" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-transparent border-none text-white placeholder-stone-500 focus:outline-none focus:ring-0 w-full text-sm"
                required
              />
              <button type="submit" className="text-xs uppercase tracking-[0.2em] font-bold hover:text-white transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-2">
            <h4 className="text-white uppercase tracking-[0.2em] mb-6 font-semibold text-[10px]">Shop</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><a href="#" className="hover:text-white transition-colors">Bestsellers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Skincare</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Body Care</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Travel Sizes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Digital Gift Cards</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-white uppercase tracking-[0.2em] mb-6 font-semibold text-[10px]">Discover</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><a href="#" className="hover:text-white transition-colors">Our Philosophy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ingredients Glossary</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Journal</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-white uppercase tracking-[0.2em] mb-6 font-semibold text-[10px]">Client Care</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest font-medium text-stone-500">
          <div className="flex space-x-6 order-2 md:order-1">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
          <p className="order-3 md:order-2">&copy; {new Date().getFullYear()} Vellura Beauty. All rights reserved.</p>
          <div className="flex space-x-4 order-1 md:order-3 text-white">
            <a href="#" className="hover:opacity-70 transition-opacity"><Instagram size={18} strokeWidth={1.5}/></a>
            <a href="#" className="hover:opacity-70 transition-opacity"><Facebook size={18} strokeWidth={1.5}/></a>
            <a href="#" className="hover:opacity-70 transition-opacity"><Twitter size={18} strokeWidth={1.5}/></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App Component ---
export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="font-sans text-stone-800 antialiased selection:bg-stone-900 selection:text-white bg-white">
      {/* Dynamic Font Loading & Custom Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');
        
        .font-sans { font-family: 'Inter', sans-serif; }
        .font-serif { font-family: 'Playfair Display', serif; }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in-up {
          opacity: 0;
          animation: fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }

        .animate-marquee {
          animation: marquee 25s linear infinite;
          width: 200%;
        }

        /* Custom Scrollbar for a premium feel */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #F4F1EC; 
        }
        ::-webkit-scrollbar-thumb {
          background: #A3B19B; 
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #8A9A86; 
        }
        
        html { scroll-behavior: smooth; }
      `}} />

      <Navbar cartCount={cartCount} toggleCart={() => {}} />
      
      <main>
        <Hero />
        <Marquee />
        <ShopSection onAdd={handleAddToCart} />
        <EditorialHighlight />
        <CategoryGrid />
        <AboutSection />
        <SocialProof />
      </main>

      <Footer />

      {/* Premium Toast Notification */}
      <div className={`fixed bottom-8 right-8 bg-stone-900 text-white p-4 pr-6 shadow-2xl transform transition-all duration-500 z-[100] flex items-center space-x-4 border border-stone-800 ${showToast ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'}`}>
        <div className="bg-[#8A9A86] p-2">
          <ShoppingBag size={18} className="text-white" />
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-stone-400 mb-0.5">Added to Bag</p>
          <p className="text-sm font-medium">Continue shopping or checkout.</p>
        </div>
      </div>
    </div>
  );
}