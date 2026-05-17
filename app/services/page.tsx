import Link from 'next/link'
import { Wrench, CalendarCheck, Settings2, Package, CheckCircle2, ArrowRight, Mail } from 'lucide-react'

const services = [
  {
    icon: Wrench,
    name: 'Supply & Installation',
    description: 'We don\'t just deliver equipment — we install it. Our certified engineers handle the complete setup, commissioning, and handover of every machine, ensuring your line is operational from day one.',
    features: [
      'Site assessment before supply',
      'Professional installation team',
      'Commissioning & trial runs',
      'Operator training included',
      'Handover documentation',
    ],
  },
  {
    icon: CalendarCheck,
    name: 'Annual Maintenance Contracts (AMC)',
    description: 'Protect your investment with scheduled preventive maintenance. Our AMC plans include regular inspections, lubrication, adjustments, and priority breakdown response to minimize downtime.',
    features: [
      'Quarterly scheduled servicing',
      'Priority breakdown support',
      'Genuine spare parts supply',
      'Maintenance logs & reports',
      'Dedicated service engineer',
    ],
  },
  {
    icon: Settings2,
    name: 'Custom Engineering',
    description: 'When standard equipment won\'t do, our engineering team designs bespoke solutions. From conveyor layouts to custom lifting fixtures, we engineer to your exact specifications and space constraints.',
    features: [
      'Detailed needs analysis',
      'CAD design & drawings',
      'Material & capacity engineering',
      'Prototype & testing phase',
      'Full installation & commissioning',
    ],
  },
  {
    icon: Package,
    name: 'Spare Parts & Repairs',
    description: 'Keep your machines running with fast access to genuine spare parts and expert repair services. We maintain a ready inventory of common wear parts and offer emergency repair dispatch.',
    features: [
      'Large spare parts inventory',
      '48-hour emergency dispatch',
      'On-site & workshop repairs',
      'Component refurbishment',
      'Multi-brand compatibility',
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: 'var(--hero-gradient)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-20 w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: 'var(--brand-amber)' }} />
          <div className="absolute bottom-0 left-10 w-56 h-56 rounded-full blur-3xl opacity-10" style={{ background: 'var(--brand-amber)' }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
          <p className="text-sm font-medium mb-4 tracking-widest uppercase" style={{ color: 'var(--brand-amber)' }}>
            What We Offer
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Industrial Services
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Beyond supply — we provide end-to-end services to keep your machinery running at peak performance, year after year.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold tracking-wider uppercase mb-3" style={{ color: 'var(--brand-amber)' }}>
              Our Services
            </p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--brand-steel)' }}>
              Full Lifecycle Support
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              From procurement to long-term maintenance, we are your single point of contact for all industrial machinery needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map(({ icon: Icon, name, description, features }) => (
              <div
                key={name}
                className="rounded-2xl border border-border p-8 hover:shadow-xl transition-all duration-300 flex flex-col"
                style={{ background: 'var(--brand-slate-card)' }}
              >
                <div className="flex items-start gap-5 mb-5">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'var(--brand-amber-dim)' }}
                  >
                    <Icon className="w-7 h-7" style={{ color: 'var(--brand-amber)' }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold" style={{ color: 'var(--brand-steel)' }}>{name}</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{description}</p>
                <ul className="space-y-2 mb-7 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--brand-amber)' }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:mauli.enterprises734@gmail.com?subject=Service Enquiry: ${encodeURIComponent(name)}&body=Hello,%0A%0AI am interested in your ${encodeURIComponent(name)} service. Please get in touch with more details.%0A%0AThank you.`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{ background: 'var(--brand-amber)', color: 'var(--brand-steel)' }}
                >
                  <Mail className="w-4 h-4" />
                  Enquire About This Service
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20" style={{ background: 'var(--brand-slate)' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-wider uppercase mb-3" style={{ color: 'var(--brand-amber)' }}>
              How It Works
            </p>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--brand-steel)' }}>
              Our Service Process
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Initial Enquiry', desc: 'Reach out via email or phone. Describe your requirement.' },
              { step: '02', title: 'Site Assessment', desc: 'Our engineer visits to assess your space and needs.' },
              { step: '03', title: 'Custom Quote', desc: 'We prepare a detailed, transparent proposal.' },
              { step: '04', title: 'Execution', desc: 'Supply, install, commission, and hand over — on time.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-white rounded-2xl p-6 border border-border text-center">
                <p className="text-4xl font-black mb-3 opacity-20" style={{ color: 'var(--brand-steel)' }}>{step}</p>
                <h4 className="font-bold mb-2" style={{ color: 'var(--brand-steel)' }}>{title}</h4>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 relative overflow-hidden" style={{ background: 'var(--hero-gradient)' }}>
        <div className="absolute top-5 right-10 w-64 h-64 rounded-full blur-3xl opacity-15 pointer-events-none" style={{ background: 'var(--brand-amber)' }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Need a Service Quote?</h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Get in touch and our team will respond within 24 business hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: 'var(--brand-amber)', color: 'var(--brand-steel)' }}
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl font-semibold text-sm border-2 border-white/30 text-white transition-colors hover:bg-white/10"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
