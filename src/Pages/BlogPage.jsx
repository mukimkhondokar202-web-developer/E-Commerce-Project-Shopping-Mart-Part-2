import React from 'react';
import { motion } from 'framer-motion';
// Icons
import { FaHome, FaAngleRight } from 'react-icons/fa';
import { RxDotFilled } from 'react-icons/rx';
// Using Circum Icons (Ci) to match the extremely thin, elegant line icons in the sidebar categories
import { CiFolderOn } from 'react-icons/ci';
import NavbarTwo from '../Components/NavbarTwo';
import FooterTwo from '../Components/FooterTwo';  
// --- MOCK DATA FOR CLEAN JSX ---
const mainPost = {
  title: "Drew Every Life a Little Rain Must Fall",
  image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  category: "Uncategorized",
  date: "January 13, 2020",
  author: "admin",
  excerpt: "Ac haca ullamcorper donec ante habi tasse donec imperdiet eturpis varius per a augue magna hac. Nec hac et vestibulum duis a tincidunt per a aptent interdum purus feugiat a id aliquet erat himenaeos nunc torquent euismod adipiscing adipiscing dui gravida justo."
};

const latestPosts = [
  {
    id: 1,
    title: "Drew Every Life a Little Rain Must Fall",
    date: "January 13, 2020",
    comments: "3 Comments",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    title: "Drew Heads Are Better Than One",
    date: "January 13, 2020",
    comments: "3 Comments",
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    title: "The Draw That Broke the Camel's Back",
    date: "January 13, 2020",
    comments: "3 Comments",
    image: "https://images.unsplash.com/photo-1527010154944-f2241763d806?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  }
];

const categories = [
  { name: 'Marketplace', count: 5 },
  { name: 'Other', count: 5 },
  { name: 'Uncategorized', count: 18 }
];

const tags = ['blogs', 'business', 'news', 'posts'];

// --- PRIMARY ACCENT COLOR ---
// Based on the screenshot, the accent color is a striking coral/red. 
const ACCENT_COLOR = '#f94c43';

// --- ANIMATION VARIANTS ---
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const slideInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const BlogPage = () => {
  return (
    <>
    <NavbarTwo/>
    
      <div className="font-sans text-[#666666] bg-white w-full overflow-hidden pb-20">
      
      {/* --- HEADER BREADCRUMB SECTION --- */}
      <div className="bg-[#2a2a2a] py-16 md:py-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-white mb-4 tracking-wide"
        >
          Blog
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-2 text-[13px] text-gray-400"
        >
          <FaHome className="text-white" />
          <a href="#" className="text-white hover:text-gray-300 transition-colors">Home</a>
          <FaAngleRight className="text-[10px]" />
          <span>Blog</span>
        </motion.div>
      </div>

      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* ========================================== */}
          {/*               LEFT: MAIN CONTENT           */}
          {/* ========================================== */}
          <motion.div 
            initial="hidden" animate="visible" variants={fadeUp}
            className="lg:col-span-8 flex flex-col"
          >
            <article className="group">
              {/* Featured Image */}
              <div className="w-full overflow-hidden mb-6 bg-gray-100">
                <img 
                  src={mainPost.image} 
                  alt={mainPost.title} 
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
              </div>

              {/* Meta Data */}
              <div className="flex items-center flex-wrap text-[#888888] text-[13px] mb-3">
                <a href="#" className="transition-colors hover:opacity-80" style={{ color: ACCENT_COLOR }}>
                  {mainPost.category}
                </a>
                <RxDotFilled className="mx-1 text-[10px]" />
                <span>{mainPost.date}</span>
                <RxDotFilled className="mx-1 text-[10px]" />
                <span>by {mainPost.author}</span>
              </div>

              {/* Title */}
              <h2 className="text-2xl md:text-[28px] font-bold text-[#222222] mb-4 leading-snug hover:opacity-80 cursor-pointer transition-opacity">
                {mainPost.title}
              </h2>

              {/* Excerpt */}
              <p className="text-[15px] leading-relaxed mb-6">
                {mainPost.excerpt}
              </p>

              {/* Read More Link */}
              <div>
                <a 
                  href="#" 
                  className="inline-block text-[14px] font-bold pb-[2px] transition-all duration-300 hover:opacity-70"
                  style={{ color: ACCENT_COLOR, borderBottom: `2px solid ${ACCENT_COLOR}` }}
                >
                  Read More
                </a>
              </div>
            </article>
          </motion.div>

          {/* ========================================== */}
          {/*               RIGHT: SIDEBAR               */}
          {/* ========================================== */}
          <motion.aside 
            initial="hidden" animate="visible" variants={staggerContainer}
            className="lg:col-span-4 flex flex-col space-y-12 lg:pl-4"
          >
            
            {/* 1. Latest Post Widget */}
            <motion.div variants={slideInRight}>
              <h3 className="text-[18px] font-bold text-[#222222] mb-6 pb-3 border-b border-gray-100">
                Latest Post
              </h3>
              <div className="space-y-6">
                {latestPosts.map((post) => (
                  <div key={post.id} className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-[80px] h-[60px] shrink-0 overflow-hidden bg-gray-100">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-[14px] font-bold text-[#222222] leading-tight mb-1 group-hover:text-gray-600 transition-colors line-clamp-2">
                        {post.title}
                      </h4>
                      <span className="text-[12px] text-gray-500">
                        {post.date} — {post.comments}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 2. Blog Categories Widget */}
            <motion.div variants={slideInRight}>
              <h3 className="text-[18px] font-bold text-[#222222] mb-6 pb-3 border-b border-gray-100">
                Blog Categories
              </h3>
              <ul className="space-y-4">
                {categories.map((cat, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-[14px] text-gray-500 hover:text-[#222222] transition-colors cursor-pointer group">
                    <CiFolderOn className="text-xl text-gray-400 group-hover:text-gray-800 transition-colors" />
                    <span>{cat.name} ({cat.count})</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* 3. Tags Widget */}
            <motion.div variants={slideInRight}>
              <h3 className="text-[18px] font-bold text-[#222222] mb-6 pb-3 border-b border-gray-100">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, idx) => (
                  <a 
                    key={idx} 
                    href="#" 
                    className="bg-[#f5f5f5] text-gray-500 hover:bg-[#e0e0e0] hover:text-[#222] px-4 py-2 text-[13px] transition-colors duration-300"
                  >
                    {tag}
                  </a>
                ))}
              </div>
            </motion.div>

          </motion.aside>

        </div>
      </div>
    </div>
    
    
    <FooterTwo/>
    
    
    </>
  );
};

export default BlogPage;