import { mediaUrl } from '@/lib/media';
/**
 * Centralized Media Configuration for Autosys Sunergy Website
 * Media paths resolve via Cloudflare R2 (NEXT_PUBLIC_MEDIA_BASE_URL) with local /public fallback
 */

export const MEDIA_CONFIG = {
  // Main homepage videos
  hero: {
    // Approved AI hero video (8s loop, Autosys team on industrial rooftop)
    main: mediaUrl('videos/hero-sunergy-team.mp4'),
    fallback: '/videos/hero-sunergy-team.mp4',
    poster: '/videos/hero-sunergy-team-poster.jpg'
  },

  footer: {
    background: mediaUrl('videos/Footer_background_video.mp4'),
    fallback: '/videos/Footer_background_video.mp4'
  },

  // Product showcase videos
  products: {
    gi_structure: mediaUrl('videos/Gi_structure.mp4'),
    microtek_inverter: mediaUrl('videos/Microtek_solar_inverter_video.mp4'),
    novasys_panels: mediaUrl('videos/Novasys_panels_video.mp4'),
    solar_battery: '/videos/demo-project.mp4', // demo until real media in Sanity/R2
  },

  // Services showcase videos
  services: {
    residential: mediaUrl('videos/resedential_solar.mp4'),
    commercial: mediaUrl('videos/commercial_solar.mp4'),
    industrial: mediaUrl('videos/Industrial_solar.mp4'),
  },

  // AI Support Avatar
  ai: {
    avatar: '/Autosys_sunergy_AI_Support_Avatar.mp4'
  },

  // Logo and images
  images: {
    logo: '/Autosys_sunergy_logo_v2.jpg',
    microtek_logo: '/microtek_solar_inverter_logo.png',
    novasys_logo: '/novasys_logo.png',
    sample_solar: '/sample_solar_image.jpg',
    solar_product_sample: '/Solar_product_sample_image.jpg',
    solar_services_sample: '/Solar_services_sample_image.jpg',
    about_hero: '/about_hero_section_images/About_herosection_image1.png'
  }
};

// Utility functions for media management
export const getVideoUrl = (category: keyof typeof MEDIA_CONFIG, key: string, fallback?: string): string => {
  const categoryMedia = MEDIA_CONFIG[category] as Record<string, string>;
  return categoryMedia?.[key] || fallback || '';
};

export const getImageUrl = (key: keyof typeof MEDIA_CONFIG.images): string => {
  return MEDIA_CONFIG.images[key];
};

// Performance optimized video configuration
export const VIDEO_CONFIG = {
  // Preload settings
  preload: {
    hero: 'metadata', // Load hero video metadata first
    showcase: 'none', // Load showcase videos on demand
    background: 'none' // Load background videos on demand
  },

  // Quality settings for different video types
  quality: {
    hero: { width: 1920, height: 1080, bitrate: '2M' },
    showcase: { width: 1280, height: 720, bitrate: '1.5M' },
    background: { width: 1920, height: 1080, bitrate: '1M' }
  },

  // Optimization flags
  optimization: {
    lazyLoad: true,
    autoplay: false, // Respect user preferences
    muted: true, // Required for autoplay
    loop: true,
    controls: true,
    playsInline: true // Important for mobile
  }
};

export default MEDIA_CONFIG;
