'use client'

import Link from 'next/link'
import {
  Building2,
  Heart,
  Sparkles,
  Shield,
  MessageCircle,
  Timer,
  Mic,
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import SplitText from '@/components/blocks/accompagnement/SplitText'
import {
  appBadgeCtaSecondaryClass,
  sectionBadgeClass,
  sectionBadgeDotClass,
} from '@/components/shared/AppBadge'

export default function FeaturesHeroBlock() {
  const { lang } = useLanguage()
  const isFr = lang === 'fr'

  const quickBadges = isFr
    ? [
        { label: 'ESSTHS · Sousse', Icon: Building2 },
        { label: '100% gratuit', Icon: Heart },
        { label: 'IA intégrée', Icon: Sparkles },
      ]
    : [
        { label: 'ESSTHS · Sousse', Icon: Building2 },
        { label: '100% free', Icon: Heart },
        { label: 'AI integrated', Icon: Sparkles },
      ]

  const handleTitleAnimationComplete = () => {
    console.log('All letters have animated!')
  }

  const splitProps = {
    delay: 18,
    duration: 0.65,
    ease: 'power3.out',
    splitType: 'chars' as const,
    from: { opacity: 0, y: 40 },
    to: { opacity: 1, y: 0 },
    threshold: 0.1,
    rootMargin: '-100px',
    textAlign: 'left' as const,
  }

  return (
    <section className="relative overflow-hidden bg-transparent px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
      <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_16%_20%,rgba(137,94,248,0.10),transparent_28%),radial-gradient(circle_at_82%_22%,rgba(137,94,248,0.10),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(169,135,255,0.08),transparent_30%)]" />

      <div className="relative z-10 mx-auto grid max-w-[1600px] items-start gap-24 lg:grid-cols-[minmax(0,700px)_minmax(720px,1fr)] xl:gap-36">
        <div className="pt-2 lg:pt-0">
          <div className={`mb-8 ${sectionBadgeClass}`}>
            <span className={sectionBadgeDotClass} />
            {isFr ? 'Solution de bien-être étudiant' : 'Student well-being solution'}
          </div>

          <h1 className="max-w-[760px] font-[var(--font-poppins)] text-[42px] font-bold leading-[1.18] tracking-[-0.04em] text-[var(--mindly-text-strong)] sm:text-[50px] lg:text-[54px] xl:text-[58px]">
            {isFr ? (
              <>
                <span className="block whitespace-nowrap">
                  <SplitText
                    text="Mindly"
                    className="inline-block bg-gradient-to-r from-[var(--mindly-primary)] to-[var(--mindly-primary-light)] bg-clip-text pb-2 text-transparent"
                    {...splitProps}
                  />
                  <SplitText
                    text=", la plateforme qui"
                    className="inline-block"
                    {...splitProps}
                  />
                </span>
                <SplitText
                  text="transforme l'écoute"
                  className="block whitespace-nowrap"
                  onLetterAnimationComplete={handleTitleAnimationComplete}
                  showCallback
                  {...splitProps}
                />
                <SplitText
                  text="en accompagnement"
                  className="block whitespace-nowrap"
                  {...splitProps}
                />
              </>
            ) : (
              <>
                <span className="block">
                  <SplitText
                    text="Mindly"
                    className="inline-block bg-gradient-to-r from-[var(--mindly-primary)] to-[var(--mindly-primary-light)] bg-clip-text pb-2 text-transparent"
                    {...splitProps}
                  />
                  <SplitText text=", a listening space" className="inline-block" {...splitProps} />
                </span>
                <SplitText
                  text="for students."
                  className="block"
                  onLetterAnimationComplete={handleTitleAnimationComplete}
                  showCallback
                  {...splitProps}
                />
              </>
            )}
          </h1>

          <div className="mt-8 flex flex-wrap gap-4">
            {quickBadges.map(({ label, Icon }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 rounded-[18px] border border-[var(--mindly-lavender-350)] bg-white px-5 py-3 text-[14px] font-semibold text-[var(--mindly-primary)] shadow-[0_10px_24px_rgba(137,94,248,0.08)]"
              >
                <Icon className="h-4 w-4 text-[var(--mindly-primary)]" />
                {label}
              </div>
            ))}
          </div>

          <div className="mt-10 max-w-[720px]">
            <p className="font-[family-name:var(--font-zain)] text-[16px] font-normal leading-[1.75] tracking-normal text-[var(--mindly-purple-muted)]">
              {isFr ? (
                <>
                  Parce que la réussite commence par aller bien. Notre plateforme
                  t&apos;accompagne chaque jour : un{' '}
                  <span className="font-normal text-[var(--mindly-purple-muted)]">espace sûr</span> où parler
                  librement, comprendre tes émotions et avancer avec le{' '}
                  <span className="font-normal text-[var(--mindly-purple-muted)]">soutien humain</span> et IA
                  qu&apos;il te faut.
                </>
              ) : (
                <>
                  Because success begins with feeling well. Our platform supports you every day: a{' '}
                  <span className="font-normal text-[var(--mindly-purple-muted)]">safe space</span> to speak freely,
                  understand your emotions and move forward with the{' '}
                  <span className="font-normal text-[var(--mindly-purple-muted)]">human support</span> and AI support you
                  need.
                </>
              )}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-5">
            <Link
              href="/contact"
              className="inline-flex min-h-12 min-w-[245px] items-center justify-center rounded-[18px] bg-[linear-gradient(90deg,var(--mindly-primary),var(--mindly-primary-light))] px-6 py-3 text-[15px] font-bold text-[var(--mindly-white)] shadow-[0_14px_32px_rgba(137,94,248,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(137,94,248,0.34)] active:scale-[0.98]"
            >
              {isFr ? 'Contactez-nous' : 'Contact us'}
            </Link>

            <Link
              href="/a-propos"
              className={appBadgeCtaSecondaryClass}
            >
              {isFr ? 'À propos de nous' : 'About us'}
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="grid gap-5">
            <article className="overflow-hidden rounded-[24px] border border-[var(--mindly-border)] bg-white shadow-[0_20px_45px_rgba(137,94,248,0.12)]">
              <div className="relative h-[205px] overflow-hidden bg-[var(--mindly-text-strong)]">
                <video
                  className="h-full w-full object-cover"
                  src="/videos/video_reve_front.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={isFr ? 'Vidéo illustrée du rêve du 28 avril' : 'Illustrated dream video from Apr 28'}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--mindly-primary)]/38 via-[var(--mindly-text-strong)]/20 to-[var(--mindly-primary-light)]/30" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.20),transparent_28%),radial-gradient(circle_at_84%_16%,rgba(169,135,255,0.22),transparent_26%)]" />
                <div className="absolute left-6 top-5 rounded-full bg-[var(--mindly-text-strong)]/85 px-4 py-2 text-[12px] font-bold text-white shadow-[0_8px_22px_rgba(31,10,78,0.24)]">
                  {isFr ? 'Rêve du 28 Avr' : 'Dream of Apr 28'}
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 text-[11px] font-semibold text-white/80">
                  <span>0:00</span>
                  <div className="h-[3px] flex-1 rounded-full bg-white/25 shadow-[0_0_18px_rgba(255,255,255,0.15)]">
                    <div className="h-full w-[80%] rounded-full bg-white/55" />
                  </div>
                  <span>3:42</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-6">
                <div>
                  <h3 className="font-[var(--font-poppins)] text-[18px] font-bold text-[var(--mindly-text-strong)]">
                    {isFr ? 'Journal de rêves' : 'Dream journal'}
                  </h3>
                  <p className="mt-2 text-[13px] font-medium text-[var(--mindly-purple-muted)]">
                    {isFr
                      ? 'Vidéo illustrée générée par IA · Résumé de votre nuit'
                      : 'AI-generated illustrated video · Summary of your night'}
                  </p>
                </div>

                <div className="flex gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--mindly-lavender-600)] bg-[var(--mindly-bg)] px-4 py-2 text-[13px] font-bold text-[var(--mindly-primary)]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {isFr ? 'Vidéo IA' : 'AI video'}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--mindly-lavender-600)] bg-[var(--mindly-bg)] px-4 py-2 text-[13px] font-bold text-[var(--mindly-primary)]">
                    <Timer className="h-3.5 w-3.5" />
                    3:42
                  </span>
                </div>
              </div>
            </article>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <article className="rounded-[22px] border border-[var(--mindly-lavender-600)] bg-[linear-gradient(90deg,var(--mindly-primary),var(--mindly-primary-light))] p-5 text-white shadow-[0_14px_32px_rgba(137,94,248,0.26)]">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/14">
                  <Shield className="h-5 w-5" />
                </div>
                <h3 className="font-[var(--font-poppins)] text-[16px] font-bold leading-tight">
                  {isFr ? 'Données sécurisées' : 'Secure data'}
                </h3>
                <p className="mt-4 text-[13px] font-medium leading-6 text-white/90">
                  {isFr
                    ? '100% chiffrées, jamais partagées. Votre confidentialité avant tout.'
                    : '100% encrypted, never shared. Your privacy first.'}
                </p>
                <span className="mt-5 inline-flex rounded-full border border-white/40 bg-white/12 px-3.5 py-1.5 text-[12px] font-semibold">
                  {isFr ? 'Privé' : 'Private'}
                </span>
              </article>

              <article className="rounded-[22px] border border-[var(--mindly-border)] bg-white p-5 shadow-[0_14px_30px_rgba(137,94,248,0.08)]">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-[14px] bg-[var(--mindly-bg-strong)] text-[var(--mindly-primary)]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <h3 className="font-[var(--font-poppins)] text-[16px] font-bold leading-tight text-[var(--mindly-text-strong)]">
                  {isFr ? 'Coach & Psychologue' : 'Coach & Psychologist'}
                </h3>
                <p className="mt-4 text-[13px] font-medium leading-6 text-[var(--mindly-purple-muted)]">
                  {isFr ? 'Humain ou IA, toujours disponible.' : 'Human or AI, always available.'}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--mindly-green-border)] bg-[var(--mindly-green-soft)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--mindly-green-dark)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--mindly-green)]" />
                  Live
                </span>
              </article>

              <article className="rounded-[22px] border border-[var(--mindly-lavender-500)] bg-[var(--mindly-lavender-50)] p-5 shadow-[0_14px_30px_rgba(137,94,248,0.06)]">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-[14px] bg-[var(--mindly-bg-strong)] text-[var(--mindly-primary)]">
                  <Mic className="h-5 w-5" />
                </div>
                <h3 className="font-[var(--font-poppins)] text-[16px] font-bold leading-tight text-[var(--mindly-text-strong)]">
                  {isFr ? 'Entretien intelligent' : 'Smart interview'}
                </h3>
                <p className="mt-4 text-[13px] font-medium leading-6 text-[var(--mindly-purple-muted)]">
                  {isFr
                    ? 'Un échange guidé pour mieux comprendre votre état émotionnel.'
                    : 'A guided conversation to better understand your emotional state.'}
                </p>
                <span className="mt-5 inline-flex rounded-full border border-[var(--mindly-lavender-600)] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[var(--mindly-primary)]">
                  {isFr ? 'Analyse vocale' : 'Voice analysis'}
                </span>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
