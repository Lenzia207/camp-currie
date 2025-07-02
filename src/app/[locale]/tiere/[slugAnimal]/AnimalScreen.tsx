"use client";
import { useState } from "react";
import OverlayScreen from "@/components/Overlay/OverlayScreen";
import { Animal } from "../types/animals-types";
import { useRouter } from "next/navigation";
import BreedsOverlayPage from "./BreedsOverlayPage";
import { pageRoutes } from "@/config/page-routes";

interface AnimalScreenProps {
  locale: string;
  data: Animal;
}

export default function AnimalScreen({ locale, data }: AnimalScreenProps) {
  const [isOpen, setIsOpen] = useState(true);
  const router = useRouter();

  const handleClose = () => {
    setIsOpen(false);

    // Delay the navigation to allow the overlay to close smoothly with transition
    setTimeout(() => {
      router.back();
    }, 300);
  };

  const slugBreedDetailPage = pageRoutes.animal(
    locale,
    data.animalNameSlug
  );

  return (
    <OverlayScreen isOpen={isOpen} onClose={handleClose}>
      <BreedsOverlayPage {...data} slugBreedDetail={slugBreedDetailPage} />
    </OverlayScreen>
  );
}
