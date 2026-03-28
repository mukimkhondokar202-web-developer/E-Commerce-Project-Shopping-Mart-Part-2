import React, { useState, useEffect } from 'react';
import { FaChevronRight, FaThList, FaTh, FaHome } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import NavbarTwo from '../Components/NavbarTwo';
import FooterTwo from '../Components/FooterTwo';  

// --- MOCK DATA (Matching the image) ---
const mockProducts = [
  { id: 1, name: "Brown Velvet Coat", category: "Clothing", price: 105.85, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&q=80", color: "brown", size: "M" },
  { id: 2, name: "Business Leather Bag", category: "Clothing", price: 166.24, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=80", color: "brown", size: "L" },
  { id: 3, name: "Fabric Patterned Bag", category: "Clothing", price: 133.66, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=300&q=80", color: "white", size: "M" },
  { id: 4, name: "Striped Coin Purse", category: "Clothing", price: 110.35, image: "https://images.unsplash.com/photo-1628149462157-1959828de275?w=300&q=80", color: "black", size: "S" },
  { id: 5, name: "Stomped Heel Stiletto", category: "Clothing", price: 148.98, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&q=80", color: "black", size: "M" },
  { id: 6, name: "White Jump Suit", category: "Clothing", price: 109.92, image: "https://images.unsplash.com/photo-1515347619152-c65b161c77f0?w=300&q=80", color: "white", size: "S" },
  { id: 7, name: "Wide Leg Pants", category: "Clothing", price: 154.44, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&q=80", color: "yellow", size: "L" },
];

const categories = [
  "Beauty & Health", "Clothing", "Electronics & Computers", "Food & Grocery",
  "Furniture", "Garden & Kitchen", "Jewelry", "Motorcycles", "Shoes",
  "Sports & Outdoors", "T-Shirts", "Tools & Parts", "Toys", "Uncategorized", "Watch"
];

const colors = [
  { name: 'black', hex: '#000000' }, { name: 'blue', hex: '#3B82F6' },
  { name: 'gray', hex: '#D1D5DB' }, { name: 'green', hex: '#10B981' },
  { name: 'orange', hex: '#F59E0B' }, { name: 'purple', hex: '#8B5CF6' },
  { name: 'red', hex: '#EF4444' }, { name: 'yellow', hex: '#FDE047' }
];

const sizes = ['L', 'M', 'S', 'XL'];

const ClothingPage = () => {
  // --- STATE ---
  const [products, setProducts] = useState(mockProducts);
  const [activeCategory, setActiveCategory] = useState("Clothing");
  const [activeColor, setActiveColor] = useState(null);
  const [activeSize, setActiveSize] = useState(null);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // --- FILTERING LOGIC ---
  useEffect(() => {
    let filtered = mockProducts;

    if (activeCategory) {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
    if (activeColor) {
      filtered = filtered.filter(p => p.color === activeColor);
    }
    if (activeSize) {
      filtered = filtered.filter(p => p.size === activeSize);
    }

    setProducts(filtered);
    setCurrentPage(1);
  }, [activeCategory, activeColor, activeSize]);

  // --- PAGINATION CALCULATION ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = products.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(products.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <>
    <NavbarTwo />
    
      <div className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* HEADER SECTION */}
      <header className="bg-[#2b2b2b] text-white py-14 flex flex-col items-center justify-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold mb-3"
        >
          Clothing
        </motion.h1>
        <div className="flex items-center space-x-2 text-xs text-gray-400">
          <FaHome className="text-gray-400" />
          <span>Home</span>
          <FaChevronRight size={10} />
          <span className="text-white">Clothing</span>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row gap-10">
        
        {/* LEFT SIDEBAR (FILTERS) */}
        <aside className="w-full md:w-1/4 flex flex-col gap-10 shrink-0">
          
          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-2">Product categories</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              {categories.map((cat) => (
                <li 
                  key={cat} 
                  onClick={() => setActiveCategory(cat === activeCategory ? null : cat)}
                  className={`cursor-pointer hover:text-black transition-colors ${activeCategory === cat ? 'text-black font-semibold' : ''}`}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>

          {/* Price Filter Slider (Visual) */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-2">Filter by price</h3>
            <div className="mt-4">
              <div className="relative w-full h-1 bg-gray-200 rounded">
                <div className="absolute top-0 left-0 h-full bg-red-500 w-full rounded"></div>
                <div className="absolute top-[-5px] left-0 w-3 h-3 bg-red-500 rounded-full border border-white"></div>
                <div className="absolute top-[-5px] right-0 w-3 h-3 bg-red-500 rounded-full border border-white"></div>
              </div>
              <div className="flex justify-between items-center mt-6">
                <button className="bg-red-500 text-white text-[11px] uppercase font-bold py-2 px-4 rounded hover:bg-red-600 transition-colors">Filter</button>
                <span className="text-[11px] text-gray-500 font-semibold">Price: $100 — $200</span>
              </div>
            </div>
          </div>

          {/* Color Filter */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-2">Filter by Color</h3>
            <div className="flex flex-wrap gap-2 mt-4">
              {colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setActiveColor(c.name === activeColor ? null : c.name)}
                  className={`w-6 h-6 rounded-full border-2 transition-all ${activeColor === c.name ? 'border-gray-800 scale-110' : 'border-transparent shadow-sm hover:scale-110'}`}
                  style={{ backgroundColor: c.hex, border: c.name === 'white' && activeColor !== 'white' ? '1px solid #e5e7eb' : undefined }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Size Filter */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-2">Filter by Size</h3>
            <div className="flex flex-wrap gap-2 mt-4">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setActiveSize(s === activeSize ? null : s)}
                  className={`border px-3 py-1 text-xs hover:border-black transition-colors ${activeSize === s ? 'border-black bg-gray-50' : 'border-gray-200 text-gray-500'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

        </aside>

        {/* RIGHT MAIN AREA (PRODUCTS) */}
        <main className="w-full md:w-3/4">
          
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 text-sm text-gray-500 gap-4">
            <p>Showing {products.length <= itemsPerPage ? `all ${products.length}` : `${indexOfFirstItem + 1}-${Math.min(indexOfLastItem, products.length)} of ${products.length}`} results</p>
            <div className="flex items-center space-x-4">
              <div className="flex space-x-2">
                <button className="text-gray-800"><FaTh /></button>
                <button className="text-gray-400 hover:text-gray-800"><FaThList /></button>
              </div>
              <select className="border border-gray-200 p-2 rounded text-xs focus:outline-none text-gray-600">
                <option>Default sorting</option>
                <option>Sort by popularity</option>
                <option>Sort by average rating</option>
                <option>Sort by latest</option>
                <option>Sort by price: low to high</option>
                <option>Sort by price: high to low</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {currentItems.length > 0 ? (
             <motion.div 
               layout
               className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-gray-200 bg-white"
             >
             <AnimatePresence>
               {currentItems.map((product) => (
                 <motion.div
                   layout
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.9 }}
                   transition={{ duration: 0.3 }}
                   key={product.id}
                   className="flex flex-col border-b border-r border-gray-200 group h-full"
                 >
                   {/* Product Image Area (Light Gray Background based on image) */}
                   <div className="h-56 w-full bg-[#f6f6f6] flex items-center justify-center p-6 overflow-hidden">
                     <img 
                       src={product.image} 
                       alt={product.name} 
                       className="max-h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                     />
                   </div>
   
                   {/* Product Info Area (White Background) */}
                   <div className="bg-white p-6 text-center flex-grow flex flex-col justify-end">
                     <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">{product.category}</p>
                     <h2 className="text-[12px] font-bold text-gray-900 mb-2 truncate">{product.name}</h2>
                     
                     <span className="text-[13px] font-bold text-red-500 mb-4 block">${product.price.toFixed(2)}</span>
   
                     <button className="bg-[#2b2b2b] text-white text-[10px] uppercase font-bold py-2 px-6 rounded hover:bg-red-500 transition-colors w-max mx-auto">
                       Add To Cart
                     </button>
                   </div>
                 </motion.div>
               ))}
             </AnimatePresence>
           </motion.div>
          ) : (
             <div className="w-full py-20 text-center text-gray-500">
                No products found matching your filters.
             </div>
          )}

          {/* Pagination (Only shows if total pages > 1) */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-12 space-x-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => paginate(i + 1)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors ${
                    currentPage === i + 1 
                    ? 'bg-red-500 text-white' 
                    : 'text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button 
                onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="text-[10px] font-bold ml-2 hover:text-red-500 disabled:opacity-50 disabled:hover:text-black uppercase tracking-wider"
              >
                Next →
              </button>
            </div>
          )}
          
        </main>
      </div>
    </div>
    
    
    <FooterTwo />
    
    
    
    
    
    
    </>
  );
};

export default ClothingPage;