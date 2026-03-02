import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ChevronDown, Star, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { formatPrice, cn } from '../lib/utils';
import { useCart } from '../context/CartContext';
import { toast } from 'react-hot-toast';

export const ShopPage = () => {
  const [sortBy, setSortBy] = useState('newest');
  const { addToCart } = useCart();
  
  const products = [
    { id: 1, name: 'Premium Leather Wallet', price: 1250, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=400', category: 'Accessories', slug: 'leather-wallet' },
    { id: 2, name: 'Minimalist Watch', price: 2400, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400', category: 'Lifestyle', slug: 'minimalist-watch' },
    { id: 3, name: 'Smart Backpack', price: 3200, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400', category: 'Student Essentials', slug: 'smart-backpack' },
    { id: 4, name: 'Wireless Earbuds', price: 1850, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400', category: 'Tech', slug: 'wireless-earbuds' },
    { id: 5, name: 'Canvas Tote Bag', price: 450, image: 'https://images.unsplash.com/photo-1544816153-199d88248314?auto=format&fit=crop&q=80&w=400', category: 'Accessories', slug: 'tote-bag' },
    { id: 6, name: 'Desk Organizer', price: 850, image: 'https://images.unsplash.com/photo-1591129841117-3adfd313e34f?auto=format&fit=crop&q=80&w=400', category: 'Student Essentials', slug: 'desk-organizer' },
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
    <main className="pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div>
            <h2 className="text-4xl font-black mb-2">ALL PRODUCTS</h2>
            <p className="text-gray-500">Showing {products.length} items</p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full bg-gray-50 border-none rounded-2xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-[#D32F2F] outline-none font-bold"
              />
            </div>
            <button className="p-3 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
              <Filter size={20} />
            </button>
            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-50 border-none rounded-2xl pl-4 pr-10 py-3 focus:ring-2 focus:ring-[#D32F2F] outline-none font-bold appearance-none"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Link to={`/product/${product.slug}`}>
                <div className="relative aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden mb-4">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-[#D32F2F] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Star size={18} fill="currentColor" />
                  </div>
                </div>
              </Link>
              <p className="text-xs text-[#D32F2F] font-bold uppercase tracking-wider mb-1">{product.category}</p>
              <h4 className="font-bold text-lg mb-1">{product.name}</h4>
              <div className="flex justify-between items-center">
                <p className="text-xl font-black">{formatPrice(product.price)}</p>
                <button 
                  onClick={() => handleAddToCart(product)}
                  className="p-2 bg-gray-50 rounded-xl hover:bg-[#D32F2F] hover:text-white transition-all"
                >
                  <ShoppingBag size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
};
