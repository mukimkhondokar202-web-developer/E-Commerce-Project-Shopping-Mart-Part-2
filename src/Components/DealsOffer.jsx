import React from "react";
import { motion } from "framer-motion";
import { FaStar, FaRegStar } from "react-icons/fa";

// --- Mock Data ---
// Keeping the exact text from the image, including the typos ("Crolssant", "Clabatta") 
// to ensure it is "same to same" as requested.
const dealsData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=500&auto=format&fit=crop", // Placeholder resembling fresh produce
    rating: 4,
    category: "Food & Grocery",
    title: "Crolssant",
    description: "Ut ratione qui sunt officiis quo cum ut. Quas aliquam cum ipsam facere quaerat. Et...",
    originalPrice: "$158.77",
    currentPrice: "$150.00",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=500&auto=format&fit=crop", // Placeholder resembling packaged meat
    rating: 4,
    category: "Food & Grocery",
    title: "Clabatta",
    description: "Ut ratione qui sunt officiis quo cum ut. Quas aliquam cum ipsam facere quaerat. Et...",
    originalPrice: "$167.55",
    currentPrice: "$100.00",
  },
];

// --- Animation Variants (Framer Motion) ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Delays the animation of each card slightly
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 60, damping: 15 } 
  },
};

const DealsOfTheDay = () => {
  // Helper function to render stars
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => {
      return index < rating ? (
        <FaStar key={index} className="text-[#FFB300] w-4 h-4" />
      ) : (
        <FaRegStar key={index} className="text-gray-300 w-4 h-4" />
      );
    });
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-16 sm:py-24 font-sans bg-white">
      
      {/* --- Header Section --- */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3 tracking-wide">
          Deals Of The Day
        </h2>
        <p className="text-gray-500 text-sm md:text-base">
          Visit our shop to see amazing products
        </p>
        {/* Green Divider Line */}
        <div className="w-10 h-[2px] bg-[#4FA737] mx-auto mt-6"></div>
      </motion.div>

      {/* --- Cards Grid Section --- */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
      >
        {dealsData.map((deal) => (
          <motion.div
            key={deal.id}
            variants={cardVariants}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="border-2 border-[#4FA737] bg-white p-6 md:p-8 flex flex-col sm:flex-row items-center gap-8 group transition-shadow duration-300 hover:shadow-lg"
          >
            {/* Image Wrapper */}
            <div className="w-full sm:w-[45%] flex-shrink-0 flex justify-center items-center h-48 sm:h-auto overflow-hidden">
              <img
                src={deal.image}
                alt={deal.title}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content Wrapper */}
            <div className="w-full sm:w-[55%] flex flex-col">
              {/* Rating */}
              <div className="flex items-center gap-1 mb-2">
                {renderStars(deal.rating)}
              </div>

              {/* Category */}
              <p className="text-gray-400 text-sm mb-1">{deal.category}</p>

              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {deal.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                {deal.description}
              </p>

              {/* Price */}
              <div className="flex items-center gap-3 mt-auto">
                <span className="text-gray-400 line-through text-sm">
                  {deal.originalPrice}
                </span>
                <span className="text-[#4FA737] font-bold text-xl">
                  {deal.currentPrice}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
};

export default DealsOfTheDay;