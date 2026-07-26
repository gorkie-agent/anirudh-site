import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ArrowRight, Globe, Brain, Layers, ArrowUpRight, Star } from 'lucide-react'
import { GitHubIcon } from '../components/SocialIcons'
import { PROJECTS, EXPERTISE, TESTIMONIALS, SKILLS } from '../lib/data'

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
}

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-5 h-5" />,
  Brain: <Brain className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
}

export default function Home() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4)

  return (
    <div className="space-y-0">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 opacity-70" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-violet-200/40 to-fuchsia-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-blue-200/30 to-violet-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-24 sm:py-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
            }}
            className="max-w-2xl"
          >
            <motion.div variants={fadeInUp} custom={0} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Available for projects
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              custom={1}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6"
            >
              Hi! I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-500">
                Anirudh
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              custom={2}
              className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-lg"
            >
              A design engineer and full-stack developer who blends design and development to build beautiful, functional websites.
            </motion.p>

            <motion.div variants={fadeInUp} custom={3} className="flex flex-wrap items-center gap-3">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-5 py-3 bg-foreground text-background text-sm font-medium rounded-xl hover:bg-foreground/90 transition-colors shadow-lg shadow-foreground/10"
              >
                Browse Work
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://github.com/techwithanirudh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-background border border-border text-sm font-medium rounded-xl hover:bg-muted transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                GitHub
              </a>
            </motion.div>

            <motion.div variants={fadeInUp} custom={4} className="mt-12 flex flex-wrap items-center gap-2">
              {SKILLS.slice(0, 12).map((skill) => (
                <span
                  key={skill.name}
                  className="px-3 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-full border border-border"
                >
                  {skill.name}
                </span>
              ))}
              <span className="px-3 py-1 text-xs font-medium text-muted-foreground">+10 more</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 sm:py-28 border-t border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">About Me</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I'm Anirudh, a full-stack developer who builds practical web apps. I started tinkering with Lego Mindstorms and kept building from there.
                </p>
                <p>
                  My stack is Next.js, TypeScript, tRPC, Drizzle, and PostgreSQL. Python was part of my early experiments. I build open-source projects like AI Tutor and Coolify Tweaks.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new AI tools, contributing to open source, or writing about my learnings.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {EXPERTISE.map((exp) => (
                <div
                  key={exp.title}
                  className="p-5 bg-card border border-border rounded-2xl hover:border-ring hover:shadow-md transition-all group"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-accent/10 text-accent mb-4 group-hover:scale-110 transition-transform">
                    {iconMap[exp.icon]}
                  </div>
                  <h3 className="text-sm font-semibold mb-2">{exp.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Work Preview */}
      <section className="py-20 sm:py-28 border-t border-border bg-muted/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Work</h2>
              <p className="text-muted-foreground">A snapshot of recent projects and collaborations.</p>
            </div>
            <Link
              to="/work"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="group h-full bg-card border border-border rounded-2xl overflow-hidden hover:border-ring hover:shadow-lg transition-all">
                  <div className="h-40 bg-gradient-to-br from-violet-100 to-fuchsia-100 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl font-bold text-violet-300/50">{project.title[0]}</span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-white/80 backdrop-blur rounded-lg border border-white/50">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-sm font-semibold mb-2 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 text-[10px] font-medium bg-muted rounded-md border border-border">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-accent hover:underline inline-flex items-center gap-1"
                        >
                          View case study
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-28 border-t border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-center">What others are saying</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">
            I've had the pleasure of working with some amazing people. Here is what they have to say about my work.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 bg-card border border-border rounded-2xl hover:border-ring hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 text-amber-500 fill-amber-500" />
                  ))}
                </div>
                <p className="text-sm text-foreground leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 flex items-center justify-center text-white text-xs font-bold">
                    {t.author[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.author}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 border-t border-border bg-gradient-to-br from-violet-50 via-white to-fuchsia-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Let's Collaborate</h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              Have questions or want to connect? Reach out through the contact form or find me on social platforms.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-xl hover:bg-foreground/90 transition-colors shadow-lg shadow-foreground/10"
            >
              Contact Me
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
