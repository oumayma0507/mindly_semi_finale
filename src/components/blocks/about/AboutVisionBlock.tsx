'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Building2, Target, UserRoundCheck } from 'lucide-react'
import { AppBadge, sectionBadgeClass, sectionBadgeDotClass } from '@/components/shared/AppBadge'
import { Card, CardContent } from '@/components/ui/card'
import { useLanguage } from '@/contexts/LanguageContext'

const descriptionTextClass =
  'text-[15px] font-normal leading-[1.7] tracking-normal text-[var(--mindly-purple-muted)]'

export default function AboutVisionBlock() {
  const { lang } = useLanguage()
  const isFr = lang === 'fr'
  const shouldReduceMotion = useReducedMotion()
  const smoothEase = [0.22, 1, 0.36, 1] as const
  const titleInitial = shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }
  const timelineInitial = shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
  const statInitial = shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }

  const etapes = isFr
    ? [
        {
          annee: '2026',
          titre: 'Lancement',
          description: 'Integration de Mindly dans notre etablissement avec les premiers etudiants, psychologues et coachs.',
        },
        {
          annee: '2027',
          titre: 'Expansion regionale',
          description: 'Deploiement dans 5 universites tunisiennes partenaires et lancement du module nutrition et bien-etre.',
        },
        {
          annee: '2028',
          titre: 'Solution nationale',
          description: 'Mindly integre comme solution officielle de bien-etre dans toutes les universites tunisiennes.',
        },
      ]
    : [
        {
          annee: '2026',
          titre: 'Launch',
          description: 'Mindly integration in our institution with first students, psychologists, and coaches.',
        },
        {
          annee: '2027',
          titre: 'Regional expansion',
          description: 'Deployment to 5 partner Tunisian universities and launch of nutrition and wellness module.',
        },
        {
          annee: '2028',
          titre: 'National solution',
          description: 'Mindly integrated as an official student wellness solution across Tunisian universities.',
        },
      ]

  const objectifs = isFr
    ? [
        { Icon: Target, titre: '9000 etudiants accompagnes', description: "d'ici 2028" },
        { Icon: Building2, titre: 'Toutes les universites tunisiennes couvertes', description: 'Un deploiement progressif dans chaque campus partenaire.' },
        { Icon: UserRoundCheck, titre: '20 specialistes partenaires', description: 'Coachs, psychologues et nutritionnistes engages pour accompagner les etudiants.' },
      ]
    : [
        { Icon: Target, titre: '9000 supported students', description: 'by 2028' },
        { Icon: Building2, titre: 'All Tunisian universities covered', description: 'A gradual deployment in each partner campus.' },
        { Icon: UserRoundCheck, titre: '20 partner specialists', description: 'Coaches, psychologists, and nutritionists committed to student support.' },
      ]

  return (
    <section id="vision-2028" className="mx-auto max-w-7xl scroll-mt-28 px-6 pb-16 font-[family-name:var(--font-zain)]">
      <motion.div
        className="space-y-6 rounded-[2rem] border border-[var(--mindly-primary-soft)] bg-white p-8 shadow-[0_18px_44px_rgba(111,77,215,0.10)]"
        initial={titleInitial}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: smoothEase }}
      >
        <AppBadge
          dot
          dotClassName={sectionBadgeDotClass}
          variant="outline"
          className={sectionBadgeClass}
        >
          {isFr ? 'Vision 2028' : 'Vision 2028'}
        </AppBadge>
        <h2 className="text-[40px] font-bold leading-[1.06] tracking-normal text-[var(--mindly-text)] sm:text-[50px]">
          {isFr ? 'Nos objectifs pour les universites tunisiennes' : 'Our goals for Tunisian universities'}
        </h2>
        <p className={`max-w-[980px] ${descriptionTextClass}`}>
          {isFr
            ? "Mindly ambitionne de devenir la solution de reference pour le bien-etre etudiant dans toutes les universites tunisiennes d'ici 2028, avec un focus sur la nutrition."
            : 'Mindly aims to become the reference student wellness solution across Tunisian universities by 2028, with a strong focus on nutrition.'}
        </p>
      </motion.div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {etapes.map((etape, index) => (
          <motion.div
            key={etape.annee}
            className="h-full"
            initial={timelineInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.08 + index * 0.08, ease: smoothEase }}
          >
            <Card className="relative h-full overflow-hidden rounded-[2rem] border border-[var(--mindly-border)] bg-white p-0 shadow-[0_16px_38px_rgba(111,77,215,0.10)] transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-[var(--mindly-primary-soft)] hover:shadow-[0_22px_54px_rgba(111,77,215,0.14)]">
              <CardContent className="relative flex h-full flex-col space-y-5 p-7">
                <div className="flex items-center gap-4">
                  <AppBadge size="sm" className="border-[var(--mindly-lavender-700)] bg-[var(--mindly-lavender-300)] text-[var(--mindly-purple-note)] font-semibold text-[15px]">
                    {etape.annee}
                  </AppBadge>
                  <h3 className="text-[24px] font-bold leading-tight text-[var(--mindly-text-strong)]">{etape.titre}</h3>
                </div>
                <p className={descriptionTextClass}>{etape.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {objectifs.map((objectif, index) => (
          <motion.div
            key={objectif.titre}
            className="h-full"
            initial={statInitial}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.34 + index * 0.07, ease: smoothEase }}
          >
            <Card className="relative h-full overflow-hidden rounded-[2rem] border border-[var(--mindly-border)] bg-white p-0 shadow-[0_16px_38px_rgba(111,77,215,0.10)] transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-[var(--mindly-primary-soft)] hover:shadow-[0_22px_54px_rgba(111,77,215,0.14)]">
              <CardContent className="relative flex h-full flex-col space-y-5 p-7">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-[1.25rem] bg-[var(--mindly-secondary)]/10">
                  <objectif.Icon className="h-6 w-6 text-[var(--mindly-primary-muted)]" />
                </div>
                <h3 className="text-[24px] font-bold leading-tight text-[var(--mindly-text-strong)]">{objectif.titre}</h3>
                <p className={descriptionTextClass}>{objectif.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
