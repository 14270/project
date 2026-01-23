import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useCreateBlog } from '@/hooks/useBlogs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Loader2 } from 'lucide-react'

const blogSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters'),
    category: z.string().min(1, 'Category is required'),
    description: z.string().min(10, 'Description must be at least 10 characters'),
    coverImage: z.string().url('Must be a valid URL'),
    content: z.string().min(20, 'Content must be at least 20 characters'),
    authorName: z.string().min(2, 'Author name is required'),
    authorRole: z.string().min(2, 'Author role is required'),
})

type BlogSchema = z.infer<typeof blogSchema>

export function CreateBlogForm({ onSuccess }: { onSuccess?: () => void }) {
    const { mutate: createBlog, isPending } = useCreateBlog()

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
    } = useForm<BlogSchema>({
        resolver: zodResolver(blogSchema),
        defaultValues: {
            title: '',
            category: '',
            description: '',
            coverImage: '',
            content: '',
            authorName: '',
            authorRole: '',
        },
    })

    const coverImageUrl = watch('coverImage')

    const onSubmit = (data: BlogSchema) => {
        createBlog(
            {
                ...data,
                date: new Date().toISOString(),
                category: data.category.split(',').map((c) => c.trim().toUpperCase()),
                authorImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.authorName}`,
            },
            {
                onSuccess: () => {
                    reset()
                    alert('Blog created successfully!')
                    onSuccess?.()
                },
                onError: () => {
                    alert('Failed to create blog. Is the server running?')
                }
            }
        )
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pt-2">
            <div className="space-y-2">
                <Label htmlFor="title" className="text-sm font-bold uppercase tracking-wider text-muted-foreground/80">Title</Label>
                <Input
                    id="title"
                    placeholder="e.g. The Future of Generative AI"
                    {...register('title')}
                    className="h-12 text-lg font-medium bg-secondary/30 border-none focus-visible:ring-primary/20 transition-all"
                />
                {errors.title && <p className="text-xs font-semibold text-destructive/80 animate-in fade-in slide-in-from-left-2">{errors.title.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="category" className="text-sm font-bold uppercase tracking-wider text-muted-foreground/80">Categories</Label>
                    <Input
                        id="category"
                        placeholder="AI, TECH, DESIGN"
                        {...register('category')}
                        className="bg-secondary/30 border-none focus-visible:ring-primary/20 font-medium"
                    />
                    {errors.category && <p className="text-xs font-semibold text-destructive/80 animate-in fade-in slide-in-from-left-2">{errors.category.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="coverImage" className="text-sm font-bold uppercase tracking-wider text-muted-foreground/80">Cover Image URL</Label>
                    <Input
                        id="coverImage"
                        placeholder="Paste image URL here..."
                        {...register('coverImage')}
                        className="bg-secondary/30 border-none focus-visible:ring-primary/20"
                    />
                    {errors.coverImage && <p className="text-xs font-semibold text-destructive/80 animate-in fade-in slide-in-from-left-2">{errors.coverImage.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="authorName" className="text-sm font-bold uppercase tracking-wider text-muted-foreground/80">Author Name</Label>
                    <Input
                        id="authorName"
                        placeholder="e.g. Arjun Mehta"
                        {...register('authorName')}
                        className="bg-secondary/30 border-none focus-visible:ring-primary/20 font-medium"
                    />
                    {errors.authorName && <p className="text-xs font-semibold text-destructive/80 animate-in fade-in slide-in-from-left-2">{errors.authorName.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="authorRole" className="text-sm font-bold uppercase tracking-wider text-muted-foreground/80">Author Role</Label>
                    <Input
                        id="authorRole"
                        placeholder="e.g. Senior Financial Analyst"
                        {...register('authorRole')}
                        className="bg-secondary/30 border-none focus-visible:ring-primary/20 font-medium"
                    />
                    {errors.authorRole && <p className="text-xs font-semibold text-destructive/80 animate-in fade-in slide-in-from-left-2">{errors.authorRole.message}</p>}
                </div>
            </div>

            {/* Image Preview */}
            {coverImageUrl && !errors.coverImage && (
                <div className="mt-4 animate-in zoom-in-95 duration-300">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-2">Image Preview</Label>
                    <div className="relative aspect-video rounded-2xl overflow-hidden border border-border/50 shadow-inner bg-muted/20">
                        <img
                            src={coverImageUrl}
                            alt="Preview"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://placehold.co/600x400?text=Invalid+Image+URL';
                            }}
                        />
                    </div>
                </div>
            )}

            <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-bold uppercase tracking-wider text-muted-foreground/80">Short Description</Label>
                <Input
                    id="description"
                    placeholder="Give your readers a hook..."
                    {...register('description')}
                    className="bg-secondary/30 border-none focus-visible:ring-primary/20"
                />
                {errors.description && <p className="text-xs font-semibold text-destructive/80 animate-in fade-in slide-in-from-left-2">{errors.description.message}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="content" className="text-sm font-bold uppercase tracking-wider text-muted-foreground/80">Article Content</Label>
                <Textarea
                    id="content"
                    placeholder="It was a dark and stormy night..."
                    className="min-h-[200px] bg-secondary/30 border-none focus-visible:ring-primary/20 resize-none font-medium leading-relaxed"
                    {...register('content')}
                />
                {errors.content && <p className="text-xs font-semibold text-destructive/80 animate-in fade-in slide-in-from-left-2">{errors.content.message}</p>}
            </div>

            <Button type="submit" className="w-full h-14 text-lg font-bold rounded-2xl shadow-lg shadow-primary/20 transition-all hover:scale-[1.01] active:scale-[0.99]" disabled={isPending}>
                {isPending ? (
                    <>
                        <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                        Publishing...
                    </>
                ) : (
                    "Publish Article"
                )}
            </Button>
        </form>
    )
}
