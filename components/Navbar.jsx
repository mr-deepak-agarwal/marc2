"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Phone, Menu, X, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 bg-white border-b border-gray-100 z-50">
      <div className="max-w-[1400px] mx-auto px-8 py-5">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-11 h-11 bg-emerald-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">MARC.</span>
          </Link>

          <div className="hidden lg:flex items-center space-x-10">
            <a href="#home" className="text-[15px] font-medium text-emerald-600 hover:text-emerald-700 transition-colors">Home</a>
            <a href="#about" className="text-[15px] font-medium text-gray-700 hover:text-emerald-600 transition-colors">About</a>
            <a href="#services" className="text-[15px] font-medium text-gray-700 hover:text-emerald-600 transition-colors">Services</a>
            <a href="#portfolio" className="text-[15px] font-medium text-gray-700 hover:text-emerald-600 transition-colors">Portfolio</a>
            <a href="#blog" className="text-[15px] font-medium text-gray-700 hover:text-emerald-600 transition-colors">Blog</a>
            <a href="#contact" className="text-[15px] font-medium text-gray-700 hover:text-emerald-600 transition-colors">Contact</a>
          </div>

          <div className="hidden lg:flex items-center space-x-6">
            <a href="tel:+919359628675" className="flex items-center text-[15px] font-medium text-gray-700 hover:text-emerald-600 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              +91 93596 28675
            </a>
            <div className="flex items-center space-x-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 text-gray-600 rounded-full border border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:text-emerald-600 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 text-gray-600 rounded-full border border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:text-emerald-600 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 text-gray-600 rounded-full border border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:text-emerald-600 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="lg:hidden"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden mt-6 pb-4 space-y-4">
            <a href="#home" className="block text-emerald-600 font-medium">Home</a>
            <a href="#about" className="block text-gray-700 font-medium">About</a>
            <a href="#services" className="block text-gray-700 font-medium">Services</a>
            <a href="#portfolio" className="block text-gray-700 font-medium">Portfolio</a>
            <a href="#contact" className="block text-gray-700 font-medium">Contact</a>
          </div>
        )}
      </div>
    </nav>
  );
}