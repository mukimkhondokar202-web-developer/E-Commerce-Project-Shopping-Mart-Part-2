import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaPinterestP, 
  FaYoutube 
} from "react-icons/fa";
import { FiHeadphones, FiUser, FiHeart, FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import { SlBasket } from "react-icons/sl";


const Navbar = ({ onCartOpen = () => {} }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Reusable Nav Links Array
  const navLinks = [
    { name: "Home", to: "/", hasDropdown: false, isActive: true },
    { name: "About", to: "/about", hasDropdown: false },
    { name: "Shop", to: "/shop", hasDropdown: true },
    { name: "Blog", to: "/blog", hasDropdown: false },
    { name: "Contact", to: "/contact", hasDropdown: false },
  ];

  return (
    <section className="w-full bg-white font-sans font-medium">
      
      {/* =========================================
          1. TOP BAR (Hidden on Mobile)
      ========================================= */}
      <div className="hidden md:block w-full border-b border-gray-100 bg-gray-50/50">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 h-10 flex items-center justify-between text-[13px] text-gray-600">
          {/* Left / Center Promotional Text */}
          <div className="flex-1 text-center sm:text-left">
            FREE express international delivery + EASY returns
          </div>

          {/* Right Social Icons */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3 pr-4 border-r border-gray-300">
              <a href="#" className="hover:text-blue-600 transition-colors"><FaFacebookF /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><FaTwitter /></a>
              <a href="#" className="hover:text-pink-600 transition-colors"><FaInstagram /></a>
              <a href="#" className="hover:text-red-600 transition-colors"><FaPinterestP /></a>
              <a href="#" className="hover:text-red-500 transition-colors"><FaYoutube /></a>
            </div>
            {/* Empty space after divider to match image layout */}
            <div className="pl-2"></div>
          </div>
        </div>
      </div>

      {/* =========================================
          2. MIDDLE MAIN HEADER
      ========================================= */}
      <div className="w-full py-4 lg:py-6 border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 flex items-center justify-between">
          
          {/* Mobile Menu Toggle (Left on Mobile) */}
          <button 
            className="md:hidden text-2xl text-gray-800"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <FiMenu />
          </button>

          {/* Desktop Left: Call Us Info (Hidden on Mobile) */}
          <div className="hidden md:flex items-center space-x-3 w-1/3">
            <FiHeadphones className="text-3xl text-[#51A246] stroke-1" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Call Us</span>
              <span className="text-sm font-bold text-gray-900">+84 1800 33355</span>
            </div>
          </div>

          {/* Center: Logo */}
          <div className="w-1/3 text-center flex justify-center">
            {/* Using text to replicate the logo. In production, replace with an <img> tag */}
            <a href="/" className="text-3xl lg:text-4xl font-black tracking-tighter text-gray-900">
              MyShop
            </a>
          </div>

          {/* Right: Actions / Icons */}
          <div className="w-1/3 flex items-center justify-end space-x-4 lg:space-x-6">
            
            {/* Search Icon (Hidden on very small mobile, visible sm+) */}
            
            {/* User Icon */}
            <motion.button whileHover={{ scale: 1.1 }} className="hidden sm:block text-2xl text-gray-800">
              <FiUser />
            </motion.button>

            {/* Wishlist Icon with Badge */}
            <motion.button whileHover={{ scale: 1.1 }} className="relative text-2xl text-gray-800">
              <FiHeart />
              <span className="absolute -top-1 -right-2 bg-[#F33B3B] text-white text-[10px] font-bold rounded-full h-[18px] w-[18px] flex items-center justify-center border border-white">
                0
              </span>
            </motion.button>

            {/* Cart Icon with Badge and Price */}
            <motion.button whileHover={{ scale: 1.05 }} className="flex items-center space-x-2 relative cursor-pointer group" onClick={onCartOpen}>
              <div className="relative">
                <SlBasket className="text-[26px] text-gray-800" />
                <span className="absolute -top-1 -right-2 bg-[#F33B3B] text-white text-[10px] font-bold rounded-full h-[18px] w-[18px] flex items-center justify-center border border-white">
                  0
                </span>
              </div>
              <span className="hidden lg:block text-sm font-bold text-gray-900 group-hover:text-[#51A246] transition-colors">
                $0.00
              </span>
            </motion.button>

          </div>
        </div>
      </div>

      {/* =========================================
          3. BOTTOM NAVIGATION (Desktop Only)
      ========================================= */}
      <nav className="hidden md:flex w-full border-b border-gray-100 h-14 items-center justify-center shadow-sm">
        <ul className="flex items-center space-x-10 text-[15px] font-bold text-gray-900">
          {navLinks.map((link, index) => (
            <li key={index} className="relative group cursor-pointer h-full flex items-center">
              {link.to ? (
                <Link to={link.to} className={`flex items-center space-x-1 transition-colors duration-200 ${link.isActive ? 'text-[#51A246]' : 'hover:text-[#51A246]'}`}>
                  <span>{link.name}</span>
                  {link.hasDropdown && <FiChevronDown className="text-xs stroke-[3px]" />}
                </Link>
              ) : (
                <div className={`flex items-center space-x-1 transition-colors duration-200 ${link.isActive ? 'text-[#51A246]' : 'hover:text-[#51A246]'}`}>
                  <span>{link.name}</span>
                  {link.hasDropdown && <FiChevronDown className="text-xs stroke-[3px]" />}
                </div>
              )}

              {/* Invisible Hover Area to prevent dropdown from closing immediately */}
              {link.hasDropdown && (
                <div className="absolute top-full left-0 w-32 h-2 bg-transparent" />
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* =========================================
          4. MOBILE SIDEBAR MENU (Framer Motion)
      ========================================= */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Background Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />
            
            {/* Sidebar Panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 left-0 h-full w-[80%] max-w-[300px] bg-white z-50 shadow-xl flex flex-col md:hidden"
            >
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <span className="text-xl font-black tracking-tighter text-gray-900">ekommarl</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl text-gray-500 hover:text-red-500 transition-colors"
                >
                  <FiX />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="flex-1 overflow-y-auto py-4">
                <ul className="flex flex-col text-sm font-bold text-gray-800">
                  {navLinks.map((link, index) => (
                    <li key={index} className="border-b border-gray-50">
                      {link.to ? (
                        <Link to={link.to} onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center justify-between p-4 ${link.isActive ? 'text-[#51A246]' : ''}`}>
                          <span>{link.name}</span>
                          {link.hasDropdown && <FiChevronDown className="text-gray-400" />}
                        </Link>
                      ) : (
                        <div className={`flex items-center justify-between p-4 ${link.isActive ? 'text-[#51A246]' : ''}`}>
                          <span>{link.name}</span>
                          {link.hasDropdown && <FiChevronDown className="text-gray-400" />}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>

                {/* Mobile Call Info */}
                <div className="p-4 mt-6 bg-gray-50 flex items-center space-x-3 mx-4 rounded-lg">
                  <FiHeadphones className="text-2xl text-[#51A246]" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Call Us</span>
                    <span className="text-sm font-bold text-gray-900">+84 1800 33355</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      
    </section>
  );
};

export default Navbar;