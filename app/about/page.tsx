import Image from 'next/image'

// Local type for this page. The team data includes a `role` field, so the type must reflect it.
export type TeamMember = {
  name: string
  role: string
  bio: string
  imageUrl: string
}

export default function AboutPage() {
  const team: TeamMember[] = [
    {
      name: 'Elena Marwick',
      role: 'Partner, M&A',
      bio: 'Transaction leadership for acquisitions, divestitures, and strategic investments—focused on speed, risk triage, and clean closing packages.',
      imageUrl: '/images/team-1.png',
    },
    {
      name: 'Darius Chen',
      role: 'Partner, Corporate',
      bio: 'Corporate governance, financings, and day-to-day counsel for growth-stage and established companies—practical advice with clear risk framing.',
      imageUrl: '/images/team-2.png',
    },
    {
      name: 'Maya Patel',
      role: 'Counsel, Employment',
      bio: 'Employment strategy across hiring, equity, investigations, and separations—helping teams move fast while staying compliant.',
      imageUrl: '/images/team-3.png',
    },
  ]

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <header className="mb-12">
        <h1 className="text-4xl font-semibold tracking-tight">About</h1>
        <p className="mt-4 max-w-2xl text-lg text-neutral-600">
          We’re a modern legal team built for operators—clear advice, fast turnaround, and a focus on outcomes.
        </p>
      </header>

      <section className="grid gap-8 md:grid-cols-3">
        {team.map((member) => (
          <article
            key={member.name}
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-full bg-neutral-100">
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold leading-tight">{member.name}</h3>
                <p className="text-sm text-neutral-600">{member.role}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700">{member.bio}</p>
          </article>
        ))}
      </section>
    </main>
  )
}
