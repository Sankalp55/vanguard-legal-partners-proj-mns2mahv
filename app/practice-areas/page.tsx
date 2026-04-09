import { CTAGradient } from '@/components/blocks/CTAGradient'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { ParallaxScroll } from '@/components/ui/effects/ParallaxScroll'

export default function PracticeAreasPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero (custom per sub-page guidance) */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h1 className="font-[family-name:var(--font-heading)] text-5xl md:text-7xl leading-tight">
                Focused corporate capabilities. Partner-level execution.
              </h1>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                We advise companies, boards, and executives through transactions, disputes, and
                investigations—balancing legal rigor with commercial reality. Our work is designed
                for decision cycles: clear options, documented tradeoffs, and a lean team that can
                move quickly.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { label: 'Approach', detail: 'Risk-first, timeline-aware strategy' },
                  { label: 'Engagement', detail: 'Partner-led, lean teams' },
                  { label: 'Communication', detail: 'Clear options, decisive recommendations' },
                ].map((h) => (
                  <div key={h.label} className="rounded-xl border bg-card px-4 py-3 shadow-none">
                    <p className="text-sm font-medium">{h.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{h.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-5 py-3 text-sm"
                >
                  Talk to an attorney
                </a>
                <a
                  href="/pricing"
                  className="inline-flex items-center justify-center rounded-xl border bg-card px-5 py-3 text-sm"
                >
                  View pricing
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border bg-card shadow-none overflow-hidden">
                <img
                  src="/images/hero.png"
                  alt="Practice areas overview"
                  className="w-full h-72 object-cover"
                />
              </div>
              <div className="mt-4 rounded-xl border bg-muted p-4">
                <p className="text-xs text-muted-foreground">
                  Attorney Advertising. Information on this page is general and not legal advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core offerings (StickyScrollReveal) */}
      <section className="py-20 md:py-28 bg-muted" id="services">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
              Core offerings
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Four pillars designed for high-stakes corporate decision-making. We scope to the
              decision, map risk, then execute with documentation that holds up under scrutiny.
            </p>
          </div>

          <div className="mt-10">
            <StickyScrollReveal
              content={[
                {
                  title: 'Mergers & Acquisitions',
                  description:
                    'From LOI to closing, we manage diligence, negotiation posture, and risk allocation while keeping deal velocity.',
                  content: (
                    <div className="rounded-xl border bg-card p-6 shadow-none">
                      <img
                        src="/images/office.png"
                        alt="M&A negotiation and diligence"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                        <li>• Deal structuring and diligence planning</li>
                        <li>• Definitive agreements and disclosure schedules</li>
                        <li>• Closing checklists and post-close integration support</li>
                      </ul>
                    </div>
                  ),
                },
                {
                  title: 'Corporate Restructuring',
                  description:
                    'Pragmatic counsel for financial distress, liquidity constraints, and stakeholder pressure—built around governance and leverage.',
                  content: (
                    <div className="rounded-xl border bg-card p-6 shadow-none">
                      <img
                        src="/images/meeting.png"
                        alt="Restructuring planning"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                        <li>• Workout strategy and covenant planning</li>
                        <li>• Creditor negotiations and term-sheet review</li>
                        <li>• Board advisory on fiduciary duties and documentation</li>
                      </ul>
                    </div>
                  ),
                },
                {
                  title: 'Securities Litigation',
                  description:
                    'We defend corporate clients in securities disputes with disciplined motion practice and careful narrative control.',
                  content: (
                    <div className="rounded-xl border bg-card p-6 shadow-none">
                      <img
                        src="/images/handshake.png"
                        alt="Securities litigation strategy"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                        <li>• Early case assessment and exposure mapping</li>
                        <li>• Motion to dismiss strategy and briefing</li>
                        <li>• Settlement positioning and documentation</li>
                      </ul>
                    </div>
                  ),
                },
                {
                  title: 'White-Collar Defense',
                  description:
                    'Discreet and rapid response to investigations, subpoenas, and enforcement risk—protecting individuals and institutions.',
                  content: (
                    <div className="rounded-xl border bg-card p-6 shadow-none">
                      <img
                        src="/images/team-1.png"
                        alt="White-collar investigation response"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                        <li>• Subpoena response and document strategy</li>
                        <li>• Internal investigations and witness preparation</li>
                        <li>• Regulatory coordination and resolution planning</li>
                      </ul>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Process (TracingBeam long-form) */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <TracingBeam>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
                  How we work
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  A structured, conservative process designed for executive decision cycles. We aim
                  to reduce ambiguity early—so you can allocate attention to what actually changes
                  the outcome.
                </p>

                <div className="mt-8 rounded-xl border bg-card shadow-none overflow-hidden">
                  <img
                    src="/images/team-2.png"
                    alt="Structured process and documentation"
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-4">
                  {[
                    {
                      title: 'Triage & conflicts check',
                      description:
                        'We confirm conflicts, establish urgency, and define the decision window. You’ll know who is leading the matter and what information is needed next.',
                    },
                    {
                      title: 'Risk map & strategy memo',
                      description:
                        'We outline exposures, leverage points, and recommended paths with tradeoffs—so decision-makers can align quickly and document rationale.',
                    },
                    {
                      title: 'Execution & documentation',
                      description:
                        'We run negotiations, filings, and documentation with a clean audit trail. Expect concise updates and clear ownership on next actions.',
                    },
                    {
                      title: 'Closeout & next-step planning',
                      description:
                        'We deliver a concise summary and proactive risk controls going forward—templates, governance steps, and a forward-looking checklist.',
                    },
                  ].map((s) => (
                    <div key={s.title} className="rounded-xl border bg-card p-6 shadow-none">
                      <p className="text-base font-medium">{s.title}</p>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TracingBeam>
        </div>
      </section>

      {/* Gallery (ParallaxScroll) */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
              Work product designed for scrutiny
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Whether the audience is a board, a regulator, or opposing counsel, we build a record
              that is consistent, privilege-aware, and easy to defend.
            </p>
          </div>
          <div className="mt-10">
            <ParallaxScroll
              images={[
                '/images/team-3.png',
                '/images/hero.png',
                '/images/office.png',
                '/images/meeting.png',
              ]}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28" id="faq">
        <div className="max-w-7xl mx-auto px-6">
          <FAQAccordion
            headline="Common questions"
            subheadline="Quick answers to help you decide next steps."
            items={[
              {
                question: 'Do you take matters outside Chicago?',
                answer:
                  'Yes. We support clients nationally, with Chicago as our home base. Engagement scope depends on jurisdiction, matter needs, and conflicts clearance.',
              },
              {
                question: 'Will a partner handle my matter?',
                answer:
                  'Yes. Our model is partner-led. You’ll have a clear point of contact and a lean team sized to the risk and the decision window.',
              },
              {
                question: 'Can you help if we’re already in litigation or under investigation?',
                answer:
                  'Yes. We can step in for rapid assessment, coordinate with existing counsel, or take on discrete workstreams when speed and narrative control matter.',
              },
              {
                question: 'What should we avoid sharing initially?',
                answer:
                  'Avoid sending sensitive or privileged materials before conflicts are confirmed and an engagement is in place. We’ll provide a safe document request list after intake.',
              },
            ]}
          />
        </div>
      </section>

      <CTAGradient
        headline="Need a decisive plan this week?"
        description="We’ll help you clarify options, control risk, and move forward with confidence—starting with a partner-led intake after conflicts check."
        ctaLabel="Request consultation"
        ctaHref="/contact"
        secondaryCtaLabel="View pricing"
        secondaryCtaHref="/pricing"
      />
    </div>
  )
}
