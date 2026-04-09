'use client'

import { PricingTable } from '@/components/blocks/PricingTable'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { TestimonialsAnimated } from '@/components/blocks/TestimonialsAnimated'
import { CTAGradient } from '@/components/blocks/CTAGradient'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { motion } from 'framer-motion'

export default function PricingPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h1 className="font-[family-name:var(--font-heading)] text-5xl md:text-7xl">
                Transparent fee structures for serious matters.
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                Choose the engagement model that matches your timeline and complexity. We prioritize clarity, scope
                control, and predictable communication—so legal work supports business decisions instead of obscuring
                them.
              </p>

              <div className="bg-muted rounded-xl shadow-md border border-border p-6">
                <h2 className="font-[family-name:var(--font-heading)] text-2xl">Scope controls (standard)</h2>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li>• Defined deliverables and “done” criteria</li>
                  <li>• Decision checkpoints to prevent delay costs</li>
                  <li>• Workstream ownership to avoid duplicated review</li>
                  <li>• Weekly executive brief with budget notes</li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="space-y-6"
            >
              <img
                src="/images/hero.png"
                alt="Pricing and scope controls"
                className="w-full h-[420px] object-cover rounded-xl shadow-md border border-border"
              />
              <div className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                <div className="text-sm text-muted-foreground">Important note</div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Representative ranges; final pricing depends on scope, urgency, and document volume. All engagements
                  require a signed engagement letter. Fees may be hourly, fixed, phased, or hybrid depending on matter
                  needs.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <PricingTable
            headline="Engagement options"
            subheadline="Representative ranges; final pricing depends on scope, urgency, and document volume."
            tiers={[
              {
                name: 'Advisory Retainer',
                price: '$7,500–$15,000',
                period: '/ mo',
                features: [
                  'Partner office hours (scheduled)',
                  'Contract and governance review',
                  'Risk memos & decision support',
                  'Response-time SLA options',
                ],
                ctaLabel: 'Discuss Retainer',
                ctaHref: '/contact',
              },
              {
                name: 'Transaction Sprint',
                price: '$25,000–$85,000',
                period: '',
                highlighted: true,
                features: [
                  'Diligence triage & workstreams',
                  'Negotiation and redlines',
                  'Closing checklist management',
                  'Post-close obligations tracker',
                ],
                ctaLabel: 'Plan a Deal Sprint',
                ctaHref: '/contact',
              },
              {
                name: 'Defense & Investigations',
                price: '$15,000–$150,000+',
                period: '',
                features: [
                  'Preservation & privilege protocol',
                  'Witness prep and interviews',
                  'Regulator response strategy',
                  'Parallel proceeding coordination',
                ],
                ctaLabel: 'Request Defense Intake',
                ctaHref: '/contact',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <TracingBeam>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <div className="space-y-6">
                <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
                  How we keep scope under control
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Predictability comes from process. We use guardrails that are common in operator-led environments:
                  defined deliverables, decision checkpoints, and a reporting cadence that keeps stakeholders aligned.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      t: 'Defined deliverables',
                      d: 'We document what “done” means—drafts, filings, or closing packages—so review cycles don’t drift.',
                    },
                    {
                      t: 'Decision checkpoints',
                      d: 'You’ll know when a business decision is needed to avoid delay costs and last-minute rework.',
                    },
                    {
                      t: 'Workstream ownership',
                      d: 'Clear assignments prevent duplicated review, conflicting guidance, and untracked dependencies.',
                    },
                    {
                      t: 'Weekly executive brief',
                      d: 'Board-ready updates: risks, decisions, next steps, and budget notes—written for decision-makers.',
                    },
                  ].map((x) => (
                    <div key={x.t} className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                      <h3 className="font-[family-name:var(--font-heading)] text-xl">{x.t}</h3>
                      <p className="mt-2 text-muted-foreground leading-relaxed">{x.d}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <img
                  src="/images/office.png"
                  alt="Scope control and reporting"
                  className="w-full h-72 object-cover rounded-xl shadow-md border border-border"
                />
                <div className="bg-muted rounded-xl shadow-md border border-border p-6">
                  <div className="text-sm text-muted-foreground">Fine print</div>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    All engagements require a signed engagement letter. Fees may be hourly, fixed, phased, or hybrid
                    depending on matter needs. If you have a strict cap, we can often prioritize workstreams and set
                    decision points to stay within a defined budget where feasible.
                  </p>
                </div>
              </div>
            </div>
          </TracingBeam>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <TestimonialsAnimated
            headline="What clients value most"
            subheadline="Consistency, clarity, and calm execution."
            testimonials={[
              {
                quote:
                  'The scope stayed tight, and we always knew what decisions were ours versus legal execution.',
                name: 'VP, Corporate Development',
                role: 'Healthcare services',
                imageUrl: '/images/team-1.png',
              },
              {
                quote: 'They communicated like operators—weekly briefs, clear risks, and no theatrics.',
                name: 'CEO',
                role: 'SaaS company',
                imageUrl: '/images/team-2.png',
              },
              {
                quote: 'Their approach reduced noise and helped leadership focus on the facts.',
                name: 'Outside Director',
                role: 'Public company',
                imageUrl: '/images/team-3.png',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <FAQAccordion
            headline="Pricing FAQ"
            subheadline="A few practical details before we start."
            items={[
              {
                question: 'Do you offer fixed fees?',
                answer:
                  'Yes—commonly for defined transaction phases, targeted investigations support, or discrete motion practice. We’ll propose a scope-based structure after intake.',
              },
              {
                question: 'Can you work with a capped budget?',
                answer:
                  'Often, yes. We can prioritize workstreams and set decision checkpoints to stay within a cap where feasible, with clear documentation of what is included and excluded.',
              },
              {
                question: 'What’s included in a retainer?',
                answer:
                  'Retainers typically cover ongoing advisory, governance support, and contract review, with clear exclusions for major transactions or litigation phases.',
              },
            ]}
          />
        </div>
      </section>

      <CTAGradient
        headline="Want a fee estimate tied to your timeline?"
        description="Send a brief summary (no sensitive details). We’ll confirm conflicts and propose a next-step call with a scoped estimate."
        ctaLabel="Get a Fee Estimate"
        ctaHref="/contact"
        secondaryCtaLabel="Explore Practice Areas"
        secondaryCtaHref="/practice-areas"
      />
    </div>
  )
}
