// Autosys Sunergy assistant engine — 100% rule/knowledge based, zero cost.
// No paid API, no network calls: intent matching runs in the browser.
// Scope: industrial/commercial solar EPC + trading/dealer supply.
// Home/residential solar -> sister company Autosys Indore (autosyssolar.com).
// Honesty rule: no invented prices, savings, warranties or counts.
// Price is always "on request / after survey".
import { SITE, whatsappLink } from "@/config/site";

export interface AssistantAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface AssistantReply {
  text: string;
  quickReplies?: string[];
  actions?: AssistantAction[];
}

export interface LeadData {
  name?: string;
  facility?: string;
  bill?: string;
  roof?: string;
  city?: string;
  phone?: string;
}

type LeadStep = "name" | "facility" | "bill" | "roof" | "city" | "phone";

const LEAD_STEPS: LeadStep[] = ["name", "facility", "bill", "roof", "city", "phone"];

const LEAD_PROMPTS: Record<LeadStep, AssistantReply> = {
  name: {
    text: "Bilkul, main aapki enquiry ready kar deta hoon. Pehle aapka naam bataiye.",
    quickReplies: ["Cancel"],
  },
  facility: {
    text: "Aapki facility kis type ki hai?",
    quickReplies: ["Factory", "Warehouse", "Hospital", "School / College", "Commercial building", "Dealer / Installer", "Cancel"],
  },
  bill: {
    text: "Monthly electricity bill approx kitna aata hai? (jaise ₹80,000 — exact na ho to andaaz chalega, ya Skip likhiye)",
    quickReplies: ["Skip", "Cancel"],
  },
  roof: {
    text: "Roof / ground area approx kitna hai solar ke liye? (jaise 10,000 sq ft, ya Skip)",
    quickReplies: ["Skip", "Cancel"],
  },
  city: {
    text: "Plant kis city mein lagna hai?",
    quickReplies: ["Indore", "Bhopal", "Cancel"],
  },
  phone: {
    text: "Last step — aapka mobile number (10 digit), taaki team aapko proposal ke liye contact kar sake.",
    quickReplies: ["Cancel"],
  },
};

export const MAIN_QUICK_REPLIES = [
  "Industrial solar enquiry",
  "Dealer / bulk supply",
  "Price kaise decide hota hai?",
  "Net metering",
  "AMC / maintenance",
  "Home solar",
  "Contact",
];

const SISTER =
  "Home rooftop solar aur PM Surya Ghar subsidy ka kaam hamari sister company Autosys Indore karti hai. Autosys Sunergy factories, warehouses, hospitals, schools aur businesses ke liye hai.";

const WA_ACTION: AssistantAction = {
  label: `WhatsApp ${SITE.phoneDisplay}`,
  href: whatsappLink("Hello Autosys Sunergy, I want an industrial/commercial solar enquiry."),
  external: true,
};
const CONTACT_ACTION: AssistantAction = { label: "Enquiry form", href: "/contact" };
const SISTER_ACTION: AssistantAction = { label: "Autosys Indore (home solar)", href: SITE.sisterCompany.url, external: true };
const SERVICES_ACTION: AssistantAction = { label: "Services dekhein", href: "/services" };
const PRODUCTS_ACTION: AssistantAction = { label: "Products dekhein", href: "/products" };

interface Intent {
  id: string;
  keywords: string[];
  reply: () => AssistantReply;
}

