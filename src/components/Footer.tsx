import { Link } from 'react-router-dom'
import { Mail, ArrowUpRight } from 'lucide-react'
import { GitHubIcon, XIcon, LinkedInIcon, YoutubeIcon } from './SocialIcons'
import { NAV_LINKS, SOCIALS } from '../lib/data'

const iconMap: Record<string, React.ReactNode> = {
  Github: <GitHubIcon className="w-4 h-4" />,
  Twitter: <XIcon className="w-4 h-4" />,
  Linkedin: <LinkedInIcon className="w-4 h-4" />,
  Youtube: <YoutubeIcon className="w-4 h-4" />,
  Mail: <Mail className="w-4 h-4" />,
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-lg font-semibold tracking-tight">Anirudh Sriram</h3>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Design engineer and full-stack developer blending design and development to build beautiful, functional websites.
            </p>
            <div className="flex items-center gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-background border border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-ring hover:shadow-sm transition-all"
                  aria-label={social.label}
                >
                  {iconMap[social.icon]}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Navigate</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Work</h4>
            <ul className="space-y-2.5">
              {['Portfolio', 'Shadcn Portfolio', 'Coolify Tweaks', 'Gorkie', 'Discord AI Bot'].map((item) => (
                <li key={item}>
                  <Link
                    to="/work"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group"
                  >
                    {item}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Anirudh Sriram. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Uses</Link>
            <Link to="/" className="hover:text-foreground transition-colors">Colophon</Link>
            <Link to="/" className="hover:text-foreground transition-colors">RSS Feed</Link>
            <Link to="/" className="hover:text-foreground transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
