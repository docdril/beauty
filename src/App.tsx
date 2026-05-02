import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, Search, Menu, X, ArrowRight, Star, Leaf, 
  ShieldCheck, Truck, RefreshCw, Instagram, Twitter, Facebook, Plus, Check, Trash2, Play, User
} from 'lucide-react';

// --- MOCK DATA ---
const PRODUCTS = [
  { id: 1, name: 'Monstera Deliciosa', price: 45, category: 'Indoor', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=600' },
  { id: 2, name: 'Snake Plant Laurentii', price: 30, category: 'Air-purifying', image: 'https://images.unsplash.com/photo-1599598425947-330026293994?auto=format&fit=crop&q=80&w=600' },
  { id: 3, name: 'Fiddle Leaf Fig', price: 65, category: 'Indoor', image: 'https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&q=80&w=600' },
  { id: 4, name: 'Aloe Vera', price: 20, category: 'Succulents', image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=600' },
  { id: 5, name: 'Golden Pothos', price: 25, category: 'Air-purifying', image: 'https://images.unsplash.com/photo-1598880940371-c546ba11bf01?auto=format&fit=crop&q=80&w=600' },
  { id: 6, name: 'Olive Tree', price: 85, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1572085313466-6710de8fb9ab?auto=format&fit=crop&q=80&w=600' },
];

const CATEGORIES = ['All', 'Indoor', 'Outdoor', 'Air-purifying', 'Succulents'];

const JOURNAL_POSTS = [
  { id: 1, title: 'The Architecture of Light', date: 'October 12, 2026', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600', category: 'Care Guide' },
  { id: 2, title: 'Cultivating the Olive Tree', date: 'September 28, 2026', image: 'https://images.unsplash.com/photo-1443041695484-93836ce68b44?auto=format&fit=crop&q=80&w=600', category: 'Specimen' },
  { id: 3, title: 'Biophilic Design in Minimal Spaces', date: 'September 15, 2026', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600', category: 'Editorial' }
];

const TESTIMONIALS = [
  { id: 1, name: 'Sarah Jenkins', role: 'Plant Enthusiast', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', text: 'The packaging was entirely eco-friendly, and my Monstera arrived in perfect, pristine condition. Truly a premium experience.' },
  { id: 2, name: 'Michael Chen', role: 'Interior Designer', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', text: 'I source all my client\'s plants from here. The quality and health of the greenery are consistently unmatched.' },
  { id: 3, name: 'Emma Watson', role: 'First-time Owner', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150', text: 'The care guide that came with my Fiddle Leaf was a lifesaver. Beautiful plants and incredible customer support.' }
];

// --- ANIMATION VARIANTS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

export default function App() {
  // UI States
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Data States
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState<Product[]>([]);
  
  // Modal States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Handle scroll for sticky navbar glassmorphism
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handlers
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddToCart = (product: Product) => {
    setCart([...cart, product]);
    showToast(`${product.name} added to cart!`);
    setIsSearchOpen(false);
  };

  const handleRemoveFromCart = (indexToRemove: number) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    showToast('Redirecting to secure payment gateway...');
    setTimeout(() => {
      setCart([]);
      showToast('Order processed successfully!');
    }, 2500);
  };

  const handleDummyLink = (e: React.MouseEvent<HTMLElement>, featureName: string) => {
    e.preventDefault();
    showToast(`Navigating to ${featureName}...`);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const searchResults = searchQuery.trim() === '' 
    ? [] 
    : PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#1C2B23] font-body selection:bg-[#8A9A86] selection:text-[#F5F5F0] overflow-x-hidden">
      
      {/* Injecting Premium Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Manrope:wght@200;300;400;500;600&display=swap');
        .font-display { font-family: 'Cormorant Garamond', serif; }
        .font-body { font-family: 'Manrope', sans-serif; }
        html { scroll-behavior: smooth; }
      `}</style>

      {/* --- TOAST NOTIFICATION --- */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-[100] bg-[#1C2B23] text-[#F5F5F0] px-8 py-4 flex items-center gap-4 shadow-2xl"
          >
            <Leaf size={16} className="text-[#8A9A86]" />
            <span className="text-xs uppercase tracking-widest font-medium">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- SEARCH OVERLAY --- */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-[#F5F5F0]/95 backdrop-blur-xl z-[60] p-6 md:p-16 flex flex-col"
          >
            <button onClick={() => setIsSearchOpen(false)} className="absolute top-8 right-8 text-[#1C2B23] hover:text-[#8A9A86] transition-colors">
              <X size={32} strokeWidth={1} />
            </button>
            
            <div className="max-w-[1000px] mx-auto w-full mt-20">
              <p className="text-[10px] uppercase tracking-widest text-[#8A9A86] mb-4 font-semibold">Search the Collection</p>
              <input 
                type="text" 
                autoFocus
                placeholder="Find a specimen..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-b-2 border-[#1C2B23]/20 pb-4 text-4xl md:text-7xl font-display italic text-[#1C2B23] placeholder:text-[#1C2B23]/20 focus:outline-none focus:border-[#1C2B23] transition-colors"
              />
              
              <div className="mt-12 max-h-[60vh] overflow-y-auto">
                {searchQuery.trim() !== '' && searchResults.length === 0 && (
                  <p className="font-body text-lg text-[#1C2B23]/50">No specimens found matching "{searchQuery}"</p>
                )}
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                  {searchResults.map((product) => (
                    <motion.div 
                      key={product.id}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className="group cursor-pointer"
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-[#EAE8E3] mb-4 relative">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                          className="absolute bottom-0 left-0 w-full bg-[#1C2B23]/90 backdrop-blur-sm text-[#F5F5F0] py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-[10px] uppercase tracking-widest flex justify-center items-center gap-2"
                        >
                          <Plus size={14}/> Quick Add
                        </button>
                      </div>
                      <h4 className="font-display text-xl text-[#1C2B23]">{product.name}</h4>
                      <p className="font-body text-sm text-[#1C2B23]/70">${product.price}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- CART DRAWER --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-[#1C2B23]/40 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#F5F5F0] z-50 shadow-2xl flex flex-col border-l border-[#1C2B23]/10"
            >
              <div className="flex items-center justify-between p-8 border-b border-[#1C2B23]/10">
                <h2 className="font-display text-3xl text-[#1C2B23] italic">Your Selection</h2>
                <button onClick={() => setIsCartOpen(false)} className="text-[#1C2B23] hover:text-[#8A9A86] transition-colors">
                  <X size={24} strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
                {cart.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50 h-full">
                    <Leaf size={48} className="mb-4 text-[#1C2B23]" strokeWidth={1} />
                    <p className="font-body text-sm uppercase tracking-widest text-[#1C2B23]">Your collection is empty</p>
                  </div>
                ) : (
                  cart.map((item, index) => (
                    <div key={`${item.id}-${index}`} className="flex gap-4 items-center bg-white p-4 rounded-sm shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
                      <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-sm bg-[#EAE8E3]" />
                      <div className="flex-1">
                        <h4 className="font-display text-xl text-[#1C2B23] leading-tight mb-1">{item.name}</h4>
                        <p className="text-[#8A9A86] text-[10px] uppercase tracking-widest mb-2">{item.category}</p>
                        <p className="font-body text-sm text-[#1C2B23] font-medium">${item.price}</p>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(index)}
                        className="p-2 text-[#1C2B23]/40 hover:text-[#8A9A86] transition-colors"
                      >
                        <Trash2 size={18} strokeWidth={1.5} />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-8 bg-white border-t border-[#1C2B23]/10 shadow-[0_-10px_40px_rgb(0,0,0,0.03)]">
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-body text-xs uppercase tracking-widest text-[#1C2B23]/70 font-semibold">Subtotal</span>
                    <span className="font-display text-2xl text-[#1C2B23]">${cartTotal}</span>
                  </div>
                  <button 
                    onClick={handleCheckout}
                    className="w-full bg-[#1C2B23] text-[#F5F5F0] py-4 uppercase tracking-widest text-xs font-bold hover:bg-[#8A9A86] transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- LOGIN MODAL --- */}
      <AnimatePresence>
        {isLoginOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLoginOpen(false)}
              className="fixed inset-0 bg-[#1C2B23]/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-[#F5F5F0] z-50 p-10 md:p-14 shadow-2xl shadow-[#1C2B23]/20 flex flex-col"
            >
              <button onClick={() => setIsLoginOpen(false)} className="absolute top-6 right-6 text-[#1C2B23]/50 hover:text-[#1C2B23] transition-colors">
                <X size={24} strokeWidth={1.5} />
              </button>
              
              <div className="text-center mb-10">
                <Leaf className="text-[#8A9A86] mx-auto mb-4" size={28} strokeWidth={1.5} />
                <h2 className="font-display text-4xl text-[#1C2B23] italic mb-2">
                  {authMode === 'login' ? 'Welcome Back' : authMode === 'register' ? 'Join Verdant' : 'Reset Password'}
                </h2>
                <p className="font-body text-xs uppercase tracking-widest text-[#1C2B23]/50">
                  {authMode === 'login' ? 'Access your botanical collection' : authMode === 'register' ? 'Create your sanctuary profile' : 'We will send recovery instructions'}
                </p>
              </div>

              <form className="flex flex-col gap-6" onSubmit={(e) => { 
                e.preventDefault(); 
                setIsLoginOpen(false); 
                showToast(authMode === 'login' ? 'Successfully signed in.' : authMode === 'register' ? 'Account created successfully.' : 'Recovery email sent.'); 
              }}>
                
                {authMode === 'register' && (
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-widest text-[#1C2B23] font-semibold">Full Name</label>
                    <input type="text" required className="bg-transparent border-b border-[#1C2B23]/20 px-0 py-3 text-[#1C2B23] placeholder:text-[#1C2B23]/30 focus:outline-none focus:border-[#1C2B23] transition-colors font-light" placeholder="Enter your full name" />
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#1C2B23] font-semibold">Email Address</label>
                  <input type="email" required className="bg-transparent border-b border-[#1C2B23]/20 px-0 py-3 text-[#1C2B23] placeholder:text-[#1C2B23]/30 focus:outline-none focus:border-[#1C2B23] transition-colors font-light" placeholder="Enter your email" />
                </div>
                
                {authMode !== 'forgot' && (
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] uppercase tracking-widest text-[#1C2B23] font-semibold">Password</label>
                      {authMode === 'login' && (
                        <button type="button" onClick={() => setAuthMode('forgot')} className="text-[10px] uppercase tracking-widest text-[#8A9A86] hover:text-[#1C2B23] transition-colors">Forgot?</button>
                      )}
                    </div>
                    <input type="password" required className="bg-transparent border-b border-[#1C2B23]/20 px-0 py-3 text-[#1C2B23] placeholder:text-[#1C2B23]/30 focus:outline-none focus:border-[#1C2B23] transition-colors font-light" placeholder="Enter your password" />
                  </div>
                )}
                
                <button type="submit" className="mt-4 w-full bg-[#1C2B23] text-[#F5F5F0] py-4 uppercase tracking-widest text-xs font-bold hover:bg-[#8A9A86] transition-colors">
                  {authMode === 'login' ? 'Sign In' : authMode === 'register' ? 'Create Account' : 'Send Instructions'}
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-[10px] uppercase tracking-widest text-[#1C2B23]/50">
                  {authMode === 'login' ? 'New to Verdant?' : authMode === 'register' ? 'Already have an account?' : 'Remember your password?'} 
                  <button 
                    onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} 
                    className="text-[#1C2B23] font-semibold hover:text-[#8A9A86] border-b border-[#1C2B23] hover:border-[#8A9A86] pb-0.5 ml-1 transition-all"
                  >
                    {authMode === 'login' ? 'Create an account' : 'Sign in'}
                  </button>
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- INQUIRY MODAL --- */}
      <AnimatePresence>
        {isInquiryOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsInquiryOpen(false)}
              className="fixed inset-0 bg-[#1C2B23]/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-[#F5F5F0] z-50 p-10 md:p-14 shadow-2xl flex flex-col"
            >
              <button onClick={() => setIsInquiryOpen(false)} className="absolute top-6 right-6 text-[#1C2B23]/50 hover:text-[#1C2B23] transition-colors">
                <X size={24} strokeWidth={1.5} />
              </button>
              <h2 className="font-display text-4xl text-[#1C2B23] italic mb-2">Specimen Inquiry</h2>
              <p className="font-body text-xs uppercase tracking-widest text-[#1C2B23]/50 mb-8">The Centenarian Olive Tree</p>
              
              <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); setIsInquiryOpen(false); showToast('Your inquiry has been submitted. A specialist will contact you shortly.'); }}>
                <input type="text" required placeholder="Name" className="bg-transparent border-b border-[#1C2B23]/20 py-3 font-light text-[#1C2B23] focus:outline-none focus:border-[#1C2B23]" />
                <input type="email" required placeholder="Email Address" className="bg-transparent border-b border-[#1C2B23]/20 py-3 font-light text-[#1C2B23] focus:outline-none focus:border-[#1C2B23]" />
                <textarea required placeholder="Additional Questions..." rows={3} className="bg-transparent border-b border-[#1C2B23]/20 py-3 font-light text-[#1C2B23] focus:outline-none focus:border-[#1C2B23] resize-none"></textarea>
                <button type="submit" className="mt-4 w-full bg-[#1C2B23] text-[#F5F5F0] py-4 uppercase tracking-widest text-xs font-bold hover:bg-[#8A9A86] transition-colors">Submit Inquiry</button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- VIDEO MODAL --- */}
      <AnimatePresence>
        {isVideoOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#1C2B23]/95 backdrop-blur-xl z-[70] flex items-center justify-center p-4 md:p-12"
            >
              <button onClick={() => setIsVideoOpen(false)} className="absolute top-8 right-8 text-[#F5F5F0] hover:text-[#8A9A86] transition-colors">
                <X size={32} strokeWidth={1} />
              </button>
              <div className="w-full max-w-5xl aspect-video bg-[#1C2B23] border border-[#F5F5F0]/10 flex flex-col items-center justify-center shadow-2xl relative overflow-hidden">
                 <div className="absolute inset-0 opacity-30">
                    <img src="https://images.unsplash.com/photo-1572085313466-6710de8fb9ab?auto=format&fit=crop&q=80&w=1200" alt="Video background" className="w-full h-full object-cover blur-sm"/>
                 </div>
                 <Play className="text-[#8A9A86] w-16 h-16 animate-pulse z-10" strokeWidth={1} />
                 <p className="font-display text-2xl text-[#F5F5F0] mt-6 italic z-10">Cinematic Tour Loading...</p>
                 <p className="font-body text-xs text-[#F5F5F0]/50 uppercase tracking-widest mt-2 z-10">Mock Video Player</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>


      {/* --- NAVBAR --- */}
      <nav 
        className={`fixed top-0 w-full z-40 transition-all duration-500 ${
          isScrolled ? 'bg-[#F5F5F0]/90 backdrop-blur-xl border-b border-[#1C2B23]/10 py-5' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Desktop Nav (Left) */}
          <div className="hidden md:flex items-center gap-8 w-1/3">
            <a href="#shop" className="text-xs uppercase tracking-widest font-medium hover:text-[#8A9A86] transition-colors relative group">
              Shop
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#8A9A86] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#about" className="text-xs uppercase tracking-widest font-medium hover:text-[#8A9A86] transition-colors relative group">
              Editorial
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#8A9A86] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>

          {/* Logo (Center) */}
          <div className="flex justify-center w-1/3 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <span className="font-display text-3xl font-semibold tracking-[0.15em] uppercase">Verdant</span>
          </div>

          {/* Icons (Right) */}
          <div className="flex justify-end items-center gap-6 w-1/3">
            <button onClick={() => setIsSearchOpen(true)} className="text-[#1C2B23] hover:text-[#8A9A86] transition-colors">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button 
              onClick={() => { setAuthMode('login'); setIsLoginOpen(true); }}
              className="text-[#1C2B23] hover:text-[#8A9A86] transition-colors"
            >
              <User size={20} strokeWidth={1.5} />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="text-[#1C2B23] hover:text-[#8A9A86] transition-colors relative"
            >
              <ShoppingCart size={20} strokeWidth={1.5} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-[#8A9A86] text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
            <button 
              className="md:hidden text-[#1C2B23]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: '100vh' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#F5F5F0] fixed inset-0 z-[-1] pt-32 px-8 flex flex-col items-center text-center"
            >
              <div className="flex flex-col gap-8 text-2xl font-display italic">
                <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
                <a href="#shop" onClick={() => setIsMobileMenuOpen(false)}>The Collection</a>
                <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>Our Philosophy</a>
                <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)}>Testimonials</a>
                <button onClick={() => { setIsMobileMenuOpen(false); setAuthMode('login'); setIsLoginOpen(true); }} className="text-[#8A9A86]">Sign In</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 md:px-12 max-w-[1400px] mx-auto min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-center w-full">
          
          <motion.div 
            className="lg:col-span-7 z-10 flex flex-col items-start lg:pr-12"
            initial="hidden" animate="visible" variants={staggerContainer}
          >
            <motion.p variants={fadeInUp} className="text-xs uppercase tracking-[0.3em] font-medium text-[#8A9A86] mb-8">
              Botanical Curations
            </motion.p>
            <motion.h1 variants={fadeInUp} className="font-display text-[4.5rem] md:text-[7rem] lg:text-[8.5rem] leading-[0.85] tracking-tight mb-10 text-[#1C2B23]">
              Living <br/>
              <span className="italic text-[#8A9A86]">Botanicals.</span>
            </motion.h1>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-8 items-start sm:items-center">
              <a href="#shop" className="group flex items-center gap-4 bg-[#1C2B23] text-[#F5F5F0] px-8 py-4 rounded-full text-xs uppercase tracking-widest hover:bg-[#8A9A86] transition-all duration-500">
                Explore Collection
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
              </a>
              <p className="text-sm text-[#1C2B23]/70 max-w-[240px] font-light leading-relaxed">
                Museum-quality specimens cultivated with intention for the modern sanctuary.
              </p>
            </motion.div>
          </motion.div>

          <motion.div 
            className="lg:col-span-5 relative w-full"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Architectural arched image */}
            <div className="aspect-[3/4] md:aspect-[4/5] rounded-t-full rounded-bl-[8rem] overflow-hidden bg-[#E8E6E1] relative shadow-2xl shadow-[#1C2B23]/10">
              <img 
                src="https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?auto=format&fit=crop&q=80&w=1200" 
                alt="Minimalist indoor plant" 
                className="w-full h-full object-cover contrast-[1.05] saturate-[0.9]"
              />
            </div>
            
            {/* Floating badge */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute top-1/4 -right-4 md:-right-12 bg-white/60 backdrop-blur-xl border border-white/40 p-5 rounded-full flex flex-col items-center justify-center h-28 w-28 text-center shadow-xl cursor-pointer hover:bg-white transition-colors"
              onClick={(e) => handleDummyLink(e, 'Organic Certifications')}
            >
              <Leaf className="text-[#8A9A86] mb-1" size={20} strokeWidth={1.5} />
              <span className="text-[10px] uppercase tracking-widest font-semibold leading-tight text-[#1C2B23]">100%<br/>Organic</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- REFINED MARQUEE/FEATURES --- */}
      <section className="border-y border-[#1C2B23]/10 py-10 overflow-hidden bg-[#1C2B23] text-[#F5F5F0]">
        <div className="flex flex-col md:flex-row justify-center md:justify-between items-center max-w-[1400px] mx-auto px-6 md:px-12 font-display text-xl md:text-3xl italic tracking-wide gap-4 md:gap-0">
          <span>Expertly Cultivated</span>
          <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-[#8A9A86]"></span>
          <span>Securely Packaged</span>
          <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-[#8A9A86]"></span>
          <span>Lifetime Support</span>
          <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-[#8A9A86]"></span>
          <span>Sustainable Origins</span>
        </div>
      </section>

      {/* --- AS SEEN IN MARQUEE --- */}
      <section className="py-16 bg-[#EAE8E3] border-b border-[#1C2B23]/10 flex flex-col items-center justify-center overflow-hidden px-6">
        <p className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#1C2B23]/50 mb-10 text-center">As Featured In</p>
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-24 opacity-50 grayscale cursor-pointer">
          <span className="font-display text-2xl tracking-widest uppercase hover:text-[#1C2B23] hover:grayscale-0 transition-all">Vogue</span>
          <span className="font-display text-xl tracking-widest uppercase hover:text-[#1C2B23] hover:grayscale-0 transition-all">Architectural Digest</span>
          <span className="font-display text-2xl tracking-widest uppercase hover:text-[#1C2B23] hover:grayscale-0 transition-all">Kinfolk</span>
          <span className="font-display text-xl tracking-widest uppercase hidden md:block hover:text-[#1C2B23] hover:grayscale-0 transition-all">Cereal</span>
          <span className="font-display text-2xl tracking-widest uppercase hidden md:block hover:text-[#1C2B23] hover:grayscale-0 transition-all">Elle Decor</span>
        </div>
      </section>

      {/* --- EDITORIAL SHOP SECTION --- */}
      <section id="shop" className="py-32 max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="max-w-xl">
            <h2 className="font-display text-5xl md:text-6xl text-[#1C2B23] mb-6 tracking-tight">Curated <span className="italic text-[#8A9A86]">Selection</span></h2>
            <p className="text-[#1C2B23]/70 font-light text-lg">Browse our constantly evolving gallery of botanical life, chosen for structural beauty and vitality.</p>
          </motion.div>

          {/* Underline Category Filter */}
          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="flex flex-wrap gap-8"
          >
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-2 text-xs uppercase tracking-widest transition-colors ${
                  activeCategory === category 
                    ? 'text-[#1C2B23] font-semibold' 
                    : 'text-[#1C2B23]/50 hover:text-[#1C2B23]'
                }`}
              >
                {category}
                {activeCategory === category && (
                  <motion.div layoutId="underline" className="absolute bottom-0 left-0 w-full h-[1px] bg-[#1C2B23]" />
                )}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Masonry-esque Product Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="group cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE8E3] mb-6 rounded-sm">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover contrast-[1.05] saturate-[0.9] group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                  />
                  <div className="absolute inset-0 bg-[#1C2B23]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Slide-up Add to Cart button */}
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                    className="absolute bottom-0 left-0 w-full bg-[#F5F5F0]/95 backdrop-blur-md text-[#1C2B23] py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out font-medium tracking-widest uppercase text-[10px] flex items-center justify-center gap-2"
                  >
                    <Plus size={14} /> Add to Collection
                  </button>
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-display text-2xl mb-1 text-[#1C2B23]">{product.name}</h3>
                    <p className="text-[#8A9A86] text-[10px] uppercase tracking-[0.2em]">{product.category}</p>
                  </div>
                  <span className="font-body text-lg text-[#1C2B23] font-light">${product.price}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* --- EDITORIAL ABOUT SECTION --- */}
      <section id="about" className="py-32 px-6 md:px-12 max-w-[1400px] mx-auto flex flex-col md:flex-row gap-16 md:gap-24 items-center">
        <div className="w-full md:w-1/2 relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}
            className="aspect-square rounded-full overflow-hidden relative shadow-2xl shadow-[#1C2B23]/10"
          >
            <img src="https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?auto=format&fit=crop&q=80&w=800" alt="Plant care" className="w-full h-full object-cover" />
          </motion.div>
          {/* Decorative element */}
          <div className="absolute -z-10 top-1/2 -right-12 w-64 h-64 border border-[#8A9A86]/40 rounded-full -translate-y-1/2"></div>
        </div>
        
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="w-full md:w-1/2"
        >
          <p className="text-xs uppercase tracking-[0.3em] font-medium text-[#8A9A86] mb-6">Our Philosophy</p>
          <h2 className="font-display text-5xl md:text-7xl mb-8 leading-[0.9] tracking-tight text-[#1C2B23]">
            Rooted in <br/><span className="italic text-[#8A9A86]">Elegance.</span>
          </h2>
          <p className="text-lg text-[#1C2B23]/70 font-light leading-relaxed mb-6">
            We perceive plants not merely as decor, but as living sculptures. Verdant was founded on the principle that the integration of nature should be as deliberate and refined as the architecture it inhabits.
          </p>
          <p className="text-lg text-[#1C2B23]/70 font-light leading-relaxed mb-10">
            Each specimen is cultivated in optimal environments and selected for its unique structural integrity. We deliver more than greenery; we deliver an atmosphere of calm sophistication.
          </p>
          <button onClick={(e) => handleDummyLink(e, 'Our Story Page')} className="group relative text-xs uppercase tracking-widest font-semibold text-[#1C2B23] inline-flex items-center gap-2 cursor-pointer">
            Read the full story
            <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-[#1C2B23] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500"></span>
          </button>
        </motion.div>
      </section>

      {/* --- RARE SPECIMEN SPOTLIGHT --- */}
      <section className="py-32 bg-[#1C2B23] text-[#F5F5F0] px-6 md:px-12 mt-16">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-16 md:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}
            className="w-full lg:w-1/2 order-2 lg:order-1"
          >
            <p className="text-xs uppercase tracking-[0.3em] font-medium text-[#8A9A86] mb-6">Featured Specimen</p>
            <h2 className="font-display text-5xl md:text-7xl mb-8 leading-[0.9] tracking-tight">
              The Centenarian <br/><span className="italic text-[#8A9A86]">Olive Tree.</span>
            </h2>
            <p className="text-lg text-[#F5F5F0]/70 font-light leading-relaxed mb-10 max-w-lg">
              Sourced from the Mediterranean, this majestic Olea europaea brings over a century of history into your space. Its gnarled trunk and silvery foliage are a testament to resilience and timeless structural beauty.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-8 border-t border-[#F5F5F0]/20 pt-8">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#8A9A86] mb-1 font-semibold">Specimen Price</p>
                <p className="font-display text-4xl">$1,850</p>
              </div>
              <button 
                onClick={() => setIsInquiryOpen(true)}
                className="bg-[#F5F5F0] text-[#1C2B23] px-8 py-4 text-xs uppercase tracking-widest font-bold hover:bg-[#8A9A86] hover:text-[#F5F5F0] transition-colors w-full sm:w-auto mt-4 sm:mt-0"
              >
                Inquire to Purchase
              </button>
            </div>
          </motion.div>

          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <div className="aspect-[4/5] overflow-hidden rounded-sm relative bg-[#1C2B23]">
              <img 
                src="https://images.unsplash.com/photo-1572085313466-6710de8fb9ab?auto=format&fit=crop&q=80&w=1200" 
                alt="Centenarian Olive Tree" 
                className="w-full h-full object-cover opacity-90 contrast-[1.1]"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button 
                  onClick={() => setIsVideoOpen(true)}
                  className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-500 border border-white/20"
                >
                  <Play fill="currentColor" size={24} className="ml-1 opacity-80" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- THE JOURNAL --- */}
      <section className="py-32 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="flex justify-between items-end mb-16">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="font-display text-4xl md:text-5xl text-[#1C2B23] tracking-tight">The <span className="italic text-[#8A9A86]">Journal</span></h2>
            <p className="text-[#1C2B23]/70 mt-4 font-light text-lg">Botanical insights, care guides, and design inspiration.</p>
          </motion.div>
          <a href="#" onClick={(e) => handleDummyLink(e, 'Journal Archive')} className="hidden md:inline-block text-xs uppercase tracking-widest font-semibold text-[#1C2B23] hover:text-[#8A9A86] transition-colors pb-1 border-b border-[#1C2B23]">
            View All Articles
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {JOURNAL_POSTS.map((post, i) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="group cursor-pointer"
              onClick={(e) => handleDummyLink(e, `Article: ${post.title}`)}
            >
              <div className="aspect-[4/3] overflow-hidden mb-6 rounded-sm bg-[#EAE8E3]">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" />
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[10px] uppercase tracking-widest text-[#8A9A86] font-semibold">{post.category}</span>
                <span className="w-1 h-1 rounded-full bg-[#1C2B23]/20"></span>
                <span className="text-[10px] uppercase tracking-widest text-[#1C2B23]/50 font-semibold">{post.date}</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl text-[#1C2B23] mb-4 leading-tight group-hover:text-[#8A9A86] transition-colors">{post.title}</h3>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center md:hidden">
            <a href="#" onClick={(e) => handleDummyLink(e, 'Journal Archive')} className="inline-block text-xs uppercase tracking-widest font-semibold text-[#1C2B23] hover:text-[#8A9A86] transition-colors pb-1 border-b border-[#1C2B23]">
            View All Articles
          </a>
        </div>
      </section>

      {/* --- TYPOGRAPHY TESTIMONIALS --- */}
      <section id="testimonials" className="py-32 bg-[#EAE8E3] px-6 md:px-12 border-y border-[#1C2B23]/5">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-20">
            <h2 className="font-display text-4xl md:text-5xl text-[#1C2B23] tracking-tight">Echoes of <span className="italic text-[#8A9A86]">Nature</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12">
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div 
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="flex flex-col h-full"
              >
                <div className="flex gap-1 text-[#8A9A86] mb-8">
                  {[...Array(5)].map((_, index) => <Star key={index} size={14} fill="currentColor" />)}
                </div>
                <p className="font-display text-2xl md:text-3xl italic leading-snug mb-10 flex-1 text-[#1C2B23]">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover shadow-sm bg-[#EAE8E3]" />
                  <div>
                    <p className="font-medium text-xs uppercase tracking-widest text-[#1C2B23]">{testimonial.name}</p>
                    <p className="text-[10px] text-[#1C2B23]/50 uppercase tracking-widest mt-1">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- MINIMAL NEWSLETTER --- */}
      <section className="py-40 px-6 md:px-12 text-center">
        <div className="max-w-3xl mx-auto">
          <Leaf className="text-[#8A9A86] mx-auto mb-8" size={32} strokeWidth={1} />
          <h2 className="font-display text-5xl md:text-7xl mb-6 text-[#1C2B23]">Join the <span className="italic text-[#8A9A86]">Sanctuary.</span></h2>
          <p className="text-[#1C2B23]/70 mb-16 max-w-xl mx-auto font-light text-lg">
            Receive notes on botanical care, early access to rare specimens, and exclusive visual essays.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto border-b border-[#1C2B23]/30 pb-2 relative group" 
                onSubmit={(e) => { e.preventDefault(); showToast('Thank you for subscribing to our sanctuary.'); e.target.reset(); }}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 bg-transparent px-2 py-3 text-[#1C2B23] placeholder:text-[#1C2B23]/40 focus:outline-none font-light"
              required
            />
            <button type="submit" className="px-6 py-3 uppercase tracking-widest text-[10px] font-semibold text-[#1C2B23] hover:text-[#8A9A86] transition-colors">
              Subscribe
            </button>
            <div className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-[#1C2B23] scale-x-0 origin-left group-focus-within:scale-x-100 transition-transform duration-500"></div>
          </form>
        </div>
      </section>

      {/* --- PREMIUM FOOTER --- */}
      <footer className="bg-[#1C2B23] text-[#F5F5F0] pt-24 pb-8 px-6 md:px-12 rounded-t-[3rem] md:rounded-t-[5rem] overflow-hidden">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24 mb-24">
          <div className="col-span-1 md:col-span-2">
            <p className="text-[#F5F5F0]/60 text-lg font-light leading-relaxed max-w-md">
              Bringing premium, sustainably sourced botanical life to modern architectural spaces. Nature, refined.
            </p>
          </div>
          
          <div>
            <h4 className="font-display text-2xl italic mb-6 text-[#8A9A86]">Boutique</h4>
            <ul className="flex flex-col gap-4 text-xs uppercase tracking-widest font-medium text-[#F5F5F0]/70">
              <li><a href="#" onClick={(e) => handleDummyLink(e, 'Collection Page')} className="hover:text-white transition-colors">The Collection</a></li>
              <li><a href="#" onClick={(e) => handleDummyLink(e, 'Rare Specimens')} className="hover:text-white transition-colors">Rare Specimens</a></li>
              <li><a href="#" onClick={(e) => handleDummyLink(e, 'Vessels Page')} className="hover:text-white transition-colors">Vessels & Objects</a></li>
              <li><a href="#" onClick={(e) => handleDummyLink(e, 'Gift Cards')} className="hover:text-white transition-colors">Gift Cards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-2xl italic mb-6 text-[#8A9A86]">Concierge</h4>
            <ul className="flex flex-col gap-4 text-xs uppercase tracking-widest font-medium text-[#F5F5F0]/70">
              <li><a href="#" onClick={(e) => handleDummyLink(e, 'Care Journals')} className="hover:text-white transition-colors">Care Journals</a></li>
              <li><a href="#" onClick={(e) => handleDummyLink(e, 'Shipping Info')} className="hover:text-white transition-colors">Shipping Protocol</a></li>
              <li><a href="#" onClick={(e) => handleDummyLink(e, 'Client Support')} className="hover:text-white transition-colors">Client Services</a></li>
              <li><a href="#" onClick={(e) => handleDummyLink(e, 'Contact Page')} className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-[1400px] mx-auto border-t border-[#F5F5F0]/10 pt-16 flex flex-col items-center">
          {/* Massive Footer Logo */}
          <h2 className="font-display text-[15vw] leading-none tracking-tighter opacity-90 mb-12">VERDANT</h2>
          
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] uppercase tracking-widest text-[#F5F5F0]/50">
            <p>© 2026 Verdant Botanical. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" onClick={(e) => handleDummyLink(e, 'Instagram Profile')} className="hover:text-white transition-colors">Instagram</a>
              <a href="#" onClick={(e) => handleDummyLink(e, 'Pinterest Profile')} className="hover:text-white transition-colors">Pinterest</a>
              <a href="#" onClick={(e) => handleDummyLink(e, 'Journal Archive')} className="hover:text-white transition-colors">Journal</a>
            </div>
            <div className="flex gap-6">
              <a href="#" onClick={(e) => handleDummyLink(e, 'Privacy Policy')} className="hover:text-white transition-colors">Privacy</a>
              <a href="#" onClick={(e) => handleDummyLink(e, 'Terms of Service')} className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}