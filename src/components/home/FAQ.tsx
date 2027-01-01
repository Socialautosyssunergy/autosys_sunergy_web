// src/components/home/FAQ.tsx
"use client";
import React from 'react';
import FAQItem from './FAQItem';
import { HOME_FAQS } from '@/data/homeFaqs';


const FAQ = () => {
  return (
    <div className="space-y-2 sm:space-y-3">
      {HOME_FAQS.map((faq, index) => (
        <FAQItem key={index} faq={faq} isDay={true} />
      ))}
    </div>
  );
};

export default FAQ;
