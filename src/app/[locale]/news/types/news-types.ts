export interface NewsPageData {
    title: string;
    blogs: NewsBlogs[];
}

export interface NewsBlogs {
    title: string;
    header: string;
    mainText: string;
    image: string;
    date: string;
    category: string;
    slug: string;
}