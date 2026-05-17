import Link from 'next/link'
import { Target, Eye, Heart, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react'

const milestones = [
  { year: '2009', event: 'Founded in Maharashtra, started with conveyor systems' },
  { year: '2013', event: 'Expanded to 5 states, added crane & hoist product line' },
  { year: '2018', event: 'Crossed 100 industrial clients, launched AMC services' },
  { year: '2024', event: '200+ active clients, Pan-India delivery & installation' },
]

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To deliver reliable, safe, and high-performance industrial equipment that powers manufacturing excellence across India.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description: 'To be the most trusted industrial solutions partner for factories and manufacturers from coast to coast.',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description: 'Integrity in every deal, quality in every product, and a customer-first approach that keeps clients coming back.',
  },
]

const certifications = [
  'ISO 9001:2015 Certified',
  'CE Marked Equipment',
  'BIS Approved Products',
  'OHSAS Compliant Operations',
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: 'var(--hero-gradient)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-20 w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: 'var(--brand-amber)' }} />
          <div className="absolute bottom-0 left-10 w-48 h-48 rounded-full blur-3xl opacity-10" style={{ background: 'var(--brand-amber)' }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
          <p className="text-sm font-medium mb-4 tracking-widest uppercase" style={{ color: 'var(--brand-amber)' }}>
            Our Story
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            About Mauli Material<br />Handling
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            A legacy built on industrial trust — delivering precision machinery and end-to-end material handling solutions for over 15 years.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-sm font-semibold tracking-wider uppercase mb-3" style={{ color: 'var(--brand-amber)' }}>
                Who We Are
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: 'var(--brand-steel)' }}>
                Serving Industries for Over 15 Years
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Mauli Material Handling and Industrial Solution was founded with a singular vision — to bring world-class industrial machinery within reach of every factory and manufacturer in India. What started as a small operation in Maharashtra has grown into a trusted pan-India supplier.
                </p>
                <p>
                  We specialize in conveyors, hoists, cranes, forklifts, hydraulic systems, industrial storage, and safety equipment. Every product we supply is carefully vetted for quality, safety compliance, and long-term reliability.
                </p>
                <p>
                  Our team of experienced engineers and sales professionals works closely with clients to understand their operational needs and recommend the right solutions — not just the most expensive ones.
                </p>
              </div>

              {/* Timeline */}
              <div className="mt-10">
                {milestones.map((m, i) => (
                  <div key={m.year} className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-white" style={{ background: 'var(--brand-amber)' }}>
                        {i + 1}
                      </div>
                      {i < milestones.length - 1 && (
                        <div className="w-px flex-1 my-1 opacity-30" style={{ background: 'var(--brand-amber)' }} />
                      )}
                    </div>
                    <div className="pb-8">
                      <p className="font-bold text-sm" style={{ color: 'var(--brand-amber)' }}>{m.year}</p>
                      <p className="text-sm text-muted-foreground mt-1">{m.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual card */}
            <div className="relative">
              <div className="rounded-2xl p-8 relative overflow-hidden" style={{ background: 'var(--hero-gradient)' }}>
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-2xl opacity-20" style={{ background: 'var(--brand-amber)' }} />
                <div className="relative grid grid-cols-2 gap-4">
                  {[
                    { value: '500+', label: 'Products Supplied' },
                    { value: '200+', label: 'Active Clients' },
                    { value: '15+', label: 'Years Experience' },
                    { value: '98%', label: 'Client Satisfaction' },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/10 rounded-xl p-5 text-white">
                      <p className="text-3xl font-bold" style={{ color: 'var(--brand-amber)' }}>{stat.value}</p>
                      <p className="text-sm text-white/70 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-white/10">
                  <p className="text-white/70 text-sm leading-relaxed">
                    From single-unit purchases to large-scale plant setups — we handle projects of every size with equal dedication.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20" style={{ background: 'var(--brand-slate)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold tracking-wider uppercase mb-3" style={{ color: 'var(--brand-amber)' }}>
              Our Foundation
            </p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--brand-steel)' }}>
              Mission, Vision &amp; Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl p-8 border border-border bg-white hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: 'var(--brand-amber-dim)' }}>
                  <Icon className="w-6 h-6" style={{ color: 'var(--brand-amber)' }} />
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ color: 'var(--brand-steel)' }}>{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-wider uppercase mb-3" style={{ color: 'var(--brand-amber)' }}>
              Compliance
            </p>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--brand-steel)' }}>
              Certifications &amp; Standards
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              All our products and operations meet stringent national and international quality standards.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert) => (
              <div key={cert} className="flex items-center gap-3 p-5 rounded-xl border-2 bg-white" style={{ borderColor: 'var(--brand-amber-dim)' }}>
                <ShieldCheck className="w-6 h-6 shrink-0" style={{ color: 'var(--brand-amber)' }} />
                <span className="font-semibold text-sm" style={{ color: 'var(--brand-steel)' }}>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-16" style={{ background: 'var(--brand-slate)' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: 'var(--brand-steel)' }}>
            What Makes Us Different
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 text-left">
            {[
              'Dedicated relationship manager for every client',
              'Site survey & needs assessment before every large order',
              'On-time delivery with GPS-tracked logistics',
              'Post-installation testing & commissioning',
              'Multi-brand inventory — always the right fit',
              'Emergency spare parts dispatch within 48 hours',
            ].map((point) => (
              <div key={point} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-border">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--brand-amber)' }} />
                <span className="text-sm text-muted-foreground">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 relative overflow-hidden" style={{ background: 'var(--hero-gradient)' }}>
        <div className="absolute top-5 right-10 w-64 h-64 rounded-full blur-3xl opacity-15 pointer-events-none" style={{ background: 'var(--brand-amber)' }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Ready to Partner With Us?</h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Let us help you find the right industrial solution for your facility.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: 'var(--brand-amber)', color: 'var(--brand-steel)' }}
            >
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl font-semibold text-sm border-2 border-white/30 text-white transition-colors hover:bg-white/10"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
