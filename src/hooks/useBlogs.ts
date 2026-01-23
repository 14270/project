import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogService } from '../api/blog';
import { CreateBlogInput } from '../types/blog';

export const useBlogs = () => {
    return useQuery({
        queryKey: ['blogs'],
        queryFn: blogService.getBlogs,
    });
};

export const useBlog = (id: number | null) => {
    return useQuery({
        queryKey: ['blogs', id],
        queryFn: () => (id ? blogService.getBlogById(id) : Promise.reject('No ID')),
        enabled: !!id,
    });
};

export const useCreateBlog = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (blog: CreateBlogInput) => blogService.createBlog(blog),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
        },
    });
};
