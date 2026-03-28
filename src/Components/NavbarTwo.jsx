import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FiSearch, 
  FiChevronDown, 
  FiUser, 
  FiHeart, 
  FiMenu, 
  FiX 
} from 'react-icons/fi';
import { BsBasket3 } from 'react-icons/bs'; // Using Bootstrap basket to closely match the image

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Define brand color to match the image exactly
  const brandRed = '#ef3f3e'; 

  // Navigation Links Data
  const navLinks = [
   
    { name: "About", to: "/about", hasDropdown: false,},
    { name: "Shop", to: "/shop", hasDropdown: true,  },
    { name: "Blog", to: "/blog", hasDropdown: false,  },
    { name: "Contact", to: "/contact", hasDropdown: false,  },
  ];

  return (
    <nav className="w-full bg-white border-b border-gray-200 font-sans relative z-50">
      
      {/* =========================================
          DESKTOP VIEW (Hidden on Mobile)
          ========================================= */}
      <div className="hidden lg:flex w-full max-w-[1700px] mx-auto h-[120px]">
        
        {/* 1. Logo Section */}
        <div className="w-[280px] flex-shrink-0 border-r border-gray-200 flex items-center justify-center">
          <a href="/" className="text-[34px] font-extrabold tracking-tighter text-black">
            MyShop
          </a>
        </div>

        {/* 2. Main Middle Section */}
        <div className="flex-1 flex flex-col justify-center px-10">
          
          {/* Top Row: Search & Info */}
          <div className="flex justify-between items-center mb-5">
            
            {/* Search Bar */}
            <div className="flex w-full max-w-[650px] border border-gray-200 rounded-sm overflow-hidden h-[45px] focus-within:border-gray-400 transition-colors">
              <div className="px-4 flex items-center text-red-500">
                <FiSearch className="text-[18px]" style={{ color: brandRed }} />
              </div>
              <input 
                type="text" 
                placeholder="Search products..." 
                className="flex-1 outline-none text-[14px] placeholder-gray-400 text-gray-700" 
              />
              <button 
                className="text-white px-8 font-bold text-[14px] hover:brightness-90 transition-all duration-300"
                style={{ backgroundColor: brandRed }}
              >
                Search
              </button>
            </div>

            {/* Info & Shipping Block */}
            <div className="flex items-center ml-4">
              {/* Phone Info */}
              <div className="flex flex-col text-right pr-6">
                <span className="font-extrabold text-[15px] leading-tight text-black">+84 800 456 789</span>
                <span className="text-[11px] text-gray-500 font-semibold tracking-wide mt-0.5">CALL US FREE</span>
              </div>

              {/* Vertical Line */}
              <div className="h-9 w-[1px] bg-gray-200"></div>

              {/* Shipping Info */}
              <div className="flex flex-col text-left pl-6 pr-4">
                <span className="font-extrabold text-[15px] leading-tight text-black">FREE SHIPPING</span>
                <span className="text-[11px] text-gray-500 font-semibold tracking-wide mt-0.5">ON ORDERS OVER $150.00</span>
              </div>
            </div>
          </div>

          {/* Bottom Row: Navigation Links */}
          <ul className="flex space-x-10">
            {navLinks.map((link, index) => (
              <li key={index} className="flex items-center group cursor-pointer relative">
                {link.to ? (
                  <Link to={link.to} className={`flex items-center text-[15px] font-bold transition-colors duration-300 ${link.isActive || link.active ? 'text-[#ef3f3e]' : 'text-black group-hover:text-[#ef3f3e]'}`}>
                    <span>{link.name}</span>
                    {link.hasDropdown && (
                      <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.2 }}>
                        <FiChevronDown className={`ml-1.5 text-sm mt-0.5 transition-colors duration-300 ${link.isActive || link.active ? 'text-[#ef3f3e]' : 'text-gray-400 group-hover:text-[#ef3f3e]'}`} />
                      </motion.div>
                    )}
                  </Link>
                ) : (
                  <div className={`text-[15px] font-bold transition-colors duration-300 ${link.isActive || link.active ? 'text-[#ef3f3e]' : 'text-black group-hover:text-[#ef3f3e]'}`}>
                    <span>{link.name}</span>
                    {link.hasDropdown && (
                      <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.2 }}>
                        <FiChevronDown className={`ml-1.5 text-sm mt-0.5 transition-colors duration-300 ${link.isActive || link.active ? 'text-[#ef3f3e]' : 'text-gray-400 group-hover:text-[#ef3f3e]'}`} />
                      </motion.div>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Right Icons Section */}
        <div className="flex items-center space-x-7 pr-10 pl-6 border-l border-gray-100">
          <button className="text-[26px] text-black hover:text-[#ef3f3e] transition-colors duration-300">
            <FiUser />
          </button>
          
          <button className="relative text-[26px] text-black hover:text-[#ef3f3e] transition-colors duration-300">
            <FiHeart />
            <span 
              className="absolute -top-1.5 -right-2.5 text-white text-[10px] font-bold rounded-full h-[18px] w-[18px] flex items-center justify-center border border-white"
              style={{ backgroundColor: brandRed }}
            >
              0
            </span>
          </button>
          
          <button className="relative flex items-center text-black hover:text-[#ef3f3e] transition-colors duration-300 group">
            <div className="relative text-[24px] mr-3">
              <BsBasket3 />
              <span 
                className="absolute -top-2 -right-3 text-white text-[10px] font-bold rounded-full h-[18px] w-[18px] flex items-center justify-center border border-white"
                style={{ backgroundColor: brandRed }}
              >
                0
              </span>
            </div>
            <span className="font-extrabold text-[16px] text-black group-hover:text-[#ef3f3e] transition-colors duration-300">
              $0.00
            </span>
          </button>
        </div>

      </div>

      {/* =========================================
          MOBILE VIEW (Hidden on Desktop)
          ========================================= */}
      <div className="lg:hidden flex justify-between items-center px-4 py-4 h-[70px]">
        {/* Hamburger Icon */}
        <button onClick={() => setIsMobileMenuOpen(true)} className="text-2xl text-black p-2 -ml-2">
          <FiMenu />
        </button>

        {/* Mobile Logo */}
        <a href="/" className="text-[26px] font-extrabold tracking-tighter text-black">
          ekommart
        </a>

        {/* Mobile Cart */}
        <button className="relative text-[22px] text-black group">
          <BsBasket3 />
          <span 
            className="absolute -top-2 -right-2.5 text-white text-[9px] font-bold rounded-full h-[16px] w-[16px] flex items-center justify-center border border-white"
            style={{ backgroundColor: brandRed }}
          >
            0
          </span>
        </button>
      </div>

      {/* Mobile Sidebar Menu (Animated with Framer Motion) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Dark Overlay Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* Sliding Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 h-full w-[85%] max-w-[320px] bg-white z-50 p-6 flex flex-col shadow-2xl overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center mb-8">
                <span className="text-[26px] font-extrabold tracking-tighter">ekommart</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)} 
                  className="text-2xl text-gray-400 hover:text-black transition"
                >
                  <FiX />
                </button>
              </div>

              {/* Mobile Search Input */}
              <div className="flex w-full border border-gray-200 rounded-sm overflow-hidden mb-8 h-[45px]">
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="flex-1 px-4 py-2 outline-none text-[14px] placeholder-gray-400" 
                />
                <button 
                  className="text-white px-5 flex items-center justify-center"
                  style={{ backgroundColor: brandRed }}
                >
                  <FiSearch />
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <div className="flex flex-col space-y-5">
                {navLinks.map((link, index) => (
                  link.to ? (
                    <Link
                      key={index}
                      to={link.to}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex justify-between items-center border-b border-gray-100 pb-3 cursor-pointer group"
                    >
                      <span className={`text-[16px] font-bold ${link.isActive || link.active ? 'text-[#ef3f3e]' : 'text-gray-800 group-hover:text-[#ef3f3e]'}`}>
                        {link.name}
                      </span>
                      {link.hasDropdown && <FiChevronDown className="text-gray-400 group-hover:text-[#ef3f3e]" />}
                    </Link>
                  ) : (
                    <div key={index} className="flex justify-between items-center border-b border-gray-100 pb-3 cursor-pointer group">
                      <span className={`text-[16px] font-bold ${link.isActive || link.active ? 'text-[#ef3f3e]' : 'text-gray-800 group-hover:text-[#ef3f3e]'}`}>
                        {link.name}
                      </span>
                      {link.hasDropdown && <FiChevronDown className="text-gray-400 group-hover:text-[#ef3f3e]" />}
                    </div>
                  )
                ))}
              </div>

              {/* Mobile Footer Links (Login / Wishlist) */}
              <div className="mt-auto border-t border-gray-100 pt-6 flex flex-col space-y-5">
                <div className="flex items-center space-x-4 cursor-pointer hover:text-[#ef3f3e] transition text-gray-700">
                  <FiUser className="text-[20px]"/>
                  <span className="font-bold text-[15px]">Login / Register</span>
                </div>
                <div className="flex items-center space-x-4 cursor-pointer hover:text-[#ef3f3e] transition text-gray-700">
                  <FiHeart className="text-[20px]"/>
                  <span className="font-bold text-[15px]">Wishlist (0)</span>
                </div>
              </div>
              
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </nav>
  );
};

export default Navbar;