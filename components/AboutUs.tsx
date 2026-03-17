"use client";

/**
 * ==========================================================================
 * ABOUT US SECTION - WebbHeads Agency (webbheads.com style)
 * ==========================================================================
 * Layout matching webbheads.com screenshot:
 * - Left side: Team photo in circular frame with decorative elements
 * - Right side: "More about us" content + Vision/Mission/Values
 * 
 * Colors: Lime #f6ff82, Teal #003942, White #ffffff
 * ==========================================================================
 */

import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

export default function AboutUs() {
  const { isDark } = useTheme();
  
  return (
    <section id="about" className={`py-24 ${isDark ? 'bg-[#001a1f]' : 'bg-white'} overflow-hidden`}>
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#f6ff82] rounded-full mb-6">
            <span className="w-2 h-2 bg-[#003942] rounded-full" />
            <span className="text-sm font-bold tracking-wider text-[#003942] uppercase">About Us</span>
          </div>

          <h2 className={`text-4xl md:text-5xl font-bold leading-tight ${isDark ? 'text-white' : 'text-[#003942]'}`}>
            More <span className={`${isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#f6ff82] to-[#d4e682]' : 'text-transparent bg-clip-text bg-gradient-to-r from-[#003942] to-[#005f73]'}`}>about us</span>
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">
          
          {/* ===== LEFT COLUMN: Large Team Photo ===== */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-lg mx-auto">
              <div className={`absolute -top-8 -right-8 md:-top-10 md:-right-10 w-28 h-28 md:w-36 md:h-36 rounded-full border-2 z-20 ${isDark ? 'border-[#f6ff82] bg-[#001a1f]' : 'border-[#003942] bg-white'} shadow-xl`}>
                <div className="relative w-full h-full flex items-center justify-center">
                  <svg className="absolute w-[90%] h-[90%] animate-spin-slow" viewBox="0 0 100 100">
                    <defs>
                      <path id="aboutCirclePath" d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" fill="none" />
                    </defs>
                    <text className={`text-[8px] uppercase tracking-widest font-semibold ${isDark ? 'fill-[#f6ff82]' : 'fill-[#003942]'}`}>
                      <textPath href="#aboutCirclePath" startOffset="0%">
                        • WEBBHEADS • DESIGN • AUTOMATION •
                      </textPath>
                    </text>
                  </svg>
                  <div className={`w-10 h-10 rounded-full border-2 ${isDark ? 'border-[#f6ff82]' : 'border-[#003942]'} flex items-center justify-center`}>
                    <div className={`w-2.5 h-2.5 rounded-full ${isDark ? 'bg-[#f6ff82]' : 'bg-[#003942]'}`} />
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 w-32 h-32 border-4 border-[#f6ff82] rounded-2xl -z-10" />

              <div className="relative group rounded-2xl overflow-hidden aspect-square border-4 border-[#f6ff82] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=900&h=900"
                  alt="WebbHeads Team"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-[#003942]/60' : 'from-[#003942]/35'} to-transparent`} />
              </div>
            </div>
          </motion.div>

          {/* ===== RIGHT COLUMN: Text Content ===== */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-lg lg:ml-auto h-full flex flex-col justify-center"
          >
            <p className={`text-lg mb-4 leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              At WebbHeads, we build functional technologies that help businesses optimize time and deliver exceptional user experiences.
            </p>
            <p className={`mb-10 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              By blending creativity, technology, and AI innovation, we craft digital solutions that drive real impact from smart automation to high-converting websites and user-friendly apps.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
              <div className="h-full flex flex-col">
                <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#003942]'}`}>About</h3>
                <p className={`leading-relaxed mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Our mission and vision guide everything we build helping businesses embrace the future with faster, smarter, and more human-centered digital solutions.
                </p>
                <a
                  href="https://djkushal.framer.website/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-block px-6 py-3 border-2 font-medium rounded-full transition-all duration-300 ${isDark ? 'border-[#f6ff82] text-[#f6ff82] hover:bg-[#f6ff82] hover:text-[#003942]' : 'border-[#003942] text-[#003942] hover:bg-[#003942] hover:text-white'}`}
                >
                  More About Founder
                </a>
              </div>

              <div className="h-full space-y-6">
                <div className="flex items-start gap-4">
                  <div className={`w-1.5 h-6 rounded-full ${isDark ? 'bg-[#f6ff82]' : 'bg-[#003942]'} mt-0.5 flex-shrink-0`} />
                  <div>
                    <h4 className={`font-bold mb-1 ${isDark ? 'text-white' : 'text-[#003942]'}`}>Vision</h4>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Transforming Businesses Digitally.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className={`w-1.5 h-6 rounded-full ${isDark ? 'bg-[#f6ff82]' : 'bg-[#003942]'} mt-0.5 flex-shrink-0`} />
                  <div>
                    <h4 className={`font-bold mb-1 ${isDark ? 'text-white' : 'text-[#003942]'}`}>Mission</h4>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Helping brands build professional, high-performing digital identities through technology and automation.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className={`w-1.5 h-6 rounded-full ${isDark ? 'bg-[#f6ff82]' : 'bg-[#003942]'} mt-0.5 flex-shrink-0`} />
                  <div>
                    <h4 className={`font-bold mb-1 ${isDark ? 'text-white' : 'text-[#003942]'}`}>Values</h4>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Creativity, innovation, and integrity guide our every move.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </section>
  );
}
