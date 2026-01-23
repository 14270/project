import axios from 'axios';
import { Blog, CreateBlogInput } from '../types/blog';

const api = axios.create({
    baseURL: 'http://localhost:3001',
});

export const blogService = {
    getBlogs: async (): Promise<Blog[]> => {
        const { data } = await api.get<Blog[]>('/blogs');
        return data;
    },

    getBlogById: async (id: number): Promise<Blog> => {
        const { data } = await api.get<Blog>(`/blogs/${id}`);
        return data;
    },

    createBlog: async (blog: CreateBlogInput): Promise<Blog> => {
        const { data } = await api.post<Blog>('/blogs', {
            ...blog,
            date: new Date().toISOString(),
        });
        return data;
    },
};
