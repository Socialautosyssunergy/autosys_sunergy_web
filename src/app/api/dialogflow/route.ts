import { NextRequest, NextResponse } from 'next/server';

// Keyword FAQ endpoint for Autosys Sunergy Pvt. Ltd. (industrial/commercial).
// No invented prices/savings/warranties. Home solar -> sister company
// Autosys Indore (autosyssolar.com). Goal CTA: WhatsApp 8818880540.
const SISTER =
  'Ghar ke liye rooftop solar aur PM Surya Ghar subsidy hamari sister company Autosys Indore dekhti hai — autosyssolar.com. Autosys Sunergy factory, warehouse, hospital, school aur business solar par focus karta hai.';

export async function POST(request: NextRequest) {
  try {
    const { text, sessionId, languageCode } = await request.json();
    const solarResponses: Record<string, string[]> = {
      'home|ghar|residential|subsidy|सब्सिडी|योजना': [SISTER],
      'dealer|vendor|bulk|supply|distribut': [
        'Hum Madhya Pradesh mein dealer partners ko solar panels, inverters aur mounting structures supply karte hain. Apna sheher aur requirement WhatsApp karein: +91 8818880540.',
      ],
      'price|cost|कीमत|दाम|quote': [
        'Plant ki cost size, structure, panel/inverter selection aur net-metering scope par depend karti hai. Apna latest electricity bill aur roof area WhatsApp karein (+91 8818880540), hum site-specific proposal banayenge.',
      ],
      'installation|install|लगाना|process': [
        'Process: bill aur site study, design aur proposal, supply aur installation, DISCOM net-metering liaison, commissioning, phir O&M/AMC support. Timeline proposal mein confirm hota hai.',
      ],
      'maintenance|रखरखाव|सर्विस|amc': [
        'AMC mein aam taur par module cleaning, generation monitoring, preventive maintenance, inverter/structure checks aur fault response shamil hota hai. Scope agreement mein plant size aur location ke hisaab se fix hota hai.',
      ],
      'savings|बचत|फायदा|payback': [
        'Savings aur payback aapke tariff, daytime consumption, plant size aur actual generation par depend karta hai. Hum aapke bill se proposal mein calculation karte hain — koi generic promise nahi.',
      ],
      'warranty|वारंटी|गारंटी': [
        'Manufacturer warranty panel/inverter datasheet aur warranty card ke hisaab se lagti hai. Workmanship aur AMC terms signed proposal/agreement mein specified hote hain.',
      ],
      'net metering|discom|mppkvvcl': [
        'Grid-connected plant mein surplus power DISCOM net-metering rules ke hisaab se adjust hota hai. Madhya Pradesh mein application aur liaison hum EPC scope mein handle karte hain.',
      ],
    };

    const input = String(text || '').toLowerCase();
    let response =
      'Apni facility type, monthly electricity bill aur roof area WhatsApp karein (+91 8818880540), hum plant size karke proposal banayenge.';
    for (const [pattern, responses] of Object.entries(solarResponses)) {
      const keywords = pattern.split('|');
      if (keywords.some((keyword) => input.includes(keyword))) {
        response = responses[0];
        break;
      }
    }

    return NextResponse.json({
      fulfillmentText: response,
      sessionId,
      languageCode,
      confidence: 0.8,
    });
  } catch (error) {
    console.error('Dialogflow API error:', error);
    return NextResponse.json(
      {
        fulfillmentText:
          'Kuch technical samasya hai. Kripya WhatsApp karein: +91 8818880540.',
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'OK',
    message: 'Autosys Sunergy FAQ endpoint is working',
    timestamp: new Date().toISOString(),
  });
}
