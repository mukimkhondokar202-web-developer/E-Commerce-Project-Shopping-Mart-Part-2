import React from 'react';
import { motion } from 'framer-motion';
// Icons
import { FaHome, FaAngleRight } from 'react-icons/fa';
// Using Circum Icons (Ci) to match the extremely thin, elegant line icons in the screenshot
import { CiLocationOn, CiMail, CiPhone, CiClock2 } from 'react-icons/ci';
import NavbarTwo from '../Components/NavbarTwo';
import FooterTwo from '../Components/FooterTwo';  

// --- MOCK DATA FOR CLEAN JSX ---
const staffMembers = [
  {
    id: 1,
    name: "John Doe",
    role: "Senior Marketing Manager",
    phone: "+ 844 123 444 77 88",
    email: "contact@example.com",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "William Smith",
    role: "Recruiting Manager",
    phone: "+ 844 123 444 77 88",
    email: "contact@example.com",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Emma Stone",
    role: "Human Resource",
    phone: "+ 844 123 444 77 88",
    email: "contact@example.com",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  }
];

// --- ANIMATION VARIANTS ---
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const ContactPage = () => {
  return (
    <>
    <NavbarTwo />
    
        <div className="font-sans text-[#666666] bg-white w-full overflow-hidden pb-20">
      
      {/* --- HEADER BREADCRUMB SECTION --- */}
      <div className="bg-[#2a2a2a] py-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-white mb-4 tracking-wide"
        >
          Contact
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-2 text-[13px] text-gray-400"
        >
          <FaHome className="text-white" />
          <a href="#" className="text-white hover:text-gray-300 transition-colors">Home</a>
          <FaAngleRight className="text-[10px]" />
          <span>Contact</span>
        </motion.div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 py-16 lg:py-24">
        
        {/* --- TOP SECTION: Info & Map --- */}
        <motion.div 
          variants={staggerContainer} initial="hidden" animate="visible"
          className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-10 lg:gap-16 mb-20"
        >
          {/* Left: Contact Details */}
          <motion.div variants={fadeUp} className="flex flex-col justify-center pr-4">
            <span className="text-[11px] font-bold text-gray-400 tracking-[0.2em] uppercase mb-4 block">
              GET IN TOUCH
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#222222] leading-tight mb-8">
              Visit one of our agency locations or contact us today
            </h2>
            
            <h3 className="text-[16px] font-bold text-[#222222] mb-6">
              Head Office
            </h3>
            
            <ul className="space-y-4 text-[14px]">
              <li className="flex items-start gap-4">
                <CiLocationOn className="text-xl text-gray-600 mt-[2px] shrink-0" />
                <span>56 Glassford Street Glasgow G1 1UL New York</span>
              </li>
              <li className="flex items-center gap-4">
                <CiMail className="text-xl text-gray-600 shrink-0" />
                <a href="mailto:contact@example.com" className="hover:text-[#f04f4f] transition-colors">
                  contact@example.com
                </a>
              </li>
              <li className="flex items-center gap-4">
                <CiPhone className="text-xl text-gray-600 shrink-0" />
                <span>+844 123 456 78</span>
              </li>
              <li className="flex items-start gap-4">
                <CiClock2 className="text-xl text-gray-600 mt-[2px] shrink-0" />
                <span>Monday to Saturday: 9:00am to 16:pm</span>
              </li>
            </ul>
          </motion.div>

          {/* Right: Google Map Embed */}
          <motion.div variants={fadeUp} className="w-full h-[350px] lg:h-full min-h-[350px] bg-gray-100 p-2 border border-gray-200">
            {/* Developer Note: Standard Google Maps iframe embed */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d2483.288961633519!2d-0.12211918388965077!3d51.50332407963459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409ea92!2slastminute.com%20London%20Eye!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map Location"
            ></iframe>
          </motion.div>
        </motion.div>

        {/* --- BOTTOM SECTION: Form & Staff List --- */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7 }}
          className="border border-gray-200 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 lg:gap-20"
        >
          {/* Left: Contact Form */}
          <div>
            <span className="text-[11px] font-bold text-gray-400 tracking-[0.2em] uppercase mb-4 block">
              LEAVE A MESSAGE
            </span>
            <h2 className="text-[28px] font-bold text-[#222222] mb-8">
              We love to hear from you
            </h2>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Your Name" 
                className="w-full border border-gray-200 px-4 py-3 text-[14px] focus:outline-none focus:border-gray-400 transition-colors"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full border border-gray-200 px-4 py-3 text-[14px] focus:outline-none focus:border-gray-400 transition-colors"
              />
              <input 
                type="text" 
                placeholder="Subject" 
                className="w-full border border-gray-200 px-4 py-3 text-[14px] focus:outline-none focus:border-gray-400 transition-colors"
              />
              <textarea 
                placeholder="Message" 
                className="w-full border border-gray-200 px-4 py-3 text-[14px] h-[150px] resize-none focus:outline-none focus:border-gray-400 transition-colors"
              ></textarea>
              <button 
                type="submit" 
                className="bg-[#ef4a4a] hover:bg-[#d94141] text-white px-8 py-[10px] font-medium text-[15px] transition-colors duration-300 rounded-sm mt-2"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Right: Staff List */}
          <div className="flex flex-col justify-center space-y-8 lg:pl-8">
            {staffMembers.map((staff) => (
              <div key={staff.id} className="flex items-center gap-5">
                {/* Avatar */}
                <div className="w-[60px] h-[60px] rounded-full overflow-hidden shrink-0">
                  <img src={staff.img} alt={staff.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer" />
                </div>
                {/* Info */}
                <div className="flex flex-col text-[13px]">
                  <h4 className="text-[15px] font-bold text-[#222222] mb-1">{staff.name}</h4>
                  <span className="text-gray-500 mb-1">{staff.role}</span>
                  <span className="text-gray-500">Phone: {staff.phone}</span>
                  <span className="text-gray-500">Email: <a href={`mailto:${staff.email}`} className="hover:text-[#ef4a4a]">{staff.email}</a></span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* --- LOGOS BOTTOM BAR --- */}
      <div className="border-t border-gray-200 mt-10">
        <div className="max-w-[1200px] mx-auto px-4 py-12 flex flex-wrap justify-center md:justify-between items-center gap-10 opacity-70">
           {/* Exact simulated logo styling from previous design requests */}
           <div className="text-3xl font-serif font-bold tracking-tighter text-black lowercase">chavy</div>
           <div className="text-center flex flex-col items-center justify-center">
             <span className="text-xl font-bold font-sans tracking-tight text-black uppercase leading-none">Power House</span>
             <span className="text-[9px] tracking-[0.2em] font-bold mt-1">- FITNESS -</span>
           </div>
           <div className="text-2xl font-black font-sans tracking-tight text-black uppercase transform scale-y-110">HARDCORE</div>
           <div className="text-center flex flex-col items-center justify-center">
             <span className="text-2xl font-light font-sans tracking-widest text-black uppercase leading-none">FITNESS</span>
             <span className="text-[8px] tracking-[0.1em] text-gray-500 mt-1 uppercase">- Association -</span>
           </div>
           <div className="text-4xl font-serif italic font-bold text-black" style={{ fontFamily: 'cursive' }}>Fishing</div>
        </div>
      </div>

    </div>
    
    
    
    
    <FooterTwo />
    
    
    
    
    </>
  );
};

export default ContactPage;