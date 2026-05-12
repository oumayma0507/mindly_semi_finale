export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { headers as getHeaders } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'

import { StudentTopbar } from '@/components/dashboard/student/StudentTopbar'
import { StudentStatsCards } from '@/components/dashboard/student/StudentStatsCards'

export default async function StudentDashboardPage() {
  const payload = await getPayload({ config })
  const headers = await getHeaders()
  const { user } = await payload.auth({ headers })

  const [dreamsResult, analysesResult] = await Promise.all([
    user
      ? payload.find({
          collection: 'dreams',
          user,
          overrideAccess: false,
          where: { user: { equals: user.id } },
          sort: '-createdAt',
          limit: 1,
        })
      : Promise.resolve({ docs: [], totalDocs: 0 }),
    user
      ? payload.find({
          collection: 'analyse-personnalite',
          user,
          overrideAccess: false,
          where: { user: { equals: user.id } },
          sort: '-date',
          limit: 1,
        })
      : Promise.resolve({ docs: [], totalDocs: 0 }),
  ])

  const latestDream = dreamsResult.docs[0] ?? null
  const latestAnalysis = analysesResult.docs[0] ?? null
  const displayName = (user as any)?.firstName || (user?.email ? user.email.split('@')[0] : 'Étudiant')

  const quickActions = [
    { label: 'Nouvel entretien IA', href: '/dashboard/student/interview', emoji: '🧠', color: 'bg-[linear-gradient(90deg,#895ef8,#a987ff)]' },
    { label: 'Ajouter un rêve', href: '/dashboard/student/dreams', emoji: '🌙', color: 'bg-[linear-gradient(90deg,#895ef8,#a987ff)]' },
    { label: 'Check-in du jour', href: '/dashboard/student/checkin', emoji: '📊', color: 'from-emerald-500 to-teal-500' },
    { label: 'Mes analyses', href: '/dashboard/student/analyses', emoji: '📄', color: 'from-fuchsia-500 to-pink-500' },
  ]

  return (
    <div>
      <StudentTopbar
        title={`Bonjour, ${displayName} 👋`}
        description="Voici votre espace personnel — vos rêves, vos analyses et votre bien-être au quotidien."
      />

      <StudentStatsCards />

      {/* Quick Actions */}
      <div className="mb-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Actions rapides
        </p>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="group flex items-center gap-3 rounded-[20px] border border-white/60 bg-white/85 p-4 shadow-sm transition hover:shadow-md hover:-translate-y-0.5"
            >
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${action.color} text-lg shadow-sm`}>
                {action.emoji}
              </div>
              <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid gap-6 xl:grid-cols-3">

        {/* Latest dream */}
        <div className="xl:col-span-2">
          <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Mon dernier rêve</h2>
                <p className="text-xs text-slate-400">Journal de rêves intelligent</p>
              </div>
              <Link
                href="/dashboard/student/dreams"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
              >
                Voir tout →
              </Link>
            </div>

            {latestDream ? (
              <div className="space-y-3">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {new Date(latestDream.createdAt).toLocaleDateString('fr-FR', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-700">
                    {latestDream.summary || latestDream.description}
                  </p>
                </div>
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  latestDream.videoStatus === 'ready' ? 'bg-emerald-100 text-emerald-700' :
                  latestDream.videoStatus === 'generating' ? 'bg-amber-100 text-amber-700' :
                  latestDream.videoStatus === 'failed' ? 'bg-rose-100 text-rose-700' :
                  'bg-slate-100 text-slate-600'
                }`}>
                  {latestDream.videoStatus === 'ready' ? '✓ Vidéo disponible' :
                   latestDream.videoStatus === 'generating' ? '⟳ Génération en cours' :
                   latestDream.videoStatus === 'failed' ? '✕ Génération échouée' :
                   '○ En attente'}
                </span>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
                <p className="text-3xl">🌙</p>
                <p className="mt-2 text-sm font-medium text-slate-700">Aucun rêve enregistré</p>
                <p className="mt-1 text-xs text-slate-400">Décrivez votre premier rêve pour lancer l&apos;analyse IA.</p>
                <Link
                  href="/dashboard/student/dreams"
                  className="mt-4 inline-block rounded-2xl bg-[linear-gradient(90deg,#895ef8,#a987ff)] px-5 py-2 text-xs font-semibold text-white"
                >
                  Ajouter un rêve
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">

          {/* Latest analysis */}
          <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-800">Dernière analyse</h2>
              <Link href="/dashboard/student/analyses" className="text-xs text-violet-500 hover:text-violet-700">
                Voir →
              </Link>
            </div>

            {latestAnalysis ? (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-500">{latestAnalysis.reference}</p>
                <p className="line-clamp-3 text-xs leading-5 text-slate-600">
                  {latestAnalysis.overview || latestAnalysis.conclusion || 'Résumé non disponible.'}
                </p>
                <Link
                  href={`/dashboard/student/analyses/${latestAnalysis.id}/pdf`}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                >
                  Voir le rapport PDF
                </Link>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-center">
                <p className="text-2xl">🧠</p>
                <p className="mt-2 text-xs font-medium text-slate-700">Pas encore d&apos;analyse</p>
                <p className="mt-1 text-[11px] text-slate-400">Passez un entretien IA pour obtenir votre profil Big Five.</p>
                <Link
                  href="/dashboard/student/interview"
                  className="mt-3 inline-block rounded-full bg-[linear-gradient(90deg,#895ef8,#a987ff)] px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Démarrer l&apos;entretien
                </Link>
              </div>
            )}
          </div>

          {/* Next appointment */}
          <div className="rounded-[28px] border border-white/60 bg-gradient-to-br from-white to-violet-50 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <h2 className="mb-3 text-base font-bold text-slate-800">Prochain rendez-vous</h2>
            <div className="flex items-center gap-3 rounded-2xl bg-white/60 p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-lg">
                📅
              </div>
              <div>
                <p className="text-xs font-medium text-slate-700">Aucune séance planifiée</p>
                <p className="text-[11px] text-slate-400">Demandez un rendez-vous avec votre psy ou coach</p>
              </div>
            </div>
            <Link
              href="/dashboard/student/rendez_vous"
              className="mt-3 block w-full rounded-2xl border border-indigo-200 bg-indigo-50 py-2 text-center text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
            >
              Gérer mes rendez-vous →
            </Link>
          </div>
        </div>
      </div>

      {/* Big Five intro banner */}
      <div className="mt-6 overflow-hidden rounded-[28px] bg-gradient-to-r from-[var(--mindly-secondary)] via-[#2d1a5e] to-[#3d1f7a] p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-purple-300">
              Modèle Big Five · OCEAN
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-white">
              Connaissez-vous vraiment votre personnalité ?
            </h3>
            <p className="mt-1 max-w-xl text-sm leading-6 text-purple-200">
              L&apos;analyse Big Five mesure 5 traits : Ouverture, Conscience, Extraversion, Agréabilité
              et Névrosisme. Passez votre entretien pour découvrir votre profil complet.
            </p>
          </div>
          <Link
            href="/dashboard/student/interview"
            className="shrink-0 rounded-2xl bg-[linear-gradient(90deg,#895ef8,#a987ff)] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_20px_rgba(139,99,245,0.5)] transition hover:opacity-90"
          >
            Passer l&apos;entretien →
          </Link>
        </div>
      </div>
    </div>
  )
}
