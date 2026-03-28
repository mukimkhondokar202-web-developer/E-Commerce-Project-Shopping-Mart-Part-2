import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Importing specific icons to match the design exactly
import { 
  FaHome, FaAngleRight, FaStar, FaRegStar, FaExpandArrowsAlt,
  FaChevronLeft, FaChevronRight, FaTh, FaShoppingBasket, 
  FaExchangeAlt, FaRegHeart, FaFacebookF, FaTwitter, FaPinterestP, FaLinkedinIn 
} from 'react-icons/fa';

// --- MOCK DATA FOR CLEAN JSX ---
const relatedProducts = [
  {
    id: 1,
    name: "Maple Oat Muffin",
    price: "$142.62",
    category: "Food & Grocery",
    // Placeholder resembling the muffin/cookie image
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    name: "Blueberry Danish Sound",
    price: "$145.01",
    category: "Food & Grocery",
    // Placeholder resembling the sliced bread
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    name: "Peach With Ginger Half Naked",
    price: "$134.62",
    category: "Food & Grocery",
    // Placeholder resembling the juice bottle
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 4,
    name: "Blueberry Danish Sound", // Repeated in design
    price: "$121.61",
    category: "Food & Grocery",
    // Placeholder resembling the pineapple
    image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  }
];

const tabs = ['Description', 'Additional Information', 'Reviews (5)', 'Vendor Info', 'More Products'];

