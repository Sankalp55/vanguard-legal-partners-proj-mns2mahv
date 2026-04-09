import { PricingTable } from '@/components/blocks/PricingTable'
import { TestimonialsAnimated } from '@/components/blocks/TestimonialsAnimated'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTAGradient } from '@/components/blocks/CTAGradient'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { ParallaxScroll } from '@/components/ui/effects/ParallaxScroll'

export default function PricingPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h1 className="font-[family-name:var(--font-heading)] text-5xl md:text-7xl leading-tight">
                Transparent engagement options for corporate matters
              </h1>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                We scope work to the decision at hand. Choose a structured starting point, then
                expand only where it adds value. Pricing is indicative and subject to conflicts
                check, jurisdiction, and matter complexity.
              </p>
              <div className="mt-10 flex gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-5 py-3 text-sm"
                >
                  Get a scoped quote
                </a>
                <a
                  href="#plans"
                  className="inline-flex items-center justify-center rounded-xl border bg-card px-5 py-3 text-sm"
                >
                  See what’s included
                </a>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                No results are guaranteed. Attorney Advertising.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border bg-card shadow-none overflow-hidden">
                <img src="/images/hero.png" alt="Pricing and scoping" className="w-full h-72 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 md:py-28 bg-muted" id="plans">
        <div className="max-w-7xl mx-auto px-6">
          <PricingTable
            headline="Plans designed for clarity and control"
            subheadline="Select a starting engagement. Complex matters may require custom scoping after conflicts check."
            tiers={[
              {
                name: 'Executive Triage',
                price: '$2,500',
                period: 'one-time',
                features: [
                  '60–90 minute intake call',
                  'Risk map + recommended path',
                  'Document request list and timeline',
                  'Follow-up call within 7 days',
                ],
                ctaLabel: 'Start triage',
                ctaHref: '/contact',
              },
              {
                name: 'Transaction Sprint',
                price: 'From $12,500',
                period: 'one-time',
                features: [
                  'Deal strategy and diligence plan',
                  'Negotiation support + redlines',
                  'Closing checklist and coordination',
                  'Partner-led weekly status cadence',
                ],
                ctaLabel: 'Scope my sprint',
                ctaHref: '/contact',
                highlighted: true,
              },
              {
                name: 'General Counsel Desk',
                price: 'From $7,500',
                period: 'monthly',
                features: [
                  'Monthly advisory hours',
                  'Priority response window',
                  'Template policies and governance support',
                  'Quarterly risk review',
                ],
                ctaLabel: 'Discuss retainer',
                ctaHref: '/contact',
              },
            ]}
          />

          <div className="mt-8 rounded-xl border bg-card p-5 shadow-none">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Disclaimer: Pricing is indicative and subject to conflicts check, jurisdiction, and
              matter complexity. No results are guaranteed.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison (custom table) */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <TracingBeam>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
                  Compare engagements
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Pick the option that matches your timeline and risk profile. If the matter changes
                  midstream (e.g., an investigation expands), we’ll re-scope deliberately rather
                  than letting work drift.
                </p>
                <div className="mt-8 rounded-xl border bg-card shadow-none overflow-hidden">
                  <img
                    src="/images/office.png"
                    alt="Engagement comparison"
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl border bg-card shadow-none overflow-hidden">
                  <div className="p-6 border-b">
                    <p className="text-sm text-muted-foreground">
                      Structured comparison (illustrative)
                    </p>
                  </div>
                  <div className="p-6 overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left">
                          <th className="py-3 pr-4 text-muted-foreground font-medium">Category</th>
                          <th className="py-3 pr-4 font-medium">Executive Triage</th>
                          <th className="py-3 pr-4 font-medium">Transaction Sprint</th>
                          <th className="py-3 font-medium">General Counsel Desk</th>
                        </tr>
                      </thead>
                      <tbody className="text-muted-foreground">
                        {[
                          { label: 'Best for', values: ['Urgent decisions', 'Deal phases', 'Ongoing support'] },
                          { label: 'Partner-led', values: ['Yes', 'Yes', 'Yes'] },
                          { label: 'Written strategy memo', values: ['Yes', 'Optional', 'Quarterly'] },
                          { label: 'Negotiation support', values: ['Limited', 'Yes', 'As needed'] },
                          { label: 'Litigation/investigation add-on', values: ['Assessment', 'By scope', 'By scope'] },
                        ].map((row) => (
                          <tr key={row.label} className="border-t">
                            <td className="py-3 pr-4 text-foreground">{row.label}</td>
                            <td className="py-3 pr-4">{row.values[0]}</td>
                            <td className="py-3 pr-4">{row.values[1]}</td>
                            <td className="py-3">{row.values[2]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="mt-3 text-xs text-muted-foreground">
                  We’ll confirm conflicts before engagement. This table is for planning and is not a
                  guarantee of scope.
                </p>
              </div>
            </div>
          </TracingBeam>
        </div>
      </section>

      {/* Testimonials + gallery */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <TestimonialsAnimated
                headline="Why clients choose structured pricing"
                subheadline="Predictability without sacrificing senior attention."
                testimonials={[
                  {
                    quote:
                      'The triage engagement gave us clarity fast—options, risks, and a timeline we could execute.',
                    name: 'COO',
                    role: 'Industrial services',
                    company: 'Client',
                    imageUrl: '/images/team-1.png',
                  },
                  {
                    quote: 'Their sprint model kept negotiations moving and prevented scope creep.',
                    name: 'Director, Legal Ops',
                    role: 'SaaS company',
                    company: 'Client',
                    imageUrl: '/images/team-2.png',
                  },
                  {
                    quote:
                      'We needed a partner-level sounding board month to month. The retainer fit perfectly.',
                    name: 'Head of Legal',
                    role: 'Consumer products',
                    company: 'Client',
                    imageUrl: '/images/team-3.png',
                  },
                ]}
              />
              <p className="mt-3 text-xs text-muted-foreground">
                Testimonials are sample placeholders; replace with verified client quotes and permissions.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="max-w-3xl">
                <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
                  Predictability with room for judgment
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Structured pricing works when the team is disciplined about scoping, documentation,
                  and communication. We use defined deliverables, clear ownership, and written
                  next-step recommendations so leadership can decide quickly.
                </p>
              </div>
              <div className="mt-8">
                <ParallaxScroll
                  images={[
                    '/images/meeting.png',
                    '/images/handshake.png',
                    '/images/team-1.png',
                    '/images/team-2.png',
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <FAQAccordion
            headline="Pricing FAQ"
            subheadline="A few practical details before you reach out."
            items={[
              {
                question: 'Do you bill hourly?',
                answer:
                  'Yes when appropriate, but we prefer scoped engagements for predictability. We’ll recommend the structure that best matches the matter and timeline.',
              },
              {
                question: 'Can you coordinate with our existing counsel?',
                answer:
                  'Yes. We can provide strategy, negotiation support, or discrete workstreams alongside existing teams—especially when time is tight or narrative control is critical.',
              },
              {
                question: 'Do you offer contingency arrangements?',
                answer:
                  'Typically no for corporate matters. If a hybrid structure makes sense for the risk profile, we can discuss during scoping after conflicts check.',
              },
            ]}
          />
        </div>
      </section>

      <CTAGradient
        headline="Get a scoped plan in 48 hours"
        description="Start with triage. Expand only if it changes the outcome."
        ctaLabel="Request consultation"
        ctaHref="/contact"
      />
    </div>
  )
}
