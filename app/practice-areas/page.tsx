'use client'

import { FeaturesGrid } from '@/components/blocks/FeaturesGrid'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTAGradient } from '@/components/blocks/CTAGradient'
import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { motion } from 'framer-motion'

export default function PracticeAreasPage() {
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
                Corporate law, built for complexity.
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                A focused set of practices designed to support transactions, disputes, and investigations with
                consistent senior oversight. We’re built for executive decision-making: clear options, crisp drafting,
                and credible defense posture when scrutiny is high.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl shadow-md border border-border bg-primary text-primary-foreground px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Talk to an Attorney
                </a>
                <a
                  href="/pricing"
                  className="inline-flex items-center justify-center rounded-xl shadow-md border border-border bg-card text-card-foreground px-5 py-3 text-sm font-medium hover:bg-muted transition-colors"
                >
                  View Pricing Models
                </a>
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
                alt="Corporate legal practice areas"
                className="w-full h-[420px] object-cover rounded-xl shadow-md border border-border"
              />
              <div className="bg-muted rounded-xl shadow-md border border-border p-6">
                <div className="text-sm text-muted-foreground">Engagement promise</div>
                <p className="mt-2 text-sm leading-relaxed">
                  A partner leads every matter. You’ll receive an owner, a communication cadence, and defined decision
                  checkpoints—so you can move quickly without losing control of risk.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">How we engage—end to end.</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed max-w-3xl">
              A structured approach that keeps stakeholders aligned and decisions documented. The objective is simple:
              reduce uncertainty, compress timelines where feasible, and protect the record.
            </p>
          </motion.div>

          <StickyScrollReveal
            content={[
              {
                title: 'Assess',
                description: 'Rapid intake, key documents list, and risk map tailored to your timeline.',
                content: (
                  <div className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                    <div className="text-sm text-muted-foreground">Output</div>
                    <p className="mt-2 text-sm leading-relaxed">
                      A short written risk map and document checklist that leadership can use immediately.
                    </p>
                  </div>
                ),
              },
              {
                title: 'Plan',
                description: 'Define strategy, roles, communication cadence, and decision checkpoints.',
                content: (
                  <div className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                    <div className="text-sm text-muted-foreground">Output</div>
                    <p className="mt-2 text-sm leading-relaxed">
                      A workstream plan that assigns owners and identifies where business decisions are required.
                    </p>
                  </div>
                ),
              },
              {
                title: 'Execute',
                description: 'Run negotiations, filings, or defense posture with disciplined workstreams.',
                content: (
                  <div className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                    <div className="text-sm text-muted-foreground">Output</div>
                    <p className="mt-2 text-sm leading-relaxed">
                      Drafting, redlines, filings, and stakeholder communications tracked against deadlines.
                    </p>
                  </div>
                ),
              },
              {
                title: 'Close & Protect',
                description: 'Finalize documentation, post-close obligations, and governance guardrails.',
                content: (
                  <div className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                    <div className="text-sm text-muted-foreground">Output</div>
                    <p className="mt-2 text-sm leading-relaxed">
                      A clean closing package or resolution record, plus post-close trackers and governance notes.
                    </p>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section id="ma" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <FeaturesGrid
            badge="Practice area"
            headline="Mergers & Acquisitions"
            subheadline="Deal counsel that balances speed with precision."
            features={[
              { title: 'Deal architecture', description: 'Structure transactions to align tax, governance, and liability objectives.' },
              { title: 'Diligence triage', description: 'Prioritize what matters: change-of-control, IP, employment, and regulatory exposure.' },
              { title: 'Negotiation support', description: 'Redlines that protect downside without stalling the business.' },
              { title: 'Closing management', description: 'Signature packets, disclosures, and post-close checklists handled with rigor.' },
            ]}
          />
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <img
              src="/images/office.png"
              alt="M&A diligence and negotiation"
              className="w-full h-72 object-cover rounded-xl shadow-md border border-border"
            />
            <div className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
              <h3 className="font-[family-name:var(--font-heading)] text-2xl">What “fast” looks like without shortcuts</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                Speed comes from triage and sequencing. We identify the few issues that can derail value (consents,
                change-of-control, IP chain-of-title, earn-out mechanics, indemnity structure) and drive them to
                resolution early—while keeping the rest of the diligence stream moving in parallel.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="restructuring" className="py-24 md:py-32 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <TracingBeam>
            <div className="space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl">Corporate Restructuring</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed max-w-3xl">
                  Stabilize operations and preserve leverage. In distressed scenarios, the quality of process matters:
                  governance discipline, a clean record, and a plan that accounts for stakeholder incentives.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Stakeholder alignment',
                    desc: 'Coordinate boards, lenders, vendors, and investors with clear decision paths.',
                  },
                  {
                    title: 'Documentation & negotiations',
                    desc: 'Forbearance, amendments, and settlement terms drafted for enforceability.',
                  },
                  {
                    title: 'Governance under pressure',
                    desc: 'Minutes, resolutions, and duties guidance to reduce later scrutiny.',
                  },
                ].map((c) => (
                  <div key={c.title} className="bg-card text-card-foreground rounded-xl shadow-md border border-border p-6">
                    <h3 className="font-[family-name:var(--font-heading)] text-xl">{c.title}</h3>
                    <p className="mt-2 text-muted-foreground leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>

              <img
                src="/images/meeting.png"
                alt="Restructuring strategy"
                className="w-full h-72 object-cover rounded-xl shadow-md border border-border"
              />
            </div>
          </TracingBeam>
        </div>
      </section>

      <section id="litigation-defense" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <FeaturesGrid
            badge="Defense"
            headline="Securities Litigation & White-Collar Defense"
            subheadline="Defense strategy that treats facts as the foundation."
            features={[
              { title: 'Investigations readiness', description: 'Preservation plans, privilege protocols, and interview preparation.' },
              { title: 'Disclosure & governance defense', description: 'Align board processes and records with defensible narratives.' },
              { title: 'Parallel proceedings', description: 'Coordinate civil, regulatory, and criminal exposure without cross-risk.' },
              { title: 'Resolution strategy', description: 'Pragmatic options: early motions, negotiated outcomes, or trial posture.' },
            ]}
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="bg-muted rounded-xl shadow-md border border-border p-6">
              <h3 className="font-[family-name:var(--font-heading)] text-2xl">Crisis counsel without noise</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                In investigations and enforcement actions, the first moves shape the record. We focus on preservation,
                privilege-aware workflows, and a communication protocol that keeps leadership aligned. Our aim is to
                reduce cross-risk between civil, regulatory, and criminal exposure—while maintaining credibility with
                decision-makers.
              </p>
            </div>
            <img
              src="/images/handshake.png"
              alt="Defense and investigations posture"
              className="w-full h-72 object-cover rounded-xl shadow-md border border-border"
            />
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 md:py-32 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <FAQAccordion
            headline="Common questions"
            subheadline="Straight answers for first conversations and urgent timelines."
            items={[
              {
                question: 'Do you handle matters on short notice?',
                answer:
                  'Yes. For urgent transactions, subpoenas, or investigations, we can provide an initial action plan within 24 hours after intake, subject to conflicts checks and availability.',
              },
              {
                question: 'Who will lead my matter?',
                answer:
                  'A partner leads every engagement. You’ll receive a clear owner, a communication cadence, and defined decision checkpoints so leadership stays aligned.',
              },
              {
                question: 'Can you coordinate with existing in-house or local counsel?',
                answer:
                  'Yes. We often integrate with in-house teams and co-counsel, using a workstream model to prevent duplication and keep accountability clear.',
              },
              {
                question: 'What should I avoid sending before engagement?',
                answer:
                  'Avoid sending sensitive or privileged materials until an engagement is confirmed. We’ll provide secure intake guidance and, when appropriate, channels for protected communications.',
              },
            ]}
          />
        </div>
      </section>

      <CTAGradient
        headline="Ready to discuss your matter?"
        description="We’ll propose a clear next-step call and an engagement structure that matches your timeline and complexity."
        ctaLabel="Talk to an Attorney"
        ctaHref="/contact"
        secondaryCtaLabel="View Pricing"
        secondaryCtaHref="/pricing"
      />
    </div>
  )
}
