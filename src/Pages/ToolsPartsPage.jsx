import React, { useState, useEffect } from 'react';
import { FaChevronRight, FaThList, FaTh, FaHome } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import NavbarTwo from '../Components/NavbarTwo';
import FooterTwo from '../Components/FooterTwo';

// --- MOCK DATA (Matched precisely to the provided image text & visuals) ---
const mockProducts = [
  { id: 1, name: "3-Pod Gourmet Herb Seed Pod Kit", category: "Tools & Parts", price: 185.39, image: "https://images.unsplash.com/photo-1592424001718-4db81d58cc43?w=300&q=80", color: "green", size: "S" },
  { id: 2, name: '6.5" x 3.5" Plant Mister with Pump Clean / Gold - Smith & Hawken™', category: "Tools & Parts", price: 125.61, image: "https://images.unsplash.com/photo-1610631070905-1888e2cb658b?w=300&q=80", color: "yellow", size: "S" },
  { id: 3, name: "As Seen on TV 50' Flexible Extreme Garden Hose Black", category: "Tools & Parts", price: 105.38, image: "https://images.unsplash.com/photo-1585420387586-4f9a3db4a648?w=300&q=80", color: "red", size: "L" },
  { id: 4, name: "BLACK+DECKER 40V Max Lithium 20-in 3-in-1 Lawn Mower - Black/Orange", category: "Tools & Parts", price: 421.17, image: "https://images.unsplash.com/photo-1592424001718-4db81d58cc43?w=300&q=80", color: "orange", size: "XL" },
  { id: 5, name: 'Gilmour Heavy Duty Flexogen 5/8" x 50\' Hose', category: "Tools & Parts", price: 104.33, image: "https://images.unsplash.com/photo-1416879572624-9b2ee039b567?w=300&q=80", color: "green", size: "M" },
  { id: 6, name: "Harvest Elite Planter - AeroGarden", category: "Tools & Parts", price: 194.53, image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=300&q=80", color: "gray", size: "M" },
  { id: 7, name: "Houseplants Wave Grow Pot Grey - Succy Seeds", category: "Garden & Kitchen, Tools & Parts", price: 103.47, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&q=80", color: "gray", size: "S" },
  { id: 8, name: "MoJack Rat Folding 750 lb Capacity Riding Lawn Tractor Mower Lift Jack...", category: "Tools & Parts", price: 177.72, image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=300&q=80", color: "black", size: "L" },
  { id: 9, name: "Ohio Steel 42 inch 22 Cu. Ft. Tow Pull Behind Leaf Yard Lawn Sweeper Collector", category: "Tools & Parts", price: 162.22, image: "https://images.unsplash.com/photo-1589923158776-cb4485d99fd6?w=300&q=80", color: "black", size: "XL" },
  { id: 10, name: "Raised Bed Garden Container Grey - Succy Seeds", category: "Tools & Parts", price: 150.87, image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&q=80", color: "gray", size: "L" },
  { id: 11, name: "Sun Joe MJ401M Manual Reel Mower w/ Grass Catcher | 20 inch", category: "Tools & Parts", price: 120.63, image: "https://images.unsplash.com/photo-1592424001718-4db81d58cc43?w=300&q=80", color: "green", size: "L" },
  { id: 12, name: "Sun Joe MJ502M-SJG Manual Reel Mower | 14-Inch | Quad Wheel | 9-Position Deck", category: "Tools & Parts", price: 159.02, image: "https://images.unsplash.com/photo-1585420387586-4f9a3db4a648?w=300&q=80", color: "red", size: "M" },
];

const categories = [
  "Beauty & Health", "Clothing", "Electronics & Computers", "Food & Grocery",
  "Furniture", "Garden & Kitchen", "Jewelry", "Motorcycles", "Shoes",
  "Sports & Outdoors", "T-Shirts", "Tools & Parts", "Toys", "Uncategorized", "Watch"
];

// Matched to the specific swatches in the image
const colors = [
  { name: 'black', hex: '#000000' }, { name: 'blue', hex: '#3B82F6' },
  { name: 'lightblue', hex: '#E0F2FE' }, { name: 'green', hex: '#10B981' },
  { name: 'lime', hex: '#84CC16' }, { name: 'purple', hex: '#A855F7' },
  { name: 'red', hex: '#EF4444' }, { name: 'white', hex: '#FFFFFF' },
  { name: 'yellow', hex: '#FDE047' }
];

const sizes = ['L', 'M', 'S', 'XL'];

const ToolsPartsPage = () => {
  // --- STATE ---
  const [products, setProducts] = useState(mockProducts);
  const [activeCategory, setActiveCategory] = useState("Tools & Parts");
  const [activeColor, setActiveColor] = useState(null);
  const [activeSize, setActiveSize] = useState(null);
  
  // Pagination State 
  // Set to 9 to force pagination to appear and be functional as requested, 
  // even though the image shows 12 items.
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9; 

  // --- FILTERING LOGIC ---
  useEffect(() => {
    let filtered = mockProducts;

    if (activeCategory) {
      // Handles cases where item has multiple categories (like item #7)
      filtered = filtered.filter(p => p.category.includes(activeCategory));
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
          Tools & Parts
        </motion.h1>
        <div className="flex items-center space-x-2 text-[11px] text-gray-400">
          <FaHome className="text-gray-400" />
          <span>Home</span>
          <FaChevronRight size={8} />
          <span className="text-white">Tools & Parts</span>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row gap-10">
        
        {/* LEFT SIDEBAR (FILTERS) */}
        <aside className="w-full md:w-1/4 flex flex-col gap-10 shrink-0">
          
          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-2">Product categories</h3>
            <ul className="space-y-3 text-[13px] text-gray-500">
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

          {/* Price Filter Slider */}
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
                <span className="text-[11px] text-gray-500 font-semibold">Price: $100 — $500</span>
              </div>
            </div>
          </div>

          {/* Color Filter (Matching specific dots in image) */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-2">Filter by Color</h3>
            <div className="flex flex-wrap gap-[6px] mt-4">
              {colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setActiveColor(c.name === activeColor ? null : c.name)}
                  className={`w-5 h-5 rounded-full border-[1.5px] transition-all ${activeColor === c.name ? 'border-gray-800 scale-110' : 'border-transparent shadow-sm hover:scale-110'}`}
                  style={{ backgroundColor: c.hex, border: (c.name === 'white' || c.name === 'lightblue') && activeColor !== c.name ? '1px solid #e5e7eb' : undefined }}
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
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 text-[11px] font-semibold text-gray-900 gap-4">
            <p>Showing {products.length <= itemsPerPage ? `all ${products.length}` : `${indexOfFirstItem + 1}-${Math.min(indexOfLastItem, products.length)} of ${products.length}`} results</p>
            <div className="flex items-center space-x-4">
              <div className="flex space-x-2">
                <button className="text-gray-800"><FaTh size={14} /></button>
                <button className="text-gray-300 hover:text-gray-800 transition-colors"><FaThList size={14}/></button>
              </div>
              <select className="border border-gray-200 p-[6px] rounded text-[11px] text-gray-500 focus:outline-none w-32">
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
                   initial={{ opacity: 0, scale: 0.95 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.95 }}
                   transition={{ duration: 0.3 }}
                   key={product.id}
                   className="flex flex-col border-b border-r border-gray-200 group h-full p-6 pb-8"
                 >
                   {/* Full White Background Card Setup */}
                   <div className="h-44 w-full flex items-center justify-center mb-4 overflow-hidden">
                     <img 
                       src={product.image} 
                       alt={product.name} 
                       className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                     />
                   </div>
   
                   <div className="text-center flex-grow flex flex-col justify-end">
                     <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mb-1 leading-tight">{product.category}</p>
                     
                     {/* Title allows for multiline text wrapping like the original image */}
                     <h2 className="text-[11px] font-bold text-gray-900 mb-2 leading-snug line-clamp-3 px-2">{product.name}</h2>
                     
                     <span className="text-[13px] font-bold text-red-500 mb-4 block">${product.price.toFixed(2)}</span>
   
                     <button className="bg-[#2b2b2b] text-white text-[9px] uppercase font-bold py-[8px] px-6 rounded hover:bg-red-500 transition-colors w-max mx-auto">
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
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    currentPage === i + 1 
                    ? 'bg-red-500 text-white shadow-md' 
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

export default ToolsPartsPage;