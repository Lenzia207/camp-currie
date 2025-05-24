"use client";
import { useState } from "react";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import CategoryFilter from "@/components/ui/Filters/CategoryFilter";
import { NewsBlogs, NewsPageData } from "./types/news-types";
import BlogItem from "./components/BlogItem";

interface NewsScreenProps {
  data: NewsPageData;
  locale: string;
}

export default function NewsScreen({ data, locale }: NewsScreenProps) {
  const [filteredCategories, setFilteredCategories] = useState<NewsBlogs[]>(
    data.blogs
  );

  console.log("Slug " + data.blogs[0].slug);
  

  return (
    <div>
      <div className="flex flex-col items-center">
        <TitleHeader title={data.title} />
      </div>

      <CategoryFilter
        items={data.blogs}
        getCategory={(cat) => cat.category}
        onFilterChange={setFilteredCategories}
        defaultCategory="Alle"
      />

      <div className="flex flex-col gap-10 px-20 pb-10">
        {filteredCategories.map((item, idx) => (
          <BlogItem
            key={item.slug || idx}
            category={item.category}
            title={item.title}
            description={item.header}
            imagePath={item.image}
            slug={item.slug || `${idx}`}
            locale={locale}
          />
        ))}
      </div>
    </div>
  );
}
