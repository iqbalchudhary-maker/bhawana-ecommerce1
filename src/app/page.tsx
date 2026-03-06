"use client";

import { useEffect, useState, useContext } from "react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import { CartContext } from "@/components/CartContext"; // Cart access karne ke liye

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const { cart } = useContext(CartContext) as any;

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
      setFiltered(data);
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      
      {/* MODERN NAVBAR */}
      <nav className="nav-glass px-6">
        <div className="max-w-7xl mx-auto py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black italic tracking-tighter text-secondary">
            BHAWANA-store<span className="text-primary">.</span>
          </h1>
          <div className="flex items-center gap-8 font-semibold">
            <a href="/" className="hover:text-primary transition">Home</a>
            <div className="relative cursor-pointer hover:scale-105 transition">
              🛒 <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">{cart.length}</span>
            </div>
            <a href="/admin/login" className="btn-primary">Admin</a>
          </div>
        </div>
      </nav>

      {/* REFINED BANNER */}
      <header className="relative py-32 bg-secondary text-center overflow-hidden">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative z-10 px-6">
          <h1 className="text-6xl md:text-9xl font-extrabold text-white tracking-tighter mb-6">
            BEYOND <span className="text-primary">LIMITS</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-10">
            Premium tech, aesthetic design, and lightning-fast delivery. Your future gear starts here.
          </p>
          <button className="bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-blue-700 transition shadow-2xl shadow-blue-600/30">
            View Collection
          </button>
        </motion.div>
      </header>

      {/* PRODUCTS SECTION */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <h2 className="text-5xl font-bold tracking-tight">Trending Now</h2>
          <SearchBar onSearch={(v) => setFiltered(products.filter(p => p.name.toLowerCase().includes(v.toLowerCase())))} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map((product) => (
            <motion.div key={product.id} className="product-card hover:border-primary/30" whileHover={{ y: -12, transition: { duration: 0.2 } }}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </main>

      {/* MODERN FOOTER */}
      <footer className="bg-slate-950 text-white py-20 border-t border-gray-800">
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
    
    {/* Brand Section */}
    <div className="col-span-1 md:col-span-2">
      <h3 className="text-3xl font-black italic tracking-tighter mb-4">
        BHAWANA<span className="text-blue-600">.</span>
      </h3>
      <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
        Empowering your lifestyle with curated premium tech. 
        Quality, precision, and speed in every delivery.
      </p>
    </div>

    {/* Links */}
    <div>
      <h4 className="font-bold text-lg mb-6 text-white">Explore</h4>
      <ul className="text-gray-400 text-sm space-y-4">
        {['Shop All', 'New Arrivals', 'Track Order', 'Support'].map((link) => (
          <li key={link} className="hover:text-blue-500 cursor-pointer transition-colors">
            {link}
          </li>
        ))}
      </ul>
    </div>

    {/* Newsletter */}
    <div>
      <h4 className="font-bold text-lg mb-6 text-white">Stay Updated</h4>
      <div className="flex flex-col gap-3">
        <input 
          type="email" 
          placeholder="Enter your email" 
          className="bg-gray-900 border border-gray-800 p-3 rounded-xl w-full text-sm focus:outline-none focus:border-blue-600 transition" 
        />
        <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-sm font-bold transition">
          Subscribe
        </button>
      </div>
    </div>
  </div>

  {/* Bottom Bar */}
  <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
    <p>© 2026 Bhawana Ecommerce. All rights reserved.</p>
    <div className="flex gap-6 mt-4 md:mt-0">
      <span className="hover:text-gray-300 cursor-pointer">Privacy Policy</span>
      <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
    </div>
  </div>
</footer>
    </div>
  );
}