'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Clock3,
  Droplet,
  Heart,
  Moon,
  Pause,
  Play,
  Sprout,
  Smile,
  Target,
  UsersRound,
  Wind,
} from 'lucide-react'
import RapportFAQFonctionnalites from './RapportFAQFonctionnalites'
import { sectionBadgeClass, sectionBadgeDotClass } from '@/components/shared/AppBadge'

const cards = [
  {
    title: 'Respiration guidée',
    description:
      'Lance des exercices courts pour revenir au calme avant un examen, un cours ou un rendez-vous.',
    tag: 'APAISANT',
    Icon: Wind,
  },
  {
    title: 'Gestion du temps',
    description:
      'Organise ton emploi du temps, définis tes priorités et évite la procrastination grâce à un suivi intelligent.',
    tag: 'PRODUCTIVITÉ',
    Icon: Clock3,
  },
  {
    title: 'Relations sociales',
    description:
      'Développe des liens sains avec tes camarades et ta famille pour renforcer ton réseau de soutien.',
    tag: 'BIEN-ÊTRE SOCIAL',
    Icon: UsersRound,
  },
  {
    title: 'Gestion du stress',
    description:
      'Identifie tes sources de stress, suis ton état émotionnel et observe ton évolution grâce à des visualisations claires.',
    tag: 'QUOTIDIEN',
    Icon: Heart,
    featured: true,
  },
  {
    title: 'Hydratation',
    description:
      'Des rappels intelligents pour maintenir une hydratation optimale tout au long de la journée.',
    tag: 'RAPPELS AUTO',
    Icon: Droplet,
  },
  {
    title: 'Sommeil & récupération',
    description:
      'Analyse la qualité de ton sommeil et reçois des conseils pour améliorer ta récupération physique et mentale.',
    tag: 'ANALYSE IA',
    Icon: Moon,
  },
  {
    title: 'Activité physique',
    description:
      'Connecte tes habitudes sportives pour corréler l’exercice avec ton état émotionnel et tes niveaux d’énergie.',
    tag: 'CORRÉLATIONS',
    Icon: Sprout,
  },
  {
    title: 'Humeur quotidienne',
    description:
      'Note ton état émotionnel chaque jour et visualise les tendances qui influencent ton bien-être.',
    tag: 'CHECK-IN',
    Icon: Smile,
  },
  {
    title: 'Objectifs bien-être',
    description:
      'Fixe des objectifs simples et atteignables pour avancer progressivement sans pression inutile.',
    tag: 'PROGRESSION',
    Icon: Target,
  },
]

const CARD_WIDTH = 244
const GAP = 18
const STEP = CARD_WIDTH + GAP

