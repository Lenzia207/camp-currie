export interface NewsPageData {
  title: string;
  subTitle: string;
  blogs: NewsBlogs[];
  buttonText: string;
}

export interface NewsBlogs {
  category?: string;
  title: string;
  header?: string;
  mainText: string;
  image: string;
  date: string; // ISO date string format (YYYY-MM-DD)
  slug: string;
}