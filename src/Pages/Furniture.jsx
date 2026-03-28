import React, { useState, useEffect } from 'react';
import { FaChevronRight, FaThList, FaTh, FaHome } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import NavbarTwo from '../Components/NavbarTwo';
import FooterTwo from '../Components/FooterTwo';

// --- MOCK DATA (Matched to the provided image visually) ---
const mockProducts = [
  { id: 1, name: "Afteroom Barstool", category: "Furniture", price: 100.63, image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=300&q=80", color: "black", size: "L" },
  { id: 2, name: "Allard Stool", category: "Furniture", price: 191.68, image: "https://images.unsplash.com/photo-1506898667547-42e22a46e125?w=300&q=80", color: "brown", size: "M" },
  { id: 3, name: "Black Stool", category: "Furniture", price: 121.43, image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=300&q=80", color: "black", size: "S" },
  { id: 4, name: "Cirque Floor and Table", category: "Furniture", price: 177.73, image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=300&q=80", color: "gray", size: "L" },
  { id: 5, name: "Janus Table Lamp", category: "Furniture", price: 100.71, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&q=80", color: "yellow", size: "S" },
  { id: 6, name: "Mega 2 Seater Sofa", category: "Furniture", price: 171.72, image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=300&q=80", color: "black", size: "XL" },
  { id: 7, name: "Nido Dining Table", category: "Furniture", price: 176.54, image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=300&q=80", color: "brown", size: "L" },
  { id: 8, name: "Sied Mini Sideboard", category: "Furniture", price: 168.12, image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=300&q=80", color: "black", size: "M" },
  { id: 9, name: "Studio Chair", category: "Furniture", price: 122.42, image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=300&q=80", color: "brown", size: "M" },
];

const categories = [
  "Beauty & Health", "Clothing", "Electronics & Computers", "Food & Grocery",
  "Furniture", "Garden & Kitchen", "Jewelry", "Motorcycles", "Shoes",
  "Sports & Outdoors", "T-Shirts", "Tools & Parts", "Toys", "Uncategorized", "Watch"
];

const colors = [
  { name: 'black', hex: '#000000' }, { name: 'blue', hex: '#3B82F6' },
  { name: 'gray', hex: '#D1D5DB' }, { name: 'yellow', hex: '#FDE047' },
  { name: 'orange', hex: '#F59E0B' }, { name: 'purple', hex: '#8B5CF6' },
  { name: 'red', hex: '#EF4444' }, { name: 'white', hex: '#FFFFFF' }
];

const sizes = ['L', 'M', 'S', 'XL'];

const Furniture = () => {
  // --- STATE ---
  const [products, setProducts] = useState(mockProducts);
  const [activeCategory, setActiveCategory] = useState("Furniture"); // Default set to match page title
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
          Furniture
        </motion.h1>
        <div className="flex items-center space-x-2 text-[11px] text-gray-400">
          <FaHome className="text-gray-400" />
          <span>Home</span>
          <FaChevronRight size={8} />
          <span className="text-white">Furniture</span>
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

          {/* Price Filter Slider (Visual match to image) */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-2">Filter by price</h3>
            <div className="mt-4">
              <div className="relative w-full h-[3px] bg-gray-200 rounded">
                <div className="absolute top-0 left-0 h-full bg-red-500 w-full rounded"></div>
                <div className="absolute top-[-4px] left-0 w-3 h-3 bg-red-500 rounded-full border border-white"></div>
                <div className="absolute top-[-4px] right-0 w-3 h-3 bg-red-500 rounded-full border border-white"></div>
              </div>
              <div className="flex justify-between items-center mt-6">
                <button className="bg-red-500 text-white text-[10px] uppercase font-bold py-2 px-4 rounded hover:bg-red-600 transition-colors">Filter</button>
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
                  className={`w-[22px] h-[22px] rounded-full border-2 transition-all ${activeColor === c.name ? 'border-gray-800 scale-110' : 'border-transparent shadow-sm hover:scale-110'}`}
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
                  className={`border px-[10px] py-[4px] text-[11px] font-semibold hover:border-black transition-colors ${activeSize === s ? 'border-black bg-gray-50 text-black' : 'border-gray-200 text-gray-500'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

        </aside>

        {/* RIGHT MAIN AREA (PRODUCTS) */}
        <div className="w-full md:w-3/4">
          
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 text-xs font-semibold text-gray-900 gap-4">
            <p>Showing {products.length <= itemsPerPage ? `all ${products.length}` : `${indexOfFirstItem + 1}-${Math.min(indexOfLastItem, products.length)} of ${products.length}`} results</p>
            <div className="flex items-center space-x-4">
              <div className="flex space-x-2">
                <button className="text-gray-800"><FaTh size={14} /></button>
                <button className="text-gray-300 hover:text-gray-800 transition-colors"><FaThList size={14}/></button>
              </div>
              <select className="border border-gray-200 p-[6px] rounded text-[11px] text-gray-500 focus:outline-none">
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
                   {/* Image Area - Light Gray Background */}
                   <div className="h-56 w-full bg-[#f8f8f8] flex items-center justify-center p-6 overflow-hidden">
                     <img 
                       src={product.image} 
                       alt={product.name} 
                       className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                     />
                   </div>
   
                   {/* Details Area - White Background */}
                   <div className="bg-white p-6 pb-8 text-center flex-grow flex flex-col justify-end">
                     <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">{product.category}</p>
                     <h2 className="text-[11px] font-bold text-gray-900 mb-[6px] truncate">{product.name}</h2>
                     
                     <span className="text-[13px] font-bold text-red-500 mb-4 block">${product.price.toFixed(2)}</span>
   
                     <button className="bg-[#2b2b2b] text-white text-[10px] uppercase font-bold py-[8px] px-6 rounded hover:bg-red-500 transition-colors w-max mx-auto">
                       Add To Cart
                     </button>
                   </div>
                 </motion.div>
               ))}
             </AnimatePresence>
           </motion.div>
          ) : (
             <div className="w-full py-20 text-center text-gray-500 border border-gray-100 rounded">
                No products found matching your active filters.
             </div>
          )}

          {/* Pagination */}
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
          
        </div>
      </div>
    </div>

    <FooterTwo />
    
    
    
    
    
    
    
    
    </>
  );
};

export default Furniture; 