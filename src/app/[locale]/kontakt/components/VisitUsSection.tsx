import React from "react";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";
import { SocialMediaGroup } from "../types/contact-types";
import LogoImages from "@/components/ui/Images/LogoImages";

interface VisitUsSectionProps {
  title: string;
  socialMedia: SocialMediaGroup;
}

export default function VisitUsSection({
  title,
  socialMedia,
}: VisitUsSectionProps) {
  if (!socialMedia) return null;

  return (
    <SectionWrapper title={title} bg={"bg-white"}>
      <div className="flex flex-wrap justify-center lg:justify-between gap-8 lg:gap-0 lg:mt-20 px-6 lg:px-20">
        {/* Left */}
        <div className="grid grid-cols-2 lg:justify-items-center gap-8 lg:gap-x-8">
          {socialMedia.ccSocialMedia?.map((item, index) => {
            const isThirdItem = index === 2;

            return (
              <div
                key={`cc-${index}`}
                className={`${isThirdItem ? "col-span-2 " : "col-span-1"}`}
              >
                <LogoImages
                  key={`cc-${index}`}
                  href={item.href}
                  image={item.image}
                  alt={item.name}
                  width={isThirdItem ? 190 : 80}
                  height={80}
                />
              </div>
            );
          })}
        </div>

        {/* Middle */}
        <div className="grid grid-cols-1 justify-items-center gap-8 lg:gap-0">
          {socialMedia.ccGeneralSocialMedia?.map((item, index) => {
            const isThirdItem = index === 1;

            return (
              <LogoImages
                key={`general-${index}`}
                href={item.href}
                image={item.image}
                alt={item.name}
                width={isThirdItem ? 400 : 250}
                height={80}
              />
            );
          })}
        </div>

        {/* Right */}
        <div className="grid grid-cols-2 justify-items-center gap-x-8 ">
          {socialMedia.otherSocialMedia?.map((item, index) => {
            const isThirdItem = index === 2;

            return (
              <div
                key={`other-${index}`}
                className={`${isThirdItem ? "col-span-2 " : "col-span-1"}`}
              >
                <LogoImages
                  key={`other-${index}`}
                  href={item.href}
                  image={item.image}
                  alt={item.name}
                  width={isThirdItem ? 190 : 100}
                  height={180}
                />
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
