import Link from 'next/link'
import { CalendarDays, Clock, Video, MapPin, Plus, Info } from 'lucide-react'
import { StudentTopbar } from '@/components/dashboard/student/StudentTopbar'

export const dynamic = 'force-static'

const types = [
  {
    icon: Video,
    label: 'Visioconférence',
    desc: 'Séance en ligne via la plateforme sécurisée Mindly.',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    icon: MapPin,
    label: 'En cabinet',
    desc: 'Séance en présentiel chez votre psychologue ou coach.',
    color: 'bg-violet-50 text-violet-600',
  },
  {
    icon: Clock,
    label: 'Asynchrone',
    desc: 'Échange différé par messagerie sécurisée.',
    color: 'bg-fuchsia-50 text-fuchsia-600',
  },
]

export default function StudentAppointmentsPage() {
  return (
    <div>
      <StudentTopbar
        title="Rendez-vous"
        description="Planifiez et suivez vos séances avec votre psychologue ou coach."
      />

      {/* Header action */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5">
          <Info className="h-4 w-4 text-amber-500" />
          <p className="text-xs text-amber-700">
            La prise de rendez-vous en ligne sera disponible prochainement.
          </p>
        </div>
        <button
          type="button"
          disabled
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-400 to-violet-400 px-5 py-2.5 text-sm font-semibold text-white opacity-60 cursor-not-allowed"
        >
          <Plus className="h-4 w-4" />
          Demander un rendez-vous
        </button>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">

          {/* Upcoming appointments */}
          <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100">
                <CalendarDays className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800">Séances à venir</h2>
                <p className="text-xs text-slate-400">Aucune séance planifiée pour le moment.</p>
              </div>
            </div>

            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
              <CalendarDays className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 text-sm font-semibold text-slate-600">Aucun rendez-vous planifié</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                Vos prochaines séances confirmées apparaîtront ici. Contactez votre psychologue ou
                coach pour planifier un rendez-vous.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs text-slate-500">
                <span className="rounded-full bg-slate-100 px-3 py-1">Date</span>
                <span className="rounded-full bg-slate-100 px-3 py-1">Heure</span>
                <span className="rounded-full bg-slate-100 px-3 py-1">Type de séance</span>
                <span className="rounded-full bg-slate-100 px-3 py-1">Statut</span>
              </div>
            </div>
          </div>

          {/* Types of sessions */}
          <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <h2 className="mb-5 text-lg font-bold text-slate-800">Types de séances disponibles</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {types.map((t) => {
                const Icon = t.icon
                return (
                  <div
                    key={t.label}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center"
                  >
                    <div className={`mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${t.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-semibold text-slate-800">{t.label}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">{t.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <h3 className="mb-3 text-base font-bold text-slate-800">Prochaine séance</h3>
            <div className="rounded-2xl bg-slate-50 p-4 text-center">
              <Clock className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-2 text-xs font-medium text-slate-600">Aucune séance à venir</p>
            </div>
            <div className="mt-3">
              <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                En attente
              </span>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/60 bg-gradient-to-br from-white to-violet-50 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <h3 className="mb-3 text-base font-bold text-slate-800">Conseil</h3>
            <p className="text-xs leading-6 text-slate-600">
              Préparez vos séances en amont en consultant votre dernière analyse Big Five et en
              notant les points importants à aborder avec votre psychologue.
            </p>
            <Link
              href="/dashboard/student/analyses"
              className="mt-4 inline-block rounded-2xl border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-700 transition hover:bg-violet-100"
            >
              Voir mes analyses →
            </Link>
          </div>

          <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <h3 className="mb-3 text-base font-bold text-slate-800">Historique</h3>
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-center">
              <p className="text-xs text-slate-400">
                Vos séances passées et leurs comptes-rendus apparaîtront ici.
              </p>
            </div>
            <span className="mt-3 inline-flex rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
              Bientôt disponible
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
