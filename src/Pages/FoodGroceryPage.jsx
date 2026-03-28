import React, { useState, useEffect } from 'react';
import { FaChevronRight, FaThList, FaTh, FaHome } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import NavbarTwo from '../Components/NavbarTwo';
import FooterTwo from '../Components/FooterTwo';  

// --- MOCK DATA ---
const mockProducts = [
  { id: 1, name: "Amaranth Cookie", category: "Food & Grocery", price: 102.45, image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=300&q=80", color: "brown", size: "M" },
  { id: 2, name: "Green Seedless Grapes", category: "Food & Grocery", price: 102.46, image: "https://images.unsplash.com/photo-1596365549792-74d32a4e216f?w=300&q=80", color: "green", size: "S" },
  { id: 3, name: "Berry Almond Half Naked", category: "Food & Grocery", price: 110.90, image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=300&q=80", color: "blue", size: "L" },
  { id: 4, name: "Blueberry Danish Sourdough", category: "Food & Grocery", price: 112.91, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&q=80", color: "brown", size: "M" },
  { id: 5, name: "Croissant Pastry", category: "Food & Grocery", price: 119.34, image: "https://images.unsplash.com/photo-1555507036-ab1f40ce88cb?w=300&q=80", color: "yellow", size: "S" },
  { id: 6, name: "Fresh Pineapple", category: "Food & Grocery", price: 121.41, image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=300&q=80", color: "yellow", size: "L" },
  { id: 7, name: "Orange Juice Bottle", category: "Food & Grocery", price: 117.33, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300&q=80", color: "orange", size: "M" },
  { id: 8, name: "Strawberry Jam Jar", category: "Food & Grocery", price: 156.69, image: "https://images.unsplash.com/photo-1506805128795-888913b8f158?w=300&q=80", color: "red", size: "S" },
  { id: 9, name: "Sourdough Loaf", category: "Food & Grocery", price: 107.36, image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=300&q=80", color: "brown", size: "L" },
  { id: 10, name: "Red Cherries Box", category: "Food & Grocery", price: 189.43, image: "https://images.unsplash.com/photo-1528821128474-27f963b062bf?w=300&q=80", color: "red", size: "S" },
  { id: 11, name: "Brioche Bun", category: "Food & Grocery", price: 196.14, image: "https://images.unsplash.com/photo-1627308595229-7830b5c91f9f?w=300&q=80", color: "brown", size: "M" },
  { id: 12, name: "Lean Beef Steak Mince", category: "Food & Grocery", price: 100.00, oldPrice: 200.00, image: "https://images.unsplash.com/photo-1607623814075-e51df1bd682f?w=300&q=80", color: "red", size: "L", sale: true },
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
  { name: 'red', hex: '#EF4444' }, { name: 'white', hex: '#FFFFFF' },
  { name: 'yellow', hex: '#FDE047' }
];

const sizes = ['L', 'M', 'S', 'XL'];

const FoodGroceryPage = () => {
  // --- STATE ---
  const [products, setProducts] = useState(mockProducts);
  const [activeCategory, setActiveCategory] = useState("Food & Grocery");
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
    setCurrentPage(1); // Reset to first page when filters change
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

    <section className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* HEADER SECTION */}
      <div className="bg-[#2b2b2b] text-white py-14 flex flex-col items-center justify-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold mb-3"
        >
          Food & Grocery
        </motion.h1>
        <div className="flex items-center space-x-2 text-xs text-gray-400">
          <FaHome className="text-gray-400" />
          <span>Home</span>
          <FaChevronRight size={10} />
          <span className="text-white">Food & Grocery</span>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row gap-10">
        
        {/* LEFT SIDEBAR (FILTERS) */}
        <aside className="w-full md:w-1/4 flex flex-col gap-10 shrink-0">
          
          {/* Categories Filter */}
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

          {/* Price Filter (Visual representation as requested) */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-2">Filter by price</h3>
            <div className="mt-4">
               {/* Dummy slider for visual match */}
              <div className="relative w-full h-1 bg-gray-200 rounded">
                <div className="absolute top-0 left-0 h-full bg-red-500 w-full rounded"></div>
                <div className="absolute top-[-5px] left-0 w-3 h-3 bg-red-500 rounded-full border border-white"></div>
                <div className="absolute top-[-5px] right-0 w-3 h-3 bg-red-500 rounded-full border border-white"></div>
              </div>
              <div className="flex justify-between items-center mt-6">
                <button className="bg-red-500 text-white text-xs font-bold py-2 px-4 rounded hover:bg-red-600 transition-colors">Filter</button>
                <span className="text-xs text-gray-500">Price: $100 — $200</span>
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
                  className={`w-6 h-6 rounded-full border-2 ${activeColor === c.name ? 'border-gray-800' : 'border-transparent shadow-sm'}`}
                  style={{ backgroundColor: c.hex }}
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
        <div className="w-full md:w-3/4">
          
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 text-sm text-gray-500 gap-4">
            <p>Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, products.length)} of {products.length} results</p>
            <div className="flex items-center space-x-4">
              <div className="flex space-x-2">
                <button className="text-gray-800"><FaTh /></button>
                <button className="text-gray-400 hover:text-gray-800"><FaThList /></button>
              </div>
              <select className="border border-gray-200 p-2 rounded text-xs focus:outline-none">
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
               className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-gray-200"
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
                   className="relative flex flex-col items-center justify-center p-6 border-b border-r border-gray-200 group bg-white"
                 >
                   {/* Sale Badge */}
                   {product.sale && (
                     <div className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold px-2 py-1 uppercase z-10">
                       Sale!
                     </div>
                   )}
                   
                   {/* Product Image */}
                   <div className="h-48 w-full flex items-center justify-center mb-4 overflow-hidden">
                     <img 
                       src={product.image} 
                       alt={product.name} 
                       className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                     />
                   </div>
   
                   {/* Product Info */}
                   <div className="text-center w-full">
                     <p className="text-[10px] text-gray-400 uppercase mb-1">{product.category}</p>
                     <h2 className="text-xs font-bold text-gray-900 mb-2 truncate px-2">{product.name}</h2>
                     
                     <div className="flex justify-center items-center space-x-2 mb-4">
                       {product.oldPrice && (
                         <span className="text-xs text-gray-400 line-through">${product.oldPrice.toFixed(2)}</span>
                       )}
                       <span className="text-sm font-bold text-red-500">${product.price.toFixed(2)}</span>
                     </div>
   
                     <button className="bg-[#2b2b2b] text-white text-xs font-bold py-2 px-6 rounded hover:bg-red-500 transition-colors w-max mx-auto">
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
                className="text-xs font-bold ml-2 hover:text-red-500 disabled:opacity-50 disabled:hover:text-black"
              >
                NEXT →
              </button>
            </div>
          )}
          
        </div>
      </div>
    </section>

    <FooterTwo />
    
    
    
    
    
    
    
    
    
    
    
    
    </>
  );
};

export default FoodGroceryPage;