export default function NutritionBlock() {
  const [activeIndex, setActiveIndex] = useState(3)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isHovering, setIsHovering] = useState(false)
  const [dragStart, setDragStart] = useState<number | null>(null)
  const [dragOffset, setDragOffset] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)

  const translateX = useMemo(() => {
    return `calc(50% - ${CARD_WIDTH / 2}px - ${activeIndex * STEP}px + ${dragOffset}px)`
  }, [activeIndex, dragOffset])

  const goTo = (index: number) => {
    setActiveIndex((index + cards.length) % cards.length)
  }

  const goNext = () => goTo(activeIndex + 1)
  const goPrev = () => goTo(activeIndex - 1)

  useEffect(() => {
    if (!isPlaying || isHovering || dragStart !== null) return

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % cards.length)
    }, 2800)

    return () => window.clearInterval(timer)
  }, [dragStart, isHovering, isPlaying])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    setDragStart(event.clientX)
    setDragOffset(0)
    trackRef.current?.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStart === null) return
    setDragOffset(event.clientX - dragStart)
  }

  const finishDrag = () => {
    if (dragStart === null) return

    if (dragOffset > 70) goPrev()
    if (dragOffset < -70) goNext()

    setDragStart(null)
    setDragOffset(0)
  }

  return (
    <>
      <RapportFAQFonctionnalites />
      <section className="relative overflow-hidden bg-transparent px-0 py-20 font-[family-name:var(--font-zain)]">
      <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_22%_14%,rgba(137,94,248,0.14),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(169,135,255,0.22),transparent_34%),radial-gradient(circle_at_46%_86%,rgba(137,94,248,0.10),transparent_36%)]" />
      <div className="pointer-events-none absolute left-[-120px] top-24 hidden h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(137,94,248,0.16),transparent_68%)] blur-3xl" />
      <div className="pointer-events-none absolute right-[-160px] top-10 hidden h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(169,135,255,0.20),transparent_68%)] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
        <div className="mb-16">
          <span className={sectionBadgeClass}>
            <span className={sectionBadgeDotClass} />
            Bien-être global
          </span>

          <h2 className="mt-6 text-[44px] font-bold leading-[1.04] tracking-[-0.04em] text-[var(--mindly-text-dark)] sm:text-[58px] lg:text-[66px]">
            Corps et esprit, en équilibre
          </h2>

          <p className="mt-6 max-w-[880px] font-[family-name:var(--font-zain)] text-[16px] font-normal leading-[1.75] tracking-normal text-[var(--mindly-purple-muted)]">
            Mindly prend soin de toutes les dimensions de ton bien-être :{' '}
            <span className="font-normal text-[var(--mindly-purple-muted)]">gestion du stress</span>, hydratation,
            sommeil et activité physique.
          </p>
        </div>
      </div>

      <div
        className="relative z-10"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="overflow-hidden py-2">
          <div
            ref={trackRef}
            className={`flex cursor-grab gap-[18px] select-none active:cursor-grabbing ${
              dragStart === null ? 'transition-transform duration-500 ease-out' : ''
            }`}
            style={{ transform: `translateX(${translateX})` }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
          >
            {cards.map(({ title, description, tag, Icon, featured }, index) => {
              const isActive = index === activeIndex

              return (
                <article
                  key={title}
                  className={`min-h-[294px] w-[244px] shrink-0 rounded-[24px] p-6 shadow-[0_18px_44px_rgba(137,94,248,0.12)] transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_28px_62px_rgba(137,94,248,0.22)] ${
                    featured
                      ? 'bg-[linear-gradient(90deg,var(--mindly-primary),var(--mindly-primary-light))] text-white'
                      : 'border border-[var(--mindly-border)] bg-white text-[var(--mindly-text-dark)]'
                  } ${isActive ? 'scale-[1.02]' : 'scale-100'}`}
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-[14px] ${
                      featured ? 'bg-white/16 text-white' : 'bg-[var(--mindly-bg-lavender)] text-[var(--mindly-primary)]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-[20px] font-bold leading-tight">{title}</h3>
                  <p
                    className={`mt-4 min-h-[112px] text-[16px] font-normal leading-[1.65] ${
                      featured ? 'text-white/88' : 'text-[var(--mindly-purple-muted)]'
                    }`}
                  >
                    {description}
                  </p>

                  <span
                    className={`mt-5 inline-flex rounded-full border px-4 py-2 text-[13px] font-bold leading-none ${
                      featured
                        ? 'border-white/35 bg-white/12 text-white'
                        : 'border-[var(--mindly-primary-soft)] bg-[var(--mindly-lavender-50)] text-[var(--mindly-primary)]'
                    }`}
                  >
                    {tag}
                  </span>
                </article>
              )
            })}
          </div>
        </div>

        <div className="mx-auto mt-7 h-1 max-w-[1080px] rounded-full bg-[var(--mindly-primary-soft)]">
          <div
            className="h-full rounded-full bg-[var(--mindly-primary)] transition-all duration-500"
            style={{
              width: `${100 / cards.length}%`,
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />
        </div>

        <div className="mx-auto mt-6 flex max-w-[1360px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-2">
            {cards.map((card, index) => (
              <button
                key={card.title}
                type="button"
                onClick={() => goTo(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === index ? 'w-5 bg-[var(--mindly-primary)]' : 'w-2.5 bg-[var(--mindly-primary-soft)]'
                }`}
                aria-label={`Aller à ${card.title}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[14px] font-normal text-[var(--mindly-purple-muted)]">Auto</span>
            <button
              type="button"
              onClick={() => setIsPlaying((current) => !current)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--mindly-primary)] text-white shadow-[0_12px_28px_rgba(137,94,248,0.30)] transition hover:-translate-y-0.5"
              aria-label={isPlaying ? 'Mettre en pause' : 'Reprendre'}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={goPrev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--mindly-primary-soft)] bg-white text-[var(--mindly-primary)] shadow-[0_10px_24px_rgba(137,94,248,0.12)] transition hover:-translate-y-0.5"
              aria-label="Carte précédente"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={goNext}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--mindly-primary-soft)] bg-white text-[var(--mindly-primary)] shadow-[0_10px_24px_rgba(137,94,248,0.12)] transition hover:-translate-y-0.5"
              aria-label="Carte suivante"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      </section>
    </>
  )
}
