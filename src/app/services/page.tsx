'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '@/styles/servicesCoverage.css';
import { 
  Star,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  Award,
  Clock,
  Grid3X3,
  List,
  MapPin,
  Phone,
  Play,
  ChevronDown,
  ChevronUp,
  Shield,
  Zap,
  Target,
  Globe,
  MessageCircle
} from 'lucide-react';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import Link from 'next/link';
import { 
  userTypes, 
  getServicesByUserType, 
  sortServices,
  getServiceStats 
} from '@/data/services';
import { getServicesWithFallback } from '@/lib/sanityCatalog';
import type { Service } from '@/data/services/types';

// WhatsApp qualifier: facility type, monthly bill, roof area and city are
// what we need to judge fit and size a plant. Phone/WhatsApp: 8818880540.
const WHATSAPP_ENQUIRY_URL = 'https://wa.me/918818880540?text=Hello%20Autosys%20Sunergy%2C%20I%20want%20an%20industrial%2Fcommercial%20solar%20enquiry.%0AFacility%20type%3A%20%0AMonthly%20electricity%20bill%3A%20%0ARoof%20area%3A%20%0ACity%3A%20';


export default function ServicesPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeUserType, setActiveUserType] = useState('industrial');
  const [sortBy] = useState('recommended');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [isLoading, setIsLoading] = useState(true);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  // Published Sanity services, when they exist. Null = static catalogue
  // (Sanity empty or fetch failed) — page renders exactly as before.
  const [sanityServices, setSanityServices] = useState<Service[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    getServicesWithFallback().then(({ services, source }) => {
      if (!cancelled && source === 'sanity') setSanityServices(services);
    });
    return () => { cancelled = true; };
  }, []);
  
  const { isDay } = useTheme();

  // Demo videos until real project videos are uploaded via Sanity.
  // No fake customer testimonials.
  const userTypeVideos = {
    'small-business': [{ id: 1, url: "/videos/demo-project.mp4", title: "Commercial Solar Overview (Demo Video)", customer: "Autosys Sunergy", location: "Indore, MP", system: "Industrial / Commercial Solar", thumbnail: "/sample_solar_image.jpg", highlights: ["Demo video — real project video coming soon"] }],
    company: [{ id: 1, url: "/videos/demo-project.mp4", title: "Corporate & Institutional Solar Overview (Demo Video)", customer: "Autosys Sunergy", location: "Indore, MP", system: "Industrial / Commercial Solar", thumbnail: "/sample_solar_image.jpg", highlights: ["Demo video — real project video coming soon"] }],
    industrial: [{ id: 1, url: "/videos/demo-project.mp4", title: "Industrial Solar Overview (Demo Video)", customer: "Autosys Sunergy", location: "Indore, MP", system: "Industrial / Commercial Solar", thumbnail: "/sample_solar_image.jpg", highlights: ["Demo video — real project video coming soon"] }],
  };

  // Outcome-led points per facility type. No savings percentages, payback
  // years or satisfaction figures are published: estimates come from the
  // facility's own bill, tariff, load pattern and site survey.
  const userTypeUniquePoints = {
    'small-business': [
      { icon: TrendingUp, title: "Cut Daytime Grid Units", desc: "Solar generation used on site first reduces the units you buy during working hours" },
      { icon: Shield, title: "Sized From Your Bill", desc: "Plant size follows your monthly bill, load pattern and usable roof — not a standard package" },
      { icon: Award, title: "Net-Metering Support", desc: "DISCOM application, meter and grid synchronisation handled as part of the EPC scope" },
      { icon: Target, title: "AMC / O&M After Handover", desc: "Monitoring, cleaning and preventive maintenance under a defined AMC scope" }
    ],
    company: [
      { icon: Globe, title: "One EPC Partner", desc: "Survey, design, installation, net metering and AMC / O&M under one accountable team" },
      { icon: TrendingUp, title: "Bill-Linked Proposal", desc: "Estimated generation and bill impact shown from your tariff and consumption before you decide" },
      { icon: Shield, title: "Critical-Load Backup Options", desc: "Hybrid design keeps agreed critical loads running through power cuts" },
      { icon: Award, title: "Reporting You Can Audit", desc: "Generation monitoring and maintenance reporting as agreed in the AMC" }
    ],
    industrial: [
      { icon: Zap, title: "Built Around Your Load", desc: "Design starts from production load pattern, sanctioned load and roof/land — not nameplate size" },
      { icon: Shield, title: "Grid Integration & Net Metering", desc: "DISCOM approvals, protection and synchronisation planned into the project" },
      { icon: Award, title: "Payback Shown, Not Promised", desc: "Payback logic worked out from your tariff, daytime use and plant cost in the proposal" },
      { icon: Target, title: "AMC / O&M for Generation", desc: "Cleaning, preventive maintenance and monitoring to protect output after commissioning" }
    ]
  };

  const generalFAQs = [
    {
      question: "What decides the cost of an industrial or commercial solar plant?",
      answer: "Plant size, module and inverter selection, mounting structure and roof/land condition, cable and evacuation distance, net-metering and approval scope, and whether battery storage is included. That is why we quote after a site survey and bill review instead of publishing a per-kW rate that may not fit your facility."
    },
    {
      question: "How is payback calculated — and why don't you quote a fixed period?",
      answer: "Payback is plant cost divided by the annual bill saving. The saving depends on your tariff, how much solar generation you consume on site during the day, export credit for surplus units, and actual generation at your site. We work this out from your electricity bill and load pattern in the proposal, so the estimate is tied to your facility rather than a generic claim."
    },
    {
      question: "How does net metering work with MPPKVVCL in Indore / Madhya Pradesh?",
      answer: "With net metering, solar power is used on site first and surplus is exported to the grid through a bi-directional meter; your bill is adjusted as per the DISCOM's prevailing rules. Application, approvals, meter installation and grid synchronisation with MPPKVVCL (or your local DISCOM) are supported as part of our EPC scope, subject to DISCOM approval and timelines."
    },
    {
      question: "What does AMC / O&M cover after installation?",
      answer: "A defined scope agreed in writing: scheduled cleaning, preventive inspection and electrical checks, generation monitoring, fault reporting and corrective action, with performance reporting. Visit frequency and response terms are stated in the AMC so expectations are clear before you sign."
    },
    {
      question: "What happens during a power cut? Do I need a hybrid system?",
      answer: "A standard grid-tied plant shuts down during a power cut for grid safety, so it gives bill reduction but no backup. If outages stop production or affect critical loads, a hybrid plant with battery storage can keep agreed critical loads running. Battery size follows your critical load and the backup duration you need — we define both in the design."
    },
    {
      question: "Who is Autosys Sunergy for, and what do you need to start?",
      answer: "Factories, warehouses, hospitals, schools and commercial buildings. To judge fit and size a plant we need four things: facility type, monthly electricity bill, approximate roof area and city. Send them on WhatsApp (8818880540) or through the contact page, and we will take it to survey and a bill-linked proposal."
    },
    {
      question: "I need solar for my home / PM Surya Ghar subsidy. Is this the right company?",
      answer: "Autosys Sunergy serves industrial and commercial facilities. For home rooftop solar and PM Surya Ghar subsidy enquiries, please visit our sister company Autosys Indore at autosyssolar.com — they handle residential installations."
    }
  ];

  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
      easing: 'ease-out-cubic'
    });
    
    const timer = setTimeout(() => setIsLoading(false), 800);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const filteredAndSortedServices = useMemo(() => {
    if (sanityServices) {
      // Sanity categories onto the existing facility tabs: industrial ->
      // Industrial, commercial -> Commercial and Corporate & Institutions.
      // Trading services render in their own section below the grid.
      const categories =
        activeUserType === 'industrial' ? ['industrial'] : ['commercial'];
      return sanityServices.filter(
        (service) =>
          service.sanityCategory && categories.includes(service.sanityCategory)
      );
    }
    // Get services for the active user type
    const userTypeServices = getServicesByUserType(activeUserType);

    // Sort the services
    return sortServices(userTypeServices, sortBy);
  }, [sortBy, activeUserType, sanityServices]);

  const tradingServices = useMemo(
    () =>
      sanityServices?.filter(
        (service) => service.sanityCategory === 'trading'
      ) ?? [],
    [sanityServices]
  );

  // Get statistics
  const stats = getServiceStats();

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-3 border-blue-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          </div>
          <div className="text-white text-lg font-semibold mb-2">Loading Services</div>
          <div className="text-blue-300 text-sm">Preparing Solar Solutions...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      {/* Blue Background - Same as Homepage */}
      <div className="fixed inset-0 z-0">
        <div className={`absolute inset-0 transition-all duration-1000 ${
          isDay 
            ? 'bg-gradient-to-br from-blue-50 to-blue-100' 
            : 'bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800'
        }`} />
      </div>

      <div className="relative z-10">
        <Header isScrolled={isScrolled} nonSticky={true} />
        
        {/* Hero Section - Ultra Compact */}
        <section className="pt-4 pb-6 sm:pt-6 sm:pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-6 sm:mb-8" data-aos="fade-up">
              <div className={`inline-block px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 ${
                isDay 
                  ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                  : 'bg-blue-900/50 text-blue-300 border border-blue-400/30'
              }`} data-aos="zoom-in" data-aos-delay="100">
                SOLAR SERVICES
              </div>
              
              <h1 className={`text-2xl sm:text-3xl md:text-4xl font-black mb-3 sm:mb-4 ${
                isDay ? 'text-slate-800' : 'text-white'
              }`} data-aos="fade-up" data-aos-delay="200">
                Solar EPC for
                <span className={`block bg-gradient-to-r ${
                  isDay 
                    ? 'from-blue-600 via-blue-500 to-blue-500' 
                    : 'from-blue-400 to-cyan-400'
                } bg-clip-text text-transparent`}>
                  Industry & Business
                </span>
              </h1>
              
              <p className={`text-sm sm:text-base max-w-2xl mx-auto ${
                isDay ? 'text-slate-600' : 'text-slate-300'
              }`} data-aos="fade-up" data-aos-delay="300">
                Solar EPC for factories, warehouses, hospitals, schools and commercial buildings — sized from your electricity bill, load and roof, with net metering and AMC / O&M. From Indore, Madhya Pradesh.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                <Link href="/contact" className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-all">Start an Enquiry</Link>
                <a href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-xl bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-all inline-flex items-center justify-center gap-2"><MessageCircle className="w-4 h-4" /> WhatsApp: 8818880540</a>
                <a href="tel:+918818880540" className={`px-6 py-3 rounded-xl font-semibold text-sm border transition-all inline-flex items-center justify-center gap-2 ${isDay ? 'border-blue-600 text-blue-700 hover:bg-blue-50' : 'border-blue-400 text-blue-300 hover:bg-white/10'}`}><Phone className="w-4 h-4" /> Call 8818880540</a>
              </div>
              <p className="text-xs sm:text-sm mt-3 text-slate-500">On WhatsApp, share facility type, monthly electricity bill, roof area and city — that is enough for us to judge fit.</p>
              <p className="text-xs sm:text-sm mt-2 text-slate-500">Looking for home rooftop solar or PM Surya Ghar subsidy? Visit our sister company <a href="https://www.autosyssolar.com" className="underline font-semibold">Autosys Indore (autosyssolar.com)</a>.</p>
            </div>

            {/* Quick Stats - Compact */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8" data-aos="fade-up" data-aos-delay="400">
              {[
                { label: 'EPC Services', value: `${sanityServices ? sanityServices.length : stats.totalServices}`, icon: Grid3X3 },
                { label: 'Facility Types', value: 'Factory to Hospital', icon: Award },
                { label: 'Estimate Basis', value: 'Your Bill', icon: Clock },
                { label: 'After Handover', value: 'AMC / O&M', icon: Star }
              ].map((stat, index) => (
                <div key={index} className={`text-center p-3 sm:p-4 rounded-xl backdrop-blur-sm border ${
                  isDay 
                    ? 'bg-white/60 border-blue-200' 
                    : 'bg-white/10 border-white/20'
                }`} data-aos="zoom-in" data-aos-delay={`${500 + index * 100}`}>
                  <stat.icon className={`w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-1 sm:mb-2 ${
                    isDay ? 'text-blue-600' : 'text-blue-400'
                  }`} />
                  <div className={`text-lg sm:text-xl font-bold ${
                    isDay ? 'text-slate-800' : 'text-white'
                  }`}>
                    {stat.value}
                  </div>
                  <div className={`text-xs sm:text-sm ${
                    isDay ? 'text-slate-600' : 'text-slate-300'
                  }`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who it's for, process and payback logic */}
        <section className="pb-8 sm:pb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-4">
            <div className={`p-5 rounded-xl backdrop-blur-sm border ${isDay ? 'bg-white/70 border-blue-200' : 'bg-white/10 border-white/20'}`}>
              <h2 className={`font-bold mb-2 ${isDay ? 'text-slate-800' : 'text-white'}`}>Who This Is For</h2>
              <p className={`text-sm leading-relaxed ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>Factories, warehouses, hospitals, schools and commercial buildings with daytime load and usable roof or land. If your electricity bill is a material operating cost, solar sizing should start from that bill — not from a package.</p>
            </div>
            <div className={`p-5 rounded-xl backdrop-blur-sm border ${isDay ? 'bg-white/70 border-blue-200' : 'bg-white/10 border-white/20'}`}>
              <h2 className={`font-bold mb-2 ${isDay ? 'text-slate-800' : 'text-white'}`}>How It Works</h2>
              <ol className={`text-sm leading-relaxed space-y-1 ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                <li>1. Survey — site, roof/land, load and bill review</li>
                <li>2. Design — sizing, layout and bill-linked proposal</li>
                <li>3. Installation — structure, modules, inverter, safety</li>
                <li>4. Net Metering — DISCOM application and synchronisation</li>
                <li>5. AMC / O&M — monitoring, cleaning, maintenance, reporting</li>
              </ol>
            </div>
            <div className={`p-5 rounded-xl backdrop-blur-sm border ${isDay ? 'bg-white/70 border-blue-200' : 'bg-white/10 border-white/20'}`}>
              <h2 className={`font-bold mb-2 ${isDay ? 'text-slate-800' : 'text-white'}`}>Payback, Explained Honestly</h2>
              <p className={`text-sm leading-relaxed ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>Payback = plant cost ÷ annual bill saving. Saving depends on your tariff, daytime self-consumption, export credit and site generation — so we calculate it from your bill in the proposal instead of advertising a fixed period.</p>
              <p className="text-sm mt-3 flex flex-wrap gap-x-4 gap-y-1">
                <Link href="/products" className="underline font-semibold text-blue-600">Products</Link>
                <Link href="/projects" className="underline font-semibold text-blue-600">Projects</Link>
                <Link href="/contact" className="underline font-semibold text-blue-600">Contact</Link>
              </p>
            </div>
          </div>
        </section>

        {/* User Type Tabs - Ultra Compact Mobile, Standard Desktop */}
        <div className="sticky top-0 z-40 bg-blue-600 border-b border-blue-700 shadow-lg">
          <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
            <div className="flex items-center h-8 sm:h-12">
              {/* User Type Tabs - Ultra Compact Mobile + Desktop */}
              <div className="flex-1 overflow-x-auto scrollbar-hide">
                <div className="flex space-x-0.5 sm:space-x-1 min-w-max">
                  {userTypes.map((userType) => (
                    <button
                      key={userType.id}
                      onClick={() => setActiveUserType(userType.id)}
                      className={`px-1 py-1 sm:px-3 sm:py-1.5 rounded-sm sm:rounded-md font-medium whitespace-nowrap transition-all duration-200 ${
                        activeUserType === userType.id
                          ? 'bg-white text-blue-600 shadow-md'
                          : 'text-white hover:bg-blue-500 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center space-x-0.5 sm:space-x-1.5">
                        {userType.icon && <userType.icon className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />}
                        <span className="text-[10px] sm:text-sm font-semibold">
                          {/* Ultra compact labels for mobile */}
                          <span className="block sm:hidden">
                            {                             userType.id === 'small-business' ? 'Commercial' :
                             userType.id === 'company' ? 'Corporate' :
                             userType.id === 'industrial' ? 'Industrial' :
                             userType.label}
                          </span>
                          {/* Full labels for desktop */}
                          <span className="hidden sm:block">{userType.label}</span>
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* View Mode Only - No Search */}
              <div className="flex items-center ml-1 sm:ml-4">
                <div className="flex bg-blue-700 rounded-sm sm:rounded-md overflow-hidden border border-blue-500">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1 sm:p-2 transition-colors ${
                      viewMode === 'grid' 
                        ? 'bg-white text-blue-600' 
                        : 'text-white hover:bg-blue-500'
                    }`}
                    title="Grid View"
                  >
                    <Grid3X3 className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1 sm:p-2 transition-colors ${
                      viewMode === 'list' 
                        ? 'bg-white text-blue-600' 
                        : 'text-white hover:bg-blue-500'
                    }`}
                    title="List View"
                  >
                    <List className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid/List */}
        <section className="pb-20 pt-3 sm:pt-0">
          <div className="max-w-7xl mx-auto px-6">
            {filteredAndSortedServices.length === 0 ? (
              <div className="text-center py-16" data-aos="fade-up">
                <div className={`text-6xl mb-4 ${isDay ? 'text-slate-300' : 'text-slate-600'}`}>
                  �
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${
                  isDay ? 'text-slate-800' : 'text-white'
                }`}>
                  No services available
                </h3>
                <p className={`${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                  Try selecting a different user type
                </p>
              </div>
            ) : (
              <div className={viewMode === 'grid' 
                ? 'grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4 md:gap-6' 
                : 'space-y-2 sm:space-y-6 md:space-y-8'
              }>
                {filteredAndSortedServices.map((service, index) => (
                  viewMode === 'grid' ? (
                    // Grid View - Compact Mobile (2 per row) + Full Desktop
                    <Link
                      key={service.id}
                      href={`/services/${service.id}`}
                      className={`group relative overflow-hidden rounded-xl transition-all duration-300 hover:scale-105 ${
                        isDay 
                          ? 'bg-white/90 border border-blue-200 hover:shadow-lg' 
                          : 'bg-white/10 border border-white/20 hover:shadow-xl hover:shadow-blue-500/20'
                      } backdrop-blur-sm cursor-pointer`}
                      data-aos="fade-up"
                      data-aos-delay={`${index * 100}`}
                    >
                      {/* Popular/Featured Badge - Compact on Mobile */}
                      {(service.isPopular || service.isFeatured) && (
                        <div className={`absolute top-1 right-1 sm:top-2 sm:right-2 z-10 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs font-bold ${
                          service.isPopular 
                            ? 'bg-green-500 text-white' 
                            : 'bg-purple-500 text-white'
                        }`}>
                          <span className="hidden sm:inline">{service.isPopular ? 'POPULAR' : 'FEATURED'}</span>
                          <span className="sm:hidden">★</span>
                        </div>
                      )}

                      {/* Image - Very Compact Mobile, Full Desktop */}
                      <div className="relative w-full h-20 sm:h-48 md:h-56 lg:aspect-video overflow-hidden rounded-t-xl">
                        <img 
                          src={service.image} 
                          alt={service.title}
                          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className={`absolute inset-0 ${
                          isDay 
                            ? 'bg-gradient-to-t from-black/20 to-transparent' 
                            : 'bg-gradient-to-t from-blue-500/20 to-transparent'
                        }`}></div>
                        {(service.imageIsDemo ?? true) && (
                          <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/60 text-white text-[10px] font-semibold">Demo image</span>
                        )}
                      </div>

                      {/* Content - Mobile: Only Title + Button, Desktop: Full Content */}
                      <div className="p-2 sm:p-3 md:p-4 lg:p-6">
                        {/* Mobile View: Compact Title + Button Only */}
                        <div className="block sm:hidden">
                          <h3 className={`font-bold text-xs leading-tight mb-2 ${
                            isDay ? 'text-slate-800' : 'text-white'
                          } line-clamp-1`}>
                            {service.title}
                          </h3>
                          <button
                            className={`w-full py-1.5 rounded-lg text-xs font-semibold text-center transition-all duration-300 ${
                              isDay 
                                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                                : 'bg-blue-500 text-white hover:bg-blue-600'
                            }`}
                          >
                            View Details
                          </button>
                        </div>

                        {/* Desktop View: Full Content (Hidden on Mobile) */}
                        <div className="hidden sm:block">
                          <div className="flex items-center gap-2 mb-2">
                            {service.icon && <service.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${
                              isDay ? 'text-blue-600' : 'text-blue-400'
                            }`} />}
                            <h3 className={`font-bold text-sm sm:text-base ${
                              isDay ? 'text-slate-800' : 'text-white'
                            } line-clamp-2`}>
                              {service.title}
                            </h3>
                          </div>

                          {/* Description - Desktop Only */}
                          <p className={`text-xs sm:text-sm mb-3 line-clamp-2 ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}>
                            {service.shortDesc}
                          </p>

                          {/* Features Tags - Desktop Only */}
                          <div className="flex flex-wrap gap-1 sm:gap-2 mb-3">
                            {service.features.slice(0, 2).map((feature, idx) => (
                              <span key={idx} className={`px-2 py-1 rounded-full text-xs font-medium ${
                                isDay 
                                  ? 'bg-blue-100 text-blue-700' 
                                  : 'bg-blue-900/50 text-blue-300'
                              }`}>
                                {feature}
                              </span>
                            ))}
                            {service.features.length > 2 && (
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                isDay 
                                  ? 'bg-slate-100 text-slate-600' 
                                  : 'bg-slate-700 text-slate-300'
                              }`}>
                                +{service.features.length - 2}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-between mb-3">
                            <span className={`text-xs font-medium ${isDay ? 'text-slate-700' : 'text-slate-300'}`}>{service.subcategory}</span>
                            <span className={`text-xs ${isDay ? 'text-slate-500' : 'text-slate-400'}`}>Quote after survey</span>
                          </div>

                          {/* Action Buttons - Desktop Only */}
                          <div className="flex flex-col gap-2">
                            <span
                              className={`w-full py-2.5 sm:py-3 rounded-xl font-semibold text-center text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                                isDay 
                                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-md hover:shadow-blue-500/25' 
                                  : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-md hover:shadow-blue-400/25'
                              }`}>
                              Enquire for This Service
                            </span>
                            <div className={`w-full py-2.5 sm:py-3 rounded-xl font-semibold text-center text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                              isDay 
                                ? 'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 hover:from-slate-200 hover:to-slate-300 border border-slate-300 hover:border-slate-400 shadow-md hover:shadow-slate-300/25' 
                                : 'bg-gradient-to-r from-slate-700 to-slate-800 text-slate-200 hover:from-slate-600 hover:to-slate-700 border border-slate-600 hover:border-slate-500 shadow-md hover:shadow-slate-500/25'
                            }`}>
                              View Details
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ) : (
                    // Compact List View - Mobile Optimized for Short Height
                    <div
                      key={service.id}
                      className={`group relative overflow-hidden transition-all duration-300 ${
                        isDay 
                          ? 'bg-gradient-to-r from-white via-white to-blue-50/30 border border-blue-200/60 hover:border-blue-400 hover:shadow-lg' 
                          : 'bg-gradient-to-r from-slate-900/80 via-slate-800/80 to-blue-900/40 border border-slate-600/50 hover:border-blue-400/80 hover:shadow-lg'
                      } backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl`}
                      data-aos="fade-left" 
                      data-aos-delay={`${index * 100}`}
                    >
                        {/* Mobile: Larger Card Layout, Desktop: Standard Layout */}
                        <div className="flex flex-row sm:flex-row items-center gap-4 sm:gap-6 p-4 sm:p-6">
                        
                        {/* Service Image - Larger Mobile, Standard Desktop */}
                        <div className="relative w-28 h-24 sm:w-64 sm:h-40 flex-shrink-0 overflow-hidden rounded-lg sm:rounded-xl">
                          <img 
                            src={service.image} 
                            alt={service.title}
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-300"
                          />
                          {(service.imageIsDemo ?? true) && (
                            <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/60 text-white text-[10px] font-semibold">Demo image</span>
                          )}
                          {/* Compact Badge for Mobile */}
                          {(service.isPopular || service.isFeatured) && (
                            <div className={`absolute -top-1 -right-1 sm:top-2 sm:right-2 w-3 h-3 sm:w-auto sm:h-auto sm:px-2 sm:py-1 rounded-full sm:rounded-lg ${
                              service.isPopular 
                                ? 'bg-green-500' 
                                : 'bg-purple-500'
                            }`}>
                              <span className="hidden sm:block text-xs font-bold text-white">
                                {service.isPopular ? 'POPULAR' : 'FEATURED'}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Service Details - Compact Mobile Layout */}
                        <div className="flex-1 min-w-0">
                          {/* Header - Compact for Mobile */}
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
                            <div className="flex-1 min-w-0">
                              {/* Title and Category - Larger Mobile Text */}
                              <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                                {service.icon && (
                                  <service.icon className={`w-4 h-4 sm:w-4 sm:h-4 flex-shrink-0 ${
                                    isDay ? 'text-blue-600' : 'text-blue-400'
                                  }`} />
                                )}
                                <h3 className={`font-bold text-base sm:text-lg leading-tight truncate ${
                                  isDay ? 'text-slate-800' : 'text-white'
                                }`}>
                                  {service.title}
                                </h3>
                              </div>
                              
                              {/* Description - Hidden on Mobile, Shown on Desktop */}
                              <p className={`hidden sm:block text-sm leading-relaxed line-clamp-1 ${
                                isDay ? 'text-slate-600' : 'text-slate-300'
                              }`}>
                                {service.shortDesc}
                              </p>

                              {/* Mobile Metrics Row - Larger spacing */}
                              <div className="flex items-center gap-3 sm:hidden mt-1">
                                <span className={`text-sm font-medium ${isDay ? 'text-slate-700' : 'text-slate-300'}`}>Quote after survey</span>
                                
                                {/* Capacity */}
                                <span className={`text-sm ${
                                  isDay ? 'text-slate-600' : 'text-slate-400'
                                }`}>
                                  •
                                </span>
                                <span className={`text-sm ${
                                  isDay ? 'text-slate-600' : 'text-slate-400'
                                }`}>
                                  {service.capacity}
                                </span>
                              </div>
                            </div>
                            
                            {/* Action Buttons - Larger Mobile, Standard Desktop */}
                            <div className="flex flex-row sm:flex-col gap-2 sm:gap-2 sm:min-w-[120px] mt-2 sm:mt-0">
                              <Link href={service.ctaLink || '/contact'} className={`flex-1 sm:w-full px-3 py-2 sm:px-3 sm:py-2.5 rounded-lg sm:rounded-xl text-sm sm:text-sm font-semibold transition-all duration-300 text-center ${
                                isDay
                                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                                  : 'bg-blue-500 text-white hover:bg-blue-600'
                              }`}>
                                <span className="sm:hidden">Enquire</span>
                                <span className="hidden sm:inline">{service.ctaText || 'Start Enquiry'}</span>
                              </Link>
                              <Link 
                                href={`/services/${service.id}`}
                                className={`flex-1 sm:w-full px-3 py-2 sm:px-3 sm:py-2.5 rounded-lg sm:rounded-xl text-sm sm:text-sm font-semibold transition-all duration-300 text-center ${
                                  isDay 
                                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300' 
                                    : 'bg-slate-700 text-slate-200 hover:bg-slate-600 border border-slate-600'
                                }`}
                              >
                                <span className="sm:hidden">Details</span>
                                <span className="hidden sm:inline">View Details</span>
                              </Link>
                            </div>
                          </div>

                          {/* Desktop Features and Metrics (Hidden on Mobile) */}
                          <div className="hidden sm:block space-y-3 mt-3">
                            {/* Key Features */}
                            <div className="flex flex-wrap gap-2">
                              {service.features.slice(0, 3).map((feature, idx) => (
                                <span key={idx} className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  isDay 
                                    ? 'bg-blue-100 text-blue-700' 
                                    : 'bg-blue-900/50 text-blue-300'
                                }`}>
                                  {feature}
                                </span>
                              ))}
                              {service.features.length > 3 && (
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  isDay 
                                    ? 'bg-slate-100 text-slate-600' 
                                    : 'bg-slate-700 text-slate-300'
                                }`}>
                                  +{service.features.length - 3} more
                                </span>
                              )}
                            </div>

                            {/* Desktop Metrics */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <span className={`text-sm font-semibold ${isDay ? 'text-slate-700' : 'text-slate-300'}`}>Estimate from your bill in the proposal</span>

                                {/* Warranty */}
                                <div className="flex items-center gap-1">
                                  <Shield className="w-4 h-4 text-green-500" />
                                  <span className={`text-sm ${
                                    isDay ? 'text-slate-600' : 'text-slate-400'
                                  }`}>
                                    {service.warranty}
                                  </span>
                                </div>
                              </div>

                              {/* Status Badge */}
                              <div className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                                isDay 
                                  ? 'bg-green-100 text-green-700 border border-green-200' 
                                  : 'bg-green-900/50 text-green-300 border border-green-700/50'
                              }`}>
                                Enquiries Open
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                ))}
              </div>
            )}
          </div>
        </section>



        {/* Trading services from Sanity — only when published there */}
        {tradingServices.length > 0 && (
          <section className="pb-16">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className={`text-xl sm:text-2xl font-bold mb-2 ${isDay ? 'text-slate-800' : 'text-white'}`}>
                Trading / Dealer Supply
              </h2>
              <p className={`text-sm sm:text-base mb-6 ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                Bulk supply for dealers, installers and EPC companies — rate and stock are confirmed on your enquiry. See also our{' '}
                <Link href="/products" className="underline font-semibold text-blue-600">Products</Link>.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {tradingServices.map((service) => (
                  <div
                    key={service.id}
                    className={`overflow-hidden rounded-xl backdrop-blur-sm border ${
                      isDay ? 'bg-white/90 border-blue-200' : 'bg-white/10 border-white/20'
                    }`}
                  >
                    <div className="relative w-full h-40 overflow-hidden">
                      <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                      {(service.imageIsDemo ?? true) && (
                        <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/60 text-white text-[10px] font-semibold">Demo image</span>
                      )}
                    </div>
                    <div className="p-4 sm:p-5">
                      <h3 className={`font-bold text-base mb-2 ${isDay ? 'text-slate-800' : 'text-white'}`}>{service.title}</h3>
                      <p className={`text-sm mb-4 line-clamp-3 ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>{service.shortDesc}</p>
                      <div className="flex gap-2">
                        <Link
                          href={service.ctaLink || '/contact'}
                          className="flex-1 px-3 py-2.5 rounded-xl text-sm font-semibold text-center bg-blue-600 text-white hover:bg-blue-700 transition-all"
                        >
                          {service.ctaText || 'Start Enquiry'}
                        </Link>
                        <Link
                          href={`/services/${service.id}`}
                          className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-semibold text-center transition-all ${
                            isDay
                              ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300'
                              : 'bg-slate-700 text-slate-200 hover:bg-slate-600 border border-slate-600'
                          }`}
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Demo Video Section (no customer testimonials) */}
        <section className="py-20 relative overflow-hidden">
          {/* Advanced Background */}
          <div className={`absolute inset-0 ${
            isDay 
              ? 'bg-gradient-to-br from-white via-amber-50/30 to-blue-50/50' 
              : 'bg-gradient-to-br from-slate-900 via-blue-900/50 to-slate-800'
          }`}>
            <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
            {/* Dynamic Floating Elements */}
            <div className={`absolute top-20 left-10 w-72 h-72 ${
              isDay ? 'bg-blue-200/20' : 'bg-blue-400/10'
            } rounded-full blur-3xl animate-pulse`}></div>
            <div className={`absolute bottom-20 right-10 w-96 h-96 ${
              isDay ? 'bg-orange-200/15' : 'bg-cyan-400/10'
            } rounded-full blur-3xl animate-pulse`} style={{ animationDelay: '2s' }}></div>
            <div className={`absolute top-1/2 left-1/2 w-64 h-64 ${
              isDay ? 'bg-red-200/10' : 'bg-purple-400/10'
            } rounded-full blur-3xl animate-pulse`} style={{ animationDelay: '4s' }}></div>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            {/* Compact Section Header */}
            <div className="text-center mb-8">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 ${
                isDay 
                  ? 'bg-blue-100 text-blue-800 border border-blue-200/50' 
                  : 'bg-blue-900/30 text-blue-300 border border-blue-400/30'
              } backdrop-blur-sm`}>
                <Play className="w-4 h-4" />
                <span className="font-semibold text-sm">DEMO VIDEO</span>
                <Play className="w-4 h-4" />
              </div>
              
              <h2 className={`text-2xl md:text-3xl font-bold mb-4 ${
                isDay ? 'text-slate-800' : 'text-white'
              }`}>
                Industrial & Commercial Solar — Overview (Demo)
              </h2>
              
              <p className={`text-base max-w-2xl mx-auto ${
                isDay ? 'text-slate-600' : 'text-slate-300'
              }`}>
                Demo video for {userTypes.find(ut => ut.id === activeUserType)?.label.toLowerCase()} facilities — real project videos will replace this as they are published
              </p>
            </div>

            {/* Mobile Layout - Compact & Organized */}
            <div className="block lg:hidden mb-6">
              {/* Main Video - Mobile Compact */}
              <div className={`relative rounded-xl overflow-hidden shadow-lg mb-4 ${
                isDay ? 'bg-white/90 border border-blue-200/50' : 'bg-white/10 border border-white/20'
              } backdrop-blur-sm`}>
                
                {/* Video Player - Smaller aspect ratio for mobile */}
                <div className="aspect-[16/10] relative">
                  <iframe
                    src={userTypeVideos[activeUserType as keyof typeof userTypeVideos][activeVideoIndex]?.url}
                    title="Demo Video"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                  
                  {/* Video Navigation */}
                  <div className="absolute top-2 right-2 flex gap-1">
                    <button 
                      onClick={() => setActiveVideoIndex(prev => prev > 0 ? prev - 1 : userTypeVideos[activeUserType as keyof typeof userTypeVideos].length - 1)}
                      className={`p-1.5 rounded-full ${
                        isDay ? 'bg-white/90 text-slate-700 hover:bg-white' : 'bg-white/20 text-white hover:bg-white/30'
                      } backdrop-blur-sm transition-all duration-300`}
                    >
                      <ArrowRight className="w-3 h-3 rotate-180" />
                    </button>
                    <button 
                      onClick={() => setActiveVideoIndex(prev => prev < userTypeVideos[activeUserType as keyof typeof userTypeVideos].length - 1 ? prev + 1 : 0)}
                      className={`p-1.5 rounded-full ${
                        isDay ? 'bg-white/90 text-slate-700 hover:bg-white' : 'bg-white/20 text-white hover:bg-white/30'
                      } backdrop-blur-sm transition-all duration-300`}
                    >
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Video Details - Compact */}
                <div className={`p-3 ${
                  isDay ? 'bg-white/95' : 'bg-slate-900/95'
                } backdrop-blur-sm`}>
                  <div className="flex flex-col gap-2">
                    <div>
                      <h3 className={`text-base font-bold mb-1 ${
                        isDay ? 'text-slate-800' : 'text-white'
                      }`}>
                        {userTypeVideos[activeUserType as keyof typeof userTypeVideos][activeVideoIndex]?.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm">
                        <span className={`${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                          {userTypeVideos[activeUserType as keyof typeof userTypeVideos][activeVideoIndex]?.customer}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          isDay ? 'bg-green-100 text-green-700' : 'bg-green-900/50 text-green-300'
                        }`}>
                          {userTypeVideos[activeUserType as keyof typeof userTypeVideos][activeVideoIndex]?.system}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {userTypeVideos[activeUserType as keyof typeof userTypeVideos][activeVideoIndex]?.highlights.slice(0, 2).map((highlight, idx) => (
                        <div key={idx} className={`text-xs px-2 py-1 rounded-full ${
                          isDay ? 'bg-blue-100 text-blue-700' : 'bg-blue-900/50 text-blue-300'
                        }`}>
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Demo Media - Mobile Horizontal Swipe */}
              <div className={`relative rounded-xl overflow-hidden shadow-lg ${
                isDay ? 'bg-white/90 border border-blue-200/50' : 'bg-white/10 border border-white/20'
              } backdrop-blur-sm`}>
                
                {/* Header Section - Compact */}
                <div className={`p-2 border-b ${
                  isDay ? 'border-blue-100 bg-white/95' : 'border-white/10 bg-slate-900/95'
                } backdrop-blur-sm`}>
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className={`text-xs font-bold ${
                        isDay ? 'text-slate-800' : 'text-white'
                      }`}>
                        Demo Media
                      </h4>
                      <p className={`text-xs ${
                        isDay ? 'text-slate-600' : 'text-slate-400'
                      }`}>
                        Demo media
                      </p>
                    </div>
                    <div className={`text-xs px-1.5 py-0.5 rounded-full ${
                      isDay ? 'bg-blue-100 text-blue-700' : 'bg-blue-900/50 text-blue-300'
                    }`}>
                      {userTypeVideos[activeUserType as keyof typeof userTypeVideos].length}
                    </div>
                  </div>
                </div>

                {/* Horizontal Scrollable Video Cards */}
                <div className="overflow-x-auto scrollbar-hide">
                  <div className="flex gap-2 p-2" style={{ width: 'max-content' }}>
                    {userTypeVideos[activeUserType as keyof typeof userTypeVideos].map((video, index) => (
                      <div 
                        key={video.id}
                        onClick={() => setActiveVideoIndex(index)}
                        className={`cursor-pointer rounded-lg overflow-hidden transition-all duration-300 flex-shrink-0 w-40 ${
                          activeVideoIndex === index
                            ? isDay 
                              ? 'ring-2 ring-blue-400 shadow-md bg-blue-50/80 scale-105' 
                              : 'ring-2 ring-blue-400 shadow-md bg-blue-900/30 scale-105'
                            : 'hover:scale-[1.02] hover:shadow-sm'
                        } ${
                          isDay ? 'bg-white/80 border border-slate-200/80' : 'bg-white/5 border border-white/10'
                        } backdrop-blur-sm`}
                      >
                        {/* Larger YouTube Preview Thumbnail */}
                        <div className="relative w-full h-20 overflow-hidden">
                          {/* YouTube Thumbnail with proper URL */}
                          <img 
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              // Fallback to default thumbnail if YouTube thumbnail fails
                              e.currentTarget.src = video.thumbnail;
                            }}
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                            <div className={`w-8 h-8 rounded-full ${
                              isDay ? 'bg-red-600' : 'bg-red-600'
                            } flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-110`}>
                              <Play className="w-4 h-4 text-white ml-0.5" />
                            </div>
                          </div>
                          {activeVideoIndex === index && (
                            <div className="absolute top-0 left-0 w-full h-full bg-blue-500/25 border-2 border-blue-400"></div>
                          )}
                          {/* Video Number Badge */}
                          <div className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full text-xs font-bold flex items-center justify-center ${
                            isDay ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'
                          }`}>
                            {index + 1}
                          </div>
                        </div>

                        {/* Compact Video Info - Smaller Text, No Owner Name */}
                        <div className="p-1">
                          <h5 className={`font-bold text-xs mb-0.5 line-clamp-2 leading-tight ${
                            isDay ? 'text-slate-800' : 'text-white'
                          }`}>
                            {video.title}
                          </h5>
                          <div className="flex gap-0.5 mb-0.5">
                            <div className={`text-xs px-0.5 py-0.5 rounded text-center flex-1 ${
                              isDay ? 'bg-green-100 text-green-700' : 'bg-green-900/50 text-green-300'
                            }`}>
                              {video.system}
                            </div>
                          </div>
                          <div className={`text-xs ${
                            isDay ? 'text-slate-500' : 'text-slate-400'
                          }`}>
                            {video.location}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Layout - Original */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-6 mb-8">
              {/* Main Video - Left Side */}
              <div className="lg:col-span-2">
                <div className={`relative rounded-xl overflow-hidden shadow-lg ${
                  isDay ? 'bg-white/90 border border-blue-200/50' : 'bg-white/10 border border-white/20'
                } backdrop-blur-sm`}>
                  
                  {/* Video Player */}
                  <div className="aspect-video relative">
                    <video
                      key={userTypeVideos[activeUserType as keyof typeof userTypeVideos][activeVideoIndex]?.url}
                      src={userTypeVideos[activeUserType as keyof typeof userTypeVideos][activeVideoIndex]?.url}
                      poster="/sample_solar_image.jpg"
                      className="w-full h-full object-cover"
                      controls
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                    
                    {/* Video Navigation */}
                    <div className="absolute top-2 right-2 flex gap-1">
                      <button 
                        onClick={() => setActiveVideoIndex(prev => prev > 0 ? prev - 1 : userTypeVideos[activeUserType as keyof typeof userTypeVideos].length - 1)}
                        className={`p-1.5 rounded-full ${
                          isDay ? 'bg-white/90 text-slate-700 hover:bg-white' : 'bg-white/20 text-white hover:bg-white/30'
                        } backdrop-blur-sm transition-all duration-300`}
                      >
                        <ArrowRight className="w-3 h-3 rotate-180" />
                      </button>
                      <button 
                        onClick={() => setActiveVideoIndex(prev => prev < userTypeVideos[activeUserType as keyof typeof userTypeVideos].length - 1 ? prev + 1 : 0)}
                        className={`p-1.5 rounded-full ${
                          isDay ? 'bg-white/90 text-slate-700 hover:bg-white' : 'bg-white/20 text-white hover:bg-white/30'
                        } backdrop-blur-sm transition-all duration-300`}
                      >
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Video Details Row Below */}
                  <div className={`p-4 ${
                    isDay ? 'bg-white/95' : 'bg-slate-900/95'
                  } backdrop-blur-sm`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className={`text-lg font-bold mb-1 ${
                          isDay ? 'text-slate-800' : 'text-white'
                        }`}>
                          {userTypeVideos[activeUserType as keyof typeof userTypeVideos][activeVideoIndex]?.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm">
                          <span className={`${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                            {userTypeVideos[activeUserType as keyof typeof userTypeVideos][activeVideoIndex]?.customer}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            isDay ? 'bg-green-100 text-green-700' : 'bg-green-900/50 text-green-300'
                          }`}>
                            {userTypeVideos[activeUserType as keyof typeof userTypeVideos][activeVideoIndex]?.system}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {userTypeVideos[activeUserType as keyof typeof userTypeVideos][activeVideoIndex]?.highlights.slice(0, 2).map((highlight, idx) => (
                          <div key={idx} className={`text-xs px-2 py-1 rounded-full ${
                            isDay ? 'bg-blue-100 text-blue-700' : 'bg-blue-900/50 text-blue-300'
                          }`}>
                            {highlight}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Video Thumbnails - Right Side */}
              <div className={`relative rounded-xl overflow-hidden shadow-lg ${
                isDay ? 'bg-white/90 border border-blue-200/50' : 'bg-white/10 border border-white/20'
              } backdrop-blur-sm h-fit`}>
                
                {/* Header Section */}
                <div className={`p-4 border-b ${
                  isDay ? 'border-blue-100 bg-white/95' : 'border-white/10 bg-slate-900/95'
                } backdrop-blur-sm`}>
                  <h4 className={`text-base font-bold ${
                    isDay ? 'text-slate-800' : 'text-white'
                  }`}>
                    Demo Media 
                  </h4>
                  <p className={`text-xs mt-1 ${
                    isDay ? 'text-slate-600' : 'text-slate-400'
                  }`}>
                    Click to view different customer experiences
                  </p>
                </div>

                {/* Scrollable Video List */}
                <div className="max-h-105 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-400 scrollbar-track-transparent hover:scrollbar-thumb-blue-500">
                  <div className="space-y-2 p-3">
                    {userTypeVideos[activeUserType as keyof typeof userTypeVideos].map((video, index) => (
                      <div 
                        key={video.id}
                        onClick={() => setActiveVideoIndex(index)}
                        className={`cursor-pointer rounded-lg overflow-hidden transition-all duration-300 ${
                          activeVideoIndex === index
                            ? isDay 
                              ? 'ring-2 ring-blue-400 shadow-md bg-blue-50/80' 
                              : 'ring-2 ring-blue-400 shadow-md bg-blue-900/30'
                            : 'hover:scale-[1.02] hover:shadow-sm'
                        } ${
                          isDay ? 'bg-white/80 border border-slate-200/80' : 'bg-white/5 border border-white/10'
                        } backdrop-blur-sm`}
                      >
                        <div className="flex gap-3 p-3">
                          {/* Enhanced Thumbnail */}
                          <div className="relative w-24 h-16 flex-shrink-0 rounded-md overflow-hidden">
                            <img 
                              src={video.thumbnail}
                              alt={video.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className={`w-8 h-8 rounded-full ${
                                isDay ? 'bg-blue-500' : 'bg-blue-500'
                              } flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-110`}>
                                <Play className="w-4 h-4 text-white ml-0.5" />
                              </div>
                            </div>
                            {activeVideoIndex === index && (
                              <div className="absolute top-0 left-0 w-full h-full bg-blue-500/25 border-2 border-blue-400 rounded-md"></div>
                            )}
                            {/* Video Number Badge */}
                            <div className={`absolute top-1 left-1 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center ${
                              isDay ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'
                            }`}>
                              {index + 1}
                            </div>
                          </div>

                          {/* Enhanced Video Info */}
                          <div className="flex-1 min-w-0">
                            <h5 className={`font-bold text-sm mb-1 line-clamp-2 leading-tight ${
                              isDay ? 'text-slate-800' : 'text-white'
                            }`}>
                              {video.title}
                            </h5>
                            <p className={`text-xs mb-2 font-medium ${
                              isDay ? 'text-slate-600' : 'text-slate-300'
                            }`}>
                              {video.customer}
                            </p>
                            <div className="flex flex-wrap gap-1">
                              <div className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                                isDay ? 'bg-green-100 text-green-700' : 'bg-green-900/50 text-green-300'
                              }`}>
                                {video.location}
                              </div>
                              <div className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                                isDay ? 'bg-blue-100 text-blue-700' : 'bg-blue-900/50 text-blue-300'
                              }`}>
                                {video.system}
                              </div>
                            </div>
                            {/* Highlights Preview */}
                            <div className="mt-1">
                              <div className={`text-xs ${
                                isDay ? 'text-amber-600' : 'text-amber-400'
                              }`}>
                                ⭐ {video.highlights[0]}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Section */}
                <div className={`p-3 border-t text-center ${
                  isDay ? 'border-blue-100 bg-white/95' : 'border-white/10 bg-slate-900/95'
                } backdrop-blur-sm`}>
                  <div className={`text-xs ${
                    isDay ? 'text-slate-600' : 'text-slate-400'
                  }`}>
                    {userTypeVideos[activeUserType as keyof typeof userTypeVideos].length} Demo Video
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center">
              <a href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${
                isDay ? 'bg-blue-500 hover:bg-blue-600' : 'bg-blue-500 hover:bg-blue-600'
              } text-white font-semibold text-sm transition-all duration-300 hover:scale-105 cursor-pointer`}>
                <MessageCircle className="w-4 h-4" />
                <span>Start a WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </section>

        {/* What we need to size your plant + process */}
        <section className="py-8 sm:py-16 relative">
          <div className={`absolute inset-0 ${
            isDay
              ? 'bg-gradient-to-br from-slate-50 via-white to-amber-50/30'
              : 'bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900/50'
          }`}>
            <div className="absolute inset-0 bg-dot-pattern opacity-5"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-6 sm:mb-10">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-3 sm:mb-4 ${
                isDay
                  ? 'bg-green-100/80 text-green-800 border border-green-200/50'
                  : 'bg-green-900/30 text-green-300 border border-green-400/30'
              } backdrop-blur-sm`}>
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="font-semibold text-xs sm:text-sm">INDORE, MADHYA PRADESH — INDUSTRIAL & COMMERCIAL EPC</span>
              </div>
              <h2 className={`text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 ${isDay ? 'text-slate-800' : 'text-white'}`}>
                Four Details Start Your Proposal
              </h2>
              <p className={`text-sm sm:text-base max-w-2xl mx-auto ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                No generic per-kW quote. Share these and we judge fit, then move to survey and a bill-linked design.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {[
                { title: 'Facility Type', desc: 'Factory, warehouse, hospital, school or commercial building' },
                { title: 'Monthly Bill', desc: 'Your typical monthly electricity bill and tariff' },
                { title: 'Roof Area', desc: 'Approximate usable roof or land area' },
                { title: 'City', desc: 'Facility location for survey and DISCOM scope' }
              ].map((item) => (
                <div key={item.title} className={`p-4 sm:p-5 rounded-xl text-center backdrop-blur-sm border ${isDay ? 'bg-white/90 border-blue-200/50 shadow-md' : 'bg-white/10 border-white/20 shadow-md'}`}>
                  <CheckCircle className={`w-6 h-6 mx-auto mb-2 ${isDay ? 'text-green-600' : 'text-green-400'}`} />
                  <h3 className={`font-bold text-sm sm:text-base mb-1 ${isDay ? 'text-slate-800' : 'text-white'}`}>{item.title}</h3>
                  <p className={`text-xs sm:text-sm ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>{item.desc}</p>
                </div>
              ))}
            </div>
            <div className={`p-4 sm:p-6 rounded-xl backdrop-blur-sm border mb-6 sm:mb-8 ${isDay ? 'bg-white/90 border-amber-200/50 shadow-md' : 'bg-white/10 border-white/20 shadow-md'}`}>
              <h3 className={`text-base sm:text-lg font-bold mb-3 ${isDay ? 'text-slate-800' : 'text-white'}`}>Survey → Design → Installation → Net Metering → AMC / O&M</h3>
              <p className={`text-sm leading-relaxed ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                Survey covers site, roof/land, load and bill. Design sizes the plant and shows estimated generation, bill impact and payback logic from your tariff. Installation covers structure, modules, inverter and safety systems. Net metering covers DISCOM application, meter and grid synchronisation support. AMC / O&M then covers monitoring, cleaning, preventive maintenance and reporting under a defined scope.
              </p>
            </div>
            <div className="text-center flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact" className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-all">Enquire via Contact Page</Link>
              <a href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-xl bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-all inline-flex items-center justify-center gap-2"><MessageCircle className="w-4 h-4" /> WhatsApp 8818880540</a>
              <Link href="/projects" className={`px-6 py-3 rounded-xl font-semibold text-sm border transition-all ${isDay ? 'border-blue-600 text-blue-700 hover:bg-blue-50' : 'border-blue-400 text-blue-300 hover:bg-white/10'}`}>See Projects</Link>
              <Link href="/products" className={`px-6 py-3 rounded-xl font-semibold text-sm border transition-all ${isDay ? 'border-blue-600 text-blue-700 hover:bg-blue-50' : 'border-blue-400 text-blue-300 hover:bg-white/10'}`}>See Products</Link>
            </div>
          </div>
        </section>

        {/* Compact Unique Value Propositions */}
        <section className="py-8 sm:py-16 relative">
          {/* Background */}
          <div className={`absolute inset-0 ${
            isDay 
              ? 'bg-gradient-to-br from-blue-50 via-white to-blue-50/30' 
              : 'bg-gradient-to-br from-slate-900 via-blue-900/50 to-slate-800'
          }`}>
            <div className="absolute inset-0 bg-hexagon-pattern opacity-5"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            {/* Compact Section Header */}
            <div className="text-center mb-6 sm:mb-10">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-3 sm:mb-4 ${
                isDay 
                  ? 'bg-blue-100 text-blue-800 border border-blue-200/50' 
                  : 'bg-blue-900/30 text-blue-300 border border-blue-400/30'
              } backdrop-blur-sm`}>
                <Award className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="font-semibold text-xs sm:text-sm">OUTCOME-LED EPC</span>
                <Award className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>
              
              <h2 className={`text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 ${
                isDay ? 'text-slate-800' : 'text-white'
              }`}>
                What You Get From Autosys Sunergy
              </h2>
              
              <p className={`text-sm sm:text-base max-w-2xl mx-auto ${
                isDay ? 'text-slate-600' : 'text-slate-300'
              }`}>
                Bill-linked design, net-metering support and AMC / O&M for {userTypes.find(ut => ut.id === activeUserType)?.label.toLowerCase()} facilities
              </p>
            </div>

            {/* Mobile: Very Compact Vertical Style */}
            <div className="block sm:hidden mb-4">
              <div className="space-y-2 px-2">
                {userTypeUniquePoints[activeUserType as keyof typeof userTypeUniquePoints]?.map((point, index) => (
                  <div key={index} className={`group relative p-2.5 rounded-lg transition-all duration-200 ${
                    isDay ? 'bg-white/70 border border-blue-200/40' : 'bg-white/10 border border-white/20'
                  } backdrop-blur-sm`}>
                    <div className="flex items-center gap-2.5">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isDay ? 'bg-blue-500' : 'bg-blue-600'
                      }`}>
                        <point.icon className="w-3.5 h-3.5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-xs font-bold mb-0.5 ${
                          isDay ? 'text-slate-800' : 'text-white'
                        }`}>
                          {point.title}
                        </h3>
                        <p className={`text-xs leading-snug ${
                          isDay ? 'text-slate-600' : 'text-slate-300'
                        }`}>
                          {point.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop: Original Grid Layout (Hidden on Mobile) */}
            <div className="hidden sm:grid md:grid-cols-2 gap-6 mb-10">
              {userTypeUniquePoints[activeUserType as keyof typeof userTypeUniquePoints]?.map((point, index) => (
                <div key={index} className={`group relative p-6 rounded-xl ${
                  isDay ? 'bg-white/90 border border-blue-200/50 hover:shadow-lg' : 'bg-white/10 border border-white/20 hover:shadow-lg'
                } backdrop-blur-sm transition-all duration-300 hover:scale-105`}>
                  
                  {/* Content */}
                  <div className="flex gap-4">
                    {/* Compact Icon */}
                    <div className={`w-12 h-12 rounded-lg flex-shrink-0 ${
                      isDay ? 'bg-blue-100' : 'bg-blue-900/50'
                    } flex items-center justify-center`}>
                      <point.icon className={`w-6 h-6 ${
                        isDay ? 'text-blue-600' : 'text-blue-400'
                      }`} />
                    </div>
                    
                    <div className="flex-1">
                      {/* Compact Title */}
                      <h3 className={`font-bold text-lg mb-2 ${
                        isDay ? 'text-slate-800' : 'text-white'
                      }`}>
                        {point.title}
                      </h3>
                      
                      {/* Compact Description */}
                      <p className={`text-sm leading-relaxed mb-3 ${
                        isDay ? 'text-slate-600' : 'text-slate-300'
                      }`}>
                        {point.desc}
                      </p>
                      
                      {/* Compact Badge */}
                      <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                        isDay ? 'bg-green-100 text-green-700' : 'bg-green-900/50 text-green-300'
                      }`}>
                        <CheckCircle className="w-3 h-3" />
                        <span>Stated in proposal</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Compact Trust Indicators */}
            <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-xl ${
              isDay ? 'bg-gradient-to-r from-green-50 to-blue-50 border border-green-200/50' : 'bg-gradient-to-r from-green-900/20 to-blue-900/20 border border-green-400/30'
            } backdrop-blur-sm`}>
              <div className="text-center">
                <div className={`text-2xl font-bold mb-1 ${
                  isDay ? 'text-green-600' : 'text-green-400'
                }`}>
                  Bill
                </div>
                <div className={`text-xs font-semibold ${
                  isDay ? 'text-green-700' : 'text-green-300'
                }`}>
                  Linked Proposal
                </div>
              </div>
              
              <div className="text-center">
                <div className={`text-2xl font-bold mb-1 ${
                  isDay ? 'text-blue-600' : 'text-blue-400'
                }`}>
                  Survey
                </div>
                <div className={`text-xs font-semibold ${
                  isDay ? 'text-blue-700' : 'text-blue-300'
                }`}>
                  Before Quote
                </div>
              </div>
              
              <div className="text-center">
                <div className={`text-2xl font-bold mb-1 ${
                  isDay ? 'text-purple-600' : 'text-purple-400'
                }`}>
                  Net Metering
                </div>
                <div className={`text-xs font-semibold ${
                  isDay ? 'text-purple-700' : 'text-purple-300'
                }`}>
                  DISCOM Support
                </div>
              </div>
              
              <div className="text-center">
                <div className={`text-2xl font-bold mb-1 ${
                  isDay ? 'text-orange-600' : 'text-orange-400'
                }`}>
                  AMC
                </div>
                <div className={`text-xs font-semibold ${
                  isDay ? 'text-orange-700' : 'text-orange-300'
                }`}>
                  / O&M Scope in Writing
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Organized FAQ Section */}
        <section className="py-8 sm:py-16 relative">
          {/* Background */}
          <div className={`absolute inset-0 ${
            isDay 
              ? 'bg-gradient-to-br from-slate-50 via-white to-blue-50/30' 
              : 'bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900/50'
          }`}>
            <div className="absolute inset-0 bg-wave-pattern opacity-5"></div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            {/* Compact Header */}
            <div className="text-center mb-6 sm:mb-10">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-3 sm:mb-4 ${
                isDay 
                  ? 'bg-blue-100 text-blue-800 border border-blue-200/50' 
                  : 'bg-blue-900/30 text-blue-300 border border-blue-400/30'
              } backdrop-blur-sm`}>
                <Shield className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="font-semibold text-xs sm:text-sm">EXPERT ANSWERS</span>
                <Shield className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>
              
              <h2 className={`text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 ${
                isDay ? 'text-slate-800' : 'text-white'
              }`}>
                Frequently Asked Questions
              </h2>
              
              <p className={`text-sm sm:text-base max-w-2xl mx-auto ${
                isDay ? 'text-slate-600' : 'text-slate-300'
              }`}>
                Cost and payback factors, net metering with MPPKVVCL, AMC / O&M, power cuts and the home-solar sister company
              </p>
            </div>

            {/* Mobile: Very Compact Vertical FAQs */}
            <div className="block sm:hidden mb-6">
              <div className="space-y-2 px-2">
                {generalFAQs.map((faq, index) => (
                  <div key={index} className={`rounded-lg overflow-hidden transition-all duration-300 ${
                    expandedFAQ === index 
                      ? isDay 
                        ? 'bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 shadow-md' 
                        : 'bg-gradient-to-r from-blue-900/30 to-cyan-900/30 border border-blue-400/50 shadow-md'
                      : isDay 
                        ? 'bg-white/80 border border-slate-200/60 hover:border-blue-300' 
                        : 'bg-white/5 border border-white/10 hover:border-blue-400/50'
                  } backdrop-blur-sm`}>
                    <button
                      onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                      className={`w-full p-3 text-left flex items-center justify-between transition-all duration-300 ${
                        expandedFAQ === index 
                          ? isDay ? 'bg-blue-50/50' : 'bg-blue-900/20'
                          : 'hover:bg-blue-50/30'
                      }`}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        {/* Question Icon */}
                        <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center ${
                          expandedFAQ === index 
                            ? isDay ? 'bg-blue-500 text-white' : 'bg-blue-600 text-white'
                            : isDay ? 'bg-blue-100 text-blue-600' : 'bg-blue-900/50 text-blue-400'
                        } transition-all duration-300`}>
                          <span className="text-xs font-bold">{index + 1}</span>
                        </div>
                        
                        {/* Question Text */}
                        <h3 className={`font-semibold text-sm leading-tight ${
                          isDay ? 'text-slate-800' : 'text-white'
                        }`}>
                          {faq.question}
                        </h3>
                      </div>
                      
                      {/* Expand/Collapse Icon */}
                      <div className={`ml-2 p-1 rounded-full transition-all duration-300 ${
                        expandedFAQ === index 
                          ? isDay ? 'bg-blue-500 text-white' : 'bg-blue-600 text-white'
                          : isDay ? 'bg-slate-100 text-slate-600' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {expandedFAQ === index ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </button>
                    
                    {/* Answer Content */}
                    {expandedFAQ === index && (
                      <div className={`px-3 pb-3 border-t ${
                        isDay ? 'border-blue-100' : 'border-blue-700/50'
                      }`}>
                        <div className="pt-3">
                          <p className={`text-sm leading-relaxed mb-3 ${
                            isDay ? 'text-slate-700' : 'text-slate-300'
                          }`}>
                            {faq.answer}
                          </p>
                          
                          {/* Action Buttons */}
                          <div className="flex gap-2">
                            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                              isDay ? 'bg-green-100 text-green-700' : 'bg-green-900/50 text-green-300'
                            }`}>
                              <CheckCircle className="w-3 h-3" />
                              <span>Helpful</span>
                            </div>
                            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                              isDay ? 'bg-blue-100 text-blue-700' : 'bg-blue-900/50 text-blue-300'
                            }`}>
                              <MessageCircle className="w-3 h-3" />
                              <span>Ask More</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop: Original Grid Layout (Hidden on Mobile) */}
            <div className="hidden sm:grid lg:grid-cols-2 gap-6 mb-10">
              {/* Left Column */}
              <div className="space-y-4">
                {generalFAQs.slice(0, Math.ceil(generalFAQs.length / 2)).map((faq, index) => (
                  <div key={index} className={`group rounded-xl overflow-hidden ${
                    isDay ? 'bg-white/90 border border-blue-200/50 shadow-md hover:shadow-lg' : 'bg-white/10 border border-white/20 shadow-md hover:shadow-lg'
                  } backdrop-blur-sm transition-all duration-300`}>
                    <button
                      onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                      className={`w-full p-6 text-left flex items-start justify-between hover:${
                        isDay ? 'bg-blue-50/50' : 'bg-white/5'
                      } transition-all duration-300`}
                    >
                      <div className="flex-1 pr-4">
                        <h3 className={`font-bold text-base mb-2 ${
                          isDay ? 'text-slate-800' : 'text-white'
                        } group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300`}>
                          {faq.question}
                        </h3>
                        {expandedFAQ !== index && (
                          <p className={`text-sm ${
                            isDay ? 'text-slate-500' : 'text-slate-400'
                          }`}>
                            Click to view answer
                          </p>
                        )}
                      </div>
                      
                      <div className={`ml-4 p-2 rounded-lg ${
                        isDay ? 'bg-blue-100' : 'bg-blue-900/50'
                      } transition-transform duration-300 group-hover:scale-110`}>
                        {expandedFAQ === index ? (
                          <ChevronUp className={`w-5 h-5 ${
                            isDay ? 'text-blue-600' : 'text-blue-400'
                          }`} />
                        ) : (
                          <ChevronDown className={`w-5 h-5 ${
                            isDay ? 'text-blue-600' : 'text-blue-400'
                          }`} />
                        )}
                      </div>
                    </button>
                    
                    {expandedFAQ === index && (
                      <div className={`px-6 pb-6 border-t ${
                        isDay ? 'border-blue-100 bg-blue-50/30' : 'border-white/10 bg-white/5'
                      }`}>
                        <p className={`text-sm leading-relaxed pt-4 mb-3 ${
                          isDay ? 'text-slate-700' : 'text-slate-300'
                        }`}>
                          {faq.answer}
                        </p>
                        
                        {/* Expert Badge */}
                        <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                          isDay ? 'bg-green-100 text-green-700' : 'bg-green-900/50 text-green-300'
                        }`}>
                          <Award className="w-3 h-3" />
                          <span>Expert Answer</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {generalFAQs.slice(Math.ceil(generalFAQs.length / 2)).map((faq, index) => {
                  const actualIndex = index + Math.ceil(generalFAQs.length / 2);
                  return (
                    <div key={actualIndex} className={`group rounded-xl overflow-hidden ${
                      isDay ? 'bg-white/90 border border-blue-200/50 shadow-md hover:shadow-lg' : 'bg-white/10 border border-white/20 shadow-md hover:shadow-lg'
                    } backdrop-blur-sm transition-all duration-300`}>
                      <button
                        onClick={() => setExpandedFAQ(expandedFAQ === actualIndex ? null : actualIndex)}
                        className={`w-full p-6 text-left flex items-start justify-between hover:${
                          isDay ? 'bg-blue-50/50' : 'bg-white/5'
                        } transition-all duration-300`}
                      >
                        <div className="flex-1 pr-4">
                          <h3 className={`font-bold text-base mb-2 ${
                            isDay ? 'text-slate-800' : 'text-white'
                          } group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300`}>
                            {faq.question}
                          </h3>
                          {expandedFAQ !== actualIndex && (
                            <p className={`text-sm ${
                              isDay ? 'text-slate-500' : 'text-slate-400'
                            }`}>
                              Click to view answer
                            </p>
                          )}
                        </div>
                        
                        <div className={`ml-4 p-2 rounded-lg ${
                          isDay ? 'bg-blue-100' : 'bg-blue-900/50'
                        } transition-transform duration-300 group-hover:scale-110`}>
                          {expandedFAQ === actualIndex ? (
                            <ChevronUp className={`w-5 h-5 ${
                              isDay ? 'text-blue-600' : 'text-blue-400'
                            }`} />
                          ) : (
                            <ChevronDown className={`w-5 h-5 ${
                              isDay ? 'text-blue-600' : 'text-blue-400'
                            }`} />
                          )}
                        </div>
                      </button>
                      
                      {expandedFAQ === actualIndex && (
                        <div className={`px-6 pb-6 border-t ${
                          isDay ? 'border-blue-100 bg-blue-50/30' : 'border-white/10 bg-white/5'
                        }`}>
                          <p className={`text-sm leading-relaxed pt-4 mb-3 ${
                            isDay ? 'text-slate-700' : 'text-slate-300'
                          }`}>
                            {faq.answer}
                          </p>
                          
                          {/* Expert Badge */}
                          <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                            isDay ? 'bg-green-100 text-green-700' : 'bg-green-900/50 text-green-300'
                          }`}>
                            <Award className="w-3 h-3" />
                            <span>Expert Answer</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Contact Section */}
            <div className={`relative p-8 rounded-xl ${
              isDay ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200/50 shadow-md' : 'bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border border-blue-400/30 shadow-md'
            } backdrop-blur-sm text-center`}>
              
              <div className="relative z-10">
                <h3 className={`text-xl font-bold mb-3 ${
                  isDay ? 'text-slate-800' : 'text-white'
                }`}>
                  Ready to Size a Plant for Your Facility?
                </h3>
                
                <p className={`text-sm mb-6 max-w-xl mx-auto ${
                  isDay ? 'text-slate-600' : 'text-slate-300'
                }`}>
                  Share facility type, monthly electricity bill, roof area and city — we will judge fit and take it to survey and a bill-linked proposal.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a href="tel:+918818880540" className={`flex items-center gap-2 px-6 py-3 rounded-lg ${
                    isDay ? 'bg-blue-500 text-white hover:bg-blue-600' : 'bg-blue-500 text-white hover:bg-blue-600'
                  } transition-all duration-300 hover:scale-105 shadow-sm cursor-pointer`}>
                    <Phone className="w-4 h-4" />
                    <div>
                      <div className="font-semibold text-sm">Call Now</div>
                      <div className="text-xs opacity-90">+91 8818880540</div>
                    </div>
                  </a>
                  <a href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-all duration-300 hover:scale-105 shadow-sm">
                    <MessageCircle className="w-4 h-4" />
                    <div>
                      <div className="font-semibold text-sm">WhatsApp Enquiry</div>
                      <div className="text-xs opacity-90">Facility, bill, roof, city</div>
                    </div>
                  </a>
                  
                  <Link href="/contact" className={`flex items-center gap-2 px-6 py-3 rounded-lg border ${
                    isDay ? 'border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white' : 'border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white'
                  } transition-all duration-300 hover:scale-105 cursor-pointer`}>
                    <Globe className="w-4 h-4" />
                    <div>
                      <div className="font-semibold text-sm">Contact Page</div>
                      <div className="text-xs opacity-75">Start an enquiry</div>
                    </div>
                  </Link>
                </div>
                
                {/* Trust Indicators */}
                <div className="mt-6 flex justify-center items-center gap-6 text-xs">
                  <div className={`flex items-center gap-1 ${
                    isDay ? 'text-green-600' : 'text-green-400'
                  }`}>
                    <CheckCircle className="w-3 h-3" />
                    <span className="font-semibold">Bill-linked proposal</span>
                  </div>
                  <div className={`flex items-center gap-1 ${
                    isDay ? 'text-blue-600' : 'text-blue-400'
                  }`}>
                    <CheckCircle className="w-3 h-3" />
                    <span className="font-semibold">Survey before quote</span>
                  </div>
                  <div className={`flex items-center gap-1 ${
                    isDay ? 'text-purple-600' : 'text-purple-400'
                  }`}>
                    <CheckCircle className="w-3 h-3" />
                    <span className="font-semibold">AMC / O&M options</span>
                  </div>
                </div>
                <p className="mt-5 text-sm flex flex-wrap justify-center gap-x-5 gap-y-1">
                  <Link href="/products" className="underline font-semibold text-blue-600">Products</Link>
                  <Link href="/projects" className="underline font-semibold text-blue-600">Projects</Link>
                  <Link href="/contact" className="underline font-semibold text-blue-600">Contact</Link>
                  <a href="https://www.autosyssolar.com" className="underline font-semibold text-blue-600">Home solar: Autosys Indore</a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
