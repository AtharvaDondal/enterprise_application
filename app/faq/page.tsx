import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const faqs = [
  {
    category: 'General',
    questions: [
      {
        q: 'What types of machinery does Mauli supply?',
        a: 'We supply a wide range of industrial machinery including conveyors, hoists, EOT cranes, forklifts, pallet trucks, hydraulic systems, industrial storage solutions (racking, mezzanine floors), and safety equipment. We serve factories, warehouses, and manufacturing plants across India.',
      },
      {
        q: 'Which industries do you serve?',
        a: 'We serve a diverse range of industries including automotive, pharmaceuticals, food processing, chemicals, textiles, logistics & warehousing, steel & fabrication, and general manufacturing. If your industry involves moving or storing materials, we have a solution for you.',
      },
      {
        q: 'Do you supply both new and refurbished equipment?',
        a: 'We primarily supply new, certified equipment from reputed manufacturers. In some cases, we can source quality-tested refurbished machinery at competitive prices. Please mention your preference when you enquire.',
      },
    ],
  },
  {
    category: 'Products & Ordering',
    questions: [
      {
        q: 'How do I enquire about a product?',
        a: 'You can email us at mauli.enterprises734@gmail.com with your requirement, or use the Contact Us form on our website. Please mention the product type, approximate capacity/size, and your facility location for a faster response.',
      },
      {
        q: 'Can you handle custom or non-standard equipment requirements?',
        a: 'Yes. Our engineering team works with your requirements to design or source equipment that fits your exact specifications. This includes non-standard dimensions, special materials, and unique operational conditions.',
      },
      {
        q: 'What is the minimum order quantity?',
        a: 'There is no minimum order quantity. We serve both single-unit buyers and clients requiring large-scale plant equipment. Every order receives the same level of attention and professionalism.',
      },
    ],
  },
  {
    category: 'Delivery & Installation',
    questions: [
      {
        q: 'Do you deliver across India?',
        a: 'Yes, we offer pan-India delivery. We have a logistics network that covers all major industrial zones, including Tier 2 and Tier 3 cities. Delivery timelines depend on the product and destination.',
      },
      {
        q: 'Do you provide installation services?',
        a: 'Absolutely. We offer professional installation and commissioning for all equipment we supply. Our certified engineers handle on-site setup, testing, and operator training before final handover.',
      },
      {
        q: 'How long does delivery and installation take?',
        a: 'For standard products, delivery typically takes 2–4 weeks from order confirmation. Custom equipment may take 4–10 weeks. Installation is scheduled after delivery and usually takes 1–5 days depending on the complexity.',
      },
    ],
  },
  {
    category: 'After-Sales Support',
    questions: [
      {
        q: 'What warranty do your products carry?',
        a: 'Warranty periods vary by product and manufacturer — typically 12 months from the date of commissioning. We provide full documentation of warranty terms at the time of purchase and handle warranty claims on your behalf.',
      },
      {
        q: 'Do you offer maintenance contracts?',
        a: 'Yes, we offer Annual Maintenance Contracts (AMC) that include scheduled preventive maintenance, priority breakdown response, and spare parts supply at preferential rates. AMC plans are customized to your equipment and usage.',
      },
      {
        q: 'How quickly can you respond to a breakdown?',
        a: 'For AMC clients, we aim to respond within 24 hours and have an engineer on-site within 48 hours for most locations. For non-AMC clients, we offer best-effort support. Emergency spare parts can be dispatched within 48 hours.',
      },
    ],
  },
]

export default function FaqPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: 'var(--hero-gradient)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-20 w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: 'var(--brand-amber)' }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
          <p className="text-sm font-medium mb-4 tracking-widest uppercase" style={{ color: 'var(--brand-amber)' }}>
            Help Center
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Find quick answers to common questions about our products, services, delivery, and support.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          {faqs.map(({ category, questions }) => (
            <div key={category} className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1" style={{ background: 'var(--brand-amber-dim)' }} />
                <span
                  className="text-xs font-bold tracking-widest uppercase px-3"
                  style={{ color: 'var(--brand-amber)' }}
                >
                  {category}
                </span>
                <div className="h-px flex-1" style={{ background: 'var(--brand-amber-dim)' }} />
              </div>

              <div className="space-y-3">
                {questions.map(({ q, a }) => (
                  <details
                    key={q}
                    className="group rounded-xl border border-border overflow-hidden"
                  >
                    <summary
                      className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer font-semibold text-sm select-none list-none hover:bg-muted/30 transition-colors"
                      style={{ color: 'var(--brand-steel)' }}
                    >
                      <span>{q}</span>
                      <span
                        className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all group-open:rotate-45"
                        style={{ background: 'var(--brand-amber-dim)', color: 'var(--brand-amber)' }}
                      >
                        +
                      </span>
                    </summary>
                    <div className="px-6 pb-5 pt-1 text-sm text-muted-foreground leading-relaxed border-t border-border">
                      {a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}

          {/* Still have questions */}
          <div
            className="mt-8 rounded-2xl p-8 text-center"
            style={{ background: 'var(--brand-slate)' }}
          >
            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--brand-steel)' }}>
              Still have questions?
            </h3>
            <p className="text-muted-foreground text-sm mb-5">
              Our team is happy to help. Reach out directly and we&apos;ll get back to you within 24 hours.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: 'var(--brand-amber)', color: 'var(--brand-steel)' }}
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
