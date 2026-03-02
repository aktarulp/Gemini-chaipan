import React from 'react';
import { 
  Package, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp, 
  Plus,
  MoreVertical,
  ChevronRight,
  Clock,
  CheckCircle2,
  XCircle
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
  Line
} from 'recharts';
import { cn, formatPrice } from '../lib/utils';

const data = [
  { name: 'Mon', sales: 1200 },
  { name: 'Tue', sales: 2100 },
  { name: 'Wed', sales: 800 },
  { name: 'Thu', sales: 1600 },
  { name: 'Fri', sales: 2400 },
  { name: 'Sat', sales: 3200 },
  { name: 'Sun', sales: 2800 },
];

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
    <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4", color)}>
      <Icon size={24} className="text-white" />
    </div>
    <p className="text-gray-500 text-sm font-medium">{title}</p>
    <h3 className="text-2xl font-black mt-1">{value}</h3>
  </div>
);

export const SellerDashboard = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black">SELLER PANEL</h2>
          <p className="text-gray-500">Shop: Student Essentials BD</p>
        </div>
        <button className="bg-[#D32F2F] text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-[#D32F2F]/20 hover:bg-black transition-all flex items-center gap-2">
          <Plus size={20} /> Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Sales" value="৳84,200" icon={DollarSign} color="bg-green-500" />
        <StatCard title="Orders" value="42" icon={ShoppingCart} color="bg-blue-500" />
        <StatCard title="Pending" value="12" icon={Clock} color="bg-orange-500" />
        <StatCard title="Net Earnings" value="৳75,780" icon={TrendingUp} color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h4 className="font-black text-xl mb-8">SALES PERFORMANCE</h4>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#999' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#999' }} />
                <Tooltip 
                  cursor={{ fill: '#f9fafb' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="sales" fill="#D32F2F" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h4 className="font-black text-xl mb-8">QUICK ACTIONS</h4>
          <div className="space-y-4">
            <button className="w-full p-4 bg-gray-50 rounded-2xl flex items-center justify-between hover:bg-gray-100 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Package size={20} className="text-[#D32F2F]" />
                </div>
                <span className="font-bold text-sm">Manage Inventory</span>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-black transition-colors" />
            </button>
            <button className="w-full p-4 bg-gray-50 rounded-2xl flex items-center justify-between hover:bg-gray-100 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <DollarSign size={20} className="text-green-500" />
                </div>
                <span className="font-bold text-sm">Withdraw Earnings</span>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-black transition-colors" />
            </button>
            <button className="w-full p-4 bg-gray-50 rounded-2xl flex items-center justify-between hover:bg-gray-100 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <TrendingUp size={20} className="text-blue-500" />
                </div>
                <span className="font-bold text-sm">Sales Reports</span>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-black transition-colors" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-bottom border-gray-50 flex justify-between items-center">
          <h4 className="font-black text-xl">YOUR ORDERS</h4>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-100 rounded-xl text-xs font-bold">All</button>
            <button className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-black">Pending</button>
            <button className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-black">Shipped</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-xs font-bold uppercase tracking-wider">
                <th className="px-8 py-4">Order</th>
                <th className="px-8 py-4">Product</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Earnings</th>
                <th className="px-8 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[1, 2, 3].map((i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-6">
                    <p className="font-bold text-sm">#ORD-552{i}</p>
                    <p className="text-xs text-gray-500">2 mins ago</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg"></div>
                      <p className="font-bold text-sm">Premium Wallet</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-[10px] font-black uppercase">
                      New Order
                    </span>
                  </td>
                  <td className="px-8 py-6 font-black text-sm">৳1,125</td>
                  <td className="px-8 py-6">
                    <div className="flex gap-2">
                      <button className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors">
                        <CheckCircle2 size={18} />
                      </button>
                      <button className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
                        <XCircle size={18} />
                      </button>
                    </div>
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
