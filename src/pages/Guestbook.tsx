import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Send, User, Calendar, Sparkles } from 'lucide-react'
import { GUESTBOOK_ENTRIES } from '../lib/data'

export default function Guestbook() {
  const [entries, setEntries] = useState(GUESTBOOK_ENTRIES)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return
    setEntries([
      { name: name.trim(), message: message.trim(), date: new Date().toISOString().split('T')[0] },
      ...entries,
    ])
    setName('')
    setMessage('')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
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
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-6">
              <MessageSquare className="w-3.5 h-3.5" />
              Guestbook
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">Leave a Note</h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Say hi, share feedback, or just drop a friendly message. I'd love to hear from you!
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24 p-6 bg-card border border-border rounded-2xl">
                <h3 className="text-lg font-semibold mb-1">Sign the Guestbook</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Your message will appear instantly below.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full pl-9 pr-4 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Message</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write something nice..."
                      rows={4}
                      className="w-full px-4 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors resize-none"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-foreground text-background text-sm font-medium rounded-xl hover:bg-foreground/90 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Submit
                  </button>
                  {submitted && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-emerald-600 font-medium text-center"
                    >
                      Thanks for signing! 🎉
                    </motion.p>
                  )}
                </form>
              </div>
            </motion.div>

            {/* Entries */}
            <div className="lg:col-span-2 space-y-4">
              {entries.map((entry, i) => (
                <motion.div
                  key={`${entry.name}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="p-5 bg-card border border-border rounded-2xl hover:border-ring transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 flex items-center justify-center text-white text-sm font-bold shrink-0">
                      {entry.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold">{entry.name}</span>
                        <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {entry.date}
                        </span>
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">{entry.message}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {entries.length === 0 && (
                <div className="text-center py-16">
                  <Sparkles className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">No entries yet. Be the first to sign!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
