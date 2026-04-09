import './globals.css'
import type { Metadata } from 'next'
import { Open_Sans, Merriweather } from 'next/font/google'
import { NavbarReveal } from '@/components/blocks/NavbarReveal'
import { FooterMultiColumn } from '@/components/blocks/FooterMultiColumn'

const bodyFont = Open_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const headingFont = Merriweather({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['300', '400', '700', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Vanguard Legal Partners | Corporate Law Firm in Chicago',
  description:
    'Vanguard Legal Partners is a Chicago corporate law firm handling mergers & acquisitions, corporate restructuring, securities litigation, and white-collar defense. Partner-led counsel for high-stakes matters.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${bodyFont.className} ${headingFont.variable} bg-background text-foreground antialiased`}
      >
        <NavbarReveal
          logo="Vanguard Legal Partners"
          navItems={[
            { label: 'Home', href: '/' },
            { label: 'Practice Areas', href: '/practice-areas' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ]}
          ctaLabel="Consultation"
          ctaHref="/contact"
        />
        <main>{children}</main>
        <FooterMultiColumn
          brand="Vanguard Legal Partners"
          description="Decisive corporate counsel for high-stakes moments. Partner-led strategy for transactions, restructuring, disputes, and investigations—built for speed, discretion, and defensible outcomes."
          columns={[
            {
              title: 'Vanguard Legal Partners',
              links: [
                { label: 'Chicago, Illinois', href: '/contact' },
                {
                  label: 'intake@vanguardlegalpartners.com',
                  href: 'mailto:intake@vanguardlegalpartners.com',
                },
                { label: '(312) 555-0147', href: 'tel:13125550147' },
              ],
            },
            {
              title: 'Navigate',
              links: [
                { label: 'Home', href: '/' },
                { label: 'Practice Areas', href: '/practice-areas' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'About', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ],
            },
            {
              title: 'Disclosures',
              links: [
                { label: 'No attorney-client relationship by website use', href: '#' },
                { label: 'Do not send confidential information via forms', href: '#' },
                { label: 'Results depend on facts and law', href: '#' },
              ],
            },
          ]}
          copyright="© 2026 Vanguard Legal Partners. All rights reserved. Attorney Advertising: Prior results do not guarantee a similar outcome."
        />
      </body>
    </html>
  )
}
