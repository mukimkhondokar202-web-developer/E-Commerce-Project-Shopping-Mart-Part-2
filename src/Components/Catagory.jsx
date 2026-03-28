import React from "react";
import { motion } from "framer-motion";

// --- Mock Data ---
// Note: Keeping the exact text labels from the screenshot ("Clothing" for milk, "Toys" for seafood, etc.)
// to remain strictly "same to same" with the provided design, even if the original designer made a copy-paste error!
const categoriesData = [
  {
    id: 1,
    name: "Food & Grocery",
    productCount: "15 Products",
    image: "https://images.unsplash.com/photo-1587486913049-53fc88980cfc?q=80&w=400&auto=format&fit=crop", // Eggs
  },
  {
    id: 2,
    name: "Beauty & Health",
    productCount: "8 Products",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=400&auto=format&fit=crop", // Milk jug/powder
  },
  {
    id: 3,
    name: "Clothing",
    productCount: "8 Products",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=400&auto=format&fit=crop", // Milk jug/powder
  },
  {
    id: 4,
    name: "Toys",
    productCount: "24 Products",
    image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=400&auto=format&fit=crop", // Seafood packaging
  },
  {
    id: 5,
    name: "Furniture",
    productCount: "12 Products",
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=400&auto=format&fit=crop", // Packaged meat
  },
  {
    id: 6,
    name: "Tools & Parts",
    productCount: "12 Products",
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=400&auto=format&fit=crop", // Packaged meat
  },
];

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Creates the sequential load effect
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: "easeOut" } 
  },
};

const ShopByCategory = () => {
  return (
    <section className="w-full max-w-[1400px] mx-auto px-4 py-16 sm:py-24 font-sans bg-white">
      
      {/* --- Header Section --- */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3 tracking-wide">
          Shop By Category
        </h2>
        <p className="text-gray-500 text-sm md:text-base">
          Visit our shop to see amazing products
        </p>
        {/* Green Divider Line */}
        <div className="w-10 h-[2px] bg-[#5BA352] mx-auto mt-6"></div>
      </motion.div>

      {/* --- Categories Grid --- */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6"
      >
        {categoriesData.map((category) => (
          <motion.div 
            key={category.id} 
            variants={itemVariants}
            className="flex flex-col items-center group cursor-pointer"
          >
            {/* Box with Image and Hover Bar */}
            <div 
              className="w-full aspect-square border border-gray-200 bg-white relative overflow-hidden flex items-center justify-center p-4 transition-colors duration-300 group-hover:border-[#5BA352]"
              title={category.name} // Native browser tooltip like in the image
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-[80%] h-[80%] object-contain transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Green Hover Bar (Slides up from bottom) */}
              <div className="absolute bottom-0 left-0 w-full bg-[#62A657] text-white text-xs sm:text-sm font-medium py-2 text-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-10">
                {category.productCount}
              </div>
            </div>

            {/* Category Title Below */}
            <h3 className="mt-4 text-sm sm:text-base font-bold text-gray-900 text-center transition-colors duration-300 group-hover:text-[#62A657]">
              {category.name}
            </h3>
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
};

export default ShopByCategory;