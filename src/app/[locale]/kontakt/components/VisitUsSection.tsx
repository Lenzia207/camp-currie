import React from "react";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";
import { SocialMediaGroup } from "../types/types";
import Link from "next/link";
import Image from "next/image";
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
    <SectionWrapper pageTitle={title} bg={"bg-white"}>
      <div className="flex flex-row justify-between items-center">
        <div>
          {socialMedia.ccSocialMedia?.map((item, index) => (
            <LogoImages
              key={`cc-${index}`}
              href={item.href}
              image={item.image}
              alt={item.name}
              width={100}
              height={100}
            />
          ))}
        </div>
        <div>
          {socialMedia.ccGeneralSocialMedia?.map((item, index) => (
            <LogoImages
              key={`cc-${index}`}
              href={item.href}
              image={item.image}
              alt={item.name}
              width={100}
              height={100}
            />
          ))}
        </div>
        <div>
          {socialMedia.otherSocialMedia?.map((item, index) => (
            <LogoImages
              key={`cc-${index}`}
              href={item.href}
              image={item.image}
              alt={item.name}
              width={100}
              height={100}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
