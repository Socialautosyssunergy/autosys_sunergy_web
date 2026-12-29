'use client';
import React, { useState, useEffect } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import '@/styles/serviceMobileOptimized.css';
import { 



  Factory, 
  Wrench, 
  Shield, 
  Zap,
  Star,
  CheckCircle,
  Clock,
  Award,
  TrendingUp,
  Users,
  Phone,
  Mail,




  MapPin,
  ChevronRight,


  Calculator,
  Lightbulb,

  Target,
  ThumbsUp,
  ArrowRight,
  Globe
} from 'lucide-react';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getServiceDetailWithFallback, getYouTubeEmbedUrl } from '@/lib/sanityCatalog';
import type { Service } from '@/data/services/types';

// Service detail reads Sanity first and falls back to src/data/services
// when Sanity has no matching published service. No reviews, case
// studies, project counts or ratings are published until verified real
// project material is available; media shown is labelled demo media.

const WHATSAPP_NUMBER = '918818880540';
const whatsappEnquiryUrl = (serviceTitle: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Autosys Sunergy, I want an industrial/commercial solar enquiry for ${serviceTitle}.\nFacility type: \nMonthly electricity bill: \nRoof area: \nCity: `
  )}`;

const SERVICE_FAQS = [
  {
    question: 'What decides the cost of an industrial or commercial solar plant?',
    answer: 'Plant size, module and inverter selection, mounting structure and roof/land condition, cable and evacuation distance, net-metering and approval scope, and whether battery storage is included. We therefore quote after a site survey and bill review instead of publishing a generic per-kW rate.'
  },
  {
    question: 'How is payback calculated?',
    answer: 'Payback is plant cost divided by annual bill saving. Saving depends on your tariff, daytime self-consumption, export credit for surplus units and actual site generation, so we calculate it from your electricity bill and load pattern in the proposal rather than advertising a fixed period.'
  },
  {
    question: 'How does net metering work with MPPKVVCL in Indore / Madhya Pradesh?',
    answer: 'Solar power is used on site first and surplus is exported through a bi-directional meter, with bill adjustment as per the DISCOM prevailing rules. Application, approvals, meter and grid synchronisation with MPPKVVCL (or your local DISCOM) are supported as part of the EPC scope, subject to DISCOM approval and timelines.'
  },
  {
    question: 'What does AMC / O&M cover?',
    answer: 'A scope agreed in writing: scheduled cleaning, preventive inspection and electrical checks, generation monitoring, fault reporting and corrective action, with performance reporting. Visit frequency and response terms are stated in the AMC.'
  },
  {
    question: 'What happens during a power cut? Do I need hybrid?',
    answer: 'A standard grid-tied plant shuts down during a power cut for grid safety — bill reduction, but no backup. A hybrid plant with battery storage can keep agreed critical loads running; battery size follows critical load and required backup duration, defined in the design.'
  },
  {
    question: 'I need home rooftop solar / PM Surya Ghar subsidy. Who should I contact?',
    answer: 'Autosys Sunergy serves industrial and commercial facilities. For home rooftop solar and PM Surya Ghar subsidy, visit our sister company Autosys Indore at autosyssolar.com.'
  }
];

export default function ServiceDetailPage() {
  const params = useParams();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedImage, setSelectedImage] = useState(0);
  
  const { isDay } = useTheme();

  const serviceId = params?.id as string;
  const [detail, setDetail] = useState<{ service: Service; related: Service[] } | null>(null);
  const [detailChecked, setDetailChecked] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!serviceId) {
      setDetailChecked(true);
      return;
    }
    // Sanity first, static catalogue as fallback (see sanityCatalog.ts).
    getServiceDetailWithFallback(serviceId).then((result) => {
      if (cancelled) return;
      setDetail(result ? { service: result.service, related: result.related } : null);
      setDetailChecked(true);
    });
    return () => { cancelled = true; };
  }, [serviceId]);

  const baseService = detail?.service;
  
  // Adapt catalogue data for display. Process follows
  // Survey -> Design -> Installation -> Net Metering -> AMC/O&M.
  const processDescriptions = [
    'Site, roof/land, load and electricity-bill review to judge fit and sizing inputs.',
    'Plant sizing and layout, with estimated generation, bill impact and payback logic from your tariff.',
    'Structure, modules, inverter and safety systems installed and tested.',
    'DISCOM application, bi-directional meter and grid synchronisation support, subject to approval.',
    'Monitoring, cleaning, preventive maintenance and reporting under a defined AMC scope.'
  ];
  const service = baseService ? {
    ...baseService,
    fullDescription: baseService.description,
    // Sanity services show only their own image; static entries keep the
    // existing demo gallery.
    images: baseService.sanityCategory
      ? [baseService.image]
      : [baseService.image, '/sample_solar_image.jpg', '/Solar_product_sample_image.jpg'],
    detailedFeatures: baseService.features.map((feature, index) => ({
      title: feature,
      description: 'Scope and specification for this item are stated in your proposal after survey and bill review.',
      icon: [Shield, Zap, TrendingUp, Award, Clock][index % 5]
    })),
    installationProcess: baseService.processStepDetails?.length
      ? baseService.processStepDetails.map((step, index) => ({
          step: index + 1,
          title: step.title,
          description: step.description || 'Scope confirmed in the proposal.',
          duration: 'Confirmed in proposal'
        }))
      : baseService.processSteps.map((step, index) => ({
          step: index + 1,
          title: step,
          description: processDescriptions[index] || 'Scope confirmed in the proposal.',
          duration: 'Confirmed in proposal'
        })),
    faqs: baseService.faqs?.length ? baseService.faqs : SERVICE_FAQS,
    relatedServices: detail?.related ?? []
  } : null;

  useEffect(() => {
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

  if (isLoading || !detailChecked) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-3 border-blue-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          </div>
          <div className="text-white text-lg font-semibold mb-2">Loading Service Details</div>
          <div className="text-blue-300 text-sm">Preparing Information...</div>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <p className="text-xl mb-8">The requested service could not be found.</p>
          <Link href="/services">
            <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
              Back to Services
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Factory },
    { id: 'features', label: 'Features', icon: Star },
    { id: 'process', label: 'Process', icon: Clock },
    { id: 'pricing', label: 'Quote', icon: Calculator },
    { id: 'faqs', label: 'FAQs', icon: ThumbsUp }
  ];

  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className={`absolute inset-0 transition-all duration-1000 ${
          isDay 
            ? 'bg-gradient-to-br from-blue-50 via-blue-50 to-white' 
            : 'bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800'
        }`} />
      </div>

      <div className="relative z-10">
        <Header isScrolled={isScrolled} />
        
        {/* Breadcrumb */}
        <section className="pt-16 md:pt-20 pb-4 md:pb-6">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex items-center gap-2 text-xs md:text-sm">
              <Link href="/" className={`${isDay ? 'text-slate-600 hover:text-blue-600' : 'text-slate-400 hover:text-blue-400'} transition-colors`}>
                Home
              </Link>
              <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
              <Link href="/services" className={`${isDay ? 'text-slate-600 hover:text-amber-600' : 'text-slate-400 hover:text-blue-400'} transition-colors`}>
                Services
              </Link>
              <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
              <span className={`${isDay ? 'text-amber-600' : 'text-blue-400'} font-medium`}>
                {service.title}
              </span>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="pb-6 sm:pb-8 md:pb-12 lg:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-start">
              
              {/* Image Gallery - Enhanced Size and Styling */}
              <div className="space-y-3 sm:space-y-4">
                <div className="relative aspect-[4/3] sm:aspect-video rounded-xl sm:rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                  <img 
                    src={service.images[selectedImage]} 
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                  <div className={`absolute inset-0 ${
                    isDay 
                      ? 'bg-gradient-to-t from-amber-500/20 via-transparent to-black/5' 
                      : 'bg-gradient-to-t from-blue-500/20 via-transparent to-black/10'
                  }`}></div>
                  
                  {(service.imageIsDemo ?? true) && (
                    <span className="absolute top-3 right-3 sm:top-4 sm:right-4 px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-lg bg-black/60 text-white backdrop-blur-sm">
                      Demo image — real project media coming soon
                    </span>
                  )}

                  {/* Image Navigation */}
                  {service.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setSelectedImage(selectedImage > 0 ? selectedImage - 1 : service.images.length - 1)}
                        className={`absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full backdrop-blur-md transition-all hover:scale-110 ${
                          isDay ? 'bg-white/80 text-slate-700 hover:bg-white' : 'bg-black/60 text-white hover:bg-black/80'
                        }`}
                      >
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 rotate-180" />
                      </button>
                      <button
                        onClick={() => setSelectedImage(selectedImage < service.images.length - 1 ? selectedImage + 1 : 0)}
                        className={`absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full backdrop-blur-md transition-all hover:scale-110 ${
                          isDay ? 'bg-white/80 text-slate-700 hover:bg-white' : 'bg-black/60 text-white hover:bg-black/80'
                        }`}
                      >
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    </>
                  )}

                  {/* Image Counter */}
                  <div className={`absolute bottom-3 left-3 px-3 py-1.5 rounded-full text-sm font-medium backdrop-blur-md ${
                    isDay ? 'bg-white/80 text-slate-700' : 'bg-black/60 text-white'
                  }`}>
                    {selectedImage + 1} / {service.images.length}
                  </div>
                </div>
                
                {/* Thumbnail Gallery - Enhanced */}
                <div className="flex gap-2 sm:gap-3 overflow-x-auto scrollbar-hide pb-2">
                  {service.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-none w-20 h-16 sm:w-24 sm:h-20 md:w-28 md:h-22 rounded-lg md:rounded-xl overflow-hidden border-2 transition-all duration-300 hover:scale-105 ${
                        selectedImage === index
                          ? isDay 
                            ? 'border-amber-500 ring-2 ring-amber-200 shadow-lg' 
                            : 'border-blue-500 ring-2 ring-blue-200 shadow-lg'
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      <img 
                        src={image} 
                        alt={`${service.title} ${index + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Service Info - Restructured for alignment */}
              <div className="flex flex-col justify-between h-full">
                <div className="space-y-2 sm:space-y-2 md:space-y-3">
                  <div>
                  <div className="flex items-start gap-3 sm:gap-4 mb-2 sm:mb-2 md:mb-3">
                    {/* <div className={`p-2 sm:p-2.5 md:p-3 rounded-lg sm:rounded-xl shadow-sm ${
                    isDay ? 'bg-amber-100' : 'bg-blue-900/50'
                    }`}>
                    {service.icon && (
                      <service.icon className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 ${
                      isDay ? 'text-amber-600' : 'text-blue-400'
                      }`} />
                    )}
                    </div> */}
                    <div className="flex-1 min-w-0">
                    <h1 className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-tight ${
                      isDay ? 'text-slate-800' : 'text-white'
                    }`}>
                      {service.title}
                    </h1>
                    <p className={`text-sm sm:text-base md:text-lg mt-1 sm:mt-1 ${
                      isDay ? 'text-amber-600' : 'text-blue-400'
                    }`}>
                      {service.subcategory}
                    </p>
                    </div>
                  </div>

                  <p className={`text-xs sm:text-sm md:text-base leading-relaxed mb-1 ${
                    isDay ? 'text-slate-600' : 'text-slate-300'
                  }`}>
                    {service.shortDesc}
                  </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                    <span className={`text-sm font-semibold ${isDay ? 'text-slate-800' : 'text-white'}`}>For: {service.targetCustomers.join(', ')}</span>
                    <span className={`text-xs sm:text-sm ${isDay ? 'text-slate-500' : 'text-slate-400'}`}>Estimate from your bill in the proposal</span>
                  </div>

                  {/* Key Specs Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
                      {[
                      { label: 'Capacity', value: service.capacity, icon: TrendingUp },
                      { label: 'Duration', value: service.duration, icon: Clock },
                      { label: 'Warranty', value: service.warranty, icon: Shield },
                      { label: 'Bill Saving', value: service.savings, icon: Award }
                      ].map((spec, index) => (
                      <div
                        key={index}
                        className={`flex flex-col items-center text-center gap-1 p-2 rounded-md transition-all truncate min-h-0 ${
                        isDay
                          ? 'bg-white/90 border border-amber-100 shadow-sm'
                          : 'bg-white/5 border border-white/10'
                        }`}
                      >
                        <div className={`flex items-center justify-center w-8 h-8 rounded-sm flex-shrink-0 ${
                        isDay ? 'bg-amber-50' : 'bg-blue-900/30'
                        }`}>
                        <spec.icon className={`w-4 h-4 ${isDay ? 'text-amber-600' : 'text-blue-300'}`} />
                        </div>

                        <div className={`text-[11px] leading-tight ${isDay ? 'text-slate-500' : 'text-slate-400'}`}>
                        {spec.label}
                        </div>

                        <div className={`text-xs font-semibold leading-tight truncate ${isDay ? 'text-slate-800' : 'text-white'}`}>
                        {spec.value}
                        </div>
                      </div>
                      ))}
                    </div>

                    {/* Compact Offer Section */}
                    <div className={`relative p-3 rounded-lg backdrop-blur-sm border overflow-hidden ${
                      isDay 
                        ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200' 
                        : 'bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-400/30'
                    }`}>
                      {/* Background Pattern */}
                      <div className={`absolute inset-0 opacity-10 ${
                        isDay ? 'bg-amber-100' : 'bg-blue-500'
                      }`} style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
                        backgroundSize: '20px 20px'
                      }}></div>
                      
                      <div className="relative flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <div className={`p-1.5 rounded-full ${
                            isDay ? 'bg-amber-500 text-white' : 'bg-blue-500 text-white'
                          }`}>
                            <Star className="w-3 h-3 fill-current" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className={`text-xs font-bold ${
                              isDay ? 'text-amber-800' : 'text-blue-200'
                            }`}>
                              'SURVEY → DESIGN → INSTALLATION → NET METERING → AMC / O&M'
                            </div>
                            <div className={`text-[10px] ${
                              isDay ? 'text-amber-600' : 'text-blue-300'
                            }`}>
                              'Sized from your bill, load pattern and usable roof/land'
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <div className={`px-2 py-1 rounded text-[10px] font-bold ${
                            isDay 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-green-900/50 text-green-300'
                          }`}>
                            Bill-linked proposal
                          </div>
                          <div className={`px-2 py-1 rounded text-[10px] font-bold ${
                            isDay 
                              ? 'bg-blue-100 text-blue-700' 
                              : 'bg-blue-900/50 text-blue-300'
                          }`}>
                            AMC / O&M options
                          </div>
                        </div>
                      </div>
                    </div>
                </div>

                {/* Price Request */}
                <div style={{ transform: 'translateY(-23px)' }} className={`p-2 rounded-lg backdrop-blur-sm border shadow-sm mt-auto ${
                  isDay ? 'bg-white/90 border-amber-200' : 'bg-white/5 border-white/10'
                }`}>
                  <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className={`text-sm font-semibold truncate ${isDay ? 'text-amber-600' : 'text-blue-400'}`}>
                    Start an Enquiry
                    </div>
                    <div className={`text-xs truncate ${isDay ? 'text-slate-500' : 'text-slate-400'}`}>
                    Share facility type, monthly bill, roof area, city
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                    href={service.ctaLink || '/contact'}
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition ${
                      isDay ? 'bg-amber-500 text-white hover:bg-amber-600' : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                    >
                    {service.ctaText || 'Contact'}
                    </Link>

                    <a
                    href="tel:+918818880540"
                    aria-label="Call"
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-md border transition ${
                      isDay ? 'border-amber-500 text-amber-600 hover:bg-amber-50' : 'border-blue-400 text-blue-400 hover:bg-white/5'
                    }`}
                    >
                    <Phone className="w-4 h-4" />
                    </a>
                    <a
                    href={whatsappEnquiryUrl(service.title)}
                    target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition"
                    >
                    WhatsApp 8818880540
                    </a>
                  </div>
                  </div>
                  <p className={`text-xs mt-2 ${isDay ? 'text-slate-500' : 'text-slate-400'}`}>
                    Home rooftop solar / PM Surya Ghar subsidy? Sister company <a href="https://www.autosyssolar.com" className="underline font-semibold">Autosys Indore (autosyssolar.com)</a>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service video from Sanity — only when one is published there */}
        {service.videoUrl && (
          <section className="pb-6 sm:pb-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden shadow-xl bg-black">
                {getYouTubeEmbedUrl(service.videoUrl) ? (
                  <iframe
                    src={getYouTubeEmbedUrl(service.videoUrl) as string}
                    title={service.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={service.videoUrl}
                    poster={service.image}
                    className="w-full h-full object-cover"
                    controls
                    playsInline
                    preload="metadata"
                  />
                )}
              </div>
            </div>
          </section>
        )}

        {/* Tab Navigation */}
        <section className="sticky top-14 sm:top-16 z-40 py-2 sm:py-3 md:py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`p-1 sm:p-1.5 md:p-2 rounded-lg sm:rounded-xl md:rounded-2xl backdrop-blur-sm border shadow-lg ${
              isDay 
                ? 'bg-white/95 border-amber-200 shadow-amber-100' 
                : 'bg-white/10 border-white/20'
            }`}>
              <div className="flex justify-center overflow-x-auto scrollbar-hide">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-1 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 md:px-6 md:py-3 rounded sm:rounded-lg md:rounded-xl font-medium transition-all duration-300 whitespace-nowrap text-xs sm:text-sm md:text-base flex-1 sm:flex-initial min-w-0 ${
                      activeTab === tab.id
                        ? isDay
                          ? 'bg-amber-500 text-white shadow-md'
                          : 'bg-blue-500 text-white shadow-md'
                        : isDay
                          ? 'text-slate-600 hover:bg-amber-100'
                          : 'text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <tab.icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                    <span className="hidden sm:inline truncate">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tab Content */}
        <section className="py-4 sm:py-6 md:py-8 lg:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12">
                <div>
                  <h2 className={`text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-5 md:mb-6 ${
                    isDay ? 'text-slate-800' : 'text-white'
                  }`}>
                    Service Overview
                  </h2>
                  <p className={`text-sm sm:text-base md:text-lg leading-relaxed ${
                    isDay ? 'text-slate-600' : 'text-slate-300'
                  }`}>
                    {service.fullDescription}
                  </p>
                  <p className={`text-sm sm:text-base leading-relaxed mt-3 ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                    Payback logic: plant cost divided by annual bill saving, where saving depends on your tariff, daytime self-consumption, export credit and site generation. We calculate it from your bill in the proposal — no fixed period is advertised. Process: Survey → Design → Installation → Net Metering → AMC / O&M.
                  </p>
                  <p className="text-sm mt-3 flex flex-wrap gap-x-4 gap-y-1">
                    <Link href="/products" className="underline font-semibold text-blue-600">Products</Link>
                    <Link href="/projects" className="underline font-semibold text-blue-600">Projects</Link>
                    <Link href="/contact" className="underline font-semibold text-blue-600">Contact</Link>
                  </p>
                </div>

                {/* Benefits */}
                <div>
                  <h3 className={`text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-5 md:mb-6 ${
                    isDay ? 'text-slate-800' : 'text-white'
                  }`}>
                    Key Benefits
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    {service.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className={`w-4 h-4 sm:w-5 sm:h-5 mt-0.5 flex-shrink-0 ${
                          isDay ? 'text-green-600' : 'text-green-400'
                        }`} />
                        <span className={`text-sm sm:text-base ${
                          isDay ? 'text-slate-700' : 'text-slate-300'
                        }`}>
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Specifications */}
                <div>
                  <h3 className={`text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-5 md:mb-6 ${
                    isDay ? 'text-slate-800' : 'text-white'
                  }`}>
                    Technical Specifications
                  </h3>
                  <div className={`p-4 sm:p-5 md:p-6 rounded-xl backdrop-blur-sm border shadow-lg ${
                    isDay 
                      ? 'bg-white/80 border-amber-200 shadow-amber-100' 
                      : 'bg-white/10 border-white/20'
                  }`}>
                    <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                      {Object.entries(service.specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between py-2 border-b border-gray-200/20 last:border-b-0">
                          <span className={`font-medium text-sm sm:text-base ${
                            isDay ? 'text-slate-700' : 'text-slate-300'
                          }`}>
                            {key}
                          </span>
                          <span className={`text-sm sm:text-base text-right ${
                            isDay ? 'text-slate-600' : 'text-slate-400'
                          }`}>
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Features Tab */}
            {activeTab === 'features' && (
              <div className="space-y-6 sm:space-y-8 md:space-y-10">
                <h2 className={`text-xl sm:text-2xl md:text-3xl font-bold ${
                  isDay ? 'text-slate-800' : 'text-white'
                }`}>
                  Detailed Features
                </h2>
                <div className="grid gap-4 sm:gap-5 md:gap-6">
                  {service.detailedFeatures.map((feature, index) => (
                    <div key={index} className={`flex items-start gap-3 sm:gap-4 p-4 sm:p-5 md:p-6 rounded-xl backdrop-blur-sm border shadow-lg transition-all hover:shadow-xl ${
                      isDay 
                        ? 'bg-white/80 border-amber-200 shadow-amber-100 hover:shadow-amber-200' 
                        : 'bg-white/10 border-white/20 hover:bg-white/15'
                    }`}>
                      <div className={`p-2 sm:p-3 rounded-lg flex-shrink-0 ${
                        isDay ? 'bg-amber-100' : 'bg-blue-900/50'
                      }`}>
                        <feature.icon className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 ${
                          isDay ? 'text-amber-600' : 'text-blue-400'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-base sm:text-lg md:text-xl font-semibold mb-2 ${
                          isDay ? 'text-slate-800' : 'text-white'
                        }`}>
                          {feature.title}
                        </h3>
                        <p className={`text-sm sm:text-base ${
                          isDay ? 'text-slate-600' : 'text-slate-300'
                        }`}>
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className={`text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-5 md:mb-6 ${isDay ? 'text-slate-800' : 'text-white'}`}>
                    Who This Is For
                  </h3>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {service.targetCustomers.map((customer) => (
                      <div key={customer} className={`p-3 sm:p-4 rounded-lg backdrop-blur-sm border text-center shadow-md ${isDay ? 'bg-white/80 border-amber-200 shadow-amber-100' : 'bg-white/10 border-white/20'}`}>
                        <Factory className={`w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-2 ${isDay ? 'text-amber-600' : 'text-blue-400'}`} />
                        <div className={`text-xs sm:text-sm font-semibold ${isDay ? 'text-slate-800' : 'text-white'}`}>{customer}</div>
                      </div>
                    ))}
                  </div>
                  <p className={`text-sm mt-3 ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>Media on this page is demo media until verified project photos/videos are published.</p>
                </div>

                <div className="service-why-choose-compact">
                  <h3 className={`text-lg md:text-xl font-bold mb-4 md:mb-6 ${isDay ? 'text-slate-800' : 'text-white'}`}>
                    How an Enquiry Becomes a Proposal
                  </h3>
                  <div className="service-why-choose-container-compact">
                    {[
                      { title: 'Survey', description: 'Site, roof/land, load and electricity-bill review', icon: MapPin },
                      { title: 'Design', description: 'Sizing and layout with bill-linked generation and payback estimate', icon: Lightbulb },
                      { title: 'Installation', description: 'Structure, modules, inverter and safety systems', icon: Wrench },
                      { title: 'Net Metering', description: 'DISCOM application, meter and grid synchronisation support', icon: Zap },
                      { title: 'AMC / O&M', description: 'Monitoring, cleaning, preventive maintenance and reporting', icon: Shield },
                      { title: 'Start on WhatsApp', description: 'Facility type, monthly bill, roof area and city to 8818880540', icon: Phone }
                    ].map((reason, index) => (
                      <div key={index} className={`p-4 md:p-6 rounded-xl backdrop-blur-sm border ${isDay ? 'bg-white/60 border-amber-200' : 'bg-white/10 border-white/20'}`}>
                        <div className={`w-12 h-12 md:w-16 md:h-16 rounded-lg mb-3 md:mb-4 flex items-center justify-center ${isDay ? 'bg-amber-100' : 'bg-blue-900/50'}`}>
                          <reason.icon className={`w-6 h-6 md:w-8 md:h-8 ${isDay ? 'text-amber-600' : 'text-blue-400'}`} />
                        </div>
                        <h4 className={`font-semibold mb-2 ${isDay ? 'text-slate-800' : 'text-white'}`}>{reason.title}</h4>
                        <p className={isDay ? 'text-slate-600' : 'text-slate-300'}>{reason.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Process Tab */}
            {activeTab === 'process' && (
              <div className="space-y-6 md:space-y-8 service-content-sections-compact">
                <h2 className={`text-xl md:text-2xl font-bold service-section-title-compact ${
                  isDay ? 'text-slate-800' : 'text-white'
                }`}>
                  Installation Process
                </h2>
                <div className="space-y-4 md:space-y-6 service-process-list-compact">
                  {service.installationProcess.map((step, index) => (
                    <div key={index} className={`flex gap-4 md:gap-6 p-4 md:p-6 rounded-xl backdrop-blur-sm border service-process-item-compact ${
                      isDay 
                        ? 'bg-white/60 border-amber-200' 
                        : 'bg-white/10 border-white/20'
                    }`}>
                      <div className={`flex-shrink-0 w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold text-white text-sm md:text-base service-process-number-compact ${
                        isDay ? 'bg-amber-500' : 'bg-blue-500'
                      }`}>
                        {step.step}
                      </div>
                      <div className="flex-1 service-process-content-compact">
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2 service-process-header-compact">
                          <h3 className={`text-base md:text-lg font-semibold service-process-title-compact ${
                            isDay ? 'text-slate-800' : 'text-white'
                          }`}>
                            {step.title}
                          </h3>
                          <span className={`text-xs md:text-sm px-2 py-1 md:px-3 md:py-1 rounded-full self-start md:self-center service-process-duration-compact ${
                            isDay 
                              ? 'bg-amber-100 text-amber-700' 
                              : 'bg-blue-900/50 text-blue-300'
                          }`}>
                            {step.duration}
                          </span>
                        </div>
                        <p className={`text-sm md:text-base service-process-description-compact ${
                          isDay ? 'text-slate-600' : 'text-slate-300'
                        }`}>
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pricing Tab */}
            {activeTab === 'pricing' && (
              <div className="space-y-6 md:space-y-8 service-content-sections-compact service-pricing-mobile">
                <h2 className={`text-xl md:text-2xl font-bold service-section-title-compact ${
                  isDay ? 'text-slate-800' : 'text-white'
                }`}>
                  Quote & Payback Logic
                </h2>
                
                {/* Price Request Section */}
                <div className={`p-6 md:p-8 rounded-xl backdrop-blur-sm border text-center service-pricing-card-compact ${
                  isDay 
                    ? 'bg-white/60 border-amber-200' 
                    : 'bg-white/10 border-white/20'
                }`}>
                  <div className={`text-2xl md:text-3xl font-bold mb-4 service-pricing-title-compact ${
                    isDay ? 'text-amber-600' : 'text-blue-400'
                  }`}>
                    Quote After Survey & Bill Review
                  </div>
                  <p className={`text-base md:text-lg mb-6 service-pricing-description-compact ${
                    isDay ? 'text-slate-600' : 'text-slate-300'
                  }`}>
                    Cost depends on plant size, component selection, structure and roof/land condition, evacuation distance, approval scope and battery inclusion. Payback is plant cost divided by annual bill saving from your tariff and daytime use — both are worked out in your proposal, not advertised as fixed figures.
                  </p>
                  
                  {/* Pricing Features */}
                  <div className="grid md:grid-cols-3 gap-4 mb-6 md:mb-8 service-pricing-features-compact">
                    <div className={`p-3 md:p-4 rounded-lg service-pricing-feature-compact ${
                      isDay ? 'bg-amber-50' : 'bg-blue-900/30'
                    }`}>
                      <Calculator className={`w-6 h-6 md:w-8 md:h-8 mx-auto mb-2 service-pricing-feature-icon-compact ${
                        isDay ? 'text-amber-600' : 'text-blue-400'
                      }`} />
                      <h4 className={`font-semibold mb-1 text-sm md:text-base service-pricing-feature-title-compact ${
                        isDay ? 'text-slate-800' : 'text-white'
                      }`}>
                        Cost Factors Itemised
                      </h4>
                      <p className={`text-xs md:text-sm service-pricing-feature-text-compact ${
                        isDay ? 'text-slate-600' : 'text-slate-300'
                      }`}>
                        Size, components, structure, approvals, battery
                      </p>
                    </div>
                    
                    <div className={`p-3 md:p-4 rounded-lg service-pricing-feature-compact ${
                      isDay ? 'bg-amber-50' : 'bg-blue-900/30'
                    }`}>
                      <Award className={`w-6 h-6 md:w-8 md:h-8 mx-auto mb-2 service-pricing-feature-icon-compact ${
                        isDay ? 'text-amber-600' : 'text-blue-400'
                      }`} />
                      <h4 className={`font-semibold mb-1 text-sm md:text-base service-pricing-feature-title-compact ${
                        isDay ? 'text-slate-800' : 'text-white'
                      }`}>
                        Payback From Your Bill
                      </h4>
                      <p className={`text-xs md:text-sm service-pricing-feature-text-compact ${
                        isDay ? 'text-slate-600' : 'text-slate-300'
                      }`}>
                        Tariff, daytime use, export credit, generation
                      </p>
                    </div>
                    
                    <div className={`p-3 md:p-4 rounded-lg service-pricing-feature-compact ${
                      isDay ? 'bg-amber-50' : 'bg-blue-900/30'
                    }`}>
                      <Shield className={`w-6 h-6 md:w-8 md:h-8 mx-auto mb-2 service-pricing-feature-icon-compact ${
                        isDay ? 'text-amber-600' : 'text-blue-400'
                      }`} />
                      <h4 className={`font-semibold mb-1 text-sm md:text-base service-pricing-feature-title-compact ${
                        isDay ? 'text-slate-800' : 'text-white'
                      }`}>
                        Scope in Writing
                      </h4>
                      <p className={`text-xs md:text-sm service-pricing-feature-text-compact ${
                        isDay ? 'text-slate-600' : 'text-slate-300'
                      }`}>
                        EPC, net-metering and AMC scope stated upfront
                      </p>
                    </div>
                  </div>
                  
                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact" className={`px-6 py-3 md:px-8 md:py-4 rounded-xl font-semibold transition-all duration-300 text-center text-sm md:text-base ${
                      isDay 
                        ? 'bg-amber-500 text-white hover:bg-amber-600' 
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}>
                      Start Enquiry on Contact Page
                    </Link>
                    <a href="tel:+918818880540" className={`px-6 py-3 md:px-8 md:py-4 rounded-xl font-semibold border-2 transition-all duration-300 flex items-center justify-center text-sm md:text-base ${
                      isDay 
                        ? 'border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white' 
                        : 'border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white'
                    }`}>
                      <Phone className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                      Call 8818880540
                    </a>
                  </div>
                </div>

                {/* What's Included */}
                <div className="service-section-compact">
                  <h3 className={`text-lg md:text-xl font-bold mb-4 md:mb-6 service-section-subtitle-compact ${
                    isDay ? 'text-slate-800' : 'text-white'
                  }`}>
                    What the Proposal Covers
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                    <div className={`p-4 md:p-6 rounded-xl backdrop-blur-sm border ${
                      isDay 
                        ? 'bg-white/60 border-amber-200' 
                        : 'bg-white/10 border-white/20'
                    }`}>
                      <h4 className={`font-semibold mb-3 md:mb-4 text-sm md:text-base ${
                        isDay ? 'text-slate-800' : 'text-white'
                      }`}>
                        System Components
                      </h4>
                      <ul className="space-y-2 service-benefits-list-compact">
                        <li className="flex items-center gap-2 service-benefit-item-compact">
                          <CheckCircle className={`w-3 h-3 md:w-4 md:h-4 service-benefit-icon-compact ${
                            isDay ? 'text-green-600' : 'text-green-400'
                          }`} />
                          <span className={`text-xs md:text-sm service-benefit-text-compact ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}>
                            Modules as specified in proposal
                          </span>
                        </li>
                        <li className="flex items-center gap-2 service-benefit-item-compact">
                          <CheckCircle className={`w-3 h-3 md:w-4 md:h-4 service-benefit-icon-compact ${
                            isDay ? 'text-green-600' : 'text-green-400'
                          }`} />
                          <span className={`text-xs md:text-sm service-benefit-text-compact ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}>
                            Inverter and protection as specified
                          </span>
                        </li>
                        <li className="flex items-center gap-2 service-benefit-item-compact">
                          <CheckCircle className={`w-3 h-3 md:w-4 md:h-4 service-benefit-icon-compact ${
                            isDay ? 'text-green-600' : 'text-green-400'
                          }`} />
                          <span className={`text-xs md:text-sm service-benefit-text-compact ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}>
                            Mounting and safety equipment
                          </span>
                        </li>
                        <li className="flex items-center gap-2 service-benefit-item-compact">
                          <CheckCircle className={`w-3 h-3 md:w-4 md:h-4 service-benefit-icon-compact ${
                            isDay ? 'text-green-600' : 'text-green-400'
                          }`} />
                          <span className={`text-xs md:text-sm service-benefit-text-compact ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}>
                            Monitoring and control systems
                          </span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className={`p-4 md:p-6 rounded-xl backdrop-blur-sm border ${
                      isDay 
                        ? 'bg-white/60 border-amber-200' 
                        : 'bg-white/10 border-white/20'
                    }`}>
                      <h4 className={`font-semibold mb-3 md:mb-4 text-sm md:text-base ${
                        isDay ? 'text-slate-800' : 'text-white'
                      }`}>
                        Services Included
                      </h4>
                      <ul className="space-y-2 service-benefits-list-compact">
                        <li className="flex items-center gap-2 service-benefit-item-compact">
                          <CheckCircle className={`w-3 h-3 md:w-4 md:h-4 service-benefit-icon-compact ${
                            isDay ? 'text-green-600' : 'text-green-400'
                          }`} />
                          <span className={`text-xs md:text-sm service-benefit-text-compact ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}>
                            Professional installation
                          </span>
                        </li>
                        <li className="flex items-center gap-2 service-benefit-item-compact">
                          <CheckCircle className={`w-3 h-3 md:w-4 md:h-4 service-benefit-icon-compact ${
                            isDay ? 'text-green-600' : 'text-green-400'
                          }`} />
                          <span className={`text-xs md:text-sm service-benefit-text-compact ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}>
                            Net-metering / DISCOM approval support
                          </span>
                        </li>
                        <li className="flex items-center gap-2 service-benefit-item-compact">
                          <CheckCircle className={`w-3 h-3 md:w-4 md:h-4 service-benefit-icon-compact ${
                            isDay ? 'text-green-600' : 'text-green-400'
                          }`} />
                          <span className={`text-xs md:text-sm service-benefit-text-compact ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}>
                            System commissioning and testing
                          </span>
                        </li>
                        <li className="flex items-center gap-2 service-benefit-item-compact">
                          <CheckCircle className={`w-3 h-3 md:w-4 md:h-4 service-benefit-icon-compact ${
                            isDay ? 'text-green-600' : 'text-green-400'
                          }`} />
                          <span className={`text-xs md:text-sm service-benefit-text-compact ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}>
                            OEM warranty terms stated in proposal
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* FAQs Tab */}
            {activeTab === 'faqs' && (
              <div className="space-y-6 md:space-y-8">
                <h2 className={`text-xl md:text-2xl font-bold ${isDay ? 'text-slate-800' : 'text-white'}`}>
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3 md:space-y-4">
                  {service.faqs.map((faq, index) => (
                    <div key={index} className={`p-4 md:p-6 rounded-xl backdrop-blur-sm border ${isDay ? 'bg-white/60 border-amber-200' : 'bg-white/10 border-white/20'}`}>
                      <h4 className={`font-semibold mb-2 md:mb-3 text-sm md:text-base ${isDay ? 'text-slate-800' : 'text-white'}`}>{faq.question}</h4>
                      <p className={`text-sm md:text-base ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>{faq.answer}</p>
                    </div>
                  ))}
                </div>
                <p className={`text-sm ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                  Home rooftop solar / PM Surya Ghar subsidy? Sister company <a href="https://www.autosyssolar.com" className="underline font-semibold">Autosys Indore (autosyssolar.com)</a>.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Facility types served */}
        <section className={`py-6 md:py-12 service-coverage-section-compact ${
          isDay ? 'bg-blue-50/30' : 'bg-slate-900/30'
        }`}>
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <h2 className={`text-lg md:text-2xl font-bold mb-4 md:mb-6 text-center service-coverage-title-compact ${
              isDay ? 'text-slate-800' : 'text-white'
            }`}>
              Facilities We Serve — Indore, Madhya Pradesh
            </h2>
            <div className="flex md:grid md:grid-cols-4 lg:grid-cols-6 gap-3 overflow-x-auto md:overflow-visible scroll-smooth scrollbar-hide pb-2 service-coverage-grid-compact">
              {['Factories', 'Warehouses', 'Hospitals', 'Schools', 'Commercial Buildings', 'Corporate Campuses'].map((city, index) => (
                <div key={index} className={`min-w-[100px] md:min-w-0 flex-shrink-0 p-3 md:p-4 rounded-lg backdrop-blur-sm border text-center service-coverage-card-compact ${
                  isDay 
                    ? 'bg-white/60 border-blue-200' 
                    : 'bg-white/10 border-white/20'
                }`}>
                  <MapPin className={`w-5 h-5 md:w-6 md:h-6 mx-auto mb-1 md:mb-2 ${
                    isDay ? 'text-blue-600' : 'text-blue-400'
                  }`} />
                  <div className={`text-xs md:text-sm font-medium ${
                    isDay ? 'text-slate-800' : 'text-white'
                  }`}>
                    {city}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Autosys Sunergy Section */}
        <section className={`py-6 md:py-12 service-why-choose-section-compact ${
          isDay ? 'bg-amber-50/30' : 'bg-blue-900/20'
        }`}>
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <h2 className={`text-lg md:text-2xl font-bold mb-4 md:mb-6 text-center service-why-choose-title-compact ${
              isDay ? 'text-slate-800' : 'text-white'
            }`}>
              What the Proposal Makes Clear
            </h2>
            <div className="flex md:grid md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-x-auto md:overflow-visible scroll-smooth scrollbar-hide pb-2 service-why-choose-container-compact">
              {[
                { icon: Award, title: 'Survey First', subtitle: 'Site, load & bill review' },
                { icon: Users, title: 'Bill-Linked', subtitle: 'Generation & saving estimate' },
                { icon: Shield, title: 'OEM Terms', subtitle: 'Warranty stated in proposal' },
                { icon: TrendingUp, title: 'Payback Logic', subtitle: 'From your tariff & daytime use' },
                { icon: Target, title: 'Net Metering', subtitle: 'DISCOM support in scope' },
                { icon: Globe, title: 'AMC / O&M', subtitle: 'Scope agreed in writing' }
              ].map((item, index) => (
                <div key={index} className={`min-w-[160px] md:min-w-0 flex-shrink-0 p-4 md:p-6 rounded-lg backdrop-blur-sm border text-center service-why-choose-card-compact ${
                  isDay 
                    ? 'bg-white/60 border-amber-200' 
                    : 'bg-white/10 border-white/20'
                }`}>
                  <item.icon className={`w-8 h-8 md:w-10 md:h-10 mx-auto mb-2 md:mb-3 ${
                    isDay ? 'text-amber-600' : 'text-blue-400'
                  }`} />
                  <div className={`text-lg md:text-xl font-bold mb-1 ${
                    isDay ? 'text-slate-800' : 'text-white'
                  }`}>
                    {item.title}
                  </div>
                  <div className={`text-sm md:text-base ${
                    isDay ? 'text-slate-600' : 'text-slate-300'
                  }`}>
                    {item.subtitle}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Services */}
        <section className={`py-8 md:py-16 service-related-section-compact ${
          isDay ? 'bg-amber-50/50' : 'bg-slate-800/50'
        }`}>
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <h2 className={`text-xl md:text-2xl font-bold mb-6 md:mb-8 text-center service-related-title-compact ${
              isDay ? 'text-slate-800' : 'text-white'
            }`}>
              Related Services
            </h2>
            <div className="grid md:grid-cols-3 gap-4 md:gap-6 service-related-grid-compact">
              {service.relatedServices.map((relatedService) => {
                return (
                  <Link key={relatedService.id} href={`/services/${relatedService.id}`}>
                    <div className={`p-4 md:p-6 rounded-xl backdrop-blur-sm border transition-all duration-300 hover:scale-105 cursor-pointer service-related-card-compact ${
                      isDay 
                        ? 'bg-white/60 border-amber-200 hover:bg-white/80' 
                        : 'bg-white/10 border-white/20 hover:bg-white/20'
                    }`}>
                      <div className="flex items-center gap-3 mb-3 service-related-card-header-compact">
                        {relatedService.icon && <relatedService.icon className={`w-5 h-5 md:w-6 md:h-6 service-related-card-icon-compact ${
                          isDay ? 'text-amber-600' : 'text-blue-400'
                        }`} />}
                        <h3 className={`font-semibold text-sm md:text-base service-related-card-title-compact ${
                          isDay ? 'text-slate-800' : 'text-white'
                        }`}>
                          {relatedService.title}
                        </h3>
                      </div>
                      <p className={`text-xs md:text-sm service-related-card-description-compact ${
                        isDay ? 'text-slate-600' : 'text-slate-300'
                      }`}>
                        {relatedService.shortDesc}
                      </p>
                      <div className="mt-3 md:mt-4 flex items-center justify-between service-related-card-footer-compact">
                        <span className={`font-semibold text-sm md:text-base ${
                          isDay ? 'text-amber-600' : 'text-blue-400'
                        }`}>
                          {relatedService.price}
                        </span>
                        <ArrowRight className={`w-3 h-3 md:w-4 md:h-4 ${
                          isDay ? 'text-slate-400' : 'text-slate-500'
                        }`} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={`py-12 md:py-16 service-cta-section-compact ${
          isDay ? 'bg-amber-50' : 'bg-slate-800'
        }`}>
          <div className="max-w-4xl mx-auto text-center px-4 md:px-6">
            <h2 className={`text-2xl md:text-3xl font-bold mb-4 md:mb-6 service-cta-title-compact ${
              isDay ? 'text-slate-800' : 'text-white'
            }`}>
              Ready to Size a Plant for Your Facility?
            </h2>
            <p className={`text-base md:text-lg mb-6 md:mb-8 service-cta-description-compact ${
              isDay ? 'text-slate-600' : 'text-slate-300'
            }`}>
              Share facility type, monthly electricity bill, roof area and city — we will judge fit and take it to survey and a bill-linked proposal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center service-cta-buttons-compact">
              <a href="tel:+918818880540" className={`px-6 py-3 md:px-8 md:py-4 rounded-xl font-semibold transition-all duration-300 text-sm md:text-base ${
                isDay
                  ? 'bg-amber-500 text-white hover:bg-amber-600'
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}>
                <span className="flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4 md:w-5 md:h-5" />
                  Call Now: +91 8818880540
                </span>
              </a>
              <a href={whatsappEnquiryUrl(service.title)} target="_blank" rel="noopener noreferrer" className="px-6 py-3 md:px-8 md:py-4 rounded-xl font-semibold bg-green-600 text-white hover:bg-green-700 transition-all duration-300 text-sm md:text-base">
                <span className="flex items-center justify-center gap-2">WhatsApp Enquiry</span>
              </a>
              <Link href="/contact" className={`px-6 py-3 md:px-8 md:py-4 rounded-xl font-semibold border-2 transition-all duration-300 text-sm md:text-base ${
                isDay
                  ? 'border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white'
                  : 'border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white'
              }`}>
                <span className="flex items-center justify-center gap-2">
                  <Mail className="w-4 h-4 md:w-5 md:h-5" />
                  Contact Page
                </span>
              </Link>
            </div>
            <p className="mt-6 text-sm flex flex-wrap justify-center gap-x-5 gap-y-1">
              <Link href="/products" className="underline font-semibold text-blue-600">Products</Link>
              <Link href="/projects" className="underline font-semibold text-blue-600">Projects</Link>
              <Link href="/contact" className="underline font-semibold text-blue-600">Contact</Link>
              <a href="https://www.autosyssolar.com" className="underline font-semibold text-blue-600">Home solar: Autosys Indore</a>
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
