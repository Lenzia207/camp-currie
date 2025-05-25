"use client";
import { useState } from "react";
import OverlayScreen from "@/components/Overlay/OverlayScreen";
import { Animal } from "../types/animals-types";
import AnimalBreedsPage from "./AnimalBreedsPage";
import { useRouter } from "next/navigation";

interface AnimalOverlayPageProps {
  data: Animal;
}

export default function AnimalOverlayPage({ data }: AnimalOverlayPageProps) {
  const [isOpen, setIsOpen] = useState(true);
  const router = useRouter();

  const handleClose = () => {
    setIsOpen(false);

    // Delay the navigation to allow the overlay to close smoothly with transition
    setTimeout(() => {
      router.back();
    }, 300);
  };

  return (
    <OverlayScreen isOpen={isOpen} onClose={handleClose}>
      <AnimalBreedsPage title={data.name} cards={data.breeds} />
    </OverlayScreen>
  );
}
