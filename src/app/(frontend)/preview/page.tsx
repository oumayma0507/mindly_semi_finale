import Link from 'next/link'

const PREVIEWS = [
  {
    category: 'Connexion',
    items: [
      { label: 'MagicLink + DotPattern',     href: '/preview/connexion-dot-pattern',    desc: 'Grille de points violets en arrière-plan' },
      { label: 'MagicLink + ShimmerButton',  href: '/preview/connexion-shimmer-button', desc: 'Bouton CTA avec effet shimmer (reflet blanc)' },
      { label: 'MagicLink + Particles',      href: '/preview/connexion-particles',      desc: 'Bulles violettes qui montent depuis le bas' },
      { label: 'MagicLink + Aurora',         href: '/preview/connexion-aurora',         desc: 'Taches lumineuses aurora borealis animées' },
      { label: 'MagicLink + GridLines',      href: '/preview/connexion-grid-lines',     desc: 'Grille avec shimmer lumineux qui traverse' },
      { label: '⭐ MagicLink + Spotlight',   href: '/preview/connexion-spotlight',      desc: 'Spotlight souris + Aurora + Entrées décalées + Succès animé' },
    ],
  },
  {
    category: 'Accueil',
    items: [
      { label: 'Hero + BlurText', href: '/preview/accueil-blur-text', desc: 'Titre h1 avec animation blur mot par mot' },
      { label: 'CTA + ShimmerButton', href: '/preview/accueil-shimmer-button', desc: 'Bouton CTA "Commencer gratuitement" avec shimmer' },
    ],
  },
  {
    category: 'À propos',
    items: [
      { label: 'Stats + CountUp', href: '/preview/a-propos-count-up', desc: 'Chiffres 2500+, 97%, 3+ avec animation compteur' },
      { label: 'Valeurs + BorderBeam', href: '/preview/a-propos-border-beam', desc: 'Cards valeurs avec bordure lumineuse animée' },
    ],
  },
]

export default function PreviewIndex() {
  return (
    <div className="min-h-screen bg-[var(--mindly-secondary)] px-6 py-14">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--mindly-secondary)]">Previews</p>
          <h1 className="text-3xl font-extrabold text-[var(--mindly-text)]">Animations disponibles</h1>
          <p className="text-sm text-[var(--mindly-secondary)]">
            Cliquez sur une preview pour la voir en pleine page. Ces composants sont en lecture seule — consultez les
            commentaires en haut de chaque fichier pour savoir comment les intégrer.
          </p>
        </div>

        <div className="space-y-8">
          {PREVIEWS.map((group) => (
            <div key={group.category}>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[var(--mindly-purple-muted)]">{group.category}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex flex-col gap-1 rounded-2xl border border-[var(--mindly-secondary)] bg-white px-5 py-4 shadow-sm transition hover:border-[var(--mindly-secondary)]/40 hover:shadow-md"
                  >
                    <span className="text-sm font-semibold text-[var(--mindly-secondary)] group-hover:text-[var(--mindly-secondary)]">{item.label}</span>
                    <span className="text-xs text-[var(--mindly-secondary)]">{item.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
