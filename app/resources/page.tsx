"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Sparkles, MessageCircle, Mail } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { DIGITAL_PRODUCTS } from '../constants';
import ResourceCard from '../components/ResourceCard';


const  ResourcesPage: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const productTypes = ['All', 'Code', 'Template', 'PDF', 'Course', 'UI Kit'];

  const filteredProducts = DIGITAL_PRODUCTS.filter((product) => {
    const matchesType = filterType === 'All' || product.type === filterType;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <>
      <SEOHead 
        title="Digital Products & Resources" 
        description="Premium templates, code kits, and courses to help developers and businesses scale faster." 
      />

      <div className="min-h-screen bg-gray-50 pb-20">
        
        {/* --- HERO SECTION --- */}
        <section className="pt-32 pb-16 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                Tools for <span className="text-blue-600">Growth</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                A curated collection of production-ready code, Notion systems, and guides to help you build better and faster.
              </p>
            </motion.div>

            {/* Controls */}
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
              
              {/* Search */}
              <div className="relative w-full md:w-auto md:grow max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Filters */}
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
                {productTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                      filterType === type 
                        ? 'bg-gray-900 text-white shadow-lg' 
                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- GRID SECTION --- */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <ResourceCard key={product.id} product={product} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <div className="inline-block p-4 bg-gray-100 rounded-full mb-4">
                <Filter size={32} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">No products found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your search or filters.</p>
              <button 
                onClick={() => {setFilterType('All'); setSearchQuery('');}}
                className="mt-6 text-blue-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* --- CTA SECTION --- */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
           <div className="bg-linear-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-white text-center shadow-xl shadow-blue-200">
             <div className="inline-block p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm">
               <Sparkles size={24} className="text-yellow-300" />
             </div>
             <h2 className="text-3xl font-bold mb-4">Need a Custom Solution?</h2>
             <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
               If you need a specific tool, template, or functionality that isn't listed here, I am open to custom development commissions.
             </p>
             <div className="flex flex-col sm:flex-row justify-center gap-4">
               <a 
                 href="https://wa.me/"
                 target="_blank"
                 rel="noreferrer"
                 className="px-6 py-3 bg-white text-blue-700 rounded-lg font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
               >
                 <MessageCircle size={18} /> Chat on WhatsApp
               </a>
               <a 
                 href="mailto:hello@sadafshahab.dev"
                 className="px-6 py-3 bg-blue-800 text-white border border-blue-600 rounded-lg font-bold hover:bg-blue-900 transition-colors flex items-center justify-center gap-2"
               >
                 <Mail size={18} /> Email Me
               </a>
             </div>
           </div>
        </section>
      </div>
    </>
  );
};

export default ResourcesPage;