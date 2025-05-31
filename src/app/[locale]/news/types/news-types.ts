export interface NewsPageData {
  title: string;
  subTitle: string;
  blogs: NewsBlogs[];
}

export interface NewsBlogs {
  title: string;
  header?: string;
  mainText?: string;
  image: string;
  date: string; // ISO date string format (YYYY-MM-DD)
  category?: string;
  slug: string;
}