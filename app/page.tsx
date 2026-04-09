import { HeroSpotlight } from '@/components/blocks/HeroSpotlight'
import { CTAGradient } from '@/components/blocks/CTAGradient'
import { TeamGrid } from '@/components/blocks/TeamGrid'
import { StatsCounter } from '@/components/blocks/StatsCounter'
import { TestimonialsAnimated } from '@/components/blocks/TestimonialsAnimated'
import { ContactForm } from '@/components/blocks/ContactForm'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { ParallaxScroll } from '@/components/ui/effects/ParallaxScroll'

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      <HeroSpotlight
        headline="Corporate law counsel built for boardroom pressure."
        subheadline="Vanguard Legal Partners advises Chicago-based and national organizations on M&A, restructuring, securities litigation, and white-collar defense—where outcomes, timing, and discretion matter."
        primaryCta={{ label: 'Request a consultation', href: '/contact' }}
        secondaryCta={{ label: 'Explore practice areas', href: '/practice-areas' }}
      />

      {/* Trust + quick context */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
                Decisive counsel for moments that can’t drift.
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                When timelines compress and scrutiny rises, legal work has to be more than technically
                correct—it must be organized, defensible, and aligned to executive decision cycles.
                We operate with conservative process, clean documentation, and partner-level
                accountability from intake through resolution.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  'Chicago corporate counsel',
                  'Confidential & conflict-checked intake',
                  'Partner-led strategy',
                ].map((badge) => (
                  <div
                    key={badge}
                    className="rounded-xl border bg-card text-card-foreground px-4 py-3 shadow-none"
                  >
                    <p className="text-sm">{badge}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border bg-card shadow-none overflow-hidden">
                <img
                  src="/images/hero.png"
                  alt="Boardroom-ready corporate counsel"
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <p className="text-sm text-muted-foreground">
                    We focus on controllables: leverage, timing, narrative, and risk containment—so
                    leaders can act with confidence under pressure.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {[
                      { label: 'M&A', detail: 'Deal structuring, diligence, negotiation' },
                      { label: 'Restructuring', detail: 'Turnaround planning, creditor strategy' },
                      { label: 'Litigation', detail: 'Securities & regulatory disputes' },
                      { label: 'Defense', detail: 'White-collar investigations' },
                    ].map((h) => (
                      <div key={h.label} className="rounded-xl border bg-muted px-4 py-3">
                        <p className="text-sm font-medium">{h.label}</p>
                        <p className="text-xs text-muted-foreground mt-1">{h.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs text-muted-foreground">
                Attorney Advertising. This website provides general information and does not
                constitute legal advice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Practice areas (sticky reveal) */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
              Practice areas for complex corporate exposure
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Focused capabilities with senior-level attention—built to protect enterprise value and
              reputation. We scope to the decision at hand, then execute with a lean team and a
              clear cadence.
            </p>
          </div>

          <div className="mt-10">
            <StickyScrollReveal
              content={[
                {
                  title: 'Mergers & Acquisitions',
                  description:
                    'Deal strategy, diligence, LOIs, definitive agreements, and closing execution for buyers, sellers, and investors. We keep velocity without conceding protections.',
                  content: (
                    <div className="rounded-xl border bg-card p-6 shadow-none">
                      <img
                        src="/images/office.png"
                        alt="M&A diligence and negotiation"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                        <li>• Asset and stock transactions</li>
                        <li>• Representations & warranties strategy</li>
                        <li>• Antitrust and regulatory coordination</li>
                      </ul>
                    </div>
                  ),
                },
                {
                  title: 'Corporate Restructuring',
                  description:
                    'Advising boards, management, and stakeholders through operational and financial stress with disciplined planning and documentation built for scrutiny.',
                  content: (
                    <div className="rounded-xl border bg-card p-6 shadow-none">
                      <img
                        src="/images/meeting.png"
                        alt="Restructuring strategy session"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                        <li>• Out-of-court workouts</li>
                        <li>• Creditor negotiations</li>
                        <li>• Governance and fiduciary guidance</li>
                      </ul>
                    </div>
                  ),
                },
                {
                  title: 'Securities Litigation',
                  description:
                    'Defense and risk management across securities disputes, disclosure issues, and enforcement-adjacent matters with disciplined motion practice.',
                  content: (
                    <div className="rounded-xl border bg-card p-6 shadow-none">
                      <img
                        src="/images/handshake.png"
                        alt="Securities litigation preparation"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                        <li>• Motion practice and strategy</li>
                        <li>• Internal reviews and disclosures</li>
                        <li>• Settlement positioning</li>
                      </ul>
                    </div>
                  ),
                },
                {
                  title: 'White-Collar Defense',
                  description:
                    'Discreet counsel for investigations, subpoenas, and enforcement actions—protecting individuals and institutions with a clear plan for each stage.',
                  content: (
                    <div className="rounded-xl border bg-card p-6 shadow-none">
                      <img
                        src="/images/team-1.png"
                        alt="Investigation response planning"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                        <li>• Internal investigations</li>
                        <li>• Regulatory response planning</li>
                        <li>• Crisis communications coordination</li>
                      </ul>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Attorneys (team) */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <TeamGrid
            headline="Partner-led representation"
            subheadline="You work directly with senior attorneys—no handoffs, no ambiguity, no wasted motion. Attorney profiles are representative for design; replace with firm bios and credentials."
            members={[
              {
                name: 'Evelyn Hart, J.D.',
                role: 'Managing Partner • M&A + Governance',
                bio: 'Advises boards and deal teams on transactions, fiduciary duties, and negotiation strategy with a disciplined, outcomes-first approach.',
                imageUrl: '/images/team-1.png',
              },
              {
                name: 'Marcus Lin, J.D.',
                role: 'Partner • Restructuring + Special Situations',
                bio: 'Counsels management and stakeholders through restructuring scenarios with pragmatic planning and creditor strategy.',
                imageUrl: '/images/team-2.png',
              },
              {
                name: 'Priya Desai, J.D.',
                role: 'Partner • Securities Litigation',
                bio: 'Defends corporate clients in securities disputes and enforcement-adjacent matters with strong motion practice and careful narrative control.',
                imageUrl: '/images/team-3.png',
              },
              {
                name: 'Jonah Reyes, J.D.',
                role: 'Partner • White-Collar Defense',
                bio: 'Guides clients through investigations and enforcement exposure with discretion, speed, and a clear plan for each stage.',
                imageUrl: '/images/team-1.png',
              },
            ]}
          />
        </div>
      </section>

      {/* Case results (stats) */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
                Measured, defensible outcomes
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                We focus on controllables: leverage, timing, narrative, and risk containment. Below
                are illustrative result categories and metrics to show how we think about scope,
                cadence, and accountability.
              </p>
              <p className="mt-4 text-xs text-muted-foreground">
                Past results and illustrative metrics do not guarantee future outcomes.
              </p>
              <div className="mt-8 rounded-xl border bg-card shadow-none overflow-hidden">
                <img
                  src="/images/team-2.png"
                  alt="Documentation and risk control"
                  className="w-full h-56 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <StatsCounter
                stats={[
                  { label: 'Transaction value advised', value: 3.2, suffix: 'B+' },
                  { label: 'Restructuring matters', value: 120, suffix: '+' },
                  { label: 'Litigation milestones', value: 90, suffix: '+' },
                  { label: 'Investigation response time', value: 24, suffix: '–48h' },
                ]}
              />
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Transaction value advised',
                    detail:
                      'Aggregate deal size across mid-market and strategic transactions (illustrative).',
                  },
                  {
                    title: 'Restructuring matters',
                    detail:
                      'Workouts, creditor negotiations, and governance advisory (illustrative).',
                  },
                  {
                    title: 'Litigation milestones',
                    detail:
                      'Key motions, dismissals, and favorable resolutions (illustrative).',
                  },
                  {
                    title: 'Investigation response time',
                    detail:
                      'Typical initial triage and response planning window (illustrative).',
                  },
                ].map((x) => (
                  <div key={x.title} className="rounded-xl border bg-card p-5 shadow-none">
                    <p className="text-sm font-medium">{x.title}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{x.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials (TracingBeam + animated) */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <TracingBeam>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
                  Trusted by executives and in-house teams
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Clear counsel, decisive execution, and calm under pressure. Testimonials shown are
                  sample placeholders; replace with verified client quotes and permissions.
                </p>

                <div className="mt-8 rounded-xl border bg-card p-6 shadow-none">
                  <p className="text-sm leading-relaxed">
                    “Vanguard brought immediate structure to a complex situation—tight timelines,
                    high scrutiny, and zero room for error. Their guidance was direct and practical.”
                  </p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    — General Counsel, Mid-market manufacturing company
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <TestimonialsAnimated
                  headline="Client feedback"
                  subheadline="A consistent theme: disciplined process, partner ownership, and clear recommendations."
                  testimonials={[
                    {
                      quote:
                        'They negotiated with precision and kept the deal moving without sacrificing protections.',
                      name: 'VP, Corporate Development',
                      role: 'Technology services firm',
                      company: 'Client',
                      imageUrl: '/images/team-2.png',
                    },
                    {
                      quote:
                        'When an investigation surfaced, they handled triage and messaging with discretion and speed.',
                      name: 'Chief Compliance Officer',
                      role: 'Financial services',
                      company: 'Client',
                      imageUrl: '/images/team-3.png',
                    },
                    {
                      quote:
                        'Strategic, responsive, and partner-led—exactly what we needed during restructuring.',
                      name: 'CFO',
                      role: 'Healthcare operator',
                      company: 'Client',
                      imageUrl: '/images/team-1.png',
                    },
                  ]}
                />
              </div>
            </div>
          </TracingBeam>
        </div>
      </section>

      {/* Image gallery (parallax) */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
              Built for discretion and documentation
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our work product is designed to stand up to scrutiny—board-ready memos, clean
              negotiation trails, and privilege-aware investigation workflows.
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

      {/* Contact */}
      <section className="py-20 md:py-28" id="contact">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
                Request a confidential consultation
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Share the basics. We’ll follow up to confirm conflicts, scope, and next steps. No
                sensitive details in the form.
              </p>

              <div className="mt-8 rounded-xl border bg-card shadow-none overflow-hidden">
                <img
                  src="/images/handshake.png"
                  alt="Chicago office consultation"
                  className="w-full h-56 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                headline="Intake request"
                subheadline="Submitting this form does not create an attorney-client relationship. Do not include confidential information."
                contactInfo={[
                  { label: 'Office', value: 'Chicago, IL' },
                  { label: 'Email', value: 'intake@vanguardlegalpartners.com' },
                  { label: 'Phone', value: '(312) 555-0147' },
                  { label: 'Hours', value: 'Mon–Fri, 8:30am–6:00pm CT' },
                ]}
              />
              <p className="mt-3 text-xs text-muted-foreground">
                Note: Form submission is client-side only. We will confirm conflicts before
                discussing sensitive facts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTAGradient
        headline="Need a decisive plan this week?"
        description="We’ll help you clarify options, control risk, and move forward with confidence—starting with a conflict-checked intake and a partner-led strategy call."
        ctaLabel="Request a consultation"
        ctaHref="/contact"
        secondaryCtaLabel="Explore practice areas"
        secondaryCtaHref="/practice-areas"
      />
    </div>
  )
}
