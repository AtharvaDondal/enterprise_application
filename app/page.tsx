import Link from 'next/link'
import { ArrowRight, Workflow, ChevronsUp, Truck, Gauge, Warehouse, ShieldCheck, CheckCircle2, Star } from 'lucide-react'
import StatsCounter from '@/components/stats-counter'

const productCategories = [
  { icon: Workflow, name: 'Conveyors & Material Flow', desc: 'Belt, roller, chain, and screw conveyors for automated material movement.' },
  { icon: ChevronsUp, name: 'Hoists, Cranes & Lifting', desc: 'Electric hoists, EOT cranes, jib cranes, and heavy lifting systems.' },
  { icon: Truck, name: 'Forklifts & Pallet Trucks', desc: 'Diesel, electric, and LPG forklifts plus reach trucks and stackers.' },
  { icon: Gauge, name: 'Hydraulic Systems', desc: 'Hydraulic power packs, cylinders, press machines, and control valves.' },
  { icon: Warehouse, name: 'Industrial Storage', desc: 'Heavy-duty racking, mezzanine floors, and modular shelving systems.' },
  { icon: ShieldCheck, name: 'Safety Equipment', desc: 'Fall protection, safety barriers, machine guards, and PPE systems.' },
]

const testimonials = [
  {
    quote: 'Mauli supplied and installed our complete conveyor system within the promised timeline. Excellent quality and professional service from start to finish.',
    name: 'R. Sharma',
    role: 'Production Manager',
    company: 'Auto Parts Manufacturer, Pune',
  },
  {
    quote: "We've relied on their hydraulic systems for over 5 years. Reliable equipment, competitive pricing, and responsive after-sales support every single time.",
    name: 'A. Patel',
    role: 'Plant Engineer',
    company: 'Chemical Processing Unit, Ahmedabad',
  },
  {
    quote: 'Best material handling solutions provider in our region. They understood our warehouse constraints and recommended the perfect racking system.',
    name: 'V. Singh',
    role: 'Operations Head',
    company: 'Logistics Company, Mumbai',
  },
]