// Keyword matching covers English, Hinglish (Roman Hindi) and Devanagari.
const INTENTS: Intent[] = [
  {
    id: "lead",
    keywords: [
      "enquiry", "inquiry", "quote chahiye", "quotation", "proposal chahiye", "plant lagwana", "solar lagwana",
      "survey", "site visit", "callback", "call back", "baat karni", "industrial solar enquiry",
      "पूछताछ", "कोटेशन", "सोलर लगवाना", "सर्वे",
    ],
    reply: () => ({ text: "", quickReplies: [] }), // handled by lead flow
  },
  {
    id: "residential",
    keywords: [
      "home", "house", "residential", "ghar", "flat", "society", "pm surya", "surya ghar", "subsidy", "3kw", "3 kw",
      "घर", "सब्सिडी", "आवासीय", "छत पर सोलर",
    ],
    reply: () => ({ text: SISTER, actions: [SISTER_ACTION, WA_ACTION], quickReplies: MAIN_QUICK_REPLIES }),
  },
  {
    id: "dealer",
    keywords: [
      "dealer", "distributor", "bulk", "wholesale", "trading", "trade", "supply", "vendor", "installer",
      "rate list", "stock", "moq", "डीलर", "थोक", "सप्लाई",
    ],
    reply: () => ({
      text: "Hum authorised distributor ke roop mein dealers aur installers ko Novasys aur Avaada solar panels, Microtek grid-tied inverters aur GI mounting structure supply karte hain. Catalogue aur enquiry isi website par hai. Rate aur stock quantity aur city par depend karta hai — price on request hai. Aap product, quantity aur city bataiye, ya seedha WhatsApp par rate/stock poochiye.",
      actions: [
        {
          label: "WhatsApp par rate/stock poochiye",
          href: whatsappLink("Hello Autosys Sunergy, I want dealer/bulk supply rates.\nProduct: \nQuantity: \nCity: \nI am a dealer/installer/EPC: "),
          external: true,
        },
        PRODUCTS_ACTION,
      ],
      quickReplies: ["Industrial solar enquiry", "Products", "Contact"],
    }),
  },
  {
    id: "products",
    keywords: [
      "product", "panel", "novasys", "avaada", "microtek", "inverter", "gi structure", "mounting structure", "battery",
      "प्रोडक्ट", "पैनल", "इन्वर्टर",
    ],
    reply: () => ({
      text: "Hamari authorised distributor range hai: Novasys aur Avaada solar panels, Microtek grid-tied inverters aur GI mounting structure. Har product ki price on request hai kyunki rate quantity ke hisaab se banta hai. Products page par details dekhein, ya WhatsApp par product + quantity + city bhejein.",
      actions: [PRODUCTS_ACTION, WA_ACTION],
      quickReplies: ["Dealer / bulk supply", "Industrial solar enquiry", "Contact"],
    }),
  },
  {
    id: "price",
    keywords: [
      "price", "cost", "rate", "kitna lagega", "kitne ka", "kharcha", "budget", "pricing", "charge",
      "कीमत", "दाम", "कितना लगेगा", "खर्चा", "रेट",
    ],
    reply: () => ({
      text: "Plant ki price size (kW), structure type, panel/inverter selection aur net-metering scope par depend karti hai — isliye hum bina survey ke koi number nahi dete. Aap monthly bill aur roof area bata dein, team site-specific proposal banayegi. Dealer supply mein bhi price on request hai.",
      actions: [WA_ACTION, CONTACT_ACTION],
      quickReplies: ["Industrial solar enquiry", "Dealer / bulk supply", "Plant size kaise decide hota hai?"],
    }),
  },
  {
    id: "sizing",
    keywords: [
      "size", "capacity", "kw", "kilowatt", "kitna bada", "how much", "how many panel", "load",
      "साइज़", "कैपेसिटी", "कितना बड़ा",
    ],
    reply: () => ({
      text: "Plant size teen cheezon se decide hota hai: monthly electricity bill / sanctioned load, din ke time ka consumption, aur available roof ya ground area. Ye details milte hi team sahi size suggest karke proposal deti hai.",
      actions: [WA_ACTION],
      quickReplies: ["Industrial solar enquiry", "Price kaise decide hota hai?", "Net metering"],
    }),
  },
  {
    id: "process",
    keywords: [
      "process", "installation", "install", "setup", "kaise hota", "steps", "timeline", "kitne din", "fitting",
      "प्रोसेस", "इंस्टॉल", "कैसे होता", "कितने दिन",
    ],
    reply: () => ({
      text: "Process simple hai: 1) Bill aur site study, 2) Design aur proposal, 3) Supply aur installation, 4) DISCOM net-metering liaison, 5) Commissioning, 6) O&M/AMC support. Timeline plant size aur location ke hisaab se proposal mein confirm hoti hai.",
      actions: [SERVICES_ACTION, WA_ACTION],
      quickReplies: ["Industrial solar enquiry", "Net metering", "AMC / maintenance"],
    }),
  },
  {
    id: "netmetering",
    keywords: [
      "net metering", "net meter", "grid", "discom", "mppkvvcl", "bijli board", "export", "surplus",
      "नेट मीटरिंग", "बिजली बोर्ड", "ग्रिड",
    ],
    reply: () => ({
      text: "Grid-connected plant mein extra bijli DISCOM ke net-metering rules ke hisaab se adjust hoti hai — rules aapki consumer category par depend karte hain. Madhya Pradesh mein application aur liaison hum EPC scope ke part ke roop mein handle karte hain.",
      actions: [WA_ACTION, SERVICES_ACTION],
      quickReplies: ["Industrial solar enquiry", "Process kya hai?", "AMC / maintenance"],
    }),
  },
  {
    id: "amc",
    keywords: [
      "amc", "maintenance", "service", "cleaning", "repair", "o&m", "safai", "kharab", "support",
      "मेंटेनेंस", "सफाई", "मरम्मत", "सर्विस",
    ],
    reply: () => ({
      text: "AMC mein aam taur par scheduled module cleaning, generation monitoring, preventive maintenance, inverter/structure checks aur fault response shamil hota hai. Exact scope plant size aur location ke hisaab se agreement mein fix hota hai.",
      actions: [WA_ACTION, CONTACT_ACTION],
      quickReplies: ["Industrial solar enquiry", "Contact", "Net metering"],
    }),
  },
  {
    id: "savings",
    keywords: [
      "saving", "bachat", "payback", "roi", "return", "bill kam", "benefit", "fayda",
      "बचत", "फायदा", "बिल कम",
    ],
    reply: () => ({
      text: "Saving aur payback aapke tariff, din ke consumption, plant size aur actual generation par depend karta hai. Hum aapke electricity bill se generation, saving aur payback calculate karke proposal mein dikhate hain — koi generic promise nahi karte.",
      actions: [WA_ACTION],
      quickReplies: ["Industrial solar enquiry", "Price kaise decide hota hai?", "Plant size kaise decide hota hai?"],
    }),
  },
  {
    id: "hybrid",
    keywords: [
      "battery backup", "backup", "off grid", "off-grid", "hybrid", "power cut", "bijli jati", "storage",
      "बैकअप", "बिजली जाती",
    ],
    reply: () => ({
      text: "Standard grid-tied plant safety ke liye grid outage mein band ho jata hai. Agar backup chahiye to hybrid design battery ke saath alag se size hota hai — critical load aur backup hours ke hisaab se.",
      actions: [WA_ACTION],
      quickReplies: ["Industrial solar enquiry", "Net metering", "Contact"],
    }),
  },
  {
    id: "warranty",
    keywords: ["warranty", "guarantee", "lifespan", "life", "वारंटी", "गारंटी"],
    reply: () => ({
      text: "Panel/inverter par manufacturer warranty datasheet aur warranty card ke hisaab se milti hai, jo order ke saath diya jata hai. Workmanship aur AMC terms aapke signed proposal/agreement mein clearly likhe hote hain.",
      actions: [WA_ACTION],
      quickReplies: ["Industrial solar enquiry", "AMC / maintenance", "Contact"],
    }),
  },
  {
    id: "services",
    keywords: [
      "service", "services", "kya karte", "what do you do", "epc", "factory", "warehouse", "hospital", "school",
      "सर्विस", "फैक्ट्री", "गोदाम",
    ],
    reply: () => ({
      text: "Autosys Sunergy factories, warehouses, hospitals, schools aur commercial buildings ke liye industrial/commercial solar EPC karta hai — survey se commissioning aur AMC tak. Saath mein dealers ko panels, inverters aur structure ki supply bhi hai.",
      actions: [SERVICES_ACTION, PRODUCTS_ACTION, WA_ACTION],
      quickReplies: MAIN_QUICK_REPLIES,
    }),
  },
  {
    id: "about",
    keywords: ["company", "about", "autosys", "kaun ho", "who are you", "कंपनी", "कौन हो"],
    reply: () => ({
      text: `${SITE.legalName}, ${SITE.address}. Hum Madhya Pradesh mein industrial/commercial solar plants banate hain aur solar panels/inverters distribute karte hain. ${SISTER}`,
      actions: [SISTER_ACTION, WA_ACTION],
      quickReplies: MAIN_QUICK_REPLIES,
    }),
  },
  {
    id: "contact",
    keywords: [
      "contact", "number", "phone", "call", "whatsapp", "email", "address", "location", "kahan",
      "संपर्क", "नंबर", "पता", "कहाँ",
    ],
    reply: () => ({
      text: `Call/WhatsApp: ${SITE.phoneDisplay}\nEmail: social@autosyssunergy.com\nAddress: ${SITE.address}`,
      actions: [WA_ACTION, CONTACT_ACTION],
      quickReplies: ["Industrial solar enquiry", "Dealer / bulk supply"],
    }),
  },
  {
    id: "career",
    keywords: ["career", "job", "hiring", "vacancy", "resume", "naukri", "नौकरी"],
    reply: () => ({
      text: "Careers page par Indore ke roles dekhein aur resume social@autosyssunergy.com par bhejein, subject mein role likh kar.",
      actions: [{ label: "Careers page", href: "/careers" }],
      quickReplies: MAIN_QUICK_REPLIES,
    }),
  },
  {
    id: "greeting",
    keywords: ["hello", "hi", "hey", "namaste", "namaskar", "good morning", "good evening", "नमस्ते", "हेलो"],
    reply: () => ({
      text: "Namaste! Main Autosys Assistant hoon. Industrial/commercial solar, dealer supply, net metering ya AMC — kis baare mein help karoon?",
      quickReplies: MAIN_QUICK_REPLIES,
    }),
  },
  {
    id: "thanks",
    keywords: ["thank", "thanks", "dhanyavaad", "shukriya", "धन्यवाद", "शुक्रिया"],
    reply: () => ({
      text: "Dhanyavaad! Aur kuch jaanna ho to poochiye, ya enquiry ke liye WhatsApp par details bhej dijiye.",
      actions: [WA_ACTION],
      quickReplies: MAIN_QUICK_REPLIES,
    }),
  },
  {
    id: "human",
    keywords: ["human", "person", "aadmi", "insaan", "agent", "talk to", "इंसान"],
    reply: () => ({
      text: `Bilkul — team se seedha baat karne ke liye call/WhatsApp karein: ${SITE.phoneDisplay}, ya enquiry form bhar dein, team contact karegi.`,
      actions: [WA_ACTION, CONTACT_ACTION],
      quickReplies: ["Industrial solar enquiry"],
    }),
  },
];

