"use client";
import { useState } from "react";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import CategoryFilter from "@/components/Filters/CategoryFilter";
import { NewsBlogs, NewsPageData } from "./types/news-types";
import BlogItem from "./components/BlogItem";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";

interface NewsScreenProps {
  data: NewsPageData;
  locale: string;
}

export default function NewsScreen({ data, locale }: NewsScreenProps) {
  const [filteredCategories, setFilteredCategories] = useState<NewsBlogs[]>(
    data.blogs
  );

  return (
    <SectionWrapper title={data.title + " " + data.subTitle}>

      <CategoryFilter
        items={data.blogs}
        getCategory={(cat) => cat.category ?? ""}
        onFilterChange={setFilteredCategories}
        defaultCategory="Alle"
      />

      <div className="flex flex-col gap-10 px-2 lg:px-20 pb-4 lg:pb-10">
        {filteredCategories.map((item, idx) => (
          <BlogItem
            key={idx}
            category={item.category ?? ""}
            title={item.title}
            description={(item.header || item.mainText) ?? ""}
            imagePath={item.image}
            slug={item.slug}
            buttonText={data.buttonText}
            locale={locale}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
