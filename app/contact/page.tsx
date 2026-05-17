import { Mail, Clock, MapPin, Phone } from 'lucide-react'

const infoCards = [
  {
    icon: Mail,
    title: 'Email Us',
    value: 'mauli.enterprises734@gmail.com',
    href: 'mailto:mauli.enterprises734@gmail.com',
  },
  {
    icon: Phone,
    title: 'Call Us',
    value: '+91 XXXXX XXXXX',
    href: 'tel:+91XXXXXXXXXX',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Nagpur, Maharashtra — Pan-India Service',
    href: null,
  },
  {
    icon: Clock,
    title: 'Business Hours',
    value: 'Mon–Sat, 9:00 AM – 6:00 PM',
    href: null,
  },
]

const productOptions = [
  'Conveyors & Material Flow',
  'Hoists, Cranes & Lifting',
  'Forklifts & Pallet Trucks',
  'Hydraulic Systems',
  'Industrial Storage',
  'Safety Equipment',
  'Annual Maintenance Contract (AMC)',
  'Custom Engineering',
  'Spare Parts & Repairs',
  'Other',
]

export default function ContactPage() {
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
            Reach Out
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Contact Us
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Have a requirement or a question? Send us a message and our team will get back to you within 24 business hours.
          </p>
        </div>
      </section>

      {/* Contact Split */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Info Cards */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--brand-steel)' }}>
                Get in Touch
              </h2>
              {infoCards.map(({ icon: Icon, title, value, href }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 p-5 rounded-xl border border-border"
                  style={{ background: 'var(--brand-slate-card)' }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: 'var(--brand-amber-dim)' }}
                  >
                    <Icon className="w-5 h-5" style={{ color: 'var(--brand-amber)' }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">{title}</p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm font-medium break-all transition-opacity hover:opacity-70"
                        style={{ color: 'var(--brand-steel)' }}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium" style={{ color: 'var(--brand-steel)' }}>{value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div
                className="mt-6 p-5 rounded-xl"
                style={{ background: 'var(--brand-amber-dim)' }}
              >
                <p className="text-sm font-semibold mb-1" style={{ color: 'var(--brand-amber)' }}>
                  Quick Tip
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Include your product interest, facility location, and approximate quantity in your message for a faster, more accurate quote.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div
              className="lg:col-span-2 rounded-2xl border border-border p-8 md:p-10"
              style={{ background: 'var(--brand-slate-card)' }}
            >
              <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--brand-steel)' }}>
                Send Us a Message
              </h2>
              <p className="text-sm text-muted-foreground mb-8">
                Fill out the form below and we&apos;ll prepare a tailored response for your requirement.
              </p>

              <form
                action="mailto:mauli.enterprises734@gmail.com"
                method="POST"
                encType="text/plain"
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="Name"
                      required
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition-shadow focus:ring-2"
                      style={{ '--tw-ring-color': 'var(--brand-amber)' } as React.CSSProperties}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="Company"
                      placeholder="Your company / factory name"
                      className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition-shadow focus:ring-2"
                      style={{ '--tw-ring-color': 'var(--brand-amber)' } as React.CSSProperties}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="Email"
                      required
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition-shadow focus:ring-2"
                      style={{ '--tw-ring-color': 'var(--brand-amber)' } as React.CSSProperties}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="Phone"
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition-shadow focus:ring-2"
                      style={{ '--tw-ring-color': 'var(--brand-amber)' } as React.CSSProperties}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Product / Service Interest
                  </label>
                  <select
                    name="Product Interest"
                    className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition-shadow focus:ring-2"
                    style={{ '--tw-ring-color': 'var(--brand-amber)' } as React.CSSProperties}
                  >
                    <option value="">Select a category...</option>
                    {productOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Your Requirements *
                  </label>
                  <textarea
                    name="Message"
                    required
                    rows={5}
                    placeholder="Describe your requirement — product type, capacity, quantity, facility location, timeline..."
                    className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition-shadow focus:ring-2 resize-none"
                    style={{ '--tw-ring-color': 'var(--brand-amber)' } as React.CSSProperties}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90"
                  style={{ background: 'var(--brand-amber)', color: 'var(--brand-steel)' }}
                >
                  Send Enquiry →
                </button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting, you agree we may contact you about this enquiry. We respond within 24 business hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom strip */}
      <section className="py-10" style={{ background: 'var(--brand-slate)' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-muted-foreground text-sm">
            Prefer to email directly?{' '}
            <a
              href="mailto:mauli.enterprises734@gmail.com"
              className="font-semibold transition-opacity hover:opacity-70"
              style={{ color: 'var(--brand-amber)' }}
            >
              mauli.enterprises734@gmail.com
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