function normalize(input: string): string {
  return input.toLowerCase().replace(/\s+/g, " ").trim();
}

function isCancel(input: string): boolean {
  return ["cancel", "band karo", "ruk jao", "stop", "रद्द", "बंद"].some((k) => input === k || input.startsWith(k + " "));
}

function isSkip(input: string): boolean {
  return ["skip", "chhodo", "nahi pata", "pata nahi", "baad mein"].some((k) => input.includes(k));
}

export class SolarAIService {
  private leadStep: LeadStep | null = null;
  private lead: LeadData = {};

  getWelcome(): AssistantReply {
    return {
      text: "Namaste! Main Autosys Assistant hoon — industrial/commercial solar aur dealer supply mein help karta hoon. Neeche se choose karein ya apna sawaal likhein (Hindi, Hinglish ya English).",
      quickReplies: MAIN_QUICK_REPLIES,
    };
  }

  get inLeadFlow(): boolean {
    return this.leadStep !== null;
  }

  respond(rawInput: string): AssistantReply {
    const input = normalize(rawInput);
    if (!input) return this.getWelcome();

    if (this.leadStep) return this.handleLeadInput(rawInput.trim(), input);

    // Exact quick-reply labels that map to topics
    if (input.includes("price kaise")) return this.intentReply("price");
    if (input.includes("plant size kaise")) return this.intentReply("sizing");
    if (input.includes("process kya")) return this.intentReply("process");

    const intent = this.matchIntent(input);
    if (intent?.id === "lead") return this.startLead();
    if (intent) return intent.reply();

    return {
      text: "Ye sawaal main pakka jawab ke saath nahi de pa raha — galat jaankari dene se achha hai team se confirm kar lein. Aap industrial solar, dealer supply, net metering ya AMC ke baare mein pooch sakte hain, ya WhatsApp par details bhej dein.",
      actions: [WA_ACTION, CONTACT_ACTION],
      quickReplies: MAIN_QUICK_REPLIES,
    };
  }

