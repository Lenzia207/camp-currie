"use client";

import { useEffect, useState, useRef } from "react";
import AppCard from "@/components/Cards/AppCards";
import { Animal } from "../types/animals-types";

interface AnimalListSectionProps {
  animals: Animal[];
  locale: string;
}

export default function AnimalListSection({ animals }: AnimalListSectionProps) {
  const [centeredCardId, setCenteredCardId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Central observer to manage all cards - using scroll listener for better tracking
  useEffect(() => {
    if (!isMobile || cardRefs.current.size === 0) return;

    console.log(
      "Setting up scroll listener for",
      cardRefs.current.size,
      "cards"
    );

    const checkCenterZone = () => {
      const viewportHeight = window.innerHeight;

      // Define center zone: 30% from top and bottom
      const centerZoneTop = viewportHeight * 0.3;
      const centerZoneBottom = viewportHeight * 0.7;

      let cardInCenterZone: string | null = null;
      let maxOverlapArea = 0;

      // Check ALL cards (not just visible ones)
      cardRefs.current.forEach((element, cardId) => {
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const cardTop = rect.top;
        const cardBottom = rect.bottom;

        // Calculate overlap with center zone
        const overlapTop = Math.max(cardTop, centerZoneTop);
        const overlapBottom = Math.min(cardBottom, centerZoneBottom);
        const overlapHeight = Math.max(0, overlapBottom - overlapTop);

        // Find the card with maximum overlap in center zone
        if (overlapHeight > maxOverlapArea && overlapHeight > 30) {
          // Reduced minimum overlap
          maxOverlapArea = overlapHeight;
          cardInCenterZone = cardId;
        }
      });

      // Always update the centered card based on current state
      if (cardInCenterZone !== centeredCardId) {
        setCenteredCardId(cardInCenterZone);
      }
    };

    // Initial check
    checkCenterZone();

    // Add scroll listener with throttling
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          checkCenterZone();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMobile, animals.length, centeredCardId]);

  // Debug: Log current state
  useEffect(() => {
    console.log("Current state:", {
      isMobile,
      centeredCardId,
      totalCards: cardRefs.current.size,
      animalsLength: animals.length,
    });
  }, [isMobile, centeredCardId, animals.length]);

  // Register card ref
  const setCardRef = (cardId: string, element: HTMLDivElement | null) => {
    if (element) {
      cardRefs.current.set(cardId, element);
      console.log("Registered card ref:", cardId);
    } else {
      cardRefs.current.delete(cardId);
      console.log("Unregistered card ref:", cardId);
    }
  };

  return (
    <div className="relative lg:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-4 p-4 lg:p-0 place-items-center">
        {animals.map((animal, id) => {
          const cardId = animal.animalNameSlug || `animal-${id}`;
          const isInCenter = centeredCardId === cardId;

          const breedList = (
            <div
              className="flex flex-col justify-center items-center paragraph-semibold-xs p-1"
              key={`breeds-${cardId}`}
            >
              {animal.breeds.map((breed, index) => (
                <span
                  key={`breed-${breed.name}-${index}`}
                  className="text-white text-center"
                >
                  {breed.name}
                </span>
              ))}
            </div>
          );

          return (
            <div
              key={`container-${cardId}`}
              ref={(el) => setCardRef(cardId, el)}
              data-card-id={cardId}
              className="w-full flex justify-center "
            >
              <AppCard
                variant="imageHover"
                imageUrl={animal.image}
                title={animal.name}
                // Pass center detection state to card
                isInCenter={isInCenter}
                isMobile={isMobile}
              >
                {breedList}
              </AppCard>
            </div>
          );
        })}
      </div>
    </div>
  );
}
