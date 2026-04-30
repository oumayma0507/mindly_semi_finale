'use client'

import { ShieldCheck, Sparkles, Star, Users } from 'lucide-react'
import { AppBadge } from '@/components/shared/AppBadge'
import { TextAnimate } from '@/components/ui/text-animate'
import { useLanguage } from '@/contexts/LanguageContext'

export default function ContactHeroBlock() {
  const { lang } = useLanguage()
  const isFr = lang === 'fr'

  const STATS = [
    { Icon: Sparkles, value: '<24h', label: isFr ? 'Temps de reponse' : 'Response time' },
    { Icon: ShieldCheck, value: '100%', label: isFr ? 'Chiffrement total' : 'End-to-end encryption' },
    { Icon: Star, value: '4.9', label: isFr ? 'Satisfaction client' : 'Customer satisfaction' },
    { Icon: Users, value: '12 400+', label: isFr ? 'Etudiants aides' : 'Students helped' },
  ]

  return (
    <div style={{ textAlign: 'center', marginBottom: 34 }}>
      <h1 className="mx-auto mb-3.5 font-serif text-[34px] leading-[1.08] tracking-[-0.012em] text-[var(--mindly-text)] sm:text-[40px] lg:text-[46px]">
        <TextAnimate
          as="span"
          animation="slideUp"
          by="word"
          className="inline bg-gradient-to-r from-[var(--mindly-primary)] to-[var(--mindly-primary-light)] bg-clip-text text-transparent"
        >
          Mindly
        </TextAnimate>{' '}
        <TextAnimate as="span" animation="slideUp" by="word" className="inline">
          {isFr ? 'contactez notre' : 'contact our'}
        </TextAnimate>{' '}
        <TextAnimate
          as="span"
          animation="slideUp"
          by="word"
          className="inline-block pb-[2px] text-[var(--mindly-text)]"
        >
          {isFr ? 'équipe' : 'team'}
        </TextAnimate>
      </h1>

      <p
        style={{
          fontSize: 15.5,
          color: 'var(--mindly-purple-muted)',
          maxWidth: 530,
          margin: '0 auto 22px',
          lineHeight: 1.75,
        }}
      >
        {isFr
          ? 'Une question, un bug, un partenariat ? Notre equipe vous repond personnellement sous 24h.'
          : 'A question, bug, or partnership request? Our team replies personally within 24h.'}
      </p>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 10,
          maxWidth: 820,
          margin: '0 auto',
        }}
      >
        {STATS.map((s, i) => (
          <AppBadge key={i} icon={<s.Icon size={14} />} className="min-w-[205px] justify-center gap-2" style={{ minWidth: i === 3 ? 205 : 0 }}>
            {s.value} {s.label}
          </AppBadge>
        ))}
      </div>
    </div>
  )
}
