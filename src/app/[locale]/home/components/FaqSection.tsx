import React from "react";
import { theme } from "@/config/theme";
import type { FAQItem } from "../types/home-types";
import Divider from "@/components/ui/Divider/Divider";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";

interface FAQSectionProps {
  title: string;
  questions: FAQItem[];
}

export default function FAQSection({ title, questions }: FAQSectionProps) {
  return (
    <SectionWrapper title={title}>
      <div className=" ">
        {questions?.map((item: FAQItem, index) => (
          <div key={index} className="mb-8">
            <h3 className="text-black title-md-sm lg:title-md">
              {item.question}
            </h3>

            <p className="mt-2 paragraph text-black text-justify whitespace-pre-line">
              {item.answer}
            </p>

            {index !== questions.length - 1 && (
              <Divider className="my-10 bg-background" />
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
