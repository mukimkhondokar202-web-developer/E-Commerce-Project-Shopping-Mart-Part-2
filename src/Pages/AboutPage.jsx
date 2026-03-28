import React from 'react';
import { motion } from 'framer-motion';
// Icons
import { FaHome, FaAngleRight, FaQuoteLeft, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
// Simple Line Icons match the thin red icons perfectly
import { SlRocket, SlCreditCard, SlBubble } from 'react-icons/sl';
import NavbarTwo from '../Components/NavbarTwo';
import FooterTwo from '../Components/FooterTwo';

// --- MOCK DATA FOR CLEAN JSX ---

const features = [
  {
    id: 1,
    icon: <SlRocket className="text-4xl text-[#ff5252]" />,
    title: "Free Delivery",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
  },
  {
    id: 2,
    icon: <SlCreditCard className="text-4xl text-[#ff5252]" />,
    title: "Secure Payment",
    desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  },
  {
    id: 3,
    icon: <SlBubble className="text-4xl text-[#ff5252]" />,
    title: "24/7 Support",
    desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat."
  }
];

const teamMembers = [
  {
    id: 1,
    name: "JOHN DOE",
    role: "CEO/FOUNDER",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore"
  },
  {
    id: 2,
    name: "JANE DOEY",
    role: "PUBLIC RELATIONS",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore"
  },
  {
    id: 3,
    name: "JULIA WOOD",
    role: "CUSTOMER SUPPORT",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore"
  },
  {
    id: 4,
    name: "TROY ROMY",
    role: "MARKETING DIRECTOR",
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore"
  }
];

// --- ANIMATION VARIANTS ---
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const AboutPage = () => {
  return (
    <>
    <NavbarTwo/>
    
      <div className="font-sans text-[#666666] bg-white w-full overflow-hidden">
      
      {/* --- HEADER BREADCRUMB SECTION --- */}
      <div className="bg-[#2a2a2a] py-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-white mb-4 tracking-wide"
        >
          About Page
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-2 text-[13px] text-gray-400"
        >
          <FaHome className="text-white" />
          <a href="#" className="text-white hover:text-gray-300 transition-colors">Home</a>
          <FaAngleRight className="text-[10px]" />
          <span>About Page</span>
        </motion.div>
      </div>

      {/* --- OUR STORY SECTION --- */}
      <section className="max-w-[1200px] mx-auto px-4 py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Image */}
          <motion.div 
            variants={slideInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="w-full h-[300px] md:h-[400px] bg-gray-200"
          >
            <img 
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Our Story" 
              className="w-full h-full object-cover shadow-lg"
            />
          </motion.div>

          {/* Right: Text */}
          <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-[#222222] mb-6">Our Story</h2>
            <p className="text-[14px] leading-relaxed mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt 
              ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation 
              ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="text-[14px] leading-relaxed mb-8">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat 
              nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui 
              officia deserunt mollit anim id est laborum.
            </p>

            {/* Blockquote */}
            <div className="flex gap-4 items-start bg-white p-4">
              <FaQuoteLeft className="text-5xl text-[#ff5252] shrink-0" />
              <div>
                <p className="text-[16px] font-bold text-[#222222] italic leading-relaxed mb-4">
                  "Create stunning images with as much or as little control as you like thanks to a choice of Basic and Creative modes."
                </p>
                <div className="w-10 h-[2px] bg-[#ff5252] mb-2"></div>
                <h4 className="text-[12px] font-bold text-[#222222] uppercase tracking-wider">JOHN HORSEMAN</h4>
                <span className="text-[12px] text-gray-400 italic">Photographer</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- WHY CHOOSE US SECTION --- */}
      <section className="bg-[#f8f8f8] py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-3xl font-bold text-[#222222] text-center mb-16"
          >
            Why Choose Us
          </motion.h2>

          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {features.map((feature) => (
              <motion.div 
                key={feature.id} variants={fadeUp}
                className="bg-white p-10 text-center hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="flex justify-center mb-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-[18px] font-bold text-[#222222] mb-4">{feature.title}</h3>
                <p className="text-[14px] leading-relaxed text-[#666]">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- OUR TEAM SECTION --- */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-3xl font-bold text-[#222222] text-center mb-16"
          >
            Our Team
          </motion.h2>

          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {teamMembers.map((member) => (
              <motion.div key={member.id} variants={fadeUp} className="text-center group">
                {/* Image */}
                <div className="w-[140px] h-[140px] mx-auto rounded-full overflow-hidden mb-5 border-4 border-transparent group-hover:border-gray-100 transition-colors duration-300">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                </div>
                
                {/* Details */}
                <h3 className="text-[14px] font-bold text-[#222222] tracking-wide mb-1">{member.name}</h3>
                <p className="text-[11px] text-gray-400 uppercase tracking-widest mb-4">{member.role}</p>
                
                {/* Social Icons */}
                <div className="flex items-center justify-center gap-2 mb-5">
                  {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, i) => (
                    <a key={i} href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-[#ff5252] hover:text-white transition-colors duration-300">
                      <Icon className="text-[12px]" />
                    </a>
                  ))}
                </div>

                {/* Bio */}
                <p className="text-[13px] leading-relaxed max-w-[250px] mx-auto">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- LOGOS BOTTOM BAR --- */}
      <div className="border-t border-gray-200">
        <div className="max-w-[1200px] mx-auto px-4 py-12 flex flex-wrap justify-center md:justify-between items-center gap-10 opacity-70">
           {/* Reusing the exact simulated logo styling from the banner request */}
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
    
    
    <FooterTwo/>
    

    
    </>
  );
};

export default AboutPage;