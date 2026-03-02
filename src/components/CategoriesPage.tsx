import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export const CategoriesPage = () => {
  const categories = [
    { id: 1, name: 'Student Essentials', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600', count: 124, slug: 'student-essentials' },
    { id: 2, name: 'Accessories', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=600', count: 86, slug: 'accessories' },
    { id: 3, name: 'Lifestyle', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600', count: 42, slug: 'lifestyle' },
    { id: 4, name: 'Tech & Gadgets', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600', count: 28, slug: 'tech' },
    { id: 5, name: 'Gift Boxes', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600', count: 15, slug: 'gifts' },
    { id: 6, name: 'Stationery', image: 'https://images.unsplash.com/photo-1591129841117-3adfd313e34f?auto=format&fit=crop&q=80&w=600', count: 56, slug: 'stationery' },
  ];

  return (
    <main className="pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-black mb-2">EXPLORE CATEGORIES</h2>
          <p className="text-gray-500">Find exactly what you're looking for</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <motion.div 
              key={category.id}
              whileHover={{ scale: 1.02 }}
              className="group relative h-80 rounded-3xl overflow-hidden shadow-xl"
            >
              <img 
                src={category.image} 
                alt={category.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-xs font-bold uppercase tracking-widest text-[#D32F2F] mb-2">{category.count} Products</p>
                <h3 className="text-3xl font-black mb-4">{category.name}</h3>
                <Link 
                  to={`/shop?category=${category.slug}`}
                  className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#D32F2F] hover:text-white transition-all"
                >
                  View Collection <ChevronRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
};
