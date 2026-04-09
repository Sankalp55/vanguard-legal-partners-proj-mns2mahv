import { ContactForm } from '@/components/blocks/ContactForm'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTAGradient } from '@/components/blocks/CTAGradient'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { ParallaxScroll } from '@/components/ui/effects/ParallaxScroll'

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h1 className="font-[family-name:var(--font-heading)] text-5xl md:text-7xl leading-tight">
                Contact Vanguard Legal Partners
              </h1>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                For new matters, start here. We’ll confirm conflicts and respond with next steps.
                Please do not send confidential information until an engagement is in place.
              </p>
              <div className="mt-10 flex gap-4">
                <a
                  href="#intake"
                  className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-5 py-3 text-sm"
                >
                  Send an intake request
                </a>
                <a
                  href="/pricing"
                  className="inline-flex items-center justify-center rounded-xl border bg-card px-5 py-3 text-sm"
                >
                  View pricing
                </a>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Submitting a form does not create an attorney-client relationship.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border bg-card shadow-none overflow-hidden">
                <img src="/images/hero.png" alt="Contact and intake" className="w-full h-72 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intake (TracingBeam) */}
      <section className="py-20 md:py-28 bg-muted" id="intake">
        <div className="max-w-7xl mx-auto px-6">
          <TracingBeam>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
                  New matter intake
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  A short form to route you to the right partner. Client-side submission only. We
                  will confirm conflicts before discussing sensitive facts or reviewing privileged
                  materials.
                </p>

                <div className="mt-8 rounded-xl border bg-card shadow-none overflow-hidden">
                  <img
                    src="/images/office.png"
                    alt="Chicago intake consultation"
                    className="w-full h-56 object-cover"
                  />
                </div>

                <div className="mt-6 rounded-xl border bg-card p-6 shadow-none">
                  <p className="text-sm font-medium">Contact</p>
                  <div className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <p>Email: intake@vanguardlegalpartners.com</p>
                    <p>Phone: (312) 555-0147</p>
                    <p>Location: Chicago, Illinois</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm
                  headline="Submit intake"
                  subheadline="No attorney-client relationship is formed by submission. Do not include confidential or privileged information."
                  contactInfo={[
                    { label: 'Email', value: 'intake@vanguardlegalpartners.com' },
                    { label: 'Phone', value: '(312) 555-0147' },
                    { label: 'Location', value: 'Chicago, Illinois' },
                  ]}
                />
                <p className="mt-3 text-xs text-muted-foreground">
                  Tip: If the matter is urgent (24–72 hours), call the office number for fastest routing.
                </p>
              </div>
            </div>
          </TracingBeam>
        </div>
      </section>

      {/* What to expect */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
                What happens next
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                A conservative, structured intake process designed to protect your organization and
                avoid premature disclosure. If we can take the matter, we’ll propose a scoped first
                step—often starting with triage.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Conflicts check',
                    description:
                      'We confirm we can take the matter before discussing sensitive facts or receiving privileged materials.',
                  },
                  {
                    title: 'Partner call',
                    description:
                      'We clarify objectives, timeline, and key decision-makers so advice maps to the real decision window.',
                  },
                  {
                    title: 'Scope & engagement',
                    description:
                      'We propose a scoped engagement (often starting with triage) and confirm terms before substantive work begins.',
                  },
                  {
                    title: 'Execution',
                    description:
                      'We begin work with a defined cadence and clear deliverables—written recommendations where they matter most.',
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

              <div className="mt-8 rounded-xl border bg-muted p-6">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Please avoid sending deal documents, investigation materials, or privileged
                  communications until conflicts are cleared and an engagement is confirmed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery (ParallaxScroll) */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">
              Discretion-first workflows
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We use controlled intake, careful distribution, and documentation practices that
              reduce avoidable exposure—especially in investigations and sensitive transactions.
            </p>
          </div>
          <div className="mt-10">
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
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <FAQAccordion
            headline="Contact FAQ"
            subheadline="Quick answers before you reach out."
            items={[
              {
                question: 'Is my message confidential?',
                answer:
                  'We treat inquiries with care, but email/forms may not be secure. Do not send confidential details until we confirm engagement after a conflicts check.',
              },
              {
                question: 'Do you offer emergency availability?',
                answer:
                  'For urgent matters, call the office number for fastest routing. We can often schedule an initial partner call quickly after conflicts clearance.',
              },
              {
                question: 'Can you sign an NDA before discussions?',
                answer:
                  'In some situations, yes. We’ll discuss after a conflicts check and once we understand the parties and scope.',
              },
            ]}
          />
        </div>
      </section>

      <CTAGradient
        headline="Prefer to start with a call?"
        description="We can schedule a partner intake call after conflicts check."
        ctaLabel="Call (312) 555-0147"
        ctaHref="tel:13125550147"
        secondaryCtaLabel="Email intake"
        secondaryCtaHref="mailto:intake@vanguardlegalpartners.com"
      />
    </div>
  )
}
