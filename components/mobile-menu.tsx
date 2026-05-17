'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Services', href: '/services' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export default function MobileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-white p-2 rounded-lg transition-colors hover:bg-white/10"
        aria-label="Toggle menu"
      >
        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {open && (
        <div
          className="md:hidden absolute top-16 left-0 right-0 z-50 border-t border-white/10 shadow-xl"
          style={{ background: 'var(--brand-steel)' }}
        >
          <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-white/80 hover:text-white py-3 px-3 rounded-lg text-sm font-medium transition-colors hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 text-center py-3 px-4 rounded-lg text-sm font-semibold transition-colors"
              style={{ background: 'var(--brand-amber)', color: 'var(--brand-steel)' }}
            >
              Get a Quote
            </Link>
          </nav>
        </div>
      )}
    </>
  )
}
