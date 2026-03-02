import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  User, 
  Search, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  Truck, 
  ShieldCheck, 
  Clock,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Settings,
  LogOut,
  Plus,
  MessageCircle,
  Facebook,
  Instagram,
  Twitter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn, formatPrice, THEME } from './lib/utils';
import { Toaster, toast } from 'react-hot-toast';

import { AdminDashboard } from './components/AdminDashboard';
import { SellerDashboard } from './components/SellerDashboard';
import { ProductPage } from './components/ProductPage';
import { CartPage } from './components/CartPage';
import { ShopPage } from './components/ShopPage';
import { CategoriesPage } from './components/CategoriesPage';
import { CartProvider, useCart } from './context/CartContext';

// --- Components ---

const OfferBar = () => {
  const [offer, setOffer] = useState('Welcome to ChaiPan! Free delivery on orders over ৳2,000');
  const [whatsapp, setWhatsapp] = useState('017XXXXXXXX');

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data.top_offer) setOffer(data.top_offer);
        if (data.whatsapp_number) setWhatsapp(data.whatsapp_number);
      });
  }, []);

  return (
    <div className="bg-[#D32F2F] text-white py-2 px-4 text-xs font-bold">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="hidden md:block w-1/4"></div>
        <div className="flex-1 text-center animate-pulse">
          {offer}
        </div>
        <div className="w-full md:w-1/4 flex justify-end items-center gap-4">
          <a href={`https://wa.me/${whatsapp}`} target="_blank" className="flex items-center gap-1 hover:text-black transition-colors">
            <MessageCircle size={14} /> <span className="hidden sm:inline">{whatsapp}</span>
          </a>
          <div className="flex items-center gap-2 border-l border-white/20 pl-4 ml-2">
            <Facebook size={14} className="cursor-pointer hover:text-black transition-colors" />
            <Instagram size={14} className="cursor-pointer hover:text-black transition-colors" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <OfferBar />
      <header className={cn(
        "transition-all duration-300",
        isScrolled ? "bg-black shadow-md py-2" : "bg-black/90 py-4"
      )}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#D32F2F] rounded-lg flex items-center justify-center text-white font-bold text-xl">CP</div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold tracking-tighter text-white">CHAIPAN</h1>
              <p className="text-[10px] text-[#D32F2F] font-medium tracking-widest uppercase -mt-1">Impress Smartly!</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-bold">
            <Link to="/shop" className="text-white hover:text-[#D32F2F] transition-colors">Shop</Link>
            <Link to="/categories" className="text-white hover:text-[#D32F2F] transition-colors">Categories</Link>
            <Link to="/tracking" className="text-white hover:text-[#D32F2F] transition-colors">Track Order</Link>
            <Link to="/seller/register" className="text-[#D32F2F] hover:underline">Become a Seller</Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-white hover:text-[#D32F2F] transition-colors">
              <Search size={20} />
            </button>
            <Link to="/cart" className="p-2 text-white hover:text-[#D32F2F] transition-colors relative">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-[#D32F2F] text-white text-[10px] flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/login" className="p-2 text-white hover:text-[#D32F2F] transition-colors">
              <User size={20} />
            </Link>
            <button 
              className="md:hidden p-2 text-white hover:text-[#D32F2F] transition-colors"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-0 bg-black z-[60] p-6 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#D32F2F] rounded flex items-center justify-center text-white font-bold">CP</div>
                  <span className="font-bold text-white">CHAIPAN</span>
                </div>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 text-white">
                  <X size={24} />
                </button>
              </div>
              <nav className="flex flex-col gap-6 text-2xl font-bold text-white">
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D32F2F]">Home</Link>
                <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D32F2F]">Shop</Link>
                <Link to="/categories" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D32F2F]">Categories</Link>
                <Link to="/tracking" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D32F2F]">Track Order</Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden bg-black">
      <div className="absolute inset-0 opacity-50">
        <img 
          src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=1920" 
          alt="Hero Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-block px-3 py-1 bg-[#D32F2F] text-white text-xs font-bold tracking-widest uppercase rounded mb-4">
            Student Edition 2026
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            IMPRESS <br />
            <span className="text-[#D32F2F]">SMARTLY!</span>
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-lg">
            Premium lifestyle & gift collection curated for the young and bold. 
            Quality that speaks, prices that fit.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/shop" className="px-8 py-4 bg-[#D32F2F] text-white font-bold rounded-full hover:bg-[#B71C1C] transition-all transform hover:scale-105">
              Shop Now
            </Link>
            <Link to="/categories" className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold rounded-full hover:bg-white/20 transition-all">
              Explore Categories
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FeaturedProducts = () => {
  const { addToCart } = useCart();
  const products = [
    { id: 1, name: 'Premium Leather Wallet', price: 1250, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=400', category: 'Accessories' },
    { id: 2, name: 'Minimalist Watch', price: 2400, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400', category: 'Lifestyle' },
    { id: 3, name: 'Smart Backpack', price: 3200, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400', category: 'Student Essentials' },
    { id: 4, name: 'Wireless Earbuds', price: 1850, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400', category: 'Tech' },
  ];

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image
    });
    toast.success('Added to cart!');
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h3 className="text-3xl font-black mb-2">TRENDING NOW</h3>
            <p className="text-gray-500">Handpicked favorites for you</p>
          </div>
          <Link to="/shop" className="flex items-center gap-2 text-[#D32F2F] font-bold hover:underline">
            View All <ChevronRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden mb-4">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => handleAddToCart(product)}
                  className="absolute bottom-4 left-4 right-4 bg-white py-3 rounded-xl font-bold text-sm opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 shadow-xl hover:bg-[#D32F2F] hover:text-white"
                >
                  Add to Cart
                </button>
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-[#D32F2F] cursor-pointer hover:bg-[#D32F2F] hover:text-white transition-colors">
                  <Star size={18} fill="currentColor" />
                </div>
              </div>
              <p className="text-xs text-[#D32F2F] font-bold uppercase tracking-wider mb-1">{product.category}</p>
              <h4 className="font-bold text-lg mb-1">{product.name}</h4>
              <p className="text-xl font-black">{formatPrice(product.price)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-[#D32F2F] rounded-lg flex items-center justify-center text-white font-bold text-xl">CP</div>
              <h2 className="text-xl font-bold tracking-tighter">CHAIPAN</h2>
            </div>
            <p className="text-gray-400 mb-6">
              The ultimate destination for premium student lifestyle products in Bangladesh. 
              Impress smartly with ChaiPan.
            </p>
            <div className="flex gap-4">
              {/* Social Icons Placeholder */}
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D32F2F] transition-colors cursor-pointer">FB</div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D32F2F] transition-colors cursor-pointer">IG</div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D32F2F] transition-colors cursor-pointer">TK</div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/shop" className="hover:text-white transition-colors">Shop All</Link></li>
              <li><Link to="/categories" className="hover:text-white transition-colors">Categories</Link></li>
              <li><Link to="/tracking" className="hover:text-white transition-colors">Track Order</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Customer Care</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link to="/returns" className="hover:text-white transition-colors">Returns & Refunds</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-4 text-sm">Get 10% off your first order!</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 flex-1 focus:outline-none focus:border-[#D32F2F]"
              />
              <button className="bg-[#D32F2F] px-4 py-2 rounded-lg font-bold">Join</button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2026 ChaiPan. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

const HomePage = () => (
  <main>
    <Hero />
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm">
          <div className="w-12 h-12 bg-[#D32F2F]/10 text-[#D32F2F] rounded-full flex items-center justify-center">
            <Truck size={24} />
          </div>
          <div>
            <h5 className="font-bold">Fast Delivery</h5>
            <p className="text-xs text-gray-500">Across Bangladesh</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm">
          <div className="w-12 h-12 bg-[#D32F2F]/10 text-[#D32F2F] rounded-full flex items-center justify-center">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h5 className="font-bold">Secure Payment</h5>
            <p className="text-xs text-gray-500">bKash, Nagad & More</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm">
          <div className="w-12 h-12 bg-[#D32F2F]/10 text-[#D32F2F] rounded-full flex items-center justify-center">
            <Clock size={24} />
          </div>
          <div>
            <h5 className="font-bold">24/7 Support</h5>
            <p className="text-xs text-gray-500">We are here to help</p>
          </div>
        </div>
      </div>
    </section>
    <FeaturedProducts />
    <section className="py-20 bg-[#D32F2F] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1">
          <h3 className="text-4xl md:text-6xl font-black mb-6 leading-tight">QUALITY <br /> GUARANTEED</h3>
          <p className="text-white/80 text-lg mb-8 max-w-md">
            Every product in our collection is handpicked and quality-checked to ensure the best experience for our community.
          </p>
          <Link to="/shop" className="inline-block px-10 py-4 bg-black text-white font-black rounded-full hover:bg-white hover:text-black transition-all">
            Start Shopping
          </Link>
        </div>
        <div className="flex-1 relative">
          <div className="w-full aspect-square bg-white/10 rounded-full absolute -top-20 -right-20 animate-pulse"></div>
          <img 
            src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=600" 
            alt="Quality" 
            className="relative z-10 rounded-3xl shadow-2xl rotate-3"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  </main>
);

const TrackingPage = () => {
  const [trackingId, setTrackingId] = useState('');
  const [status, setStatus] = useState<any>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId) return;
    // Mock tracking
    setStatus({
      id: trackingId,
      status: 'In Transit',
      courier: 'Steadfast Courier',
      lastUpdate: '2026-03-02 10:30 AM',
      location: 'Dhaka Sorting Center',
      history: [
        { status: 'Order Placed', time: '2026-03-01 02:00 PM', location: 'Rangpur' },
        { status: 'Picked Up', time: '2026-03-01 06:00 PM', location: 'Rangpur' },
        { status: 'In Transit', time: '2026-03-02 10:30 AM', location: 'Dhaka Sorting Center' },
      ]
    });
  };

  return (
    <main className="pt-32 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl">
          <h2 className="text-3xl font-black mb-2">TRACK YOUR ORDER</h2>
          <p className="text-gray-500 mb-8">Enter your tracking ID to see real-time updates</p>
          
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4 mb-12">
            <input 
              type="text" 
              placeholder="e.g. CP-12345678" 
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              className="flex-1 bg-gray-100 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#D32F2F] outline-none font-bold"
            />
            <button className="bg-[#D32F2F] text-white px-10 py-4 rounded-2xl font-black hover:bg-black transition-all">
              Track Now
            </button>
          </form>

          {status && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-center p-6 bg-[#D32F2F]/5 rounded-2xl border border-[#D32F2F]/10">
                <div>
                  <p className="text-xs text-[#D32F2F] font-bold uppercase mb-1">Current Status</p>
                  <h4 className="text-2xl font-black">{status.status}</h4>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 font-bold uppercase mb-1">Courier</p>
                  <h4 className="font-bold">{status.courier}</h4>
                </div>
              </div>

              <div className="relative pl-8 space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-200">
                {status.history.map((item: any, idx: number) => (
                  <div key={idx} className="relative">
                    <div className={cn(
                      "absolute -left-[27px] top-1 w-4 h-4 rounded-full border-4 border-white shadow-sm",
                      idx === 0 ? "bg-[#D32F2F]" : "bg-gray-300"
                    )}></div>
                    <div>
                      <h5 className="font-bold text-lg">{item.status}</h5>
                      <p className="text-sm text-gray-500">{item.time} • {item.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
};

const LoginPage = () => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 11) return toast.error('Enter valid phone number');
    toast.success('OTP sent to ' + phone);
    setStep(2);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === '1234') {
      toast.success('Login Successful!');
      navigate('/');
    } else {
      toast.error('Invalid OTP. Use 1234');
    }
  };

  return (
    <main className="pt-32 pb-20 min-h-screen bg-gray-50 flex items-center">
      <div className="max-w-md mx-auto px-4 w-full">
        <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
          <div className="w-16 h-16 bg-[#D32F2F] rounded-2xl flex items-center justify-center text-white font-bold text-3xl mx-auto mb-6">CP</div>
          <h2 className="text-2xl font-black mb-2">WELCOME BACK</h2>
          <p className="text-gray-500 mb-8">Login with your mobile number</p>

          {step === 1 ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="text-left">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="01XXXXXXXXX" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-gray-100 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#D32F2F] outline-none font-bold mt-1"
                />
              </div>
              <button className="w-full bg-[#D32F2F] text-white py-4 rounded-2xl font-black hover:bg-black transition-all">
                Send OTP
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-4">
              <div className="text-left">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">Enter 4-Digit OTP</label>
                <input 
                  type="text" 
                  placeholder="XXXX" 
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full bg-gray-100 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#D32F2F] outline-none font-bold text-center tracking-[1em] mt-1"
                />
              </div>
              <button className="w-full bg-[#D32F2F] text-white py-4 rounded-2xl font-black hover:bg-black transition-all">
                Verify & Login
              </button>
              <button 
                type="button"
                onClick={() => setStep(1)}
                className="text-sm text-gray-500 font-bold hover:text-[#D32F2F]"
              >
                Change Phone Number
              </button>
            </form>
          )}

          <p className="mt-8 text-sm text-gray-400">
            By continuing, you agree to our <span className="text-black font-bold">Terms</span> and <span className="text-black font-bold">Privacy Policy</span>.
          </p>
        </div>
      </div>
    </main>
  );
};

// --- Main App ---

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-white font-sans selection:bg-[#D32F2F] selection:text-white">
          <Toaster position="top-center" />
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tracking" element={<TrackingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/seller" element={<SellerDashboard />} />
            <Route path="/product/:slug" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            {/* Add more routes as needed */}
          </Routes>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}
