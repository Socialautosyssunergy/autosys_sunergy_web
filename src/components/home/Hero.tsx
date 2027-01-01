'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { MEDIA_CONFIG } from '@/data/mediaConfig';
import OptimizedVideo from '@/components/ui/OptimizedVideo';

const Hero: React.FC = () => {
  const { theme, isDay } = useTheme();

  // NOTE (2027-01-01, Nitin): hero-bottom offering cards removed — hero content centred instead.

  return (
    <section className="relative h-[100svh] min-h-[560px] overflow-hidden hero-section">
      {/* Full-screen Video Background — approved AI hero loop */}
      <div className="absolute inset-0 bg-slate-900">
        <OptimizedVideo
          src={MEDIA_CONFIG.hero.main}
          fallbackSrc={MEDIA_CONFIG.hero.fallback}
          poster={MEDIA_CONFIG.hero.poster}
          autoPlay={true}
          muted={true}
          loop={true}
          playsInline={true}
          preload="metadata"
          eager={true}
          className="w-full h-full object-cover hero-video"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />

        {/* Overlay for headline readability over bright sunrise frames,
            stronger on mobile where text covers more of the frame */}
        <div className={`absolute inset-0 ${
          theme === 'day'
            ? 'bg-gradient-to-t from-black/80 via-black/45 to-black/25'
            : 'bg-gradient-to-t from-black/85 via-black/55 to-black/35'
        }`}></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.35),transparent_65%)]"></div>
      </div>

      {/* Hero Content - Add a main content area for mobile */}
      <div className="absolute inset-0 flex flex-col justify-center items-center z-10 px-4 sm:px-6 lg:px-8 pt-16 pb-16 sm:pt-20 sm:pb-20">
        {/* Main Hero Text - Add prominent hero text for mobile */}
        <div className="text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h1 className={`
              text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight
              ${isDay ? 'text-white drop-shadow-2xl' : 'text-white drop-shadow-2xl'}
            `}>
              <span className="block sm:inline">Industrial Solar </span>
              <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
                EPC in MP
              </span>
            </h1>
            <p className={`
              text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 leading-relaxed
              ${isDay ? 'text-white/90 drop-shadow-lg' : 'text-white/90 drop-shadow-lg'}
              max-w-2xl mx-auto px-4
            `}>
              Solar plants for factories, warehouses, hospitals and schools in Indore and across Madhya Pradesh — design, installation, net-metering support and maintenance.
            </p>
            
            {/* CTA Buttons - Mobile Optimized */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <motion.a
                href="https://wa.me/918818880540?text=Hello%20Autosys%20Sunergy%2C%20I%20want%20a%20solar%20plant%20for%20my%20factory%2Fbusiness.%20My%20monthly%20electricity%20bill%20is%20around%20Rs%20____%20and%20roof%20area%20is%20____%20sq%20ft." target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="group px-6 py-3.5 sm:px-8 sm:py-4 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-base sm:text-base w-full sm:w-auto"
              >
                WhatsApp Enquiry: 8818880540
              </motion.a>
              <motion.a
                href="/services"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="group px-6 py-3.5 sm:px-8 sm:py-4 border-2 border-white/80 text-white font-semibold rounded-full hover:bg-white/10 backdrop-blur-sm shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-base sm:text-base w-full sm:w-auto"
              >
                Industrial Services
              </motion.a>
            </div>
            <p className="mt-4 text-xs sm:text-sm text-white/95 drop-shadow-md">
              For home rooftop solar and PM Surya Ghar subsidy, visit our sister company{' '}
              <a href="https://www.autosyssolar.com" target="_blank" rel="noopener noreferrer" className="font-semibold underline">Autosys Indore</a>.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue — bottom centre */}
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center sm:bottom-7">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex flex-col items-center"
        >
          <span className="text-xs font-semibold tracking-widest text-white/70 mb-2 select-none">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-full border border-white/25 bg-white/10 p-2 backdrop-blur-sm"
          >
            <ArrowDown className="h-5 w-5 text-white" />
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
