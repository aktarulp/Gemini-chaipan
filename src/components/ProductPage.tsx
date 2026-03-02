import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Star, 
  Truck, 
  ShieldCheck, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  Heart, 
  Share2,
  ShoppingCart,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';
import { formatPrice, cn } from '../lib/utils';
import { toast } from 'react-hot-toast';
import { useCart } from '../context/CartContext';

export const ProductPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart } = useCart();

  // Mock product
  const product = {
    id: '1',
    name: 'Premium Student Leather Wallet',
    price: 1250,
    oldPrice: 1800,
    description: 'Handcrafted premium leather wallet designed for students. Features multiple card slots, a transparent ID window, and a sleek minimalist design that fits perfectly in your pocket.',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1550520920-27af50c14763?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Accessories',
    seller: 'Student Essentials BD',
    rating: 4.8,
    reviews: 124,
    stock: 15
  };

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      image: product.images[0]
    });
    toast.success('Added to cart!');
  };

  return (
    <main className="pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-black mb-8 font-bold transition-colors"
        >
          <ChevronLeft size={20} /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden relative">
              <motion.img 
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={product.images[selectedImage]} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:text-[#D32F2F] transition-colors">
                  <Heart size={20} />
                </button>
                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:text-[#D32F2F] transition-colors">
                  <Share2 size={20} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    "aspect-square rounded-2xl overflow-hidden border-2 transition-all",
                    selectedImage === idx ? "border-[#D32F2F]" : "border-transparent opacity-60"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <p className="text-[#D32F2F] font-bold uppercase tracking-widest text-sm mb-2">{product.category}</p>
              <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1 text-orange-400">
                  <Star size={18} fill="currentColor" />
                  <span className="text-black font-bold ml-1">{product.rating}</span>
                </div>
                <span className="text-gray-400">|</span>
                <span className="text-gray-500 font-medium">{product.reviews} Reviews</span>
                <span className="text-gray-400">|</span>
                <span className="text-green-600 font-bold">In Stock</span>
              </div>
              <div className="flex items-end gap-4">
                <span className="text-4xl font-black">{formatPrice(product.price)}</span>
                <span className="text-xl text-gray-400 line-through mb-1">{formatPrice(product.oldPrice)}</span>
                <span className="bg-red-100 text-[#D32F2F] px-3 py-1 rounded-lg text-sm font-black mb-1">
                  -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                </span>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-3xl mb-8">
              <h4 className="font-bold mb-2">Description</h4>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center bg-gray-100 rounded-2xl p-1">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center font-bold hover:bg-white rounded-xl transition-colors"
                >
                  -
                </button>
                <span className="w-12 text-center font-black">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center font-bold hover:bg-white rounded-xl transition-colors"
                >
                  +
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-[#D32F2F] text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl shadow-[#D32F2F]/20"
              >
                <ShoppingCart size={20} /> Add to Cart
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                  <Truck size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold">Free Delivery</p>
                  <p className="text-[10px] text-gray-500">Orders over ৳2,000</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl">
                <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold">Authentic Product</p>
                  <p className="text-[10px] text-gray-500">100% Guaranteed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
