'use client'

import { useState } from 'react'
import { StudentTopbar } from '@/components/dashboard/student/StudentTopbar'

const MOODS = [
  { emoji: '😊', label: 'Excellent', value: 5, color: 'border-emerald-400 bg-emerald-50' },
  { emoji: '🙂', label: 'Bien', value: 4, color: 'border-teal-400 bg-teal-50' },
  { emoji: '😐', label: 'Neutre', value: 3, color: 'border-amber-400 bg-amber-50' },
  { emoji: '😕', label: 'Difficile', value: 2, color: 'border-orange-400 bg-orange-50' },
  { emoji: '😢', label: 'Très dur', value: 1, color: 'border-rose-400 bg-rose-50' },
]

export function StudentCheckinClient() {
  const [mood, setMood] = useState<number | null>(null)
  const [sleep, setSleep] = useState(7)
  const [stress, setStress] = useState(3)
  const [energy, setEnergy] = useState(3)
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!mood) return
    setSubmitted(true)
  }

  const moodSelected = MOODS.find((m) => m.value === mood)

  const stressLabel = (v: number) =>
    ['', 'Très calme', 'Calme', 'Modéré', 'Stressé', 'Très stressé'][v] ?? ''
  const energyLabel = (v: number) =>
    ['', 'Épuisé', 'Fatigué', 'Normal', 'Énergique', 'Très énergique'][v] ?? ''

  if (submitted) {
    return (
      <div>
        <StudentTopbar
          title="Suivi quotidien"
          description="Renseignez votre état du jour pour suivre votre bien-être au fil du temps."
        />
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 shadow-[0_8px_30px_rgba(52,211,153,0.4)] text-4xl">
            {moodSelected?.emoji}
          </div>
          <h2 className="mt-5 text-2xl font-extrabold text-slate-800">Check-in enregistré !</h2>
          <p className="mt-2 max-w-sm text-sm text-slate-500">
            Votre état du jour a été sauvegardé. Continuez à renseigner chaque jour pour suivre
            votre évolution dans le temps.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { label: 'Humeur', value: moodSelected?.label ?? '--' },
              { label: 'Sommeil', value: `${sleep}h` },
              { label: 'Stress', value: stressLabel(stress) },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-white/85 border border-white/60 p-4 text-center shadow-sm">
                <p className="text-xs text-slate-400">{item.label}</p>
                <p className="mt-1 text-sm font-bold text-slate-800">{item.value}</p>
              </div>
            ))}
          </div>
          <button
            onClick={() => {
              setSubmitted(false)
              setMood(null)
              setSleep(7)
              setStress(3)
              setEnergy(3)
              setNote('')
            }}
            className="mt-6 rounded-2xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            Nouveau check-in
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <StudentTopbar
        title="Suivi quotidien"
        description="Renseignez votre état du jour pour suivre votre bien-être au fil du temps."
      />

      <form onSubmit={handleSubmit} className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">

          {/* Mood */}
          <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <h2 className="mb-1 text-lg font-bold text-slate-800">Comment vous sentez-vous ?</h2>
            <p className="mb-5 text-xs text-slate-400">Choisissez l&apos;état qui correspond le mieux à votre ressenti maintenant.</p>
            <div className="flex flex-wrap gap-3">
              {MOODS.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setMood(m.value)}
                  className={`flex flex-col items-center gap-1 rounded-2xl border-2 px-5 py-4 transition hover:scale-105 ${
                    mood === m.value ? m.color + ' scale-105 shadow-md' : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className="text-3xl">{m.emoji}</span>
                  <span className="text-xs font-medium text-slate-600">{m.label}</span>
                </button>
              ))}
            </div>
            {!mood && (
              <p className="mt-3 text-xs text-amber-500">Sélectionnez votre humeur pour valider.</p>
            )}
          </div>

          {/* Sleep */}
          <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Sommeil</h2>
                <p className="text-xs text-slate-400">Combien d&apos;heures avez-vous dormi cette nuit ?</p>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-xl font-extrabold text-indigo-700">
                {sleep}h
              </div>
            </div>
            <div className="mt-5">
              <input
                type="range"
                min={0}
                max={12}
                step={0.5}
                value={sleep}
                onChange={(e) => setSleep(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[linear-gradient(90deg,#895ef8,#a987ff)] accent-[#895ef8]"
              />
              <div className="mt-1.5 flex justify-between text-[10px] text-slate-400">
                <span>0h</span>
                <span>6h</span>
                <span>12h</span>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              {[4, 6, 7, 8, 9].map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setSleep(h)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    sleep === h ? 'bg-[linear-gradient(90deg,#895ef8,#a987ff)] text-white' : 'bg-[var(--mindly-primary-soft-3)] text-[var(--mindly-purple-muted)] hover:bg-[var(--mindly-primary-soft-2)]'
                  }`}
                >
                  {h}h
                </button>
              ))}
            </div>
          </div>

          {/* Stress & Energy */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-800">Niveau de stress</h2>
                  <p className="text-xs text-slate-400">De 1 (très calme) à 5 (très stressé)</p>
                </div>
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg font-extrabold ${
                  stress <= 2 ? 'bg-emerald-100 text-emerald-700' :
                  stress === 3 ? 'bg-amber-100 text-amber-700' :
                  'bg-rose-100 text-rose-700'
                }`}>
                  {stress}
                </div>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={stress}
                onChange={(e) => setStress(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer accent-rose-500"
              />
              <p className="mt-1.5 text-xs font-medium text-slate-500">{stressLabel(stress)}</p>
            </div>

            <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-800">Niveau d&apos;énergie</h2>
                  <p className="text-xs text-slate-400">De 1 (épuisé) à 5 (très énergique)</p>
                </div>
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg font-extrabold ${
                  energy >= 4 ? 'bg-emerald-100 text-emerald-700' :
                  energy === 3 ? 'bg-amber-100 text-amber-700' :
                  'bg-slate-100 text-slate-500'
                }`}>
                  {energy}
                </div>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={energy}
                onChange={(e) => setEnergy(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer accent-emerald-500"
              />
              <p className="mt-1.5 text-xs font-medium text-slate-500">{energyLabel(energy)}</p>
            </div>
          </div>

          {/* Note */}
          <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <h2 className="mb-1 text-lg font-bold text-slate-800">Note libre</h2>
            <p className="mb-4 text-xs text-slate-400">Facultatif — ajoutez une pensée, une observation ou un événement du jour.</p>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Aujourd'hui je me suis senti(e)…"
              rows={4}
              className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100 placeholder:text-slate-300"
            />
          </div>

          <button
            type="submit"
            disabled={!mood}
            className="w-full rounded-2xl bg-[linear-gradient(90deg,#895ef8,#a987ff)] py-4 text-sm font-bold text-white shadow-[0_6px_24px_rgba(139,99,245,0.35)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Enregistrer mon check-in du jour →
          </button>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <h3 className="mb-4 text-base font-bold text-slate-800">Récapitulatif</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="text-xs text-slate-500">Humeur</span>
                <span className="text-sm font-semibold text-slate-800">
                  {moodSelected ? `${moodSelected.emoji} ${moodSelected.label}` : '--'}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="text-xs text-slate-500">Sommeil</span>
                <span className="text-sm font-semibold text-slate-800">{sleep}h</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="text-xs text-slate-500">Stress</span>
                <span className="text-sm font-semibold text-slate-800">{stressLabel(stress)}</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="text-xs text-slate-500">Énergie</span>
                <span className="text-sm font-semibold text-slate-800">{energyLabel(energy)}</span>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/60 bg-gradient-to-br from-white to-violet-50 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <h3 className="mb-3 text-base font-bold text-slate-800">Pourquoi suivre ?</h3>
            <ul className="space-y-2.5">
              {[
                'Détecte les patterns émotionnels sur le long terme',
                'Partageable avec votre psychologue',
                'Corrélé automatiquement avec vos rêves',
                'Enrichit votre analyse Big Five',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs leading-5 text-slate-600">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-violet-100 text-[10px] text-violet-600">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </form>
    </div>
  )
}
