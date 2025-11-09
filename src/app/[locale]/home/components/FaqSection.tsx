"use client";
import React, { useState } from "react";
import type { FAQItem } from "../types/home-types";
import Divider from "@/components/ui/Divider/Divider";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";

interface FAQSectionProps {
  title: string;
  questions: FAQItem[];
}

export default function FAQSection({ title, questions }: FAQSectionProps) {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  return (
    <SectionWrapper title={title}>
      <div className="">
        {questions?.map((item: FAQItem, index) => (
          <div key={index} className="mb-4">
            <button
              onClick={() => toggleItem(index)}
              className="w-full text-left group rounded-lg p-2 "
              aria-expanded={openItems.includes(index)}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-black title-md-sm lg:title-md pr-4 transition-transform duration-200 lg:group-hover:-translate-y-2">
                  {item.question}
                </h3>
                <div
                  className={`transform transition-transform duration-300 ease-in-out ${
                    openItems.includes(index) ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <svg
                    className="w-5 h-5 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openItems.includes(index)
                  ? "max-h-full opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="pt-4 pb-2 px-2">
                <p className="paragraph-sm lg:paragraph text-black text-justify whitespace-pre-line">
                  {item.answer}
                </p>
              </div>
            </div>

            {index !== questions.length - 1 && (
              <Divider className="my-6 bg-background" />
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
