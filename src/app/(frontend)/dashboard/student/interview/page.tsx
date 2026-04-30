import { StudentTopbar } from '@/components/dashboard/student/StudentTopbar'
import { InterviewChat } from './InterviewChat'

export const dynamic = 'force-dynamic'

const OCEAN_TRAITS = [
  { letter: 'O', name: 'Ouverture', color: 'from-violet-400 to-purple-500' },
  { letter: 'C', name: 'Conscience', color: 'from-indigo-400 to-blue-500' },
  { letter: 'E', name: 'Extraversion', color: 'from-amber-400 to-orange-400' },
  { letter: 'A', name: 'Agréabilité', color: 'from-emerald-400 to-teal-500' },
  { letter: 'N', name: 'Névrosisme', color: 'from-rose-400 to-pink-500' },
]

export default function StudentInterviewPage() {
  return (
    <div>
      <StudentTopbar
        title="Entretien IA Big Five"
        description="Répondez librement aux questions de l'assistant pour générer votre profil de personnalité OCEAN complet."
      />

      <div className="grid gap-6 xl:grid-cols-3">

        {/* Main chat */}
        <div className="xl:col-span-2">
          <InterviewChat />
        </div>

        {/* Right panel */}
        <div className="space-y-5">

          {/* Big Five info */}
          <div className="rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-400">
              Modèle OCEAN
            </p>
            <h3 className="text-base font-bold text-slate-800">Les 5 traits mesurés</h3>
            <div className="mt-4 space-y-2.5">
              {OCEAN_TRAITS.map((t) => (
                <div key={t.letter} className="flex items-center gap-3">
                  <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${t.color} text-xs font-extrabold text-white`}>
                    {t.letter}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-700">{t.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="rounded-[28px] border border-white/60 bg-gradient-to-br from-white to-violet-50 p-6 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
            <h3 className="mb-3 text-base font-bold text-slate-800">Conseils pour l&apos;entretien</h3>
            <ul className="space-y-3">
              {[
                { emoji: '💬', text: "Répondez naturellement, avec vos propres mots." },
                { emoji: '🎙', text: "Utilisez le micro pour dicter, puis relisez avant d'envoyer." },
                { emoji: '📝', text: "Donnez des exemples concrets pour une analyse plus précise." },
                { emoji: '⏱', text: "L'entretien dure entre 10 et 20 minutes environ." },
                { emoji: '🔒', text: "Vos réponses sont strictement confidentielles." },
              ].map((tip) => (
                <li key={tip.text} className="flex items-start gap-2.5 text-xs leading-5 text-slate-600">
                  <span className="mt-0.5">{tip.emoji}</span>
                  {tip.text}
                </li>
              ))}
            </ul>
          </div>

          {/* What you get */}
          <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-[var(--mindly-secondary)] to-[#3d1f7a] p-6 shadow-[0_8px_30px_rgba(139,99,245,0.25)]">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-purple-300">
              À la fin de l&apos;entretien
            </p>
            <h3 className="text-base font-bold text-white">Votre rapport complet</h3>
            <ul className="mt-4 space-y-2.5">
              {[
                'Scores OCEAN détaillés (/10)',
                'Analyse par trait avec preuves',
                'Profil émotionnel',
                'Forces et points de vigilance',
                'Recommandations personnalisées',
                'Export PDF',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs text-purple-200">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-[9px] text-white">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
