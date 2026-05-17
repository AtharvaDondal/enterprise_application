import Link from 'next/link'
import { Cog } from 'lucide-react'
import MobileMenu from '@/components/mobile-menu'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Services', href: '/services' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10"
      style={{ background: 'var(--brand-steel)' }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between relative">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: 'var(--brand-amber)' }}
          >
            <Cog className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-bold text-white text-sm leading-none tracking-wider">MAULI</p>
            <p className="text-[10px] text-white/60 leading-none tracking-wide mt-0.5">Material Handling</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/75 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
          style={{ background: 'var(--brand-amber)', color: 'oklch(0.22 0.06 240)' }}
        >
          Get a Quote
        </Link>

        {/* Mobile Menu */}
        <MobileMenu />
      </nav>
    </header>
  )
}
