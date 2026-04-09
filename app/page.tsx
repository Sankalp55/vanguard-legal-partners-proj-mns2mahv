'use client'

import { HeroSpotlight } from '@/components/blocks/HeroSpotlight'
import { FeaturesGrid } from '@/components/blocks/FeaturesGrid'
import { TeamGrid } from '@/components/blocks/TeamGrid'
import { StatsCounter } from '@/components/blocks/StatsCounter'
import { TestimonialsAnimated } from '@/components/blocks/TestimonialsAnimated'
import { ContactForm } from '@/components/blocks/ContactForm'
import { CTAGradient } from '@/components/blocks/CTAGradient'

import { BentoGrid, BentoGridItem } from '@/components/ui/effects/BentoGrid'
import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { InfiniteMovingCards } from '@/components/ui/effects/InfiniteMovingCards'

import { motion } from 'framer-motion'

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      <HeroSpotlight
        headline="Chicago corporate law for transactions, disputes, and crises."
        subheadline="Vanguard Legal Partners advises boards, founders, and executives through M&A, restructuring, securities litigation, and white-collar defense—when the margin for error is zero."
        primaryCta={{ label: 'Request a Confidential Consultation', href: '/contact' }}
        secondaryCta={{ label: 'Explore Practice Areas', href: '/practice-areas' }}
      />

      {/* Trust + visual anchor */}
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
              <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
                Boardroom-ready counsel, built for high-pressure timelines
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                When a transaction accelerates, a subpoena arrives, or a dispute threatens enterprise value, you need
                counsel that can triage risk quickly and execute with discipline. Our team is structured around senior
                ownership, written decision points, and predictable reporting—so leadership stays aligned and the record
                stays clean.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { k: 'Senior-led matters', v: 'Partner accountable for strategy and delivery' },
                  { k: 'Deadline-driven', v: 'Workstreams organized like a project plan' },
                  { k: 'Discreet intake', v: 'Privilege-aware workflows from day one' },
                ].map((item) => (
                  <div key={item.k} className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-4">
                    <div className="text-sm text-muted-foreground">{item.k}</div>
                    <div className="mt-2 text-sm leading-snug">{item.v}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="relative"
            >
              <img
                src="/images/hero.png"
                alt="Chicago corporate legal counsel"
                className="w-full h-[420px] object-cover rounded-xl shadow-md border border-border"
              />
              <div className="mt-6 bg-muted rounded-xl shadow-md border border-border p-5">
                <div className="text-sm text-muted-foreground">Typical first-call outcomes</div>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>• A prioritized document list tailored to your matter type</li>
                  <li>• A risk map with decision points and timing constraints</li>
                  <li>• A proposed communication cadence for executives and the board</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Practice areas (Sticky reveal required) */}
      <section id="practice-areas" className="py-24 md:py-32 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
              Focused practice. Full-spectrum support.
            </h2>
            <p className="mt-3 text-muted-foreground leading-relaxed max-w-3xl">
              Four core disciplines, coordinated as one team—so you move faster with fewer surprises. We structure each
              engagement around clear workstreams, documented decisions, and senior oversight from intake to resolution.
            </p>
          </motion.div>

          <StickyScrollReveal
            content={[
              {
                title: 'Mergers & Acquisitions',
                description:
                  'Deal structuring, diligence, negotiations, and closing management for strategic and sponsor-backed transactions. We run the process like a disciplined project: risk triage, redlines that protect downside, and a closing package that stands up later.',
                content: (
                  <div className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                    <div className="text-sm text-muted-foreground">Common deliverables</div>
                    <ul className="mt-3 space-y-2 text-sm">
                      <li>• LOIs, purchase agreements, earn-outs</li>
                      <li>• Diligence workstreams & risk triage</li>
                      <li>• Regulatory and closing checklists</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: 'Corporate Restructuring',
                description:
                  'Stabilize operations, protect enterprise value, and negotiate from strength in distressed scenarios. We help leadership maintain optionality while aligning lenders, investors, and key counterparties around a workable plan.',
                content: (
                  <div className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                    <div className="text-sm text-muted-foreground">Where we add leverage</div>
                    <ul className="mt-3 space-y-2 text-sm">
                      <li>• Workout negotiations</li>
                      <li>• Creditor strategy and documentation</li>
                      <li>• Governance and stakeholder alignment</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: 'Securities Litigation',
                description:
                  'Defense strategy that narrows issues early and protects reputational outcomes. We support boards and executives with motion practice, internal investigation coordination, and disclosure/governance defense grounded in the record.',
                content: (
                  <div className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                    <div className="text-sm text-muted-foreground">Typical matters</div>
                    <ul className="mt-3 space-y-2 text-sm">
                      <li>• Class actions and derivative suits</li>
                      <li>• Internal investigations support</li>
                      <li>• Disclosure and governance defense</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: 'White-Collar Defense',
                description:
                  'Crisis counsel and defense posture for investigations, subpoenas, and enforcement actions. We prioritize preservation, privilege protocols, and a document-first strategy that keeps leadership aligned under pressure.',
                content: (
                  <div className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                    <div className="text-sm text-muted-foreground">First 72 hours</div>
                    <ul className="mt-3 space-y-2 text-sm">
                      <li>• DOJ/SEC response strategy</li>
                      <li>• Interview preparation & privilege protocols</li>
                      <li>• Parallel civil/criminal coordination</li>
                    </ul>
                  </div>
                ),
              },
            ]}
          />

          <div className="mt-12">
            <FeaturesGrid
              badge="Practice coverage"
              headline="Coordinated execution, not siloed advice"
              subheadline="We build a single plan across stakeholders, documents, and deadlines—then keep it updated as facts develop."
              features={[
                {
                  title: 'Workstream model',
                  description:
                    'Clear ownership for diligence, drafting, negotiations, and stakeholder communications to avoid duplication and drift.',
                },
                {
                  title: 'Decision checkpoints',
                  description:
                    'We surface business decisions early—so leadership can choose a path before costs or exposure compound.',
                },
                {
                  title: 'Board-ready reporting',
                  description:
                    'Weekly executive briefs with risks, decisions, next steps, and budget notes—written for non-lawyers.',
                },
                {
                  title: 'Record discipline',
                  description:
                    'Minutes, resolutions, preservation steps, and privilege protocols designed to withstand later scrutiny.',
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Attorneys */}
      <section id="attorneys" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <TeamGrid
            headline="Senior-led. Outcome-driven."
            subheadline="Every matter is led by experienced attorneys with disciplined communication and clear accountability."
            members={[
              {
                name: 'Elena Marwick',
                role: 'Partner, M&A',
                bio: 'Advises middle-market and strategic buyers on acquisitions, carve-outs, and cross-border deal execution. Known for pragmatic redlines and disciplined closing management.',
                imageUrl: '/images/team-1.png',
              },
              {
                name: 'Darius Cole',
                role: 'Partner, Restructuring',
                bio: 'Leads creditor and company-side restructurings with an emphasis on preserving enterprise value and optionality. Focused on stakeholder alignment and enforceable documentation.',
                imageUrl: '/images/team-2.png',
              },
              {
                name: 'Priya Nand',
                role: 'Partner, Litigation',
                bio: 'Defends securities and complex commercial disputes with a record of early issue narrowing and strategic motion practice. Fact-first, narrative-aware, and trial-ready.',
                imageUrl: '/images/team-3.png',
              },
            ]}
          />

          <div className="mt-10 bg-muted rounded-xl shadow-md border border-border p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
              <div className="lg:col-span-2">
                <h3 className="font-[family-name:var(--font-heading)] text-2xl">How we run matters</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  We treat each engagement like an operating plan: define scope, assign owners, document decisions, and
                  report on cadence. The result is fewer surprises, cleaner records, and a leadership team that stays in
                  control—even when facts shift.
                </p>
              </div>
              <img
                src="/images/office.png"
                alt="Disciplined legal execution"
                className="w-full h-44 object-cover rounded-xl shadow-md border border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Case results / metrics */}
      <section id="case-results" className="py-24 md:py-32 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
              Measured performance, clearly communicated.
            </h2>
            <p className="mt-3 text-muted-foreground leading-relaxed max-w-3xl">
              Representative outcomes and operational metrics that reflect how we work—efficiently and with discipline.
              Results and metrics are representative and do not guarantee similar outcomes.
            </p>
          </motion.div>

          <StatsCounter
            stats={[
              { label: 'Median diligence turnaround', value: '10–14', suffix: ' days' },
              { label: 'Early-stage litigation resolution', value: '60', suffix: '%' },
              { label: 'Crisis response window', value: '< 24', suffix: ' hours' },
              { label: 'Executive brief cadence', value: 'Weekly' },
            ]}
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Diligence workstreams & risk triage',
                desc: 'For mid-market transactions, we organize diligence by risk category and decision impact—so leadership sees the “why” behind requests and can approve tradeoffs quickly.',
              },
              {
                title: 'Motion-first litigation posture',
                desc: 'Where appropriate, we pursue early narrowing through targeted motions and record development to reduce discovery burden and protect reputational outcomes.',
              },
              {
                title: '24-hour crisis intake framework',
                desc: 'Initial action plan, preservation steps, and communication protocol designed to keep the leadership team aligned and reduce cross-risk in parallel proceedings.',
              },
              {
                title: 'Weekly board-ready executive briefs',
                desc: 'A consistent format: risks, decisions, next steps, and budget notes. The goal is clarity—not volume.',
              },
            ].map((c) => (
              <div key={c.title} className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                <h3 className="font-[family-name:var(--font-heading)] text-xl">{c.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (TracingBeam wrapper required) */}
      <section id="testimonials" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <TracingBeam>
            <div className="space-y-10">
              <TestimonialsAnimated
                headline="Trusted when it matters most."
                subheadline="Clients choose Vanguard for clarity under pressure and a steady hand in complex environments."
                testimonials={[
                  {
                    quote:
                      'They ran the deal like a disciplined project—clear risks, clear options, no surprises at closing.',
                    name: 'General Counsel',
                    role: 'Mid-market manufacturing company',
                    imageUrl: '/images/team-1.png',
                  },
                  {
                    quote:
                      'In a fast-moving investigation, their document strategy and communication protocol kept leadership aligned.',
                    name: 'Chief Compliance Officer',
                    role: 'Financial services firm',
                    imageUrl: '/images/team-2.png',
                  },
                  {
                    quote:
                      'They narrowed the case early and positioned us for a pragmatic resolution without reputational fallout.',
                    name: 'Board Chair',
                    role: 'Public company',
                    imageUrl: '/images/team-3.png',
                  },
                ]}
              />

              <div className="bg-muted rounded-xl shadow-md border border-border p-6">
                <h3 className="font-[family-name:var(--font-heading)] text-2xl">What clients tend to value</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  The common thread is operational clarity: a matter owner, a plan, and a cadence. The goal isn’t to make
                  problems feel dramatic—it’s to reduce uncertainty, protect value, and keep leadership focused on the
                  decisions that actually move outcomes.
                </p>

                <div className="mt-6">
                  <InfiniteMovingCards
                    direction="left"
                    speed="normal"
                    items={[
                      { quote: 'Clear risks. Clear options. No surprises.', name: 'General Counsel', title: 'M&A' },
                      { quote: 'Document-first strategy under pressure.', name: 'CCO', title: 'Investigations' },
                      { quote: 'Early narrowing, pragmatic resolution.', name: 'Board Chair', title: 'Litigation' },
                      { quote: 'Weekly briefs that leadership can use.', name: 'CFO', title: 'Restructuring' },
                    ]}
                  />
                </div>
              </div>
            </div>
          </TracingBeam>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 md:py-32 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">Confidential consultation.</h2>
              <p className="text-muted-foreground leading-relaxed">
                Share the essentials. We’ll respond promptly with next steps and a proposed plan of action. Please do not
                include confidential or time-sensitive information until an engagement is confirmed.
              </p>

              <div className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                <div className="text-sm text-muted-foreground">Chicago office</div>
                <div className="mt-3 space-y-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Phone:</span>{' '}
                    <a className="underline" href="tel:+13125550148">
                      +1 (312) 555-0148
                    </a>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Email:</span>{' '}
                    <a className="underline" href="mailto:intake@vanguardlegalpartners.com">
                      intake@vanguardlegalpartners.com
                    </a>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Address:</span> 200 W Madison St, Suite 2100, Chicago, IL
                    60606
                  </div>
                  <div>
                    <span className="text-muted-foreground">Hours:</span> Mon–Fri, 8:30am–6:30pm CT
                  </div>
                </div>
              </div>

              <img
                src="/images/meeting.png"
                alt="Vanguard Legal Partners office"
                className="w-full h-56 object-cover rounded-xl shadow-md border border-border"
              />
            </motion.div>

            <div className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
              <ContactForm
                headline="Request a confidential intake"
                subheadline="Do not include confidential or privileged information. Sending this form does not create an attorney-client relationship."
                contactInfo={[
                  { label: 'Phone', value: '+1 (312) 555-0148' },
                  { label: 'Email', value: 'intake@vanguardlegalpartners.com' },
                  { label: 'Office', value: '200 W Madison St, Suite 2100, Chicago' },
                ]}
              />
              <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
                Privacy note: Do not include confidential or time-sensitive information. Sending this form does not
                create an attorney-client relationship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA (required end section) */}
      <CTAGradient
        headline="Need counsel for a time-sensitive matter?"
        description="We can provide an initial plan of action after a brief intake call—focused on risks, decision points, and next steps."
        ctaLabel="Request a Confidential Consultation"
        ctaHref="/contact"
        secondaryCtaLabel="Explore Practice Areas"
        secondaryCtaHref="/practice-areas"
      />
    </div>
  )
}
