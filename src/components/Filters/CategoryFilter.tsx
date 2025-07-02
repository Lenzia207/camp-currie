"use client";
import { useState } from "react";
import AppButton from "../ui/Buttons/AppButton";

interface CategoryFilterProps<T> {
  items: T[];
  getCategory: (item: T) => string;
  onFilterChange: (filtered: T[]) => void;
  defaultCategory?: string;
  allCategoryLabel?: string;
  bgTag?: string;
}

export default function CategoryFilter<T>({
  items,
  getCategory,
  onFilterChange,
  defaultCategory = "Alle",
  allCategoryLabel = "Alle",
  bgTag= "bg-white"
}: CategoryFilterProps<T>) {
  const [selected, setSelected] = useState<string>(defaultCategory);

  // Get unique categories
  const allCategories = [allCategoryLabel, ...new Set(items.map(getCategory))];

  // Update parent component when filter changes
  const handleCategoryChange = (category: string) => {
    setSelected(category);
    onFilterChange(
      category === allCategoryLabel
        ? items
        : items.filter((item) => getCategory(item) === category)
    );
  };

  return (
    <div className="flex justify-center flex-wrap gap-5 my-10">
      {allCategories.map((category) => (
        <AppButton
          variant="tag"
          text={category}
          key={category}
          onClick={() => handleCategoryChange(category)}
          className={`
            ${
              selected === category
                ? "bg-primary text-white hover:bg-primary/80"
                : `${bgTag} text-primary hover:bg-primary/10`
            } transition-colors duration-200`}
        >
          {category}
        </AppButton>
      ))}
    </div>
  );
}
