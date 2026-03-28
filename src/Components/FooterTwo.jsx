import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaInstagram 
} from 'react-icons/fa';
import { RiCustomerService2Line } from 'react-icons/ri';

const Footer = () => {
  // Brand Colors matching the image exactly
  const brandRed = '#ef3f3e';
  const textGray = '#999999';
  const borderColor = '#333333';

  // Framer Motion Variants for Scroll Reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Stagger the appearance of each column
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 50, damping: 15 } 
    },
  };

  // Hover animation for links
  const linkHover = {
    rest: { x: 0, color: textGray },
    hover: { x: 5, color: '#ffffff', transition: { duration: 0.2 } },
  };

  return (
    <footer className="w-full bg-[#1c1c1c] text-[#999999] font-sans">
      
      {/* Top Main Section */}
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10 pt-20 pb-16">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1fr_1.5fr] gap-10 lg:gap-14"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          
          {/* Column 1: Contact Us */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <h3 className="text-white text-[15px] font-bold tracking-wider uppercase mb-7">Contact Us</h3>
            <p className="text-[14px] leading-relaxed mb-8 max-w-[280px]">
              If you have any question, please contact us at{' '}
              <a href="mailto:support@example.com" className="transition-colors hover:underline" style={{ color: brandRed }}>
                support@example.com
              </a>
            </p>
            
            <div className="flex items-center space-x-4">
              <RiCustomerService2Line className="text-[42px]" style={{ color: brandRed }} />
              <div className="flex items-baseline space-x-1">
                <span className="text-white text-[13px] font-bold tracking-wider">+048</span>
                <span className="text-white text-[28px] font-extrabold tracking-tight">800 456 789</span>
              </div>
            </div>
          </motion.div>

          {/* Column 2: Store Location */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <h3 className="text-white text-[15px] font-bold tracking-wider uppercase mb-7">Store Location</h3>
            <p className="text-[14px] leading-relaxed mb-6 max-w-[250px]">
              Box 565, Charlestown, Nevis, West Indies, Caribbean
            </p>
            <div className="flex flex-col space-y-2 text-[14px]">
              <p>Monday – Friday: <span className="text-white font-semibold">8am – 4pm</span></p>
              <p>Saturday: <span className="text-white font-semibold">9am – 5pm</span></p>
            </div>
          </motion.div>

          {/* Column 3: Categories */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <h3 className="text-white text-[15px] font-bold tracking-wider uppercase mb-7">Categories</h3>
            <ul className="flex flex-col space-y-3">
              {['For Men', 'For Woman', 'Accessories', 'Collections', 'Other'].map((item) => (
                <motion.li 
                  key={item} 
                  initial="rest" 
                  whileHover="hover" 
                  animate="rest"
                >
                  <motion.a href="#" variants={linkHover} className="text-[14px] inline-block">
                    {item}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Newsletter (With Left Border on Desktop) */}
          <motion.div variants={itemVariants} className="flex flex-col lg:pl-12 lg:border-l border-[#333333]">
            <h3 className="text-white text-[15px] font-bold tracking-wider uppercase mb-7">Newsletter</h3>
            <p className="text-[14px] leading-relaxed mb-6 max-w-[320px]">
              Subscribe to the weekly newsletter for all the latest updates
            </p>
            
            {/* Newsletter Input Box */}
            <form className="flex w-full max-w-[400px] border border-[#333333] rounded-sm overflow-hidden h-[45px] focus-within:border-[#555] transition-colors bg-[#222222]">
              <input 
                type="email" 
                placeholder="Your Email..." 
                className="flex-1 bg-transparent px-4 outline-none text-[14px] text-white placeholder-gray-500"
                required
              />
              <motion.button 
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="text-white font-bold text-[14px] px-6 transition-all hover:brightness-110"
                style={{ backgroundColor: brandRed }}
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>

        </motion.div>
      </div>

      {/* Bottom Copyright & Footer Bar */}
      <div className="border-t border-[#2a2a2a]">
        <div className="max-w-[1700px] mx-auto px-6 lg:px-10 py-6 flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
          
          {/* Copyright text */}
          <p className="text-[13px]">
            Copyright © 2022 <span className="font-bold" style={{ color: brandRed }}>ekommart</span>. All Rights Reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center space-x-6">
            {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, idx) => (
              <motion.a
                key={idx}
                href="#"
                whileHover={{ y: -3, color: '#ffffff' }}
                transition={{ duration: 0.2 }}
                className="text-white text-[16px] hover:text-[#ef3f3e]"
              >
                <Icon />
              </motion.a>
            ))}
          </div>

          {/* Simulated Payment Icons */}
          {/* Created using basic CSS to simulate the look of real payment logos without needing external images */}
          <div className="flex items-center space-x-2">
            <PaymentBadge><span className="text-[#1a1f71] font-bold italic tracking-tighter">VISA</span></PaymentBadge>
            <PaymentBadge>
              <div className="flex items-center -space-x-1.5 opacity-90">
                <div className="w-4 h-4 rounded-full bg-[#eb001b] mix-blend-multiply"></div>
                <div className="w-4 h-4 rounded-full bg-[#f79e1b] mix-blend-multiply"></div>
              </div>
            </PaymentBadge>
            <PaymentBadge><span className="text-[#003087] font-bold italic text-[11px]">PayPal</span></PaymentBadge>
            <PaymentBadge><span className="text-[#801438] font-bold text-[12px]">Skrill</span></PaymentBadge>
            <PaymentBadge>
               <div className="flex items-center -space-x-1.5 opacity-90">
                <div className="w-4 h-4 rounded-full bg-[#eb001b] mix-blend-multiply"></div>
                <div className="w-4 h-4 rounded-full bg-[#00aadd] mix-blend-multiply"></div>
              </div>
            </PaymentBadge>
            <PaymentBadge>
              <div className="flex flex-col items-center justify-center leading-none">
                <span className="text-[#1a1f71] font-bold italic text-[9px]">VISA</span>
                <span className="text-[#1a1f71] text-[7px] font-semibold tracking-wide">Electron</span>
              </div>
            </PaymentBadge>
          </div>

        </div>
      </div>
    </footer>
  );
};

// Helper component to generate the white rectangular payment icon backgrounds
const PaymentBadge = ({ children }) => (
  <div className="w-[45px] h-[28px] bg-white rounded-[3px] flex items-center justify-center overflow-hidden">
    {children}
  </div>
);

export default Footer;