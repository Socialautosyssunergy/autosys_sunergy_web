import { Building2, Zap, Shield, Wrench, Settings, Droplets } from 'lucide-react';
import { Service } from './types';

// Corporate & Institutional solar EPC services. No project counts, ratings, savings
// percentages or prices are published here: every estimate is worked
// out from the facility's bill, load and site survey in the proposal.
export const corporateServices: Service[] = [
  {
    id: 'corporate-ongrid-rooftop',
    title: 'Corporate & Institutional On-Grid Rooftop Solar EPC',
    shortDesc: 'Grid-connected rooftop solar sized to your daytime load and electricity bill',
    description: 'For corporate campuses, hospitals, schools and institutional buildings with daytime consumption: solar generation is used on site first, reducing the units drawn from the grid, with surplus exported through net metering where approved. Plant size is worked out from your bill, load pattern and usable roof — not from a standard package — and the proposal shows the estimated generation and bill impact before you decide.',
    userType: 'company',
    category: 'Solar EPC',
    subcategory: 'On-Grid Rooftop Solar EPC',
    features: [
      'Bill & load-based sizing',
      'Net-metering support',
      'Daytime self-consumption first',
      'Generation monitoring',
    ],
    capacity: 'Sized to load, bill & roof/land',
    duration: 'Timeline confirmed in proposal',
    warranty: 'OEM terms stated in proposal',
    savings: 'Estimated from your bill in proposal',
    image: 'https://cdn.sanity.io/images/qwykrhsh/production/f532c19402609e6e4dd6d34c601912103849c760-1600x900.webp', // Generic AI imagery (approved grade), not a client site
    imageIsDemo: false,
    icon: Building2,
    price: 'Quote after survey & bill review',
    projects: 0, // Not published — no unverified counts
    rating: 0, // Not published — no unverified ratings
    benefits: [
      'Lower grid units purchased during solar hours',
      'Proposal estimate tied to your actual tariff and bill',
      'No battery cost where backup is not required',
      'AMC / O&M available after commissioning',
    ],
    specifications: {
      'Best for': 'Daytime load with usable roof/land',
      'Grid connection': 'Net metering, subject to DISCOM approval',
      'Monitoring': 'Generation monitoring as specified in proposal',
      'Estimate basis': 'Your bill, tariff, load pattern and site survey',
    },
    processSteps: [
      'Survey — site, roof/land, load and electricity-bill review',
      'Design — plant sizing, layout and bill-linked proposal',
      'Installation — structure, modules, inverter and safety systems',
      'Net Metering — DISCOM application, meter and grid synchronisation support',
      'AMC / O&M — monitoring, cleaning, preventive maintenance and reporting',
    ],
    targetCustomers: [
      'Corporate campuses',
      'Hospitals',
      'Schools & institutions',
      'Commercial buildings',
    ],
  },
  {
    id: 'corporate-offgrid-installation',
    title: 'Corporate & Institutional Off-Grid Solar with Battery Storage',
    shortDesc: 'Solar plus storage for sites where grid supply is unavailable or unreliable',
    description: 'For corporate campuses, hospitals, schools and institutional buildings at locations where grid supply cannot be depended on. Solar and battery storage are sized around your critical loads and the backup duration you actually need, so you are not paying for storage you will not use. Load priorities are agreed in the design stage.',
    userType: 'company',
    category: 'Solar EPC',
    subcategory: 'Off-Grid Solar with Battery Storage',
    features: [
      'Critical-load design',
      'Battery storage sized to need',
      'Load prioritisation',
      'Monitoring & AMC / O&M options',
    ],
    capacity: 'Sized to load, bill & roof/land',
    duration: 'Timeline confirmed in proposal',
    warranty: 'OEM terms stated in proposal',
    savings: 'Estimated from your bill in proposal',
    image: 'https://cdn.sanity.io/images/qwykrhsh/production/36b46901147559c6c645d41dc2a4b6850cfbb64e-1600x900.webp', // Generic AI imagery (approved grade), not a client site
    imageIsDemo: false,
    icon: Shield,
    price: 'Quote after survey & bill review',
    projects: 0, // Not published — no unverified counts
    rating: 0, // Not published — no unverified ratings
    benefits: [
      'Power for agreed critical loads during grid absence',
      'Storage sized from load and backup requirement',
      'Clear critical vs non-critical load separation',
      'Expansion path discussed at design stage',
    ],
    specifications: {
      'Best for': 'Unreliable or unavailable grid supply',
      'Storage': 'Sized to critical load and backup need',
      'Design input': 'Load list, running hours and site survey',
      'Estimate basis': 'Your load profile and bill/fuel spend',
    },
    processSteps: [
      'Survey — site, roof/land, load and electricity-bill review',
      'Design — plant sizing, layout and bill-linked proposal',
      'Installation — structure, modules, inverter and safety systems',
      'Net Metering — DISCOM application, meter and grid synchronisation support',
      'AMC / O&M — monitoring, cleaning, preventive maintenance and reporting',
    ],
    targetCustomers: [
      'Corporate campuses',
      'Hospitals',
      'Schools & institutions',
      'Commercial buildings',
    ],
  },
  {
    id: 'corporate-hybrid-installation',
    title: 'Corporate & Institutional Hybrid Solar — Grid, Solar & Battery',
    shortDesc: 'Net-metering benefits in normal operation, battery backup for critical loads in a power cut',
    description: 'For corporate campuses, hospitals, schools and institutional buildings where a power cut stops work: the plant runs grid-connected for bill reduction and keeps agreed critical loads running on battery when grid supply fails. Battery size follows your critical load and required backup duration, explained in the proposal.',
    userType: 'company',
    category: 'Solar EPC',
    subcategory: 'Hybrid Solar — Grid, Solar & Battery',
    features: [
      'Grid + solar + battery',
      'Critical-load backup',
      'Net-metering support',
      'Smart load prioritisation',
    ],
    capacity: 'Sized to load, bill & roof/land',
    duration: 'Timeline confirmed in proposal',
    warranty: 'OEM terms stated in proposal',
    savings: 'Estimated from your bill in proposal',
    image: 'https://cdn.sanity.io/images/qwykrhsh/production/6b54eb5ecbb4648a6a1c37b05afeb6865d273b98-1600x900.webp', // Generic AI imagery (approved grade), not a client site
    imageIsDemo: false,
    icon: Zap,
    price: 'Quote after survey & bill review',
    projects: 0, // Not published — no unverified counts
    rating: 0, // Not published — no unverified ratings
    benefits: [
      'Bill reduction in normal grid operation',
      'Continuity for agreed critical loads during outages',
      'Battery cost tied to a defined backup need',
      'One EPC partner for design, installation and AMC / O&M',
    ],
    specifications: {
      'Best for': 'Facilities where outages disrupt operations',
      'Backup scope': 'Agreed critical loads only, defined in design',
      'Grid connection': 'Net metering, subject to DISCOM approval',
      'Estimate basis': 'Your bill, tariff, load pattern and site survey',
    },
    processSteps: [
      'Survey — site, roof/land, load and electricity-bill review',
      'Design — plant sizing, layout and bill-linked proposal',
      'Installation — structure, modules, inverter and safety systems',
      'Net Metering — DISCOM application, meter and grid synchronisation support',
      'AMC / O&M — monitoring, cleaning, preventive maintenance and reporting',
    ],
    targetCustomers: [
      'Corporate campuses',
      'Hospitals',
      'Schools & institutions',
      'Commercial buildings',
    ],
  },
  {
    id: 'corporate-solar-upgrade',
    title: 'Corporate & Institutional Solar Plant Upgrade & Expansion',
    shortDesc: 'Expand capacity, replace ageing components or add storage to an existing plant',
    description: 'For corporate campuses, hospitals, schools and institutional buildings with an existing solar plant that no longer matches load or performance expectations. We start with a plant and bill review, then propose only the upgrade that the numbers support — added capacity, inverter/component replacement, monitoring or battery addition.',
    userType: 'company',
    category: 'Solar Services',
    subcategory: 'Solar Plant Upgrade & Expansion',
    features: [
      'Existing-plant review first',
      'Capacity expansion',
      'Component replacement',
      'Battery / monitoring addition',
    ],
    capacity: 'Sized to load, bill & roof/land',
    duration: 'Timeline confirmed in proposal',
    warranty: 'OEM terms stated in proposal',
    savings: 'Estimated from your bill in proposal',
    image: 'https://cdn.sanity.io/images/qwykrhsh/production/ae208de5f06bc29f4428fdbe978672d4ee8ca13c-1600x900.webp', // Generic AI imagery (approved grade), not a client site
    imageIsDemo: false,
    icon: Settings,
    price: 'Quote after survey & bill review',
    projects: 0, // Not published — no unverified counts
    rating: 0, // Not published — no unverified ratings
    benefits: [
      'Decisions based on current generation and bill data',
      'Reuse of serviceable existing infrastructure where suitable',
      'Upgrade scope and cost itemised in the proposal',
      'AMC / O&M can be aligned after the upgrade',
    ],
    specifications: {
      'Best for': 'Existing plants with changed load or output',
      'First step': 'Plant, generation and bill review',
      'Scope': 'Only upgrades justified in the proposal',
      'Estimate basis': 'Current generation, bill and site condition',
    },
    processSteps: [
      'Survey — site, roof/land, load and electricity-bill review',
      'Design — plant sizing, layout and bill-linked proposal',
      'Installation — structure, modules, inverter and safety systems',
      'Net Metering — DISCOM application, meter and grid synchronisation support',
      'AMC / O&M — monitoring, cleaning, preventive maintenance and reporting',
    ],
    targetCustomers: [
      'Corporate campuses',
      'Hospitals',
      'Schools & institutions',
      'Commercial buildings',
    ],
  },
  {
    id: 'corporate-solar-maintenance',
    title: 'Corporate & Institutional Solar AMC / O&M Services',
    shortDesc: 'Preventive maintenance, monitoring and reporting to protect plant generation',
    description: 'For corporate campuses, hospitals, schools and institutional buildings that need their solar plant looked after under a defined AMC / O&M scope: scheduled inspection and cleaning, electrical checks, generation monitoring, fault reporting and corrective action as agreed. Scope, visit frequency and response terms are written into the AMC, not assumed.',
    userType: 'company',
    category: 'Solar Services',
    subcategory: 'Solar AMC / O&M Services',
    features: [
      'Scheduled preventive maintenance',
      'Generation monitoring',
      'Fault reporting',
      'Performance reporting',
    ],
    capacity: 'Sized to load, bill & roof/land',
    duration: 'Timeline confirmed in proposal',
    warranty: 'OEM terms stated in proposal',
    savings: 'Estimated from your bill in proposal',
    image: 'https://cdn.sanity.io/images/qwykrhsh/production/4ff5cf36e8f6e2f48fb65d6f9ed99ff5ef4d7590-1600x900.webp', // Generic AI imagery (approved grade), not a client site
    imageIsDemo: false,
    icon: Wrench,
    price: 'Quote after survey & bill review',
    projects: 0, // Not published — no unverified counts
    rating: 0, // Not published — no unverified ratings
    benefits: [
      'Generation losses from soiling and faults caught earlier',
      'Defined scope, frequency and reporting in writing',
      'Single point of contact for plant upkeep',
      'Supports warranty and compliance documentation',
    ],
    specifications: {
      'Best for': 'Operating industrial & commercial plants',
      'Scope': 'Defined in the AMC agreement',
      'Reporting': 'Generation and maintenance reports as agreed',
      'Estimate basis': 'Plant size, condition and site access',
    },
    processSteps: [
      'Survey — site, roof/land, load and electricity-bill review',
      'Design — plant sizing, layout and bill-linked proposal',
      'Installation — structure, modules, inverter and safety systems',
      'Net Metering — DISCOM application, meter and grid synchronisation support',
      'AMC / O&M — monitoring, cleaning, preventive maintenance and reporting',
    ],
    targetCustomers: [
      'Corporate campuses',
      'Hospitals',
      'Schools & institutions',
      'Commercial buildings',
    ],
  },
  {
    id: 'corporate-solar-cleaning',
    title: 'Corporate & Institutional Solar Panel Cleaning Services',
    shortDesc: 'Scheduled cleaning for plants where dust and soiling cut generation',
    description: 'For corporate campuses, hospitals, schools and institutional buildings in dusty industrial environments: soiled modules generate less, so cleaning frequency should follow site conditions and generation data rather than a fixed promise. We agree method, safety process and schedule around your operations.',
    userType: 'company',
    category: 'Solar Services',
    subcategory: 'Solar Panel Cleaning Services',
    features: [
      'Site-condition-based schedule',
      'Safety-led cleaning process',
      'Generation before/after review',
      'Can be bundled into AMC / O&M',
    ],
    capacity: 'Sized to load, bill & roof/land',
    duration: 'Timeline confirmed in proposal',
    warranty: 'OEM terms stated in proposal',
    savings: 'Estimated from your bill in proposal',
    image: 'https://cdn.sanity.io/images/qwykrhsh/production/3dd0bca1640d4680c6c00448607715f899b7ab3c-1600x900.webp', // Generic AI imagery (approved grade), not a client site
    imageIsDemo: false,
    icon: Droplets,
    price: 'Quote after survey & bill review',
    projects: 0, // Not published — no unverified counts
    rating: 0, // Not published — no unverified ratings
    benefits: [
      'Addresses soiling-related generation loss',
      'Schedule planned around facility operations',
      'Method and safety process agreed in advance',
      'Option to combine with AMC / O&M visits',
    ],
    specifications: {
      'Best for': 'Dusty sites and large rooftop/ground plants',
      'Frequency': 'Agreed from site conditions and generation data',
      'Safety': 'Method and access plan agreed before work',
      'Estimate basis': 'Plant size, layout and access',
    },
    processSteps: [
      'Survey — site, roof/land, load and electricity-bill review',
      'Design — plant sizing, layout and bill-linked proposal',
      'Installation — structure, modules, inverter and safety systems',
      'Net Metering — DISCOM application, meter and grid synchronisation support',
      'AMC / O&M — monitoring, cleaning, preventive maintenance and reporting',
    ],
    targetCustomers: [
      'Corporate campuses',
      'Hospitals',
      'Schools & institutions',
      'Commercial buildings',
    ],
  },
];
