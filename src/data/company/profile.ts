export const companyProfile = {
  name: "Autosys Sunergy",
  tagline: "Industrial & Commercial Solar EPC",
  founded: "2007",
  location: "Indore, Madhya Pradesh, India",
  address: "A-1/C, Pologround Road, Pologround Industrial Area, Indore, Madhya Pradesh 452015",
  
  contact: {
    phone: "+91 8818880540",
    email: "social@autosyssunergy.com",
    website: "www.autosyssunergy.com",
    alternateWebsite: "autosyssolar.com"
  },
  
  social: {
    instagram: "autosys_indore",
    facebook: "https://www.facebook.com/autosysindore",
    linkedin: "https://www.linkedin.com/company/autosysindore/"
  },
  
  partnerships: [
    "Authorized Distributor of Novasys Greenergy Panels",
    "Authorized Distributor of Microtek Solar Inverters",
    "Authorized Distributor of Avaada Solar Modules"
  ],
  
  // Focus labels, not invented counts — verified numbers only when client confirms.
  statistics: {
    customersServed: "B2B",
    yearsOfExperience: "EPC",
    totalCapacityInstalled: "O&M",
    awardsReceived: "MP"
  },
  
  uniqueFeatures: [
    {
      title: "3 Purlin Solar Mounting Structure",
      description: "Advanced mounting system for enhanced stability and efficiency",
      icon: "🏗️"
    },
    {
      title: "Net-Metering Liaison",
      description: "DISCOM application and meter process support in Madhya Pradesh",
      icon: "🛡️"
    },
    {
      title: "Panel & Inverter Distribution",
      description: "Supply for projects and dealer partners across Madhya Pradesh",
      icon: "💳"
    },
    {
      title: "Anti-Wind Clamping",
      description: "Weather-resistant installations built to last",
      icon: "🌪️"
    },
    {
      title: "Thermal Image Scanning",
      description: "Advanced diagnostics for optimal performance monitoring",
      icon: "🔬"
    },
    {
      title: "O&M / AMC Support",
      description: "Cleaning, monitoring and maintenance after commissioning",
      icon: "🥇"
    }
  ],
  
  services: [
    {
      category: "Solar Energy Solutions",
      items: [
        "On-Grid Solar Systems with net metering",
        "Off-Grid Solar Systems for remote locations",
        "Hybrid Solar Systems (Solar + Battery + Grid)",
        "Solar Pumps for agricultural and industrial use",
        "Solar Street Lighting",
        "EV Solar Charging Stations"
      ]
    },
    {
      category: "EPC & Turnkey Services",
      items: [
        "Site survey and feasibility analysis",
        "Shadow and power yield analysis",
        "Custom system design using advanced software",
        "Supply of Tier-1 solar panels and inverters",
        "Civil and electrical work",
        "Solar mounting structure setup",
        "Grid synchronization and performance testing"
      ]
    },
    {
      category: "Maintenance & Support",
      items: [
        "Annual Maintenance Contracts (AMC)",
        "Comprehensive O&M services for large-scale plants",
        "Fault detection and troubleshooting",
        "System repair and part replacement",
        "Performance monitoring and reporting",
        "Preventive maintenance schedules"
      ]
    }
  ],
  
  awards: [] as Array<{year:string;title:string;description:string;category:string}>,
  
  
  
  vision: "To be a trusted industrial and commercial solar partner for businesses and institutions in Madhya Pradesh.",
  
  mission: "Design, install and maintain solar plants for factories, warehouses, hospitals, schools and commercial buildings — sized from the customer's actual electricity bill.",
  
  coreValues: [
    "Excellence in every installation",
    "Customer-first approach",
    "Innovation and technology leadership",
    "Sustainable and environmentally responsible practices",
    "Transparency and integrity in all dealings",
    "Continuous learning and improvement"
  ]
};

export default companyProfile;
