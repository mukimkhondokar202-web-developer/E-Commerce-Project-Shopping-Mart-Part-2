import React, { useState } from 'react';
import { motion } from 'framer-motion';
// Icons
import { FaHome, FaAngleRight, FaTh, FaList } from 'react-icons/fa';
import NavbarTwo from '../Components/NavbarTwo';
import FooterTwo from '../Components/FooterTwo';

// --- THEME COLORS ---
const RED_ACCENT = '#f03333';
const TEXT_DARK = '#222222';
const TEXT_GRAY = '#888888';
const BORDER_COLOR = '#eaeaea';

// --- MOCK DATA ---
const categories = [
  'Beauty & Health', 'Clothing', 'Electronics & Computers', 'Food & Grocery', 
  'Furniture', 'Garden & Kitchen', 'Jewelry', 'Marketplace', 'Shoes', 
  'Sports & Outdoors', 'T-Shirts', 'Tools & Parts', 'Toys', 'Uncategorized', 'Watch'
];

const colors = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#ffffff' },
  { name: 'Light Green', hex: '#b2dfdb' },
  { name: 'Green', hex: '#4caf50' },
  { name: 'Purple', hex: '#9c27b0' },
  { name: 'Orange', hex: '#ff9800' },
  { name: 'Red', hex: '#f44336' },
  { name: 'Yellow', hex: '#ffeb3b' },
  { name: 'Cyan', hex: '#00bcd4' }
];

const sizes = ['L', 'M', 'S', 'XL'];

// Products designed to match the visual layout of your image
const products = [
  {
    id: 1, img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&q=80", 
    cat: "Beauty & Health", title: "Soft Muse", price: "$112.19"
  },
  {
    id: 2, img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80", 
    cat: "Food & Grocery", title: "Amaretti Cookie", price: "$103.45"
  },
  {
    id: 3, img: "https://images.unsplash.com/photo-1537213815640-5e825a1b32d2?auto=format&fit=crop&w=400&q=80", 
    cat: "Food & Grocery", title: "Amaretti Cookie", price: "$163.46"
  },
  {
    id: 4, img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80", 
    cat: "Food & Grocery", title: "Blueberry Danish Sound", price: "$112.19"
  },
  {
    id: 5, img: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=400&q=80", 
    cat: "Food & Grocery", title: "Blueberry Danish Sound", price: "$121.61"
  },
  {
    id: 6, img: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=400&q=80", 
    cat: "Food & Grocery", title: "Blueberry Danish Sound", price: "$119.35"
  },
  {
    id: 7, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80", 
    cat: "Food & Grocery, Garden & Kitchen", title: "Blueberry Danish Sound", price: "$177.33"
  },
  {
    id: 8, img: "https://images.unsplash.com/photo-1585237435133-c9a72b6b553e?auto=format&fit=crop&w=400&q=80", 
    cat: "Food & Grocery", title: "Blueberry Danish Sound", price: "$156.49"
  },
  {
    id: 9, img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80", 
    cat: "Food & Grocery", title: "Chocolate Torta", price: "$197.35"
  },
  {
    id: 10, img: "https://images.unsplash.com/photo-1596646549247-fcc39a48979b?auto=format&fit=crop&w=400&q=80", 
    cat: "Food & Grocery", title: "Chocolate Torta", price: "$199.52"
  },
  {
    id: 11, img: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=400&q=80", 
    cat: "Food & Grocery", title: "Ciabatta", price: "$199.14"
  },
  {
    id: 12, img: "https://images.unsplash.com/photo-1603048297172-c92544798d5e?auto=format&fit=crop&w=400&q=80", 
    cat: "Food & Grocery", title: "Ciabatta", price: "$100.00", oldPrice: "$120.00", badge: "Sale!"
  }
];

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0 }
};

