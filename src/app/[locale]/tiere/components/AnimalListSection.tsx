import AppCard from "@/components/Cards/AppCards";
import Link from "next/link";
import { AnimalsPageData } from "../types/animals-types";

interface AnimalListSectionProps {
    data: AnimalsPageData;
    locale: string;
}

export default function AnimalListSection({ data, locale } : AnimalListSectionProps) {

    return (
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-4 justify-items-center py-20">
                  {data.animalsSection.animals.map((animal, id) => {
                    const breedList = (
                      <div className="flex flex-col items-center gap-2">
                        {animal.breeds.map((breed, index) => (
                          <span key={index} className="text-black">
                            {breed.name}
                          </span>
                        ))}
                      </div>
                    );
        
                    return (
                      <Link href={`/${locale}/tiere/${animal.animalNameSlug}`} key={id}>
                        <AppCard
                          variant="image"
                          image={animal.image}
                          title={animal.name}
                          description={breedList}
                        />
                      </Link>
                    );
                  })}
                </div>
    )
}