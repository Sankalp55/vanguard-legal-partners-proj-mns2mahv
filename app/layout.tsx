import './globals.css'
import type { Metadata } from 'next'
import { Open_Sans, Merriweather } from 'next/font/google'
import { NavbarFloating } from '@/components/blocks/NavbarFloating'
import { FooterMultiColumn } from '@/components/blocks/FooterMultiColumn'

const bodyFont = Open_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const headingFont = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-heading',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Vanguard Legal Partners | Corporate Law Firm in Chicago',
  description:
    'Vanguard Legal Partners is a Chicago corporate law firm focused on M&A, corporate restructuring, securities litigation, and white-collar defense. Request a confidential consultation.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${bodyFont.className} ${headingFont.variable} bg-background text-foreground`}>
        <NavbarFloating
          logo="Vanguard Legal Partners"
          navItems={[
            { label: 'Home', href: '/' },
            { label: 'Practice Areas', href: '/practice-areas' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ]}
          ctaLabel="Confidential Consultation"
          ctaHref="/contact"
        />
        <main>{children}</main>
        <FooterMultiColumn
          brand="Vanguard Legal Partners"
          description="Corporate counsel for high-stakes decisions. We advise boards, founders, and executives through transactions, disputes, and investigations with senior-led execution and disciplined communication."
          columns={[
            {
              title: 'Firm',
              links: [
                { label: 'About', href: '/about' },
                { label: 'Practice Areas', href: '/practice-areas' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Contact', href: '/contact' },
              ],
            },
            {
              title: 'Practice Areas',
              links: [
                { label: 'Mergers & Acquisitions', href: '/practice-areas#ma' },
                { label: 'Corporate Restructuring', href: '/practice-areas#restructuring' },
                { label: 'Securities Litigation', href: '/practice-areas#litigation-defense' },
                { label: 'White-Collar Defense', href: '/practice-areas#litigation-defense' },
              ],
            },
            {
              title: 'Contact',
              links: [
                { label: '+1 (312) 555-0148', href: 'tel:+13125550148' },
                { label: 'intake@vanguardlegalpartners.com', href: 'mailto:intake@vanguardlegalpartners.com' },
                { label: '200 W Madison St, Suite 2100, Chicago, IL 60606', href: '/contact#office' },
              ],
            },
          ]}
          copyright="© 2026 Vanguard Legal Partners. Attorney advertising. Prior results do not guarantee a similar outcome. This website is for informational purposes only and does not constitute legal advice."
        />
      </body>
    </html>
  )
}
