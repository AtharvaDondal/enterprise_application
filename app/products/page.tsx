import Link from 'next/link'
import { Workflow, ChevronsUp, Truck, Gauge, Warehouse, ShieldCheck, ArrowRight, Mail } from 'lucide-react'

const products = [
  {
    icon: Workflow,
    name: 'Conveyors & Material Flow',
    description: 'Automated material transport solutions for continuous production lines, warehouses, and assembly plants. Our conveyor systems are engineered for heavy loads, long distances, and harsh industrial environments.',
    items: ['Belt Conveyors', 'Roller Conveyors', 'Chain Conveyors', 'Screw Conveyors', 'Slat Conveyors'],
  },
  {
    icon: ChevronsUp,
    name: 'Hoists, Cranes & Lifting',
    description: 'Safe and efficient vertical lifting equipment for factories, fabrication shops, and loading bays. From small chain hoists to heavy-duty EOT cranes, we cover every lifting requirement.',
    items: ['Electric Chain Hoists', 'EOT Cranes', 'Jib Cranes', 'Gantry Cranes', 'Wire Rope Hoists'],
  },
  {
    icon: Truck,
    name: 'Forklifts & Pallet Trucks',
    description: "Reliable material handling vehicles for loading docks, warehouses, and manufacturing floors. We supply electric, diesel, and LPG-powered options to match your facility's requirements.",
    items: ['Electric Forklifts', 'Diesel Forklifts', 'Reach Trucks', 'Pallet Trucks (Manual & Electric)', 'Stackers'],
  },
  {
    icon: Gauge,
    name: 'Hydraulic Systems',
    description: 'High-pressure hydraulic equipment for heavy-duty pressing, clamping, and power transmission. Our hydraulic solutions are built for precision and durability in demanding industrial cycles.',
    items: ['Hydraulic Power Packs', 'Hydraulic Cylinders', 'Press Machines', 'Hydraulic Pumps', 'Control Valves'],
  },
  {
    icon: Warehouse,
    name: 'Industrial Storage',
    description: 'Maximize your floor-to-ceiling space with smart storage systems. From pallet racking for bulk goods to mezzanine floors for multi-level operations, we design and install complete storage solutions.',
    items: ['Heavy Duty Pallet Racking', 'Cantilever Racking', 'Mezzanine Floors', 'Slotted Angle Shelving', 'Mobile Racking Systems'],
  },
  {
    icon: ShieldCheck,
    name: 'Safety Equipment',
    description: 'Protect your workforce and comply with industrial safety regulations. We supply and install a comprehensive range of fall protection, machine guarding, and site safety equipment.',
    items: ['Fall Arrest Systems', 'Safety Nets & Barriers', 'Machine Guards', 'Safety Signage', 'PPE Storage Stations'],
  },
]

export default function ProductsPage() {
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
            Our Catalog
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Industrial Product Range
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Complete material handling and industrial machinery solutions — from conveyors to cranes, all under one roof.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold tracking-wider uppercase mb-3" style={{ color: 'var(--brand-amber)' }}>
              6 Product Categories
            </p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--brand-steel)' }}>
              Everything Your Plant Needs
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Click &quot;Enquire Now&quot; on any category to get pricing, availability, and technical specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(({ icon: Icon, name, description, items }) => (
              <div
                key={name}
                className="group rounded-2xl border border-border p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
                style={{ background: 'var(--brand-slate-card)' }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 shrink-0 transition-colors"
                  style={{ background: 'var(--brand-amber-dim)' }}
                >
                  <Icon className="w-7 h-7" style={{ color: 'var(--brand-amber)' }} />
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ color: 'var(--brand-steel)' }}>{name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{description}</p>
                <ul className="space-y-1.5 mb-6 flex-1">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--brand-amber)' }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:mauli.enterprises734@gmail.com?subject=Enquiry: ${encodeURIComponent(name)}&body=Hello,%0A%0AI am interested in ${encodeURIComponent(name)}. Please send me pricing and availability details.%0A%0AThank you.`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-90 mt-auto"
                  style={{ background: 'var(--brand-amber)', color: 'var(--brand-steel)' }}
                >
                  <Mail className="w-4 h-4" />
                  Enquire Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Solutions */}
      <section className="py-20" style={{ background: 'var(--brand-slate)' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold tracking-wider uppercase mb-3" style={{ color: 'var(--brand-amber)' }}>
            Custom Orders
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--brand-steel)' }}>
            Need a Custom Configuration?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Don&apos;t see exactly what you need? Our engineers work with your team to design and source equipment tailored to your specific operational requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:mauli.enterprises734@gmail.com?subject=Custom Equipment Requirement&body=Hello,%0A%0AI need a custom industrial equipment solution. Here are my requirements:%0A%0A[Please describe your needs]%0A%0AThank you."
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: 'var(--brand-amber)', color: 'var(--brand-steel)' }}
            >
              <Mail className="w-4 h-4" />
              Discuss Custom Requirements
            </a>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm border-2 transition-colors hover:bg-white"
              style={{ borderColor: 'var(--brand-steel)', color: 'var(--brand-steel)' }}
            >
              View Our Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
