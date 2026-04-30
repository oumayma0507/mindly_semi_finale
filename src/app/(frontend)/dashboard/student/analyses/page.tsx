export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { headers as getHeaders } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'

import { StudentTopbar } from '@/components/dashboard/student/StudentTopbar'

const OCEAN_COLORS: Record<string, { bg: string; fill: string; label: string }> = {
  Ouverture: { bg: 'bg-violet-100', fill: 'bg-gradient-to-r from-violet-400 to-purple-500', label: '🎨' },
  Conscience: { bg: 'bg-indigo-100', fill: 'bg-gradient-to-r from-indigo-400 to-blue-500', label: '📋' },
  Extraversion: { bg: 'bg-amber-100', fill: 'bg-gradient-to-r from-amber-400 to-orange-400', label: '⚡' },
  Agréabilité: { bg: 'bg-emerald-100', fill: 'bg-gradient-to-r from-emerald-400 to-teal-500', label: '🤝' },
  Névrosisme: { bg: 'bg-rose-100', fill: 'bg-gradient-to-r from-rose-400 to-pink-500', label: '🌊' },
}

const scoreLevel = (score: number) => {
  if (score >= 8) return { label: 'Très élevé', color: 'text-emerald-700 bg-emerald-100' }
  if (score >= 6) return { label: 'Élevé', color: 'text-teal-700 bg-teal-100' }
  if (score >= 4) return { label: 'Modéré', color: 'text-amber-700 bg-amber-100' }
  return { label: 'Faible', color: 'text-rose-700 bg-rose-100' }
}

