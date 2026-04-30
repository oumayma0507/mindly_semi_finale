import '@/app/(frontend)/globals.css'
import {
  DM_Sans,
  Inter,
  Playfair_Display,
  Poppins,
  Sora,
  Plus_Jakarta_Sans,
  Zain,
} from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-poppins',
})

const sora = Sora({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-sora',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-display',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
})

const zain = Zain({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-zain',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${inter.variable} ${poppins.variable} ${sora.variable} ${jakarta.variable} ${playfair.variable} ${dmSans.variable} ${zain.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
