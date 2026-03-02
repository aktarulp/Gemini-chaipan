import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ShieldCheck, 
  Truck,
  CreditCard,
  MapPin,
  Phone,
  ShoppingCart
} from 'lucide-react';
import { motion } from 'motion/react';
import { formatPrice, cn } from '../lib/utils';
import { toast } from 'react-hot-toast';

export const CartPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Cart, 2: Checkout
  const [items, setItems] = useState([
    { id: 1, name: 'Premium Leather Wallet', price: 1250, quantity: 1, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=200' },
    { id: 2, name: 'Minimalist Watch', price: 2400, quantity: 1, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=200' },
  ]);

  const [shipping, setShipping] = useState({
    name: '',
    phone: '',
    address: '',
    city: 'Dhaka',
    area: ''
  });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCharge = shipping.city === 'Rangpur' ? 60 : 120;
  const total = subtotal + deliveryCharge;

  const updateQty = (id: number, delta: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
    toast.success('Item removed');
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Order Placed Successfully!');
    navigate('/tracking');
  };

  if (items.length === 0) {
    return (
      <main className="pt-40 pb-20 text-center">
        <div className="max-w-md mx-auto px-4">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
            <ShoppingCart size={40} />
          </div>
          <h2 className="text-3xl font-black mb-4">YOUR CART IS EMPTY</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
          <Link to="/shop" className="inline-block bg-[#D32F2F] text-white px-10 py-4 rounded-2xl font-black">
            Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-12">
          <div className={cn(
            "flex items-center gap-2 font-black text-sm uppercase tracking-widest",
            step === 1 ? "text-[#D32F2F]" : "text-gray-400"
          )}>
            <span className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center border-2",
              step === 1 ? "border-[#D32F2F] bg-[#D32F2F] text-white" : "border-gray-300"
            )}>1</span>
            Cart
          </div>
          <div className="w-12 h-[2px] bg-gray-200"></div>
          <div className={cn(
            "flex items-center gap-2 font-black text-sm uppercase tracking-widest",
            step === 2 ? "text-[#D32F2F]" : "text-gray-400"
          )}>
            <span className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center border-2",
              step === 2 ? "border-[#D32F2F] bg-[#D32F2F] text-white" : "border-gray-300"
            )}>2</span>
            Checkout
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {step === 1 ? (
              <div className="space-y-4">
                {items.map((item) => (
                  <motion.div 
                    layout
                    key={item.id}
                    className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-6"
                  >
                    <div className="w-24 h-24 bg-gray-100 rounded-2xl overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg mb-1">{item.name}</h4>
                      <p className="text-[#D32F2F] font-black">{formatPrice(item.price)}</p>
                    </div>
                    <div className="flex items-center bg-gray-50 rounded-xl p-1">
                      <button onClick={() => updateQty(item.id, -1)} className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-colors">-</button>
                      <span className="w-8 text-center font-bold">{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-colors">+</button>
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <Trash2 size={20} />
                    </button>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="text-2xl font-black mb-8">SHIPPING DETAILS</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase ml-1">Full Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#D32F2F] outline-none font-bold"
                        value={shipping.name}
                        onChange={e => setShipping({...shipping, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase ml-1">Phone Number</label>
                      <input 
                        type="tel" 
                        placeholder="01XXXXXXXXX"
                        className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#D32F2F] outline-none font-bold"
                        value={shipping.phone}
                        onChange={e => setShipping({...shipping, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">Shipping Address</label>
                    <textarea 
                      placeholder="House #, Road #, Area..."
                      rows={3}
                      className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#D32F2F] outline-none font-bold resize-none"
                      value={shipping.address}
                      onChange={e => setShipping({...shipping, address: e.target.value})}
                    ></textarea>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase ml-1">City</label>
                      <select 
                        className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#D32F2F] outline-none font-bold appearance-none"
                        value={shipping.city}
                        onChange={e => setShipping({...shipping, city: e.target.value})}
                      >
                        <option value="Dhaka">Dhaka</option>
                        <option value="Rangpur">Rangpur</option>
                        <option value="Chittagong">Chittagong</option>
                        <option value="Sylhet">Sylhet</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase ml-1">Area</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Dhanmondi"
                        className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#D32F2F] outline-none font-bold"
                        value={shipping.area}
                        onChange={e => setShipping({...shipping, area: e.target.value})}
                      />
                    </div>
                  </div>
                </form>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-black mb-6">ORDER SUMMARY</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="font-bold text-black">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Delivery Charge</span>
                  <span className="font-bold text-black">{formatPrice(deliveryCharge)}</span>
                </div>
                <div className="border-t border-gray-50 pt-4 flex justify-between items-end">
                  <span className="font-bold">Total</span>
                  <span className="text-3xl font-black text-[#D32F2F]">{formatPrice(total)}</span>
                </div>
              </div>

              {step === 1 ? (
                <button 
                  onClick={() => setStep(2)}
                  className="w-full bg-black text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-[#D32F2F] transition-all"
                >
                  Checkout <ArrowRight size={20} />
                </button>
              ) : (
                <button 
                  onClick={handlePlaceOrder}
                  className="w-full bg-[#D32F2F] text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl shadow-[#D32F2F]/20"
                >
                  Place Order {formatPrice(total)}
                </button>
              )}
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-4">
              <div className="flex items-center gap-3 text-xs font-bold text-gray-500">
                <ShieldCheck size={16} className="text-green-500" />
                Secure Checkout Guaranteed
              </div>
              <div className="flex items-center gap-3 text-xs font-bold text-gray-500">
                <Truck size={16} className="text-blue-500" />
                Fast Delivery Across Bangladesh
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
