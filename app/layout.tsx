import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Burj Khalifa Residences · An Interactive 3D Experience',
  description:
    'Explore the residences, amenities and observation decks of the Burj Khalifa in an interactive 3D tower. Hover any tier to reveal its story, views and guide prices.',
  keywords: [
    'Burj Khalifa',
    'luxury residences',
    'Downtown Dubai',
    'Armani Residences',
    'penthouse',
    'real estate',
  ],
  openGraph: {
    title: 'Burj Khalifa Residences',
    description: 'An interactive 3D journey through the world’s most prestigious address.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* suppressHydrationWarning: some browser extensions (e.g. ColorZilla)
          inject attributes on <body>, which would otherwise warn on hydration. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
