import { Blog } from '@/types/blog'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { formatDistanceToNow } from 'date-fns'
import { cn } from '@/lib/utils'
import { Briefcase, FlaskConical, Gavel, PenTool, Cpu, FileText } from 'lucide-react'

interface BlogListProps {
    blogs: Blog[]
    isLoading: boolean
    error: any
    selectedId: number | null
    onSelect: (id: number) => void
}

const getCategoryIcon = (category: string) => {
    const cat = category.toLowerCase()
    if (cat.includes('fin')) return <Briefcase className="w-3.5 h-3.5" />
    if (cat.includes('career') || cat.includes('skill')) return <PenTool className="w-3.5 h-3.5" />
    if (cat.includes('reg') || cat.includes('tax')) return <Gavel className="w-3.5 h-3.5" />
    if (cat.includes('tech')) return <Cpu className="w-3.5 h-3.5" />
    if (cat.includes('audit')) return <FileText className="w-3.5 h-3.5" />
    return <FlaskConical className="w-3.5 h-3.5" />
}

export function BlogList({ blogs, isLoading, error, selectedId, onSelect }: BlogListProps) {
    if (isLoading) {
        return (
            <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="border rounded-2xl p-4 space-y-3 bg-card/20 animate-pulse">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                ))}
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-6 text-center border-destructive/20 bg-destructive/5 rounded-2xl">
                <p className="text-destructive text-sm font-semibold mb-3">Failed to load articles.</p>
                <Button size="sm" variant="outline" onClick={() => window.location.reload()}>Try Again</Button>
            </div>
        )
    }

    if (blogs.length === 0) {
        return (
            <div className="p-8 text-center border-2 border-dashed border-muted rounded-3xl">
                <p className="text-muted-foreground text-sm">No articles available.</p>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            {blogs.map((blog) => (
                <Card
                    key={blog.id}
                    className={cn(
                        "group cursor-pointer transition-all duration-300 border border-transparent shadow-none hover:shadow-md rounded-2xl overflow-hidden",
                        selectedId === blog.id
                            ? "bg-white border-primary/20 shadow-lg ring-1 ring-primary/5"
                            : "bg-white border-border/40 hover:bg-white hover:border-border"
                    )}
                    onClick={() => onSelect(blog.id)}
                >
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <span className={cn(
                                    "transition-colors",
                                    selectedId === blog.id ? "text-primary" : "text-slate-500"
                                )}>
                                    {getCategoryIcon(blog.category[0] || '')}
                                </span>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                    {blog.category[0]}
                                </span>
                            </div>
                            <span className="text-[11px] font-medium text-slate-400">
                                {formatDistanceToNow(new Date(blog.date), { addSuffix: true })}
                            </span>
                        </div>

                        <h4 className={cn(
                            "text-lg font-bold leading-tight mb-2 transition-colors",
                            selectedId === blog.id ? "text-primary" : "text-slate-900"
                        )}>
                            {blog.title}
                        </h4>

                        <p className="text-[13px] text-slate-500 line-clamp-2 leading-relaxed mb-5">
                            {blog.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {blog.category.map((cat, idx) => (
                                <span
                                    key={idx}
                                    className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[11px] font-medium"
                                >
                                    {cat}
                                </span>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
