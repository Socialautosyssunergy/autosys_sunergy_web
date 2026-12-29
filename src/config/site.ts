// Single source of truth for Autosys Sunergy Pvt. Ltd. (commercial/industrial).
// Residential/home solar belongs to sister company Autosys Indore (autosyssolar.com).
export const SITE = {
  name: "Autosys Sunergy",
  legalName: "Autosys Sunergy Pvt. Ltd.",
  url: "https://www.autosyssunergy.com",
  phoneDisplay: "+91 88188 80540",
  phone: "+918818880540",
  whatsapp: "918818880540",
  address: "A-1/C, Pologround Road, Pologround Industrial Area, Indore, Madhya Pradesh 452015",
  postalCode: "452015",
  sisterCompany: {
    name: "Autosys Indore",
    url: "https://www.autosyssolar.com",
    line: "For home rooftop solar and PM Surya Ghar subsidy, visit our sister company Autosys Indore.",
  },
} as const;

export const whatsappLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
