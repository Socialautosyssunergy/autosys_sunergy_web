'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeClasses, getThemeHover, TRANSITION_CLASSES } from '@/utils/themeUtils';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { 
  Search,
  Star,
  ArrowRight,
  TrendingUp,
  Award,
  Clock,
  Users,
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
  Filter,
  SortAsc,
  Package,
  ShoppingCart,
  Eye,
  Heart,
  Share2,
  Truck,
  BadgeCheck,
  ThumbsUp
} from 'lucide-react';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import Link from 'next/link';
import {
  productCategories,
  sortProducts
} from '@/data/products';
import { getProductsWithFallback } from '@/lib/sanityCatalog';
import { Product, ProductCategory } from '@/data/products/types';

const ProductsPage = () => {
  const { theme, isDay } = useTheme();
  const themeClasses = getThemeClasses(theme);
  const hoverClasses = getThemeHover(theme);

  // Dealer / bulk rate-and-stock enquiry on WhatsApp (prefilled).
  const whatsappHref = (productTitle?: string) =>
    `https://wa.me/918818880540?text=${encodeURIComponent(
      `Hello Autosys Sunergy, I want a bulk/dealer rate and stock quote.\nProduct: ${productTitle ?? 'Novasys / Avaada panels, Microtek inverters, GI structure'}\nQuantity: \nCity: \nI am a: Dealer / Installer / EPC company`
    )}`;

  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showQuickView, setShowQuickView] = useState(false);
  const [expandedSpecs, setExpandedSpecs] = useState<{ [key: string]: boolean }>({});
  const [isScrolled, setIsScrolled] = useState(false);

  // Async data state
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [stats, setStats] = useState({ totalProducts: 0, categories: 0, brands: 0, avgRating: 0 });
  const [loading, setLoading] = useState(true);

  // Load data on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // Published Sanity products win; empty/error falls back to the
        // static catalogue. Categories/brands/stats derive from whichever
        // list is shown, so filters always match the products on page.
        const { products: allProductsData } = await getProductsWithFallback();

        const categoriesData = productCategories
          .map((category) => {
            const inCategory = allProductsData.filter(
              (product) => product.category === category.id
            );
            return {
              ...category,
              mainProducts: inCategory.slice(0, 3),
              totalProducts: inCategory.length,
            };
          })
          .filter((category) => category.totalProducts > 0);
        const brandsData = Array.from(
          new Set(allProductsData.map((product) => product.brand).filter(Boolean))
        ).sort();

        setCategories(categoriesData as ProductCategory[]);
        setProducts(allProductsData as Product[]);
        setBrands(brandsData);
        setStats({
          totalProducts: allProductsData.length,
          categories: categoriesData.length,
          brands: brandsData.length,
          avgRating: 0,
        });
      } catch (error) {
        console.error('Error loading product data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Handle scroll for header
  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
      easing: 'ease-out-cubic'
    });
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Get filtered and sorted products
  const filteredProducts = useMemo(() => {
    let filteredList = [...products];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filteredList = filteredList.filter((product: Product) =>
        product.title?.toLowerCase().includes(query) ||
        product.shortDesc?.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query) ||
        product.brand?.toLowerCase().includes(query) ||
        product.features?.some((feature: string) => feature.toLowerCase().includes(query)) ||
        product.applications?.some((app: string) => app.toLowerCase().includes(query))
      );
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      filteredList = filteredList.filter((product: Product) => product.category === selectedCategory);
    }

    // Apply brand filter
    if (selectedBrand !== 'all') {
      filteredList = filteredList.filter((product: Product) => product.brand === selectedBrand);
    }

    // Apply sorting
    return sortProducts(filteredList, sortBy);
  }, [products, searchQuery, selectedCategory, selectedBrand, sortBy]);

  // Helper to shorten long warranty strings for compact display (kept consistent with detail page)
  const shortenWarranty = (w?: string) => {
    if (!w) return 'N/A';
    const t = w.trim();
    if (!t) return 'N/A';
    const tokens = t.split(/\s+/);
    if (/\d/.test(tokens[0]) || tokens[0].includes('-')) return tokens[0];
    return tokens.slice(0, 2).join(' ');
  };

  const ProductCard = ({ product }: { product: Product }) => {
    const IconComponent = product.icon;
    
    return (
      <div className={`group relative overflow-hidden rounded-xl transition-all duration-300 hover:scale-105 ${
        isDay 
          ? 'bg-white/90 border border-blue-200 hover:shadow-lg' 
          : 'bg-white/10 border border-white/20 hover:shadow-xl hover:shadow-blue-500/20'
      } backdrop-blur-sm cursor-pointer h-full flex flex-col`}>
        {/* Image - Very Compact Mobile, Full Desktop */}
        <div className="relative w-full h-20 sm:h-48 md:h-56 lg:aspect-video overflow-hidden rounded-t-xl flex-shrink-0">
          <img 
            src={product.image} 
            alt={product.title}
            className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300"
          />
          <div className={`absolute inset-0 ${
            isDay 
              ? 'bg-gradient-to-t from-black/20 to-transparent' 
              : 'bg-gradient-to-t from-blue-500/20 to-transparent'
          }`}></div>
          {(product.imageIsDemo ?? true) && (
            <span className="absolute bottom-1 left-1 sm:bottom-2 sm:left-2 px-1.5 py-0.5 rounded bg-black/60 text-white text-[9px] sm:text-[10px] font-medium">Demo media</span>
          )}
          
          {/* Quick action buttons - Hidden on mobile, Desktop only */}
          <div className="hidden sm:flex absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-col space-y-2">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProduct(product);
                setShowQuickView(true);
              }}
              className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors"
            >
              <Eye className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors">
              <Heart className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors">
              <Share2 className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Content - Mobile: Only Title + Button, Desktop: Full Content */}
        <div className="p-2 sm:p-3 md:p-4 lg:p-6 flex flex-col flex-grow">
          {/* Mobile View: Compact Title + Button Only */}
          <div className="flex sm:hidden flex-col h-full">
            <h3 className={`font-bold text-xs leading-tight mb-2 ${
              isDay ? 'text-slate-800' : 'text-white'
            } line-clamp-1`}>
              {product.title}
            </h3>
            
            {/* Mobile Brand */}
            <p className={`text-xs mb-2 ${
              isDay ? 'text-blue-600' : 'text-blue-400'
            } font-medium`}>
              {product.brand}
            </p>
            
            <p className={`text-xs mb-2 ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>{product.price}</p>

            {/* Spacer to push button to bottom */}
            <div className="flex-grow"></div>

            <a
              href={product.dealerCtaLink || whatsappHref(product.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-1.5 mb-1.5 rounded-lg text-xs font-semibold text-center bg-green-600 text-white hover:bg-green-700 transition-all duration-300"
            >
              {product.dealerCtaText || 'WhatsApp Rate / Stock'}
            </a>
            <Link
              href={`/products/${product.id}`}
              className={`w-full py-1.5 rounded-lg text-xs font-semibold text-center transition-all duration-300 ${
                isDay 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
            >
              View Details
            </Link>
          </div>

          {/* Desktop View: Full Content (Hidden on Mobile) */}
          <div className="hidden sm:block flex-grow">
            <div className="flex items-center gap-2 mb-2">
              {IconComponent && <IconComponent className={`w-4 h-4 sm:w-5 sm:h-5 ${
                isDay ? 'text-blue-600' : 'text-blue-400'
              }`} />}
              <h3 className={`font-bold text-sm sm:text-base ${
                isDay ? 'text-slate-800' : 'text-white'
              } line-clamp-2`}>
                {product.title}
              </h3>
            </div>

            {/* Brand and Category - Desktop */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-blue-600 font-medium">{product.brand}{product.model ? ` · ${product.model}` : ''}</span>
              <span className="text-xs text-gray-500">{product.category.replace('-', ' ')}</span>
            </div>

            {/* Description - Desktop Only */}
            <p className={`text-xs sm:text-sm mb-3 line-clamp-2 ${
              isDay ? 'text-slate-600' : 'text-slate-300'
            }`}>
              {product.shortDesc}
            </p>

            {/* Key Specs - Desktop Only */}
            <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
              {product.capacity && (
                <div>
                  <span className="text-gray-500">Capacity:</span>
                  <span className={`ml-1 font-medium ${isDay ? 'text-slate-700' : 'text-slate-300'}`}>{product.capacity.split(' ')[0]}</span>
                </div>
              )}
              {product.efficiency && (
                <div>
                  <span className="text-gray-500">Power:</span>
                  <span className={`ml-1 font-medium ${isDay ? 'text-slate-700' : 'text-slate-300'}`}>{product.efficiency.split(' ')[0]}</span>
                </div>
              )}
              <div>
                <span className="text-gray-500">Supply:</span>
                <span className={`ml-1 font-medium ${isDay ? 'text-slate-700' : 'text-slate-300'}`}>Bulk / Dealer</span>
              </div>
              <div>
                <span className="text-gray-500">Rate:</span>
                <span className={`ml-1 font-medium ${isDay ? 'text-slate-700' : 'text-slate-300'}`}>{product.price === 'Price on request' ? 'On request' : product.price}</span>
              </div>
            </div>

            {/* Price / stock - confirmed on enquiry, nothing published */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-slate-500">{product.price}</span>
              <span className="text-xs text-slate-500">Stock: confirm on enquiry</span>
            </div>

            {/* Spacer to push buttons to bottom */}
            <div className="flex-grow"></div>

            {/* Action Buttons - Desktop Only */}
            <div className="flex flex-col gap-2 mt-auto">
              <a
                href={product.dealerCtaLink || whatsappHref(product.title)}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-2.5 sm:py-3 rounded-xl font-semibold text-center text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  isDay
                    ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 shadow-md hover:shadow-green-500/25'
                    : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-md hover:shadow-green-400/25'
                }`}>
                {product.dealerCtaText || 'WhatsApp Rate / Stock'}
              </a>
              <Link 
                href={`/products/${product.id}`}
                className={`w-full py-2.5 sm:py-3 rounded-xl font-semibold text-center text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  isDay 
                    ? 'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 hover:from-slate-200 hover:to-slate-300 border border-slate-300 hover:border-slate-400 shadow-md hover:shadow-slate-300/25' 
                    : 'bg-gradient-to-r from-slate-700 to-slate-800 text-slate-200 hover:from-slate-600 hover:to-slate-700 border border-slate-600 hover:border-slate-500 shadow-md hover:shadow-slate-500/25'
                }`}>
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ProductListItem = ({ product }: { product: Product }) => {
    const IconComponent = product.icon;
    
    return (
      <div className={`${themeClasses.card} rounded-xl p-6 ${TRANSITION_CLASSES.normal} ${hoverClasses.glow}`}>
        <div className="flex space-x-6">
          {/* Product Image */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover rounded-lg"
            />
            {(product.imageIsDemo ?? true) && (
              <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/60 text-white text-[10px] font-medium">Demo media</span>
            )}
          </div>

          {/* Product Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm text-blue-600 font-medium">{product.brand}{product.model ? ` · ${product.model}` : ''}</span>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-xs text-gray-500">{product.category.replace('-', ' ')}</span>
                </div>
                <h3 className={`text-lg font-semibold ${themeClasses.textPrimary} mb-2`}>
                  {product.title}
                </h3>
                <p className={`text-sm ${themeClasses.textSecondary} mb-3`}>
                  {product.shortDesc}
                </p>
              </div>
              <div className="flex flex-col gap-2 min-w-[140px]">
                <a
                  href={product.dealerCtaLink || whatsappHref(product.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold text-center transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                    'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 shadow-md hover:shadow-green-500/25'
                  }`}
                >
                  {product.dealerCtaText || 'WhatsApp Rate / Stock'}
                </a>
                <Link 
                  href={`/products/${product.id}`}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-center ${
                    'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 hover:from-slate-200 hover:to-slate-300 border border-slate-300 hover:border-slate-400 shadow-md hover:shadow-slate-300/25'
                  }`}
                >
                  View Details
                </Link>
              </div>
            </div>

            {/* Specifications Grid */}
            <div className="grid grid-cols-4 gap-4 mb-4">
              {product.capacity && (
                <div>
                  <span className="text-xs text-gray-500">Power</span>
                  <div className={`font-medium text-sm ${themeClasses.textPrimary}`}>{product.capacity.split(' ')[0]}</div>
                </div>
              )}
              {product.efficiency && (
                <div>
                  <span className="text-xs text-gray-500">Efficiency</span>
                  <div className={`font-medium text-sm ${themeClasses.textPrimary}`}>{product.efficiency.split(' ')[0]}</div>
                </div>
              )}
              <div>
                <span className="text-xs text-gray-500">Supply</span>
                <div className={`font-medium text-sm ${themeClasses.textPrimary}`}>Bulk / Dealer</div>
              </div>
              <div>
                <span className="text-xs text-gray-500">Rate</span>
                <div className={`font-medium text-sm ${themeClasses.textPrimary}`}>{product.price === 'Price on request' ? 'On request' : product.price}</div>
              </div>
            </div>

            {/* Features */}
            <div className="mb-4">
              <div className="flex flex-wrap gap-2">
                {product.features.slice(0, 4).map((feature, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                    {feature}
                  </span>
                ))}
                {product.features.length > 4 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                    +{product.features.length - 4} more
                  </span>
                )}
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500">{product.price}</span>
                <span className="text-xs text-gray-500">Stock: confirm on enquiry</span>
              </div>
              <div className="flex gap-2">
                <Link 
                  href={`/products/${product.id}`}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-center ${
                    'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 hover:from-slate-200 hover:to-slate-300 border border-slate-300 hover:border-slate-400 shadow-md hover:shadow-slate-300/25'
                  }`}
                >
                  View Details
                </Link>
                <a
                  href={product.dealerCtaLink || whatsappHref(product.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-4 py-2.5 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center ${
                    'bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-700 hover:from-emerald-200 hover:to-emerald-300 border border-emerald-300 hover:border-emerald-400 shadow-md hover:shadow-emerald-300/25'
                  }`}
                  title="WhatsApp rate and stock enquiry for this product"
                >
                  <ShoppingCart className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      isDay ? 'bg-gradient-to-br from-blue-50 to-blue-100' : 'bg-slate-900'
    }`}>
      <Header isScrolled={isScrolled} nonSticky={true} />
      
      {/* Hero Section - Ultra Compact Mobile */}
      <section className="pt-4 pb-6 sm:pt-8 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6 sm:mb-12" data-aos="fade-up">
            <div className={`inline-block px-3 py-1 sm:px-6 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-6 ${
              isDay 
                ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                : 'bg-blue-900/50 text-blue-300 border border-blue-400/30'
            }`} data-aos="zoom-in" data-aos-delay="100">
              AUTHORISED DISTRIBUTOR — TRADING &amp; DEALER SUPPLY, MADHYA PRADESH
            </div>
            
            <h1 className={`text-2xl sm:text-4xl md:text-6xl font-black mb-3 sm:mb-6 ${
              isDay ? 'text-slate-800' : 'text-white'
            }`} data-aos="fade-up" data-aos-delay="200">
              Bulk Solar Supply for
              <span className={`block bg-gradient-to-r ${
                isDay
                  ? 'from-blue-600 via-blue-500 to-blue-500'
                  : 'from-blue-400 to-cyan-400'
              } bg-clip-text text-transparent`}>
                Dealers &amp; Installers
              </span>
            </h1>
            
            <p className={`text-sm sm:text-xl max-w-3xl mx-auto ${
              isDay ? 'text-slate-600' : 'text-slate-300'
            }`} data-aos="fade-up" data-aos-delay="300">
              Autosys Sunergy is an authorised distributor for Novasys and Avaada solar panels and
              Microtek grid-tied inverters, plus GI structure — bulk supply for solar dealers,
              installers and EPC companies in Madhya Pradesh. The full catalogue and enquiry stay
              here on our site. Price on request: share the product, quantity and city, and rate
              and stock are confirmed on your enquiry.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5 sm:mt-8">
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-6 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors inline-flex items-center justify-center text-sm sm:text-base"
              >
                WhatsApp Rate / Stock — 88188 80540
              </a>
              <Link
                href="/contact"
                className={`px-6 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold border-2 transition-colors inline-flex items-center justify-center text-sm sm:text-base ${
                  isDay ? 'border-blue-600 text-blue-700 hover:bg-blue-600 hover:text-white' : 'border-blue-400 text-blue-300 hover:bg-blue-500 hover:text-white'
                }`}
              >
                Bulk / Dealer Enquiry
              </Link>
            </div>
            <p className={`text-xs sm:text-sm mt-4 ${isDay ? 'text-slate-500' : 'text-slate-400'}`}>
              This page is for trading / bulk supply only. Looking for a home or commercial rooftop
              installation instead? See our{' '}
              <Link href="/services" className="underline font-medium">Services</Link>{' '}
              or <Link href="/contact" className="underline font-medium">contact us</Link>.
            </p>
          </div>

          {/* Quick Stats - Compact Mobile */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-12" data-aos="fade-up" data-aos-delay="400">
            {[
              { label: 'Product Lines', value: `${stats.totalProducts}`, icon: Package },
              { label: 'Authorised Brands', value: `${stats.brands}`, icon: Award },
              { label: 'Categories', value: `${stats.categories}`, icon: Grid3X3 },
              { label: 'Pricing', value: 'On Request', icon: Star }
            ].map((stat, index) => (
              <div key={index} className={`text-center p-3 sm:p-6 rounded-xl sm:rounded-2xl backdrop-blur-sm border ${
                isDay 
                  ? 'bg-white/60 border-blue-200' 
                  : 'bg-white/10 border-white/20'
              }`} data-aos="zoom-in" data-aos-delay={`${500 + index * 100}`}>
                <stat.icon className={`w-5 h-5 sm:w-8 sm:h-8 mx-auto mb-1 sm:mb-3 ${
                  isDay ? 'text-blue-600' : 'text-blue-400'
                }`} />
                <div className={`text-lg sm:text-2xl font-bold ${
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

      {/* Product Categories - Ultra Compact Mobile Navigation */}
      <div className="sticky top-0 z-40 bg-blue-600 border-b border-blue-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex items-center h-8 sm:h-12">
            {/* Categories Scroll - Ultra Compact Mobile */}
            <div className="flex-1 overflow-x-auto scrollbar-hide">
              <div className="flex space-x-0.5 sm:space-x-1 min-w-max">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-2 py-1 sm:px-3 sm:py-1.5 rounded-sm sm:rounded-md font-medium whitespace-nowrap transition-all duration-200 ${
                    selectedCategory === 'all'
                      ? 'bg-white text-blue-600 shadow-md'
                      : 'text-white hover:bg-blue-500 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center space-x-0.5 sm:space-x-1.5">
                    <Package className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                    <span className="text-xs sm:text-sm">All</span>
                    <span className="text-xs bg-blue-800 text-white px-1 py-0.5 sm:px-1.5 rounded-full">
                      {products.length}
                    </span>
                  </div>
                </button>
                
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`px-2 py-1 sm:px-3 sm:py-1.5 rounded-sm sm:rounded-md font-medium whitespace-nowrap transition-all duration-200 ${
                        selectedCategory === category.id
                          ? 'bg-white text-blue-600 shadow-md'
                          : 'text-white hover:bg-blue-500 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center space-x-0.5 sm:space-x-1.5">
                        {IconComponent && <IconComponent className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />}
                        <span className="text-xs sm:text-sm">{category.label}</span>
                        <span className="text-xs bg-blue-800 text-white px-1 py-0.5 sm:px-1.5 rounded-full">
                          {category.totalProducts}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Search and Filters - Removed for Mobile, Hidden for Desktop */}
            <div className="hidden lg:flex items-center space-x-2 ml-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-blue-300 w-3.5 h-3.5" />
                <input
                  type="text"
                  placeholder="Search Novasys, Avaada, Microtek, GI..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-48 pl-8 pr-3 py-1.5 text-sm bg-blue-700 text-white placeholder-blue-300 border border-blue-500 rounded-md focus:ring-2 focus:ring-white focus:border-transparent"
                />
              </div>

              {/* Brand Filter */}
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="px-2.5 py-1.5 text-sm bg-blue-700 text-white border border-blue-500 rounded-md focus:ring-2 focus:ring-white"
              >
                <option value="all">All Brands</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-2.5 py-1.5 text-sm bg-blue-700 text-white border border-blue-500 rounded-md focus:ring-2 focus:ring-white"
              >
                <option value="featured">Featured</option>
                                <option value="name-asc">Name A-Z</option>
                <option value="name-desc">Name Z-A</option>
              </select>

              {/* View Mode */}
              <div className="flex bg-blue-700 rounded-md overflow-hidden border border-blue-500">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 transition-colors ${
                    viewMode === 'grid' 
                      ? 'bg-white text-blue-600' 
                      : 'text-white hover:bg-blue-500'
                  }`}
                >
                  <Grid3X3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 transition-colors ${
                    viewMode === 'list' 
                      ? 'bg-white text-blue-600' 
                      : 'text-white hover:bg-blue-500'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Mobile View Mode Toggle Only */}
            <div className="flex lg:hidden items-center ml-1">
              <div className="flex bg-blue-700 rounded-sm overflow-hidden border border-blue-500">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1 transition-colors ${
                    viewMode === 'grid' 
                      ? 'bg-white text-blue-600' 
                      : 'text-white hover:bg-blue-500'
                  }`}
                >
                  <Grid3X3 className="w-3 h-3" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1 transition-colors ${
                    viewMode === 'list' 
                      ? 'bg-white text-blue-600' 
                      : 'text-white hover:bg-blue-500'
                  }`}
                >
                  <List className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Brand filter — visible on mobile and desktop */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-2 pt-1">
            <span className="text-[11px] sm:text-xs font-semibold text-blue-100 whitespace-nowrap">Brand:</span>
            {['all', ...brands].map((brand) => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                  selectedBrand === brand
                    ? 'bg-white text-blue-700 shadow-md'
                    : 'bg-blue-700 text-blue-50 hover:bg-blue-500 border border-blue-500'
                }`}
              >
                {brand === 'all' ? 'All Brands' : brand}
                {brand !== 'all' && (
                  <span className="ml-1 opacity-80">
                    ({products.filter((p) => p.brand === brand).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Results Summary */}
          <div className="pb-2">
            {/* <p className="text-blue-100 text-sm">
              Showing {filteredProducts.length} of {allProducts.length} products
              {selectedCategory !== 'all' && (
                <span> in {productCategories.find(c => c.id === selectedCategory)?.label}</span>
              )}
              {searchQuery && (
                <span> for "{searchQuery}"</span>
              )}
            </p> */}
          </div>
        </div>
      </div>

      {/* Products Grid/List - Compact Mobile */}
      <section className="pb-20 pt-3 sm:pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className={`text-xl font-semibold ${themeClasses.textPrimary} mb-2`}>No products found</h3>
              <p className={`${themeClasses.textSecondary}`}>
                Try adjusting your search criteria or browse all categories
              </p>
            </div>
          ) : (
            <div className={
              viewMode === 'grid' 
                ? "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-6"
                : "space-y-2 sm:space-y-6"
            }>
              {filteredProducts.map((product) => (
                viewMode === 'grid' ? (
                  <ProductCard key={product.id} product={product} />
                ) : (
                  <ProductListItem key={product.id} product={product} />
                )
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Who this is for / how ordering works / FAQ */}
      <section className="py-8 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-10">
            <h2 className={`text-xl sm:text-3xl font-bold ${themeClasses.textPrimary} mb-2`}>Who This Supply Is For</h2>
            <p className={`text-sm sm:text-lg ${themeClasses.textSecondary}`}>
              Trading enquiries from businesses buying for resale or project execution in Madhya Pradesh.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-14">
            {[
              { title: 'Solar Dealers', text: 'Stock Novasys and Avaada panels, Microtek inverters and GI structure for your counter and project customers. Rate and stock are confirmed against your quantity and city.' },
              { title: 'Installers', text: 'Source panels, inverters and structure for your ongoing rooftop and ground-mount jobs without holding every line yourself. Share the requirement, get rate and stock confirmed.' },
              { title: 'EPC Companies', text: 'Bulk material supply for commercial and industrial projects. Share the bill of quantities and delivery city so availability can be checked before you commit.' },
            ].map((item) => (
              <div key={item.title} className={`${themeClasses.card} rounded-xl p-5 sm:p-6`}>
                <h3 className={`font-semibold text-base sm:text-lg ${themeClasses.textPrimary} mb-2`}>{item.title}</h3>
                <p className={`text-sm ${themeClasses.textSecondary}`}>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center mb-6 sm:mb-10">
            <h2 className={`text-xl sm:text-3xl font-bold ${themeClasses.textPrimary} mb-2`}>How Ordering Works</h2>
            <p className={`text-sm sm:text-lg ${themeClasses.textSecondary}`}>Price on request — no published rate list, every quote is against a real requirement.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-14">
            {[
              { step: '1. Send Your Enquiry', text: 'WhatsApp or use the contact form with the product, quantity, your city, and whether you are a dealer, installer or EPC company.' },
              { step: '2. Rate & Stock Confirmed', text: 'We confirm the current rate and stock position for that quantity and city on your enquiry — nothing is assumed from this page.' },
              { step: '3. Dispatch', text: 'Once the quote is accepted, dispatch is arranged as confirmed with you. Delivery terms for your city are confirmed on the enquiry itself.' },
            ].map((item) => (
              <div key={item.step} className={`${themeClasses.card} rounded-xl p-5 sm:p-6`}>
                <h3 className={`font-semibold text-base sm:text-lg ${themeClasses.textPrimary} mb-2`}>{item.step}</h3>
                <p className={`text-sm ${themeClasses.textSecondary}`}>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto">
            <h2 className={`text-xl sm:text-3xl font-bold text-center ${themeClasses.textPrimary} mb-6`}>Dealer Enquiry FAQs</h2>
            <div className="space-y-3">
              {[
                { q: 'How is bulk pricing decided?', a: 'Pricing is on request and depends on the product, quantity and delivery city. Share those three details on WhatsApp or the contact form and the current rate is confirmed on your enquiry.' },
                { q: 'Is stock available right now?', a: 'Stock position changes with orders, so it is not published here. Ask on WhatsApp with the product and quantity and availability is confirmed on your enquiry before you commit.' },
                { q: 'Which areas do you supply to?', a: 'This trading supply is aimed at dealers, installers and EPC companies in Madhya Pradesh. Delivery feasibility and terms for your specific city are confirmed on enquiry.' },
                { q: 'I need a rooftop system for my home or business, not bulk material. Where do I go?', a: 'This page is only for trading / bulk supply. For installation, see our Services page or contact us and the requirement will be routed correctly.' },
              ].map((item) => (
                <details key={item.q} className={`${themeClasses.card} rounded-xl p-4 sm:p-5`}>
                  <summary className={`font-semibold text-sm sm:text-base cursor-pointer ${themeClasses.textPrimary}`}>{item.q}</summary>
                  <p className={`text-sm mt-2 ${themeClasses.textSecondary}`}>{item.a}</p>
                </details>
              ))}
            </div>
            <p className={`text-sm text-center mt-6 ${themeClasses.textSecondary}`}>
              Also see our <Link href="/services" className="underline font-medium">Services</Link> for
              installation work, or send a <Link href="/contact" className="underline font-medium">bulk / dealer enquiry</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section - Compact Mobile */}
      <section className="py-8 sm:py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-3xl font-bold text-white mb-2 sm:mb-4">
            Need a Bulk Rate?
          </h2>
          <p className="text-sm sm:text-xl text-blue-100 mb-4 sm:mb-8">
            Send the product, quantity and city — rate and stock are confirmed on your enquiry.
            Call or WhatsApp +91 88188 80540.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-600 px-6 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center text-sm sm:text-base"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              WhatsApp Rate / Stock
            </a>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-6 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center text-sm sm:text-base"
            >
              Bulk / Dealer Enquiry
            </Link>
            <Link
              href="/services"
              className="border-2 border-white/60 text-white px-6 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center text-sm sm:text-base"
            >
              Installation Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductsPage;
