export interface Blog {
    id: number;
    title: string;
    category: string[];
    description: string;
    date: string;
    coverImage: string;
    content: string;
    authorName?: string;
    authorRole?: string;
    authorImage?: string;
}

export type CreateBlogInput = Omit<Blog, 'id'>;
