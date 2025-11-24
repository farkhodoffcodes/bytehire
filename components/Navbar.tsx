import React from 'react';
import { Menu } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-black font-bold">
            :::
          </div>
          <span className="text-xl font-semibold tracking-tight text-white">ByteHire</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <a href="#" className="hover:text-emerald-400 transition-colors">App</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Pricing</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">About Us</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Blog</a>
        </div>

        <div className="flex items-center gap-4">
             <button className="hidden md:block px-6 py-2 rounded-full border border-gray-600 hover:border-emerald-400 text-sm font-medium transition-all hover:bg-emerald-950/30">
            Log in
          </button>
          <button className="px-6 py-2 rounded-full bg-transparent border border-white hover:bg-emerald-500 hover:border-emerald-500 hover:text-black transition-all text-sm font-medium">
            Get started
          </button>
          <button className="md:hidden text-white">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;