import type { Metadata } from 'next';
import { Phone, Mail, Clock } from 'lucide-react';

import ContactPage from '@/components/contact/ContactPage';

export const metadata: Metadata = {
  title: 'Contact | Vanguard Legal Partners',
  description:
    'Request a conflict check and schedule a next-step call with Vanguard Legal Partners.',
};

export default function Page() {
  return (
    <ContactPage
      headline="Request a conflict check"
      subheadline="We’ll confirm conflicts and propose a next-step call. Do not include confidential details until an engagement is confirmed."
      contactInfo={[
        { label: 'Phone', value: '+1 (312) 555-0148', icon: Phone },
        { label: 'Email', value: 'intake@vanguardlegalpartners.com', icon: Mail },
        { label: 'Hours', value: 'Mon–Fri, 8:30am–6:30pm CT', icon: Clock },
      ]}
    />
  );
}
