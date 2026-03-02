import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings, 
  TrendingUp, 
  DollarSign, 
  Truck,
  Plus,
  Search,
  Filter,
  MoreVertical,
  ChevronRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { motion } from 'motion/react';
import { cn, formatPrice } from '../lib/utils';

const data = [
  { name: 'Mon', sales: 4000, revenue: 2400 },
  { name: 'Tue', sales: 3000, revenue: 1398 },
  { name: 'Wed', sales: 2000, revenue: 9800 },
  { name: 'Thu', sales: 2780, revenue: 3908 },
  { name: 'Fri', sales: 1890, revenue: 4800 },
  { name: 'Sat', sales: 2390, revenue: 3800 },
  { name: 'Sun', sales: 3490, revenue: 4300 },
];

const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-3 rounded-2xl", color)}>
        <Icon size={24} className="text-white" />
      </div>
      {trend && (
        <span className={cn(
          "text-xs font-bold px-2 py-1 rounded-full",
          trend > 0 ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
        )}>
          {trend > 0 ? '+' : ''}{trend}%
        </span>
      )}
    </div>
    <p className="text-gray-500 text-sm font-medium">{title}</p>
    <h3 className="text-2xl font-black mt-1">{value}</h3>
  </div>
);

export const AdminDashboard = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black">ADMIN CONSOLE</h2>
          <p className="text-gray-500">Welcome back, Super Admin</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors">
            <Search size={20} />
          </button>
          <button className="bg-[#D32F2F] text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-[#D32F2F]/20 hover:bg-black transition-all flex items-center gap-2">
            <Plus size={20} /> New Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Revenue" value="৳450,230" icon={DollarSign} trend={12} color="bg-blue-500" />
        <StatCard title="Total Orders" value="1,240" icon={ShoppingCart} trend={8} color="bg-purple-500" />
        <StatCard title="Active Sellers" value="48" icon={Users} trend={-2} color="bg-orange-500" />
        <StatCard title="Delivery Success" value="94.2%" icon={Truck} trend={5} color="bg-green-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-8">
            <h4 className="font-black text-xl">REVENUE OVERVIEW</h4>
            <select className="bg-gray-50 border-none rounded-xl px-4 py-2 text-sm font-bold outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D32F2F" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#D32F2F" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#999' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#999' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#D32F2F" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h4 className="font-black text-xl mb-8">TOP SELLERS</h4>
          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center font-bold text-gray-500">S{i}</div>
                  <div>
                    <p className="font-bold text-sm">Seller Shop {i}</p>
                    <p className="text-xs text-gray-500">124 Orders</p>
                  </div>
                </div>
                <p className="font-black text-sm">৳{45000 - i * 5000}</p>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 rounded-xl border border-gray-100 font-bold text-sm hover:bg-gray-50 transition-colors">
            View All Sellers
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-bottom border-gray-50 flex justify-between items-center">
          <h4 className="font-black text-xl">RECENT ORDERS</h4>
          <button className="text-[#D32F2F] font-bold text-sm hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-xs font-bold uppercase tracking-wider">
                <th className="px-8 py-4">Order ID</th>
                <th className="px-8 py-4">Customer</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Amount</th>
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-6 font-bold text-sm">#CP-9823{i}</td>
                  <td className="px-8 py-6">
                    <p className="font-bold text-sm">Customer Name {i}</p>
                    <p className="text-xs text-gray-500">0171234567{i}</p>
                  </td>
                  <td className="px-8 py-6">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-black uppercase",
                      i % 2 === 0 ? "bg-green-100 text-green-600" : "bg-orange-100 text-orange-600"
                    )}>
                      {i % 2 === 0 ? 'Delivered' : 'Processing'}
                    </span>
                  </td>
                  <td className="px-8 py-6 font-black text-sm">৳1,250</td>
                  <td className="px-8 py-6 text-sm text-gray-500">Mar 02, 2026</td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