const ShopPage = () => {
  const [activeColor, setActiveColor] = useState('');
  const [activeSize, setActiveSize] = useState('');

  return (
    <>
    <NavbarTwo />
    
      <div className="font-sans bg-white w-full overflow-hidden pb-20">
      
      {/* --- HEADER BREADCRUMB --- */}
      <div className="bg-[#2a2a2a] py-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-white mb-4 tracking-wide"
        >
          Products
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-2 text-[12px] text-gray-400"
        >
          <FaHome className="text-white" />
          <a href="#" className="text-white hover:text-[#f03333] transition-colors">Home</a>
          <FaAngleRight className="text-[10px]" />
          <span>Shop</span>
        </motion.div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8 xl:gap-12">
          
          {/* ========================================== */}
          {/*               LEFT SIDEBAR                 */}
          {/* ========================================== */}
          <div className="w-full lg:w-[22%] shrink-0 space-y-10">
            
            {/* 1. PRODUCT CATEGORIES */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <h3 className={`text-[15px] font-bold text-[${TEXT_DARK}] mb-6 pb-4 border-b border-[${BORDER_COLOR}]`}>
                Product categories
              </h3>
              <ul className="space-y-[10px]">
                {categories.map((cat, idx) => (
                  <li key={idx}>
                    <a href="#" className={`text-[13px] text-[${TEXT_GRAY}] hover:text-[${RED_ACCENT}] transition-colors`}>
                      {cat}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* 2. FILTER BY PRICE */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <h3 className={`text-[15px] font-bold text-[${TEXT_DARK}] mb-6 pb-4 border-b border-[${BORDER_COLOR}]`}>
                Filter by price
              </h3>
              
              <div className="pt-2">
                {/* Simulated Red Range Slider */}
                <div className="w-full h-[3px] bg-gray-200 relative mb-8">
                  <div className="absolute top-0 left-0 right-0 h-full bg-[#f03333]"></div>
                  <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[14px] h-[14px] bg-white border-2 border-[#f03333] rounded-full cursor-pointer"></div>
                  <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-[14px] h-[14px] bg-white border-2 border-[#f03333] rounded-full cursor-pointer"></div>
                </div>
                
                <div className="flex items-center gap-4 text-[13px] pb-6 border-b border-[${BORDER_COLOR}]">
                  <button className="bg-[#f03333] text-white px-5 py-[6px] font-bold transition-colors hover:bg-black rounded-sm text-[12px]">
                    Filter
                  </button>
                  <span className={`text-[${TEXT_GRAY}]`}>
                    Price: <span className="text-[#f03333] font-bold">$40 — $400</span>
                  </span>
                </div>
              </div>
            </motion.div>

            {/* 3. FILTER BY COLOR */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <h3 className={`text-[15px] font-bold text-[${TEXT_DARK}] mb-6 pb-4 border-b border-[${BORDER_COLOR}]`}>
                Filter by Color
              </h3>
              <div className="flex flex-wrap gap-[10px]">
                {colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveColor(color.name)}
                    className={`w-[18px] h-[18px] rounded-full transition-transform ${activeColor === color.name ? 'scale-125 ring-1 ring-offset-2 ring-gray-400' : 'hover:scale-110'}`}
                    style={{ 
                      backgroundColor: color.hex, 
                      border: color.name === 'White' || color.name === 'Yellow' ? '1px solid #ddd' : 'none' 
                    }}
                    title={color.name}
                  />
                ))}
              </div>
            </motion.div>

            {/* 4. FILTER BY SIZE */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
              <h3 className={`text-[15px] font-bold text-[${TEXT_DARK}] mb-6 pb-4 border-b border-[${BORDER_COLOR}]`}>
                Filter by Size
              </h3>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSize(size)}
                    className={`w-[35px] h-[35px] text-[12px] font-medium border transition-colors flex items-center justify-center
                      ${activeSize === size ? 'border-[#f03333] text-[#f03333]' : 'border-[#eaeaea] text-[#888888] hover:border-gray-400 hover:text-black'}
                    `}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </motion.div>

          </div>

          {/* ========================================== */}
          {/*               RIGHT CONTENT                */}
          {/* ========================================== */}
          <div className="w-full lg:w-[78%]">
            
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 pb-4 border-b border-[#eaeaea]">
              <div className={`text-[13px] text-[${TEXT_GRAY}]`}>
                Showing 1–12 of 40 results
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex gap-3 text-gray-400">
                  <button className={`text-[${TEXT_DARK}]`}><FaTh className="text-lg" /></button>
                  <button className="hover:text-black transition-colors"><FaList className="text-lg" /></button>
                </div>
                <select className="border border-[#eaeaea] px-4 py-2 text-[13px] text-[#888] focus:outline-none bg-transparent">
                  <option>Default sorting</option>
                  <option>Sort by popularity</option>
                  <option>Sort by latest</option>
                  <option>Sort by price</option>
                </select>
              </div>
            </div>

            {/* Product Grid - Using negative margins to collapse borders exactly like the image */}
            <motion.div 
              variants={containerVariants} initial="hidden" animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#eaeaea]"
            >
              {products.map((product) => (
                <motion.div 
                  key={product.id} variants={itemVariants}
                  className="group relative border-r border-b border-[#eaeaea] flex flex-col items-center bg-white p-6 hover:shadow-[0_0_20px_rgba(0,0,0,0.05)] transition-shadow duration-300 z-10 hover:z-20"
                >
                  {/* Badges */}
                  {product.badge && (
                    <div className="absolute top-4 left-4 bg-[#f03333] text-white text-[10px] font-bold px-2 py-1 rounded-sm z-10">
                      {product.badge}
                    </div>
                  )}
                  
                  {/* Image */}
                  <div className="w-full h-[180px] flex items-center justify-center mb-6">
                    <img 
                      src={product.img} 
                      alt={product.title} 
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Details */}
                  <div className="text-center flex flex-col flex-grow w-full">
                    <span className={`text-[11px] text-[${TEXT_GRAY}] mb-2`}>{product.cat}</span>
                    <h3 className={`text-[13px] font-bold text-[${TEXT_DARK}] mb-2 hover:text-[${RED_ACCENT}] cursor-pointer transition-colors`}>
                      {product.title}
                    </h3>

                    {/* Pricing */}
                    <div className="flex items-center justify-center gap-2 mb-4">
                      {product.oldPrice && (
                        <span className="text-[12px] text-[#888] line-through">{product.oldPrice}</span>
                      )}
                      <span className="text-[14px] font-bold text-[#f03333]">{product.price}</span>
                    </div>

                    {/* Add to Cart Button (matches the black rounded button in image) */}
                    <button className="bg-[#222222] hover:bg-[#f03333] text-white text-[11px] font-bold px-6 py-[8px] rounded-sm transition-colors duration-300 mx-auto mt-auto">
                      Add To Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Pagination matched to the exact visual style */}
            <div className="flex justify-center items-center gap-3 mt-16 text-[13px] font-bold text-[#222]">
              <button className="w-8 h-8 flex items-center justify-center bg-[#f03333] text-white rounded-full">1</button>
              <button className="w-8 h-8 flex items-center justify-center hover:text-[#f03333] transition-colors">2</button>
              <button className="w-8 h-8 flex items-center justify-center hover:text-[#f03333] transition-colors">3</button>
              <button className="w-8 h-8 flex items-center justify-center hover:text-[#f03333] transition-colors">4</button>
              <button className="flex items-center gap-1 hover:text-[#f03333] transition-colors ml-2 uppercase text-[11px] tracking-wider">
                Next <FaAngleRight />
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
    
    <FooterTwo />
    
    
    
    
    </>
  );
};

export default ShopPage;