export default async function StudentAnalysesPage() {
  const payload = await getPayload({ config })
  const headers = await getHeaders()
  const { user } = await payload.auth({ headers })

  const analyses = user
    ? await payload.find({
        collection: 'analyse-personnalite',
        user,
        overrideAccess: false,
        where: { user: { equals: user.id } },
        sort: '-date',
        limit: 20,
      })
    : { docs: [], totalDocs: 0 }

  const latestAnalysis = analyses.docs[0]

  return (
    <div>
      <StudentTopbar
        title="Mes analyses"
        description="Consultez vos analyses de personnalité Big Five, vos scores et vos rapports PDF."
      />

      <div className="space-y-6">

        {/* Latest analysis with Big Five bars */}
        <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
          <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                {latestAnalysis ? 'Dernière analyse Big Five' : 'Aucune analyse disponible'}
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${latestAnalysis ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                  {latestAnalysis ? '✓ Disponible' : '○ En attente'}
                </span>
                <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white">
                  {analyses.totalDocs} analyse{analyses.totalDocs > 1 ? 's' : ''}
                </span>
              </div>
            </div>
            {latestAnalysis && (
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/dashboard/student/analyses/${latestAnalysis.id}/pdf`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300"
                >
                  📄 Voir le rapport
                </Link>
                <Link
                  href={`/dashboard/student/analyses/${latestAnalysis.id}/pdf`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
                >
                  ⬇ Télécharger PDF
                </Link>
              </div>
            )}
          </div>

          {latestAnalysis ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Overview */}
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Vue d&apos;ensemble</p>
                <p className="text-xs text-slate-500">
                  {new Date(latestAnalysis.date).toLocaleDateString('fr-FR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-700 line-clamp-5">
                  {latestAnalysis.overview || latestAnalysis.conclusion || 'Résumé non disponible.'}
                </p>
              </div>

              {/* Big Five score bars */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Profil OCEAN</p>
                {latestAnalysis.traits && latestAnalysis.traits.length > 0 ? (
                  latestAnalysis.traits.map((trait, i) => {
                    const ocean = OCEAN_COLORS[trait.name ?? ''] ?? {
                      bg: 'bg-slate-100',
                      fill: 'bg-gradient-to-r from-slate-400 to-slate-500',
                      label: '●',
                    }
                    const score = trait.score ?? 0
                    const level = scoreLevel(score)
                    return (
                      <div key={i} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                            <span>{ocean.label}</span>
                            {trait.name}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${level.color}`}>
                              {level.label}
                            </span>
                            <span className="text-xs font-bold text-slate-800">{score}/10</span>
                          </div>
                        </div>
                        <div className={`h-2 w-full overflow-hidden rounded-full ${ocean.bg}`}>
                          <div
                            className={`h-full rounded-full ${ocean.fill}`}
                            style={{ width: `${(score / 10) * 100}%` }}
                          />
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <p className="text-xs text-slate-500">Scores non disponibles.</p>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
              <p className="text-4xl">🧠</p>
              <p className="mt-3 text-sm font-semibold text-slate-700">Aucune analyse disponible</p>
              <p className="mt-1 text-xs text-slate-400">
                Passez un entretien IA pour recevoir votre analyse Big Five complète.
              </p>
              <Link
                href="/dashboard/student/interview"
                className="mt-5 inline-block rounded-2xl bg-gradient-to-r from-[#faf7fd] to-[#ede0f8] px-6 py-2.5 text-sm font-bold text-white shadow-md"
              >
                Démarrer l&apos;entretien →
              </Link>
            </div>
          )}
        </div>

        {/* OCEAN explanation cards */}
        <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
          <h2 className="mb-1 text-lg font-bold text-slate-800">Le modèle Big Five — OCEAN</h2>
          <p className="mb-5 text-xs text-slate-400">Les 5 dimensions fondamentales de la personnalité humaine.</p>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {[
              { letter: 'O', name: 'Ouverture', desc: "Curiosité intellectuelle, créativité, goût pour la nouveauté.", color: 'from-violet-400 to-purple-500' },
              { letter: 'C', name: 'Conscience', desc: "Organisation, discipline, fiabilité et sens du devoir.", color: 'from-indigo-400 to-blue-500' },
              { letter: 'E', name: 'Extraversion', desc: "Sociabilité, énergie, enthousiasme dans les interactions.", color: 'from-amber-400 to-orange-400' },
              { letter: 'A', name: 'Agréabilité', desc: "Altruisme, coopération, empathie et confiance.", color: 'from-emerald-400 to-teal-500' },
              { letter: 'N', name: 'Névrosisme', desc: "Réactivité émotionnelle, anxiété, instabilité.", color: 'from-rose-400 to-pink-500' },
            ].map((trait) => (
              <div key={trait.letter} className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                <div className={`mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${trait.color} text-lg font-extrabold text-white`}>
                  {trait.letter}
                </div>
                <p className="text-xs font-bold text-slate-800">{trait.name}</p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500">{trait.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* History */}
        <div className="rounded-[28px] border border-white/60 bg-gradient-to-br from-white to-slate-50 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
          <h2 className="mb-5 text-lg font-bold text-slate-800">Historique des analyses</h2>
          {analyses.docs.length > 0 ? (
            <div className="space-y-3">
              {analyses.docs.map((analyse) => (
                <div
                  key={analyse.id}
                  className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 transition hover:shadow-sm md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-800">{analyse.reference}</p>
                    <p className="text-xs text-slate-400">
                      {new Date(analyse.date).toLocaleDateString('fr-FR', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                    <p className="line-clamp-2 text-xs leading-5 text-slate-500">
                      {analyse.overview || analyse.conclusion || 'Résumé non disponible.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/dashboard/student/analyses/${analyse.id}/pdf`}
                      className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300"
                    >
                      Ouvrir
                    </Link>
                    <Link
                      href={`/dashboard/student/analyses/${analyse.id}/pdf`}
                      target="_blank"
                      className="inline-flex items-center rounded-full bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-slate-700"
                    >
                      PDF
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm leading-7 text-slate-500">
              L&apos;historique complet s&apos;affichera ici dès que plusieurs entretiens auront été enregistrés.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
