import Link from 'next/link'
import { Cog, Mail, Clock, MapPin } from 'lucide-react'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Services', href: '/services' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--brand-steel)' }} className="text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <Link href="/" className="flex items-center gap-2.5 mb-4">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: 'var(--brand-amber)' }}
            >
              <Cog className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-white text-sm leading-none tracking-wider">MAULI</p>
              <p className="text-[10px] text-white/60 leading-none tracking-wide mt-0.5">Material Handling</p>
            </div>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed mb-5">
            Industrial-grade material handling and machinery solutions. Trusted by 200+ factories across India for over 15 years.
          </p>
          <a
            href="mailto:mauli.enterprises734@gmail.com"
            className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-80"
            style={{ color: 'var(--brand-amber)' }}
          >
            <Mail className="w-4 h-4" />
            mauli.enterprises734@gmail.com
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-white mb-5 text-sm tracking-wider uppercase">Quick Links</h3>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold text-white mb-5 text-sm tracking-wider uppercase">Get in Touch</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--brand-amber)' }} />
              <a
                href="mailto:mauli.enterprises734@gmail.com"
                className="text-sm text-white/60 hover:text-white transition-colors break-all"
              >
                mauli.enterprises734@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--brand-amber)' }} />
              <span className="text-sm text-white/60">Mon–Sat, 9:00 AM – 6:00 PM</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--brand-amber)' }} />
              <span className="text-sm text-white/60">Pan-India Delivery &amp; Installation</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Mauli Material Handling and Industrial Solution. All rights reserved.
          </p>
          <p className="text-xs text-white/30">Serving industries across India</p>
        </div>
      </div>
    </footer>
  )
}
