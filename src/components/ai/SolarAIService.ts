// FAQ assistant for Autosys Sunergy Pvt. Ltd. (industrial/commercial only).
// No invented prices, savings, warranties or counts. Home solar -> sister
// company Autosys Indore (autosyssolar.com). Goal CTA: WhatsApp 8818880540.
const WA = "WhatsApp us on +91 88188 80540";
const SISTER =
  "Home rooftop solar and PM Surya Ghar subsidy work is handled by our sister company Autosys Indore — visit autosyssolar.com. Autosys Sunergy focuses on factories, warehouses, hospitals, schools and other businesses.";

export class SolarAIService {
  private knowledgeBase = {
    greetings: [
      "Hello! I can help with industrial and commercial solar questions. For a proposal, share your monthly electricity bill and roof area.",
      "Welcome to Autosys Sunergy. Ask me about factory solar, net metering, AMC or dealer supply.",
    ],
    responses: {
      "home|house|residential|ghar|subsidy|pm surya": { priority: 1, answers: [SISTER] },
      "dealer|vendor|bulk|supply|distribut|wholesale|trade": {
        priority: 1,
        answers: [`We supply solar panels, inverters and mounting structures to dealer partners across Madhya Pradesh. Share your city and requirement — ${WA}.`],
      },
      "price|cost|rates|money|pricing|expensive|cheap|quote": {
        priority: 1,
        answers: [`Plant cost depends on size, structure, panel/inverter selection and net-metering scope. Share your latest electricity bill and roof area and we will prepare a site-specific proposal — ${WA}.`],
      },
      "installation|install|setup|fitting|mounting|process": {
        priority: 1,
        answers: ["Process: bill and site study, design and proposal, supply and installation, DISCOM net-metering liaison, commissioning, then O&M/AMC support. Timeline is confirmed in the proposal for your plant size and location."],
      },
      "maintenance|service|cleaning|repair|amc|o&m": {
        priority: 1,
        answers: [`AMC typically covers scheduled module cleaning, generation monitoring, preventive maintenance, inverter and structure checks, and fault response. Scope is fixed in the agreement by plant size and location — ${WA} for a quote.`],
      },
      "savings|benefit|electricity bill|reduction|payback|roi": {
        priority: 1,
        answers: ["Savings and payback depend on your tariff, daytime consumption, plant size and actual generation. We calculate generation, savings and payback from your electricity bill in the proposal — no generic promise."],
      },
      "warranty|guarantee|lifespan|durability": {
        priority: 1,
        answers: ["Manufacturer warranties apply as per the panel/inverter datasheet and warranty card supplied with your order. Workmanship and AMC terms are specified in your signed proposal/agreement."],
      },
      "capacity|size|kw|kilowatt|how much|how many": {
        priority: 1,
        answers: [`Plant size comes from your monthly bill, sanctioned load and available roof or ground area. Share those three and we will size it — ${WA}.`],
      },
      "company|autosys|novasys|mikrotek|microtek|about us": {
        priority: 1,
        answers: ["Autosys Sunergy Pvt. Ltd., Pologround Industrial Area, Indore, builds industrial and commercial solar plants in Madhya Pradesh and distributes solar panels and inverters. " + SISTER],
      },
      "contact|number|call|phone|reach|whatsapp|email": {
        priority: 1,
        answers: ["Call or WhatsApp +91 88188 80540, email social@autosyssunergy.com, or use the contact page for an industrial / dealer enquiry."],
      },
      "grid tie|net metering|grid connected|discom|mppkvvcl": {
        priority: 2,
        answers: ["For grid-connected plants, surplus power is adjusted as per DISCOM net-metering rules for your consumer category. We handle the application and liaison as part of the EPC scope in Madhya Pradesh."],
      },
      "battery|backup|off grid|storage|power cut": {
        priority: 2,
        answers: ["A standard grid-tied plant shuts down during a grid outage for safety. If backup is required, a hybrid design with battery storage is sized separately from your critical load and backup hours."],
      },
      "career|job|hiring|vacancy|resume": {
        priority: 2,
        answers: ["See the Careers page for roles we hire for in Indore, and email your resume to social@autosyssunergy.com with the role in the subject."],
      },
    },
    fallbacks: [
      `For a specific answer, ${WA} with your facility type, monthly bill and roof area — or use the contact page.`,
      "I can help with industrial solar cost factors, sizing, net metering, AMC and dealer supply. " + SISTER,
    ],
    contextualResponses: {
      "how|what|why|when|where": [
        `Share your facility type, monthly electricity bill and roof area and we will size the plant and prepare a proposal — ${WA}.`,
      ],
    },
  };

  generateResponse(userInput: string): string {
    const input = userInput.toLowerCase().trim();
    const priorityKeywords = Object.entries(this.knowledgeBase.responses).sort(
      ([, a], [, b]) => (a.priority || 0) - (b.priority || 0)
    );
    for (const [pattern, responseData] of priorityKeywords) {
      const keywords = pattern.split("|");
      if (keywords.some((keyword) => input.includes(keyword))) {
        const answers = responseData.answers;
        return answers[Math.floor(Math.random() * answers.length)];
      }
    }
    if (/^(how|what|why|when|where)/.test(input)) {
      const contextResponses = this.knowledgeBase.contextualResponses["how|what|why|when|where"];
      return contextResponses[Math.floor(Math.random() * contextResponses.length)];
    }
    return this.knowledgeBase.fallbacks[Math.floor(Math.random() * this.knowledgeBase.fallbacks.length)];
  }

  getGreeting(): string {
    return this.knowledgeBase.greetings[Math.floor(Math.random() * this.knowledgeBase.greetings.length)];
  }

  getContextualHelp(): string[] {
    return [
      "You can ask me about:",
      "• Factory solar plant cost factors",
      "• How plant size is decided",
      "• Net metering in Madhya Pradesh",
      "• AMC / maintenance scope",
      "• Dealer / bulk supply",
      "• Home solar (sister company)",
    ];
  }
}

export default SolarAIService;