// --- ANIMATION VARIANTS ---
const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('Description');

  return (
    <div className="font-sans text-[#666666] bg-white">
      
      {/* --- TOP BREADCRUMB BAR --- */}
      <div className="bg-[#222222] text-white py-3">
        <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-center gap-2 text-[12px] font-medium tracking-wide">
          <FaHome className="text-sm" />
          <a href="#" className="hover:text-[#5cb85c] transition-colors">Home</a>
          <FaAngleRight className="text-gray-400 mx-1 text-[10px]" />
          <a href="#" className="hover:text-[#5cb85c] transition-colors">Shop</a>
          <FaAngleRight className="text-gray-400 mx-1 text-[10px]" />
          <span className="text-gray-400">Croissant</span>
        </div>
      </div>

      <motion.div 
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        className="max-w-[1200px] mx-auto px-4 py-12"
      >
        {/* --- MAIN PRODUCT SECTION --- */}
        <div className="flex flex-col md:flex-row gap-10 lg:gap-16 mb-16">
          
          {/* Left Column: Image Gallery */}
          <div className="w-full md:w-1/2 relative">
            <div className="border border-gray-200 p-4 relative group">
              {/* Badges & Icons Absolute */}
              <div className="absolute top-4 left-4 bg-[#5cb85c] text-white text-[11px] font-bold px-2 py-1 uppercase rounded-sm z-10">
                Sale!
              </div>
              <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors z-10">
                <FaExpandArrowsAlt />
              </button>
              
              {/* Main Image (Using apples to match the visual of your screenshot despite the 'Croissant' title) */}
              <div className="aspect-square w-full overflow-hidden flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Product" 
                  className="w-[80%] h-[80%] object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Product Info */}
          <div className="w-full md:w-1/2 flex flex-col pt-2">
            
            {/* Top Info Bar */}
            <div className="flex justify-between items-center mb-2">
              <span className="bg-[#5cb85c] text-white text-[11px] font-bold px-2 py-1 rounded-sm uppercase">
                In Stock
              </span>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <button className="hover:text-[#222]"><FaChevronLeft /></button>
                <button className="hover:text-[#222]"><FaTh /></button>
                <button className="hover:text-[#222]"><FaChevronRight /></button>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl lg:text-[40px] font-bold text-[#222222] mb-3 leading-tight">
              Croissant
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-[#ffb500] text-sm">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar />
              </div>
              <span className="text-[13px] text-gray-500">(1 customer review)</span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-6">
              <span className="text-2xl font-bold text-[#5cb85c]">$150.00</span>
              <span className="text-lg text-gray-400 line-through pb-1">$180.00</span>
            </div>

            {/* Short Description */}
            <p className="text-[14px] leading-relaxed mb-8 border-b border-gray-100 pb-8">
              Ut reiciendis qui sunt officiis quia eum ut. Quas aliquam eum ipsum facere quaerat. 
              Sit at aut quibusdam deleniti nisl sumi rerum. Consequatur molestias ad 
              molestiae eius unde facere est architecto.
            </p>

            {/* Add to Cart Actions */}
            <div className="flex flex-wrap items-center gap-4 mb-8 border-b border-gray-100 pb-8">
              {/* Quantity Input */}
              <input 
                type="number" 
                value={quantity} 
                onChange={(e) => setQuantity(e.target.value)}
                min="1"
                className="w-20 h-[45px] border border-gray-200 text-center text-[#222] font-medium focus:outline-none focus:border-[#5cb85c]"
              />
              {/* Add Button */}
              <button className="bg-[#5cb85c] hover:bg-[#4cae4c] text-white px-8 h-[45px] font-medium flex items-center gap-2 transition-colors duration-300 rounded-sm flex-1 md:flex-none justify-center">
                <FaShoppingBasket className="text-lg" />
                Add to cart
              </button>
            </div>

            {/* Extra Actions */}
            <div className="flex items-center gap-6 mb-8 text-[13px] font-medium text-[#222]">
              <button className="flex items-center gap-2 hover:text-[#5cb85c] transition-colors">
                <FaExchangeAlt className="text-gray-400" /> Compare
              </button>
              <button className="flex items-center gap-2 hover:text-[#5cb85c] transition-colors">
                <FaRegHeart className="text-gray-400" /> Add to wishlist
              </button>
            </div>

            {/* Meta Data */}
            <div className="space-y-2 text-[13px]">
              <div>
                <span className="font-bold text-[#222] mr-2">CATEGORY:</span> 
                <a href="#" className="hover:text-[#5cb85c]">FOOD & GROCERY</a>
              </div>
              <div>
                <span className="font-bold text-[#222] mr-2">TAG:</span> 
                <a href="#" className="hover:text-[#5cb85c]">HONEYO</a>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <span className="font-bold text-[#222]">SHARE:</span> 
                <div className="flex gap-3 text-gray-400">
                  <a href="#" className="hover:text-[#3b5998]"><FaFacebookF /></a>
                  <a href="#" className="hover:text-[#1da1f2]"><FaTwitter /></a>
                  <a href="#" className="hover:text-[#bd081c]"><FaPinterestP /></a>
                  <a href="#" className="hover:text-[#0077b5]"><FaLinkedinIn /></a>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* --- TABS SECTION --- */}
        <div className="border-t border-b border-gray-200 py-6 mb-16">
          {/* Tab Headers */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[15px] font-bold pb-2 border-b-2 transition-colors duration-300 ${
                  activeTab === tab 
                    ? 'text-[#222] border-[#5cb85c]' 
                    : 'text-gray-500 border-transparent hover:text-[#222]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content (Animated) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-[14px] leading-loose max-w-5xl mx-auto space-y-4 text-center md:text-left px-4"
            >
              <p>
                Et eius quo recusandae quia voluptatem eius tempore. Provident dolores ut enim 
                suscipit magnam magnam dolorem. Et delectus qui sed et dolorem ex dolorem.
              </p>
              <p>
                Qui corrupti et nam quaerat doloremque et. Repellendus culpa minus debitis rerum. 
                Velit ut eaque sint sequi dolorum et delectus. Ut ad ea harum quas adipisci.
              </p>
              <p>
                Nihil id assumenda eos harum quasi id. Iusto animi aspernatur voluptas exercitationem 
                et consequatur ipsum. Et enim dolorum corrupti in est. Dolore unde ullam corporis 
                perspiciatis libero fuga. Reiciendis totam vel ut quia porro cumque.
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* --- RELATED PRODUCTS SECTION --- */}
        <div>
          <h2 className="text-2xl font-bold text-center text-[#222] mb-10">
            Related products
          </h2>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          >
            {relatedProducts.map((product) => (
              <motion.div 
                key={product.id}
                variants={cardVariants}
                className="border border-gray-200 p-6 flex flex-col items-center group -ml-[1px] -mt-[1px]" // Negative margins make borders collapse like a continuous grid
              >
                {/* Image */}
                <div className="w-full h-[200px] mb-4 flex items-center justify-center overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                {/* Details */}
                <span className="text-[11px] text-gray-500 mb-2">{product.category}</span>
                <h3 className="text-[14px] font-bold text-[#222] text-center mb-2 hover:text-[#5cb85c] cursor-pointer">
                  {product.name}
                </h3>
                <span className="text-[14px] font-bold text-[#5cb85c] mb-5">
                  {product.price}
                </span>

                {/* Black Add to Cart Button */}
                <button className="bg-[#222222] hover:bg-[#5cb85c] text-white text-[12px] font-bold uppercase tracking-wider px-6 py-2 transition-colors duration-300 mt-auto">
                  Add To Cart
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </motion.div>
    </div>
  );
};

export default ProductDetails;