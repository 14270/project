import { useState } from 'react'
import { useBlogs } from '@/hooks/useBlogs'
import { BlogList } from '@/components/BlogList'
import { BlogDetail } from '@/components/BlogDetail'
import { CreateBlogForm } from '@/components/CreateBlogForm'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const { data: blogs, isLoading, error } = useBlogs()

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-8">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setSelectedBlogId(null)}
            >
              <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white rounded-sm flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">Blog</span>
            </div>

            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
              {/* Navigation links removed */}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="rounded-lg px-4 gap-2 bg-primary/90 hover:bg-primary">
                  <Plus className="w-4 h-4" />
                  <span>New Chat</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[650px] glass max-h-[95vh] overflow-y-auto custom-scrollbar">
                <DialogHeader className="pl-10">
                  <DialogTitle className="text-2xl font-bold">Create Article</DialogTitle>
                </DialogHeader>
                <CreateBlogForm onSuccess={() => setIsCreateDialogOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </nav>

      <header className="py-12 md:py-16 text-center container px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Blog</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
          Stay updated with the latest trends in finance, accounting, and career growth
        </p>
      </header>

      {/* Main content grid */}
      <main className="flex-1 container px-4 md:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8">
          {/* Left Side: Blog List */}
          <aside className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Latest Articles</h3>
            </div>
            <BlogList
              blogs={blogs || []}
              isLoading={isLoading}
              error={error}
              selectedId={selectedBlogId}
              onSelect={setSelectedBlogId}
            />
          </aside>

          {/* Right Side: Blog Detail */}
          <section className="bg-white rounded-3xl border border-border/50 overflow-hidden shadow-sm min-h-[600px]">
            {selectedBlogId ? (
              <div className="animate-in fade-in duration-500 h-full">
                <BlogDetail blogId={selectedBlogId} />
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground p-12 text-center bg-muted/5">
                <div className="w-20 h-20 mb-6 rounded-3xl bg-white shadow-lg flex items-center justify-center border border-border/40">
                  <span className="text-3xl text-primary/20">📰</span>
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2">Select an Article</h2>
                <p className="max-w-xs text-base">Choose an article from the list to read the full story.</p>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#111116] text-white py-16 mt-auto">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-primary p-1 rounded-md">
                  <div className="w-4 h-4 border-2 border-white rounded-sm flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                </div>
                <span className="text-lg font-bold">Blog</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Empowering the next generation of financial leaders with tools, community, and knowledge.
              </p>
            </div>

            {/* Resources and Platform links removed */}
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-wider text-muted-foreground">Connect</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="hover:text-white cursor-pointer transition-colors">LinkedIn</li>
                <li className="hover:text-white cursor-pointer transition-colors">Twitter</li>
                <li className="hover:text-white cursor-pointer transition-colors">Instagram</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>© 2024 CA Monk. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
