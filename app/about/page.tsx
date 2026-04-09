import type { ReactNode } from 'react';

import { FeaturesCards3D } from '@/components/blocks/FeaturesCards3D';

type Feature = {
  title: string;
  description: string;
  icon: ReactNode;
};

export default function AboutPage() {
  const features: Feature[] = [
    {
      title: 'Partner accountability',
      description:
        'Your matter is led by a partner from intake through resolution—no surprises, no handoffs, and a clear owner for every deliverable.',
      icon: null,
    },
    {
      title: 'Disciplined execution',
      description:
        'We run a tight process with clear milestones, written recommendations, and an auditable record of decisions and next steps.',
      icon: null,
    },
    {
      title: 'Direct recommendations',
      description:
        'You get practical options, tradeoffs, and a clear path forward—grounded in your risk tolerance and business priorities.',
      icon: null,
    },
  ];

  return (
    <main>
      <FeaturesCards3D
        headline="How we work"
        subheadline="We work best with leadership teams who want a disciplined plan, an auditable record, and direct recommendations."
        features={features}
      />
    </main>
  );
}
