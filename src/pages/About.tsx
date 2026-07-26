import { motion } from 'framer-motion'
import { Globe, Brain, Layers } from 'lucide-react'
import { EXPERTISE, SKILLS, TIMELINE } from '../lib/data'

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-5 h-5" />,
  Brain: <Brain className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
}

const categoryColors: Record<string, string> = {
  Language: 'bg-blue-50 text-blue-700 border-blue-200',
  Frontend: 'bg-violet-50 text-violet-700 border-violet-200',
  Backend: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Tools: 'bg-amber-50 text-amber-700 border-amber-200',
  Design: 'bg-pink-50 text-pink-700 border-pink-200',
  AI: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
}

export default function About() {
  return (
    <div className="space-y-0">
      {/* Header */}
      <section className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">About Me</h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              I'm Anirudh, a full-stack developer who builds practical web apps. I started tinkering with Lego Mindstorms and kept building from there.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Bio + Photo area */}
      <section className="pb-16 sm:pb-24 border-b border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6 text-muted-foreground leading-relaxed"
            >
              <p>
                My stack is <span className="text-foreground font-medium">Next.js, TypeScript, tRPC, Drizzle, and PostgreSQL</span>. Python was part of my early experiments. I build open-source projects like AI Tutor and Coolify Tweaks.
              </p>
              <p>
                I co-created <span className="text-foreground font-medium">Gorkie</span>, a Slack bot that evolved from a simple helper into a safe code-running assistant with sandboxed execution — migrating from Vercel Sandboxes to E2B and finally to a persistence-first Daytona runtime.
              </p>
              <p>
                With <span className="text-foreground font-medium">185 public repositories</span> and growing, I believe in learning by building. Every project is an opportunity to push boundaries and craft something meaningful.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new AI tools, fine-tuning VS Code setups, or writing about my learnings on my blog.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 bg-card border border-border rounded-2xl text-center">
                  <p className="text-3xl font-bold text-foreground">185+</p>
                  <p className="text-xs text-muted-foreground mt-1">Public Repos</p>
                </div>
                <div className="p-5 bg-card border border-border rounded-2xl text-center">
                  <p className="text-3xl font-bold text-foreground">153+</p>
                  <p className="text-xs text-muted-foreground mt-1">GitHub Followers</p>
                </div>
                <div className="p-5 bg-card border border-border rounded-2xl text-center">
                  <p className="text-3xl font-bold text-foreground">4K+</p>
                  <p className="text-xs text-muted-foreground mt-1">Contributions 2025</p>
                </div>
                <div className="p-5 bg-card border border-border rounded-2xl text-center">
                  <p className="text-3xl font-bold text-foreground">6+</p>
                  <p className="text-xs text-muted-foreground mt-1">Years Coding</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-16 sm:py-24 border-b border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">My Expertise</h2>
            <p className="text-muted-foreground">Focused on building practical projects with modern tools.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXPERTISE.map((exp, i) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-6 bg-card border border-border rounded-2xl hover:border-ring hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-accent/10 text-accent mb-5 group-hover:scale-110 transition-transform">
                  {iconMap[exp.icon]}
                </div>
                <h3 className="text-lg font-semibold mb-3">{exp.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 sm:py-24 border-b border-border bg-muted/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Tech Stack</h2>
            <p className="text-muted-foreground">The tools and technologies I use to bring ideas to life.</p>
          </motion.div>

          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill, i) => (
              <motion.span
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.02 }}
                className={`px-4 py-2 text-sm font-medium rounded-xl border transition-all hover:scale-105 cursor-default ${
                  categoryColors[skill.category] || 'bg-muted text-muted-foreground border-border'
                }`}
              >
                {skill.name}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Journey</h2>
            <p className="text-muted-foreground">Key milestones in my development journey.</p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-10">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-2 top-1.5 w-5 h-5 rounded-full bg-background border-2 border-accent" />
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 mb-2">
                    <span className="text-sm font-bold text-accent">{item.year}</span>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
