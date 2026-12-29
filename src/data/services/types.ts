export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  userType: 'small-business' | 'company' | 'industrial';
  category: string;
  subcategory: string;
  features: string[];
  capacity: string;
  duration: string;
  warranty: string;
  savings: string;
  image: string;
  icon: React.ComponentType<{ className?: string }> | null;
  price: string;
  // Retained for API compatibility; never published (unverified).
  projects: number;
  rating: number;
  isPopular?: boolean;
  isFeatured?: boolean;
  benefits: string[];
  specifications: {
    [key: string]: string;
  };
  processSteps: string[];
  targetCustomers: string[];
  // Optional — set only when the service comes from Sanity (see
  // src/lib/sanityCatalog.ts). Static catalogue entries leave these unset.
  sanityCategory?: 'industrial' | 'commercial' | 'trading';
  processStepDetails?: { title: string; description?: string }[];
  faqs?: { question: string; answer: string }[];
  ctaText?: string;
  ctaLink?: string;
  videoUrl?: string;
  imageIsDemo?: boolean;
}

export interface UserType {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }> | null;
  description: string;
  features: string[];
  mainServices: string[];
}