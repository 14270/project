import { useBlog } from '@/hooks/useBlogs'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import { Calendar, Share2, ThumbsUp, MessageSquare } from 'lucide-react'

interface BlogDetailProps {
    blogId: number | null
}

export function BlogDetail({ blogId }: BlogDetailProps) {
    const { data: blog, isLoading, error } = useBlog(blogId)

    if (!blogId) {
        return (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground p-12 text-center">
                <div className="w-20 h-20 mb-6 rounded-3xl bg-white shadow-lg flex items-center justify-center border border-border/40">
                    <span className="text-3xl text-primary/20">📰</span>
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2">Select an Article</h2>
                <p className="max-w-xs text-base">Choose an article from the list to read the full story.</p>
            </div>
        )
    }

    if (isLoading) {
        return (
            <div className="p-8 space-y-8">
                <Skeleton className="w-full aspect-video rounded-3xl" />
                <div className="space-y-4">
                    <Skeleton className="h-10 w-3/4" />
                    <div className="grid grid-cols-3 gap-4">
                        <Skeleton className="h-16 rounded-xl" />
                        <Skeleton className="h-16 rounded-xl" />
                        <Skeleton className="h-16 rounded-xl" />
                    </div>
                </div>
            </div>
        )
    }

    if (error || !blog) {
        return (
            <div className="h-full flex items-center justify-center p-8 text-destructive font-medium">
                Error loading blog details. Please try again later.
            </div>
        )
    }

    const handleShare = async () => {
        try {
            if (navigator.share) {
                await navigator.share({
                    title: blog.title,
                    text: blog.description,
                    url: window.location.href,
                })
            } else {
                await navigator.clipboard.writeText(window.location.href)
                alert('Link copied!')
            }
        } catch (err) {
            console.error('Error sharing:', err)
        }
    }

    return (
        <article className="animate-in fade-in duration-700">
            {/* Featured Image Section */}
            <div className="relative aspect-video w-full overflow-hidden mb-8">
                {blog.coverImage ? (
                    <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="object-cover w-full h-full"
                    />
                ) : (
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                        <Calendar className="w-16 h-16 text-muted-foreground/10" />
                    </div>
                )}
                {/* Visual Arrow Indicator if needed from design */}
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>

            <div className="px-6 md:px-10 pb-12">
                {/* Meta Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-primary mb-3">
                        <span>{blog.category[0]}</span>
                        <span className="text-muted-foreground/30">•</span>
                        <span className="text-muted-foreground/80">5 min read</span>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-[1.2] mb-6">
                        {blog.title}
                    </h1>

                    <Button
                        onClick={handleShare}
                        variant="default"
                        size="sm"
                        className="rounded-lg bg-indigo-600 hover:bg-indigo-700 gap-2 mb-8"
                    >
                        <Share2 className="w-3.5 h-3.5" />
                        Share Article
                    </Button>

                    {/* Info Grid */}
                    <div className="grid grid-cols-3 gap-0 border border-border/60 rounded-xl overflow-hidden mb-10">
                        <div className="p-4 flex flex-col items-center justify-center text-center bg-slate-50/50 border-r border-border/60">
                            <span className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Category</span>
                            <span className="text-xs font-bold">{blog.category[0]} & AI</span>
                        </div>
                        <div className="p-4 flex flex-col items-center justify-center text-center bg-slate-50/50 border-r border-border/60">
                            <span className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Read Time</span>
                            <span className="text-xs font-bold">5 Mins</span>
                        </div>
                        <div className="p-4 flex flex-col items-center justify-center text-center bg-slate-50/50">
                            <span className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Date</span>
                            <span className="text-xs font-bold">{format(new Date(blog.date), 'MMM dd, yyyy')}</span>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="prose prose-slate max-w-none">
                    <p className="text-base text-foreground/80 leading-relaxed mb-8">
                        {blog.description}
                    </p>

                    <div className="whitespace-pre-wrap leading-[1.7] text-foreground/90 text-base md:text-lg mb-10">
                        {blog.content.split(/(\s+)/).map((part, index) => {
                            const isImage = part.match(/\bhttps?:\/\/\S+\.(?:png|jpg|jpeg|gif|webp|svg)\b/i);
                            const isUrl = part.match(/\b(https?:\/\/\S+)\b/i);

                            if (isImage) {
                                return (
                                    <div key={index} className="my-8 rounded-2xl overflow-hidden border border-border/40 shadow-sm bg-muted/20">
                                        <img
                                            src={part}
                                            alt="Blog content image"
                                            className="w-full h-auto object-cover hover:scale-[1.01] transition-transform duration-500"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).parentElement!.style.display = 'none';
                                            }}
                                        />
                                    </div>
                                );
                            }

                            if (isUrl) {
                                return (
                                    <a
                                        key={index}
                                        href={part}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary hover:underline underline-offset-4 font-medium break-all"
                                    >
                                        {part}
                                    </a>
                                );
                            }

                            return part;
                        })}
                    </div>

                    {/* Blockquote Style from design */}
                    <div className="my-10 p-6 md:p-8 bg-indigo-50/50 border-l-4 border-indigo-200 rounded-r-2xl">
                        <p className="text-indigo-900/80 italic font-medium leading-relaxed">
                            "The accountant of the future will be a data scientist, a storyteller, and a strategic partner, all rolled into one."
                        </p>
                    </div>
                </div>

                {/* Author Section */}
                <div className="mt-12 pt-8 border-t border-border/50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border border-border/50">
                            <img
                                src={blog.authorImage || "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun"}
                                alt={blog.authorName || "Arjun Mehta"}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div>
                            <p className="text-sm font-bold leading-none">Written by {blog.authorName || "Arjun Mehta"}</p>
                            <p className="text-[10px] text-muted-foreground mt-1">{blog.authorRole || "Senior Financial Analyst"}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="text-muted-foreground hover:text-primary transition-colors">
                            <ThumbsUp className="w-4 h-4" />
                        </button>
                        <button className="text-muted-foreground hover:text-primary transition-colors">
                            <MessageSquare className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </article>
    )
}
