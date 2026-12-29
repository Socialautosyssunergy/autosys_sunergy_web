import { Building2, Factory } from 'lucide-react';
import { Service, UserType } from './types';
import { smallBusinessServices } from './smallBusiness';
import { corporateServices } from './corporate';
import { industrialServices } from './industrial';

// User Types Configuration
// Autosys Sunergy serves industrial & commercial facilities only.
// Home rooftop solar / PM Surya Ghar subsidy enquiries belong to the
// sister company, Autosys Indore (autosyssolar.com).
export const userTypes: UserType[] = [
  {
    id: 'industrial',
    label: 'Industrial',
    icon: Factory,
    description: 'Solar EPC for factories, manufacturing plants and warehouses',
    features: ['Bill-based sizing', 'Net-metering support', 'Hybrid backup options', 'AMC / O&M'],
    mainServices: ['industrial-ongrid-rooftop', 'industrial-hybrid-installation', 'industrial-solar-maintenance']
  },
  {
    id: 'small-business',
    label: 'Commercial',
    icon: Building2,
    description: 'Solar EPC for warehouses, hospitals, schools and commercial buildings',
    features: ['Bill-based sizing', 'Net-metering support', 'Critical-load backup', 'AMC / O&M'],
    mainServices: ['business-ongrid-rooftop', 'business-hybrid-installation', 'business-solar-maintenance']
  },
  {
    id: 'company',
    label: 'Corporate & Institutions',
    icon: Building2,
    description: 'Solar EPC for corporate campuses, hospitals, schools and institutions',
    features: ['Bill-based sizing', 'Net-metering support', 'Critical-load backup', 'AMC / O&M'],
    mainServices: ['corporate-ongrid-rooftop', 'corporate-hybrid-installation', 'corporate-solar-maintenance']
  }
];

// Consolidated Services Data
export const allServices: Service[] = [
  ...industrialServices,
  ...smallBusinessServices,
  ...corporateServices
];

// Helper Functions
export const getServicesByUserType = (userType: string): Service[] => {
  return allServices.filter(service => service.userType === userType);
};

export const getServiceById = (id: string): Service | undefined => {
  return allServices.find(service => service.id === id);
};

export const getUserTypeById = (id: string): UserType | undefined => {
  return userTypes.find(userType => userType.id === id);
};

export const getPopularServices = (userType?: string): Service[] => {
  const services = userType ? getServicesByUserType(userType) : allServices;
  return services.filter(service => service.isPopular).slice(0, 6);
};

export const getFeaturedServices = (userType?: string): Service[] => {
  const services = userType ? getServicesByUserType(userType) : allServices;
  return services.filter(service => service.isFeatured).slice(0, 4);
};

export const searchServices = (searchTerm: string, userType?: string): Service[] => {
  const services = userType ? getServicesByUserType(userType) : allServices;
  
  if (!searchTerm.trim()) return services;
  
  const term = searchTerm.toLowerCase();
  return services.filter(service => 
    service.title.toLowerCase().includes(term) ||
    service.shortDesc.toLowerCase().includes(term) ||
    service.description.toLowerCase().includes(term) ||
    service.category.toLowerCase().includes(term) ||
    service.subcategory.toLowerCase().includes(term) ||
    service.features.some(feature => feature.toLowerCase().includes(term)) ||
    service.benefits.some(benefit => benefit.toLowerCase().includes(term))
  );
};

export const sortServices = (services: Service[], sortBy: string): Service[] => {
  const sortedServices = [...services];
  if (sortBy === 'alphabetical') {
    return sortedServices.sort((a, b) => a.title.localeCompare(b.title));
  }
  // Recommended: original catalogue order (on-grid, off-grid, hybrid,
  // upgrade, AMC/O&M, cleaning).
  return sortedServices;
};

// Service Categories for filtering
export const serviceCategories = [
  'Solar Installation',
  'Energy Storage',
  'Solar Products',
  'Solar Thermal',
  'Services'
];

export const getServicesByCategory = (category: string, userType?: string): Service[] => {
  const services = userType ? getServicesByUserType(userType) : allServices;
  return services.filter(service => service.category === category);
};

// Statistics — only counts derived from the published catalogue itself.
export const getServiceStats = () => {
  return {
    totalServices: allServices.length,
    userTypes: userTypes.length,
    servicesByUserType: userTypes.map(userType => ({
      userType: userType.label,
      count: getServicesByUserType(userType.id).length
    }))
  };
};

export default allServices;
