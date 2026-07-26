import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, GitBranch, Star, Filter } from 'lucide-react'
import { PROJECTS } from '../lib/data'

const allTags = Array.from(new Set(PROJECTS.flatMap((p) => p.tags)))

export default function Work() {
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const filtered = activeTag
    ? PROJECTS.filter((p) => p.tags.includes(activeTag))
    : PROJECTS

  return (
    <div className="space-y-0">
      <section className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">Work</h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              A collection of projects I've built — from open-source tools to production applications.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-6">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground font-medium">Filter:</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              onClick={() => setActiveTag(null)}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg border transition-all ${
                activeTag === null
                  ? 'bg-foreground text-background border-foreground'
                  : 'bg-background text-muted-foreground border-border hover:border-ring'
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg border transition-all ${
                  activeTag === tag
                    ? 'bg-accent text-white border-accent'
                    : 'bg-background text-muted-foreground border-border hover:border-ring'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <div className="group h-full bg-card border border-border rounded-2xl overflow-hidden hover:border-ring hover:shadow-lg transition-all flex flex-col">
                  <div className="h-48 bg-gradient-to-br from-violet-100 via-fuchsia-50 to-blue-100 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-bold text-violet-200/60">{project.title[0]}</span>
                    </div>
                    {project.featured && (
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-white/80 backdrop-blur rounded-lg border border-white/50">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                          Featured
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-base font-semibold mb-2 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-[11px] font-medium bg-muted rounded-md border border-border"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 pt-4 border-t border-border">
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-accent hover:underline inline-flex items-center gap-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Live Demo
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                        >
                          <GitBranch className="w-3 h-3" />
                          Source
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No projects match this filter.</p>
              <button
                onClick={() => setActiveTag(null)}
                className="mt-4 text-sm font-medium text-accent hover:underline"
              >
                Clear filter
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
