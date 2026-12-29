// src/components/home/FAQ.tsx
"use client";
import React from 'react';
import FAQItem from './FAQItem';

const faqs = [
  {
    question: "How much does a factory solar plant cost in Madhya Pradesh?",
    answer: "Cost depends on plant size (kW), roof or ground structure, panel and inverter selection, and evacuation/net-metering scope. The right size comes from your monthly electricity bill, sanctioned load and available area — share your latest bill on WhatsApp at +91 88188 80540 and we will prepare a site-specific proposal instead of a generic per-kW number."
  },
  {
    question: "What is the payback period for industrial solar?",
    answer: "Payback depends on your electricity tariff, how much generation you consume during the day, plant size and actual generation. We calculate generation, savings and payback from your bill in the proposal, so the estimate is based on your facility, not a market average."
  },
  {
    question: "How does net metering work for industrial and commercial consumers in MP?",
    answer: "For grid-connected plants, surplus power exported to the grid is adjusted against your consumption as per the DISCOM (MPPKVVCL in the Indore region) net-metering rules and your consumer category. We handle the application, liaison and meter process as part of the EPC scope."
  },
  {
    question: "What does solar AMC / O&M cover?",
    answer: "AMC typically covers scheduled module cleaning, generation monitoring, preventive maintenance visits, inverter and structure checks, and fault response. Scope and visit frequency are fixed in the agreement based on plant size and location."
  },
  {
    question: "Can solar run my factory during a power cut?",
    answer: "A standard grid-tied plant shuts down during a grid outage for safety. If backup is required, a hybrid design with battery storage is needed — tell us your critical load and backup hours and we will size it separately."
  },
  {
    question: "I need solar for my home. Whom should I contact?",
    answer: "Home rooftop solar and PM Surya Ghar subsidy work is handled by our sister company Autosys Indore — visit autosyssolar.com. Autosys Sunergy focuses on factories, warehouses, hospitals, schools and other commercial and industrial facilities."
  }
];

const FAQ = () => {
  return (
    <div className="space-y-2 sm:space-y-3">
      {faqs.map((faq, index) => (
        <FAQItem key={index} faq={faq} isDay={true} />
      ))}
    </div>
  );
};

export default FAQ;
