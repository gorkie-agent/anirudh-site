import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, MapPin, CheckCircle } from 'lucide-react'
import { GitHubIcon, XIcon, LinkedInIcon, YoutubeIcon } from '../components/SocialIcons'
import { SOCIALS } from '../lib/data'

const iconMap: Record<string, React.ReactNode> = {
  Github: <GitHubIcon className="w-5 h-5" />,
  Twitter: <XIcon className="w-5 h-5" />,
  Linkedin: <LinkedInIcon className="w-5 h-5" />,
  Youtube: <YoutubeIcon className="w-5 h-5" />,
  Mail: <Mail className="w-5 h-5" />,
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 4000)
  }

  return (
    <div className="space-y-0">
      <section className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">Contact</h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Have a project in mind, a question, or just want to say hi? I'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="p-6 bg-card border border-border rounded-2xl">
                <h3 className="text-lg font-semibold mb-4">Get in touch</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-accent/10 text-accent shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Email</p>
                      <a href="mailto:hi@techwithanirudh.com" className="font-medium hover:text-accent transition-colors">
                        hi@techwithanirudh.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-accent/10 text-accent shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Location</p>
                      <p className="font-medium">India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-card border border-border rounded-2xl">
                <h3 className="text-lg font-semibold mb-4">Socials</h3>
                <div className="grid grid-cols-2 gap-3">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-background border border-border rounded-xl hover:border-ring hover:shadow-sm transition-all group"
                    >
                      <span className="text-muted-foreground group-hover:text-accent transition-colors">
                        {iconMap[social.icon]}
                      </span>
                      <span className="text-sm font-medium">{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-violet-50 to-fuchsia-50 border border-violet-100 rounded-2xl">
                <h3 className="text-lg font-semibold mb-2">Open for collaborations</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Currently available for freelance projects, open-source collaborations, and interesting conversations about tech.
                </p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-3"
            >
              <div className="p-6 sm:p-8 bg-card border border-border rounded-2xl">
                <h3 className="text-lg font-semibold mb-1">Send a message</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Fill out the form below and I'll get back to you as soon as possible.
                </p>

                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mb-4">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-semibold mb-2">Message sent!</h4>
                    <p className="text-sm text-muted-foreground">
                      Thanks for reaching out. I'll get back to you soon.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Name</label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="John Doe"
                          className="w-full px-4 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Email</label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="john@example.com"
                          className="w-full px-4 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Subject</label>
                      <input
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="Project inquiry"
                        className="w-full px-4 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Message</label>
                      <textarea
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell me about your project..."
                        rows={6}
                        className="w-full px-4 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors resize-none"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-xl hover:bg-foreground/90 transition-colors shadow-lg shadow-foreground/10"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