  private intentReply(id: string): AssistantReply {
    const intent = INTENTS.find((i) => i.id === id);
    return intent ? intent.reply() : this.getWelcome();
  }

  private matchIntent(input: string): Intent | null {
    let best: Intent | null = null;
    let bestScore = 0;
    for (const intent of INTENTS) {
      let score = 0;
      for (const keyword of intent.keywords) {
        if (input.includes(keyword)) score += keyword.length > 4 ? 2 : 1;
      }
      if (score > bestScore) {
        bestScore = score;
        best = intent;
      }
    }
    return bestScore > 0 ? best : null;
  }

  private startLead(): AssistantReply {
    this.lead = {};
    this.leadStep = "name";
    return {
      text: "Bahut badhiya. Kuch quick details le leta hoon taaki team sahi proposal bana sake.\n\n" + LEAD_PROMPTS.name.text,
      quickReplies: LEAD_PROMPTS.name.quickReplies,
    };
  }

  private handleLeadInput(raw: string, input: string): AssistantReply {
    const step = this.leadStep as LeadStep;

    if (isCancel(input)) {
      this.leadStep = null;
      this.lead = {};
      return { text: "Koi baat nahi, enquiry cancel kar di. Kuch aur help chahiye to bataiye.", quickReplies: MAIN_QUICK_REPLIES };
    }

    if (step === "phone") {
      const digits = raw.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
      if (!/^[6-9]\d{9}$/.test(digits)) {
        return {
          text: "Ye number sahi nahi lag raha. Kripya 10-digit mobile number likhein (jaise 98XXXXXXXX), ya Cancel likhein.",
          quickReplies: ["Cancel"],
        };
      }
      this.lead.phone = digits;
      return this.finishLead();
    }

    if ((step === "bill" || step === "roof") && isSkip(input)) {
      // leave blank, move on
    } else {
      this.lead[step] = raw;
    }

    const next = LEAD_STEPS[LEAD_STEPS.indexOf(step) + 1];
    this.leadStep = next;
    return LEAD_PROMPTS[next];
  }

