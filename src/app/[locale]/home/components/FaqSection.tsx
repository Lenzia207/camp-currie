import React from "react";
import { theme } from "@/config/theme";
import type { FAQItem, FAQSectionData } from "../types/home-types";
import Divider from "@/components/ui/Divider/Divider";

interface FAQSectionProps {
    faqData: FAQSectionData;
  }

export default function FAQSection({ faqData }: FAQSectionProps) {
    return (
    <section className="py-12 px-4 md:px-8 lg:px-16">
      <h2 className="text-black text-center mb-8" style={theme.font.titleLarge}>{faqData.title}</h2>
      
      <div className="max-w-4xl mx-auto">
      {faqData.questions.map((item: FAQItem, index) => (
          <div key={item.id} className="mb-8">
            <h3 
              className="text-black"
              style={theme.font.titleMedium}
            >
              {item.question}
            </h3>
            
            <p 
              className="mt-2 text-black"
              style={theme.font.paragraph}
            >
              {item.answer}
            </p>

            {index !== faqData.questions.length - 1 && (
             <Divider  className="my-10 bg-background"/>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

