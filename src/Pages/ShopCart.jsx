import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';

// ----------------------------------------------------------------------
// Core Component: The Sliding Cart Drawer
// ----------------------------------------------------------------------
const ShopCart = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 1. Dark Overlay Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40 cursor-pointer"
            aria-label="Close cart overlay"
          />

          {/* 2. Sliding Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-50 shadow-[-10px_0_30px_rgba(0,0,0,0.05)] flex flex-col font-sans"
          >
            {/* Header Area */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
              <h2 className="text-[17px] font-extrabold tracking-tight text-black">
                SHOPPING CART
              </h2>
              
              <button 
                onClick={onClose}
                className="flex items-center space-x-1.5 text-black hover:text-gray-500 transition-colors duration-200 group"
              >
                <span className="text-[12px] font-bold uppercase tracking-wider">Close</span>
                <FiX className="text-[16px] group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>

            {/* Body / Content Area */}
            <div className="flex-1 overflow-y-auto bg-white p-6 flex flex-col items-center pt-10">
              {/* Empty State Message matching the image */}
              <p className="text-[16px] text-[#555555] font-normal tracking-wide">
                No products in the cart.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ShopCart;