const whyUsPoints = [
  'ISO Certified & BIS Approved Equipment',
  'Pan-India Delivery & Professional Installation',
  'Post-Sale Technical Support & AMC Plans',
  'Competitive Pricing for All Order Sizes',
  'Experienced Engineering & Sales Team',
  'Emergency Spare Parts in 48 Hours',
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden" style={{ background: 'var(--hero-gradient)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-16 right-10 w-96 h-96 rounded-full blur-3xl opacity-15" style={{ background: 'var(--brand-amber)' }} />
          <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full blur-3xl opacity-10" style={{ background: 'var(--brand-amber)' }} />
          <div className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full blur-3xl opacity-5" style={{ background: 'var(--brand-amber)' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="max-w-3xl">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase mb-8"
              style={{ background: 'var(--brand-amber-dim)', color: 'var(--brand-amber)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--brand-amber)' }} />
              Trusted Industrial Partner Since 2009
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6">
              Powering Industries<br />
              with{' '}
              <span style={{ color: 'var(--brand-amber)' }}>Precision</span>{' '}
              &amp;<br />
              Reliability
            </h1>

            <p className="text-lg md:text-xl text-white/70 max-w-xl leading-relaxed mb-10">
              Complete material handling and industrial machinery solutions for factories, warehouses, and manufacturing plants across India.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-opacity hover:opacity-90"
                style={{ background: 'var(--brand-amber)', color: 'var(--brand-steel)' }}
              >
                Explore Products <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-sm border-2 border-white/30 text-white transition-colors hover:bg-white/10"
              >
                Get a Quote
              </Link>
            </div>

            <div className="flex items-center gap-6 mt-10 pt-10 border-t border-white/10">
              {[
                { value: '500+', label: 'Products' },
                { value: '200+', label: 'Clients' },
                { value: '15+', label: 'Years' },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p className="text-2xl font-black" style={{ color: 'var(--brand-amber)' }}>{value}</p>
                  <p className="text-xs text-white/50 uppercase tracking-wider">{label}</p>
                </div>
              ))}
              <div className="h-10 w-px bg-white/20 mx-2" />
              <p className="text-sm text-white/60 max-w-[160px] leading-snug">Pan-India delivery &amp; installation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-14" style={{ background: 'var(--brand-amber)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 500, suffix: '+', label: 'Products Delivered' },
              { value: 200, suffix: '+', label: 'Industrial Clients' },
              { value: 15, suffix: '+', label: 'Years of Experience' },
              { value: 98, suffix: '%', label: 'Client Satisfaction' },
            ].map(({ value, suffix, label }) => (
              <div key={label}>
                <p className="text-4xl md:text-5xl font-black" style={{ color: 'var(--brand-steel)' }}>
                  <StatsCounter value={value} suffix={suffix} />
                </p>
                <p className="text-sm font-semibold mt-1 opacity-70" style={{ color: 'var(--brand-steel)' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold tracking-wider uppercase mb-3" style={{ color: 'var(--brand-amber)' }}>
              What We Offer
            </p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--brand-steel)' }}>
              Our Product Range
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Complete industrial solutions under one roof — from a single hoist to a fully automated plant setup.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map(({ icon: Icon, name, desc }) => (
              <Link
                key={name}
                href="/products"
                className="group rounded-2xl border border-border p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                style={{ background: 'var(--brand-slate-card)' }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'var(--brand-amber-dim)' }}
                >
                  <Icon className="w-6 h-6" style={{ color: 'var(--brand-amber)' }} />
                </div>
                <h3 className="font-bold mb-2 text-sm" style={{ color: 'var(--brand-steel)' }}>{name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                <p
                  className="text-xs font-semibold mt-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: 'var(--brand-amber)' }}
                >
                  View Details <ArrowRight className="w-3 h-3" />
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm border-2 transition-colors hover:bg-brand-amber hover:text-white"
              style={{ borderColor: 'var(--brand-steel)', color: 'var(--brand-steel)' }}
            >
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24" style={{ background: 'var(--brand-slate)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-semibold tracking-wider uppercase mb-3" style={{ color: 'var(--brand-amber)' }}>
                Why Partner With Us
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: 'var(--brand-steel)' }}>
                Built for Industrial Demands
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We combine an extensive product catalog, experienced engineers, and a customer-first mindset to deliver solutions that actually work — on the floor, not just on paper.
              </p>
              <div className="space-y-3">
                {whyUsPoints.map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: 'var(--brand-amber)' }} />
                    <span className="text-sm font-medium" style={{ color: 'var(--brand-steel)' }}>{point}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90"
                  style={{ background: 'var(--brand-amber)', color: 'var(--brand-steel)' }}
                >
                  Learn About Us <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border-2 transition-colors"
                  style={{ borderColor: 'var(--brand-steel)', color: 'var(--brand-steel)' }}
                >
                  Our Services
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl p-8 relative overflow-hidden" style={{ background: 'var(--hero-gradient)' }}>
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-2xl opacity-20" style={{ background: 'var(--brand-amber)' }} />
                <div className="relative">
                  <p className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-5">At a Glance</p>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { val: '500+', label: 'Products' },
                      { val: '200+', label: 'Clients' },
                      { val: '15+', label: 'Years' },
                      { val: '98%', label: 'Satisfaction' },
                    ].map(({ val, label }) => (
                      <div key={label} className="bg-white/10 rounded-xl p-4">
                        <p className="text-2xl font-black" style={{ color: 'var(--brand-amber)' }}>{val}</p>
                        <p className="text-xs text-white/60 mt-0.5">{label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 space-y-2">
                    {['Pan-India delivery', 'Professional installation', 'AMC support available'].map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-white/70">
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--brand-amber)' }} />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold tracking-wider uppercase mb-3" style={{ color: 'var(--brand-amber)' }}>
              Client Stories
            </p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--brand-steel)' }}>
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(({ quote, name, role, company }) => (
              <div
                key={name}
                className="rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow"
                style={{ background: 'var(--brand-slate-card)' }}
              >
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" style={{ color: 'var(--brand-amber)' }} />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed italic mb-6">&ldquo;{quote}&rdquo;</p>
                <div>
                  <p className="font-bold text-sm" style={{ color: 'var(--brand-steel)' }}>{name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{role}</p>
                  <p className="text-xs text-muted-foreground">{company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-28 relative overflow-hidden" style={{ background: 'var(--hero-gradient)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-5 right-10 w-72 h-72 rounded-full blur-3xl opacity-15" style={{ background: 'var(--brand-amber)' }} />
          <div className="absolute bottom-5 left-20 w-48 h-48 rounded-full blur-3xl opacity-10" style={{ background: 'var(--brand-amber)' }} />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold tracking-wider uppercase mb-4" style={{ color: 'var(--brand-amber)' }}>
            Ready to get started?
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-5">
            Ready to Equip<br />Your Facility?
          </h2>
          <p className="text-lg text-white/70 max-w-xl mx-auto mb-10">
            Get in touch for a custom quote tailored to your exact requirements. Our team responds within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl font-bold text-sm transition-opacity hover:opacity-90"
              style={{ background: 'var(--brand-amber)', color: 'var(--brand-steel)' }}
            >
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-10 py-4 rounded-xl font-bold text-sm border-2 border-white/30 text-white transition-colors hover:bg-white/10"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
