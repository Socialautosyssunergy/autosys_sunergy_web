'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sun, Shield, TrendingUp, Clock } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { MEDIA_CONFIG } from '@/data/mediaConfig';
import OptimizedVideo from '@/components/ui/OptimizedVideo';

const Hero: React.FC = () => {
  const { theme, isDay } = useTheme();

  // Core offerings shown at hero bottom — one icon family, full labels
  const cards = [
    {
      icon: Sun,
      title: "Industrial EPC",
      description: "Factory & warehouse rooftops",
      href: "/services/industrial-ongrid-rooftop"
    },
    {
      icon: Shield,
      title: "Net Metering",
      description: "DISCOM liaison across MP",
      href: "/services"
    },
    {
      icon: TrendingUp,
      title: "O&M / AMC",
      description: "Cleaning, monitoring, upkeep",
      href: "/services/industrial-solar-maintenance"
    },
    {
      icon: Clock,
      title: "Distribution",
      description: "Panels & inverters for partners",
      href: "/products"
    }
  ];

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
      <div className="absolute inset-0 flex flex-col justify-center items-center z-10 px-4 sm:px-6 lg:px-8 pt-20 pb-60 sm:pb-44 lg:pb-44">
        {/* Main Hero Text - Add prominent hero text for mobile */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16 max-w-4xl">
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

      {/* Core offerings — 2x2 on mobile, 4 across on desktop */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4"
          >
            {cards.map((card, index) => (
              <motion.a
                key={card.title}
                href={card.href}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.65 + index * 0.08, ease: "easeOut" }}
                className="group flex items-start gap-3 rounded-2xl border border-white/15 bg-slate-950/45 p-4 lg:p-5 backdrop-blur-xl shadow-lg shadow-black/20 transition-colors duration-300 hover:border-amber-300/40 hover:bg-slate-950/60"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                  <card.icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] lg:text-base font-semibold leading-snug text-white">
                    {card.title}
                  </span>
                  <span className="mt-1 block text-[13px] lg:text-sm leading-snug text-white/75">
                    {card.description}
                  </span>
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll cue — desktop only, clear of the cards */}
      <div className="absolute bottom-44 left-1/2 z-10 hidden -translate-x-1/2 lg:flex flex-col items-center">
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
