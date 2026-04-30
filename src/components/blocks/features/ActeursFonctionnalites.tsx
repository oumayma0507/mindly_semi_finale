'use client'

import {
  Activity,
  CheckSquare,
  CircleAlert,
  Clock3,
  GraduationCap,
  LayoutDashboard,
  MessageCircle,
  ShieldCheck,
  Users,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { useState } from 'react'
import { sectionBadgeClass, sectionBadgeDotClass } from '@/components/shared/AppBadge'

type ActorId = 'student' | 'coach' | 'psychologist'

const actorFeatures: Record<
  ActorId,
  {
    title: string
    subtitle: string
    count: string
    items: { number: number; content: ReactNode }[]
  }
> = {
  student: {
    title: 'Espace Étudiant·e',
    subtitle: "Tout ce que l'étudiant peut faire dans Mindly",
    count: '8 fonctionnalités',
    items: [
      {
        number: 1,
        content: (
          <>
            Passer l&apos;entretien <Highlight>Big Five</Highlight>
          </>
        ),
      },
      {
        number: 2,
        content: (
          <>
            Télécharger son <Highlight>analyse PDF</Highlight>
          </>
        ),
      },
      {
        number: 3,
        content: (
          <>
            Écrire et analyser <Highlight>ses rêves</Highlight>
          </>
        ),
      },
      {
        number: 4,
        content: (
          <>
            Voir la <Highlight>vidéo IA</Highlight> de son rêve
          </>
        ),
      },
      {
        number: 5,
        content: (
          <>
            Chatter avec un <Highlight>coach IA</Highlight> ou humain
          </>
        ),
      },
      {
        number: 6,
        content: (
          <>
            Prendre <Highlight>RDV</Highlight> chez un psychologue
          </>
        ),
      },
      {
        number: 7,
        content: (
          <>
            Suivre son <Highlight>évolution hebdomadaire</Highlight>
          </>
        ),
      },
      {
        number: 8,
        content: (
          <>
            Accéder à son <Highlight>journal personnel</Highlight>
          </>
        ),
      },
    ],
  },
  coach: {
    title: 'Espace Coach',
    subtitle: 'Tout ce que le coach peut faire dans Mindly',
    count: '4 fonctionnalités',
    items: [
      {
        number: 1,
        content: (
          <>
            Suivre les <Highlight>étudiants</Highlight>
          </>
        ),
      },
      {
        number: 2,
        content: (
          <>
            Répondre aux <Highlight>messages sécurisés</Highlight>
          </>
        ),
      },
      {
        number: 3,
        content: (
          <>
            Planifier des <Highlight>séances de coaching</Highlight>
          </>
        ),
      },
      {
        number: 4,
        content: (
          <>
            Proposer des <Highlight>exercices personnalisés</Highlight>
          </>
        ),
      },
    ],
  },
  psychologist: {
    title: 'Espace Psychologue',
    subtitle: 'Tout ce que le psychologue peut faire dans Mindly',
    count: '2 fonctionnalités',
    items: [
      {
        number: 1,
        content: (
          <>
            Accepter des <Highlight>rendez-vous</Highlight>
          </>
        ),
      },
      {
        number: 2,
        content: (
          <>
            Refuser <Highlight>rendez-vous</Highlight>
          </>
        ),
      },
    ],
  },
}

function Highlight({ children }: { children: ReactNode }) {
  return <span className="font-bold text-[var(--color-text-strong)]">{children}</span>
}

function InfoBadge({
  children,
  variant = 'light',
}: {
  children: ReactNode
  variant?: 'light' | 'white' | 'live'
}) {
  const styles = {
    light: 'border-[var(--mindly-lavender-600)] bg-[var(--color-primary-violet-soft)] text-[var(--color-primary-violet)]',
    white: 'border-white/35 bg-white/16 text-white',
    live: 'border-[var(--mindly-lavender-600)] bg-[var(--color-primary-violet-soft)] text-[var(--color-primary-violet)]',
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-[family-name:var(--font-zain)] text-[13px] font-bold leading-none ${styles[variant]}`}
    >
      {variant === 'live' && <span className="h-2 w-2 rounded-full bg-[var(--mindly-green)]" />}
      {children}
    </span>
  )
}

export function ActeursFonctionnalites() {
  const [activeActor, setActiveActor] = useState<ActorId>('student')
  const currentFeatures = actorFeatures[activeActor]

  return (
    <section className="relative overflow-hidden bg-transparent px-6 py-20 sm:px-10 lg:px-14">
      <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_18%_12%,rgba(137,94,248,0.12),transparent_32%),radial-gradient(circle_at_84%_24%,rgba(169,135,255,0.16),transparent_34%),radial-gradient(circle_at_52%_92%,rgba(137,94,248,0.08),transparent_30%)]" />

      <div className="relative z-10 mx-auto max-w-[1280px] font-[family-name:var(--font-zain)]">
        <div className="mb-14 text-left">
          <span className={sectionBadgeClass}>
            <span className={sectionBadgeDotClass} />
            Les acteurs de la plateforme
          </span>

          <h2 className="mt-5 text-[42px] font-bold leading-[1.05] tracking-[-0.035em] text-[var(--color-text-strong)] sm:text-[54px] lg:text-[62px]">
            Qui utilise{' '}
            <span className="bg-gradient-to-r from-[var(--color-primary-violet)] to-[var(--color-primary-violet-light)] bg-clip-text text-transparent">
              Mindly
            </span>{' '}
            ?
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr_1fr]">
          <button
            type="button"
            onClick={() => setActiveActor('student')}
            className={`relative overflow-hidden rounded-[28px] p-7 text-left shadow-[0_18px_44px_rgba(137,94,248,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_58px_rgba(137,94,248,0.16)] ${
              activeActor === 'student'
                ? 'bg-[linear-gradient(90deg,var(--mindly-primary),var(--mindly-primary-light))] text-white shadow-[0_14px_32px_rgba(137,94,248,0.26)]'
                : 'border border-[var(--color-border-violet-soft)] bg-white text-[var(--color-text-strong)]'
            }`}
          >
            <div
              className={`pointer-events-none absolute right-[-80px] top-[-80px] h-56 w-56 rounded-full blur-2xl ${
                activeActor === 'student' ? 'bg-white/10' : 'bg-[var(--color-primary-violet-light)]/0'
              }`}
            />

            <div className="relative mb-5 flex items-start justify-between gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-[14px] ${
                  activeActor === 'student' ? 'bg-white/16 text-white' : 'bg-[var(--color-primary-violet-soft)] text-[var(--color-primary-violet)]'
                }`}
              >
                <GraduationCap className="h-5 w-5" />
              </div>
              <span
                className={`rounded-full px-4 py-2 text-[12px] font-bold uppercase leading-none ${
                  activeActor === 'student' ? 'bg-white/18 text-white' : 'bg-[var(--color-primary-violet-soft)] text-[var(--color-primary-violet)]'
                }`}
              >
                L&apos;ACTEUR PRINCIPAL
              </span>
            </div>

            <h3 className="relative text-[30px] font-bold leading-none">Étudiant·e</h3>
            <p
              className={`relative mt-2 text-[15.5px] font-normal leading-none ${
                activeActor === 'student' ? 'text-white/78' : 'text-[var(--mindly-purple-muted)]'
              }`}
            >
              Utilisateur central de la plateforme
            </p>

            <p
              className={`relative mt-6 max-w-[560px] text-[17px] leading-[1.75] ${
                activeActor === 'student' ? 'font-bold text-white' : 'font-bold text-[var(--color-text-strong)]'
              }`}
            >
              Accède à un espace complet de bien-être mental : entretiens IA, journal de rêves,
              coaching et suivi personnalisé tout en un seul endroit sécurisé.
            </p>

            <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3">
              <InfoBadge variant={activeActor === 'student' ? 'white' : 'light'}>
                <Users className="h-3.5 w-3.5" />
                12 400+ utilisateurs
              </InfoBadge>
              <InfoBadge variant={activeActor === 'student' ? 'white' : 'light'}>
                <Activity className="h-3.5 w-3.5" />
                Actif
              </InfoBadge>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveActor('coach')}
            className={`rounded-[28px] p-7 text-left shadow-[0_18px_44px_rgba(137,94,248,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_58px_rgba(137,94,248,0.16)] ${
              activeActor === 'coach'
                ? 'bg-[linear-gradient(90deg,var(--mindly-primary),var(--mindly-primary-light))] text-white shadow-[0_14px_32px_rgba(137,94,248,0.26)]'
                : 'border border-[var(--color-border-violet-soft)] bg-white text-[var(--color-text-strong)]'
            }`}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-[14px] ${
                  activeActor === 'coach' ? 'bg-white/16 text-white' : 'bg-[var(--color-primary-violet-soft)] text-[var(--color-primary-violet)]'
                }`}
              >
                <MessageCircle className="h-5 w-5" />
              </div>
              <span
                className={`rounded-full px-4 py-2 text-[12px] font-bold uppercase leading-none ${
                  activeActor === 'coach' ? 'bg-white/18 text-white' : 'bg-[var(--color-primary-violet-soft)] text-[var(--color-primary-violet)]'
                }`}
              >
                L&apos;ACCOMPAGNATEUR
              </span>
            </div>

            <h3 className="text-[28px] font-bold leading-none">Coach</h3>
            <p
              className={`mt-2 text-[15.5px] font-normal leading-none ${
                activeActor === 'coach' ? 'text-white/78' : 'text-[var(--mindly-purple-muted)]'
              }`}
            >
              Suivi actif et bienveillant
            </p>

            <p
              className={`mt-6 text-[17px] leading-[1.75] ${
                activeActor === 'coach' ? 'font-bold text-white' : 'font-bold text-[var(--color-text-strong)]'
              }`}
            >
              Suit les étudiants en difficulté, répond à leurs messages et propose des séances
              d&apos;accompagnement personnalisées.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <InfoBadge variant={activeActor === 'coach' ? 'white' : 'light'}>Humain ou IA</InfoBadge>
              <InfoBadge variant={activeActor === 'coach' ? 'white' : 'live'}>
                <Clock3 className="h-3.5 w-3.5" />
                Live
              </InfoBadge>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveActor('psychologist')}
            className={`rounded-[28px] p-7 text-left shadow-[0_18px_44px_rgba(137,94,248,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_58px_rgba(137,94,248,0.16)] ${
              activeActor === 'psychologist'
                ? 'bg-[linear-gradient(90deg,var(--mindly-primary),var(--mindly-primary-light))] text-white shadow-[0_14px_32px_rgba(137,94,248,0.26)]'
                : 'border border-[var(--color-border-violet-soft)] bg-white text-[var(--color-text-strong)]'
            }`}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-[14px] ${
                  activeActor === 'psychologist' ? 'bg-white/16 text-white' : 'bg-[var(--color-primary-violet-soft)] text-[var(--color-primary-violet)]'
                }`}
              >
                <CircleAlert className="h-5 w-5" />
              </div>
              <span
                className={`rounded-full px-4 py-2 text-[12px] font-bold uppercase leading-none ${
                  activeActor === 'psychologist' ? 'bg-white/18 text-white' : 'bg-[var(--color-primary-violet-soft)] text-[var(--color-primary-violet)]'
                }`}
              >
                L&apos;EXPERT CLINIQUE
              </span>
            </div>

            <h3 className="text-[28px] font-bold leading-none">Psychologue</h3>
            <p
              className={`mt-2 text-[15.5px] font-normal leading-none ${
                activeActor === 'psychologist' ? 'text-white/78' : 'text-[var(--mindly-purple-muted)]'
              }`}
            >
              Intervention et suivi clinique
            </p>

            <p
              className={`mt-6 text-[17px] leading-[1.75] ${
                activeActor === 'psychologist' ? 'font-bold text-white' : 'font-bold text-[var(--color-text-strong)]'
              }`}
            >
              Reçoit les étudiants en état critique, gère les rendez-vous et accède aux analyses de
              personnalité partagées.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <InfoBadge variant={activeActor === 'psychologist' ? 'white' : 'light'}>Certifiés</InfoBadge>
              <InfoBadge variant={activeActor === 'psychologist' ? 'white' : 'light'}>
                <ShieldCheck className="h-3.5 w-3.5" />
                Agréé
              </InfoBadge>
            </div>
          </button>
        </div>

        <article className="mt-14 rounded-[28px] border border-[var(--color-border-violet-soft)] bg-white p-7 shadow-[0_20px_52px_rgba(137,94,248,0.10)] sm:p-9">
          <div className="mb-8 flex flex-wrap items-start justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[var(--color-primary-violet-soft)] text-[var(--color-primary-violet)]">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-[30px] font-bold leading-none text-[var(--color-text-strong)]">{currentFeatures.title}</h3>
                <p className="mt-3 text-[15.5px] font-normal text-[var(--color-text-strong)]">
                  {currentFeatures.subtitle}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--mindly-lavender-600)] bg-[var(--mindly-lavender-50)] px-5 py-2 text-[13px] font-bold leading-none text-[var(--color-text-strong)]">
              <CheckSquare className="h-3.5 w-3.5" />
              {currentFeatures.count}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {currentFeatures.items.map((item, index) => (
              <div
                key={item.number}
                className={`flex min-h-[66px] items-center gap-3 rounded-[18px] border border-[var(--mindly-lavender-600)] bg-[var(--color-primary-violet-soft)] px-4 text-[16px] font-bold leading-[1.35] text-[var(--color-text-strong)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--mindly-lavender-50)] hover:shadow-[0_12px_28px_rgba(137,94,248,0.10)] ${
                  index >= 6 ? 'xl:col-span-2' : ''
                }`}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-violet)] text-[15px] font-bold text-white shadow-[0_8px_18px_rgba(137,94,248,0.24)]">
                  {item.number}
                </span>
                <span>{item.content}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

export default ActeursFonctionnalites