  private finishLead(): AssistantReply {
    const lead = this.lead;
    this.leadStep = null;
    this.lead = {};

    const lines = [
      "Hello Autosys Sunergy, I want an industrial/commercial solar enquiry.",
      `Name: ${lead.name ?? ""}`,
      `Facility type: ${lead.facility ?? ""}`,
      `Monthly electricity bill: ${lead.bill ?? "Not shared yet"}`,
      `Roof/ground area: ${lead.roof ?? "Not shared yet"}`,
      `City: ${lead.city ?? ""}`,
      `My mobile: ${lead.phone ?? ""}`,
    ];
    const summary = lines.slice(1).join("\n");

    return {
      text: `Dhanyavaad ${lead.name ?? ""}! Aapki enquiry ready hai:\n${summary}\n\nEk tap mein ye details WhatsApp par team ko bhej dijiye — wahi se proposal process start hoga. Ya enquiry form bhi bhar sakte hain.`,
      actions: [
        { label: "WhatsApp par enquiry bhejein", href: whatsappLink(lines.join("\n")), external: true },
        CONTACT_ACTION,
      ],
      quickReplies: MAIN_QUICK_REPLIES,
    };
  }

  // Back-compat for any older callers.
  generateResponse(userInput: string): string {
    return this.respond(userInput).text;
  }

  getGreeting(): string {
    return this.getWelcome().text;
  }
}

export default SolarAIService;
