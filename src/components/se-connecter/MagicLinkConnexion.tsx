'use client'

import { useState } from 'react'
import type { ComponentType } from 'react'
import {
  Brain,
  Check,
  Clock3,
  GraduationCap,
  Heart,
  Lock,
  Mail,
  MoonStar,
  Send,
  Shield,
  Sparkles,
  Star,
  TriangleAlert,
  UserRound,
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

type Profil = 'etudiant' | 'psychologue' | 'coach'

interface Erreurs {
  prenom?: string
  nom?: string
  email?: string
}

export function MagicLinkConnexion() {
  const { lang } = useLanguage()
  const isFr = lang === 'fr'
  const [profil, setProfil] = useState<Profil>('etudiant')
  const [prenom, setPrenom] = useState('')
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [erreurs, setErreurs] = useState<Erreurs>({})
  const [envoye, setEnvoye] = useState(false)

  const profils: { id: Profil; label: string; Icon: ComponentType<{ className?: string }> }[] = [
    { id: 'etudiant', label: isFr ? 'Etudiant' : 'Student', Icon: GraduationCap },
    { id: 'psychologue', label: isFr ? 'Psychologue' : 'Psychologist', Icon: UserRound },
    { id: 'coach', label: isFr ? 'Coach' : 'Coach', Icon: Star },
  ]

  const avantages = [
    {
      Icon: Lock,
      title: isFr ? 'Aucun mot de passe a retenir' : 'No password to remember',
      subtitle: isFr ? 'Lien valable 10 minutes' : 'Link valid for 10 minutes',
    },
    {
      Icon: Brain,
      title: isFr ? 'Analyse Big Five complete' : 'Complete Big Five analysis',
      subtitle: isFr ? 'Resultat en moins de 10 min' : 'Result in under 10 min',
    },
    {
      Icon: MoonStar,
      title: isFr ? 'Journal de reves intelligent' : 'Smart dream journal',
      subtitle: isFr ? 'Video generee automatiquement' : 'Video generated automatically',
    },
    {
      Icon: Heart,
      title: isFr ? 'Suivi de bien-etre' : 'Wellness tracking',
      subtitle: isFr ? 'Humeur, sommeil, stress' : 'Mood, sleep, stress',
    },
  ]

  const valider = (): boolean => {
    const nouvellesErreurs: Erreurs = {}

    if (profil === 'etudiant') {
      if (!prenom.trim()) nouvellesErreurs.prenom = isFr ? 'Le prenom est obligatoire.' : 'First name is required.'
      if (!nom.trim()) nouvellesErreurs.nom = isFr ? 'Le nom est obligatoire.' : 'Last name is required.'
    }

    if (!email.trim()) {
      nouvellesErreurs.email = isFr ? "L'adresse email est obligatoire." : 'Email address is required.'
    } else if (!email.includes('@') || !email.includes('.')) {
      nouvellesErreurs.email = isFr ? "L'adresse email n'est pas valide." : 'Email address is not valid.'
    }

    setErreurs(nouvellesErreurs)
    return Object.keys(nouvellesErreurs).length === 0
  }

  const handleEnvoi = () => {
    if (!valider()) return
    setEnvoye(true)
  }

  const handleReset = () => {
    setEnvoye(false)
    setProfil('etudiant')
    setPrenom('')
    setNom('')
    setEmail('')
    setErreurs({})
  }

  return (
    <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[var(--mindly-bg)] px-6 py-14 font-[family-name:var(--font-zain)]">
      <div className="pointer-events-none absolute -left-24 top-36 h-[460px] w-[460px] rounded-full border border-white/70" />
      <div className="pointer-events-none absolute -right-24 top-28 h-[520px] w-[520px] rounded-full border border-white/70" />
      <Sparkles className="pointer-events-none absolute left-[6.5%] top-[18%] h-6 w-6 text-white" />
      <Sparkles className="pointer-events-none absolute right-[9%] top-[78%] h-6 w-6 text-white" />
      <span className="pointer-events-none absolute left-[11%] top-[22%] h-2 w-2 rounded-full bg-[var(--mindly-primary)]/35" />
      <span className="pointer-events-none absolute right-[6%] top-[86%] h-2 w-2 rounded-full bg-[var(--mindly-primary)]/35" />
      <span className="pointer-events-none absolute left-[11.5%] top-[8%] h-1.5 w-1.5 rounded-full bg-white/80" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-11rem)] w-full max-w-[1080px] items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="mx-auto w-full max-w-[420px] space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--mindly-lavender-700)] bg-white/70 px-4 py-2 text-[12px] font-bold uppercase tracking-[0.22em] text-[var(--mindly-primary)] shadow-[0_12px_30px_rgba(137,94,248,0.08)] backdrop-blur">
            <Shield className="h-3.5 w-3.5" />
            {isFr ? 'Acces securise' : 'Secure access'}
          </div>

          <div className="space-y-4">
            <h1 className="max-w-[380px] text-[54px] font-bold leading-[0.98] tracking-normal text-[var(--mindly-text-strong)] sm:text-[62px]">
              {isFr ? 'Bienvenue sur' : 'Welcome to'}{' '}
              <span className="block bg-gradient-to-r from-[var(--mindly-primary)] to-[var(--mindly-primary-light)] bg-clip-text text-transparent">
                Mindly
              </span>
            </h1>
            <p className="max-w-[410px] text-[18px] font-normal leading-[1.55] text-[var(--mindly-purple-muted)]">
              {isFr
                ? 'Connectez-vous sans mot de passe. Nous vous envoyons un lien magique securise directement dans votre boite mail.'
                : 'Sign in without a password. We send you a secure magic link directly to your inbox.'}
            </p>
          </div>

          <div className="space-y-3 pt-1">
            {avantages.map(({ Icon, title, subtitle }) => (
              <article
                key={title}
                className="flex items-center gap-4 rounded-[16px] border border-[var(--mindly-border)] bg-white/76 px-4 py-3.5 shadow-[0_14px_34px_rgba(137,94,248,0.08)] backdrop-blur"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[var(--mindly-bg-lavender)] text-[var(--mindly-primary)]">
                  <Icon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-[15px] font-bold leading-tight text-[var(--mindly-text-strong)]">
                    {title}
                  </span>
                  <span className="mt-1 block text-[13px] font-medium leading-tight text-[var(--mindly-purple-muted)]">
                    {subtitle}
                  </span>
                </span>
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-[500px] rounded-[32px] border border-white/80 bg-white/92 p-8 shadow-[0_28px_80px_rgba(111,77,215,0.14)] backdrop-blur sm:p-10 lg:p-12">
          {!envoye ? (
            <div className="space-y-7">
              <div>
                <h2 className="text-[34px] font-bold leading-tight text-[var(--mindly-text-strong)]">
                  {isFr ? 'Connexion' : 'Sign in'}
                </h2>
                <p className="mt-2 text-[15px] font-medium leading-relaxed text-[var(--mindly-purple-muted)]">
                  {isFr ? 'Choisissez votre profil pour continuer.' : 'Choose your profile to continue.'}
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[var(--mindly-text)]">
                  {isFr ? 'Votre profil' : 'Your profile'}
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {profils.map(({ id, label, Icon }) => {
                    const actif = profil === id

                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setProfil(id)
                          setErreurs({})
                        }}
                        className={`relative flex min-h-[100px] flex-col items-center justify-center gap-3 rounded-[12px] border bg-white px-3 py-4 text-[14px] font-extrabold transition-all duration-300 ${
                          actif
                            ? 'border-[var(--mindly-primary)] text-[var(--mindly-primary-dark)] shadow-[0_12px_28px_rgba(137,94,248,0.18)]'
                            : 'border-[var(--mindly-border)] text-[var(--mindly-text-strong)] hover:-translate-y-0.5 hover:border-[var(--mindly-lavender-900)] hover:shadow-[0_10px_24px_rgba(137,94,248,0.10)]'
                        }`}
                        aria-pressed={actif}
                      >
                        {actif && (
                          <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--mindly-primary)] text-white shadow-[0_10px_20px_rgba(137,94,248,0.22)]">
                            <Check className="h-4 w-4" />
                          </span>
                        )}
                        <Icon className="h-8 w-8" />
                        <span>{label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {profil === 'etudiant' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2.5">
                    <label htmlFor="magic-prenom" className="block text-[14px] font-semibold text-[var(--mindly-text)]">
                      {isFr ? 'Prenom' : 'First name'}
                    </label>
                    <input
                      id="magic-prenom"
                      type="text"
                      placeholder="Oumaima"
                      value={prenom}
                      onChange={(event) => {
                        setPrenom(event.target.value)
                        if (erreurs.prenom) setErreurs((prev) => ({ ...prev, prenom: undefined }))
                      }}
                      className={`h-12 w-full rounded-[10px] border bg-white px-4 text-[15px] font-semibold text-[var(--mindly-text-strong)] outline-none transition-all placeholder:text-[var(--mindly-purple-muted)]/70 focus:border-[var(--mindly-primary)] focus:shadow-[0_0_0_4px_var(--mindly-focus-ring)] ${
                        erreurs.prenom ? 'border-[var(--mindly-danger)]' : 'border-[var(--mindly-border-light)]'
                      }`}
                    />
                    {erreurs.prenom && (
                      <p className="flex items-center gap-1.5 text-[13px] font-medium text-[var(--mindly-danger)]">
                        <TriangleAlert className="h-4 w-4" />
                        {erreurs.prenom}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    <label htmlFor="magic-nom" className="block text-[14px] font-semibold text-[var(--mindly-text)]">
                      {isFr ? 'Nom' : 'Last name'}
                    </label>
                    <input
                      id="magic-nom"
                      type="text"
                      placeholder="Bouzayen"
                      value={nom}
                      onChange={(event) => {
                        setNom(event.target.value)
                        if (erreurs.nom) setErreurs((prev) => ({ ...prev, nom: undefined }))
                      }}
                      className={`h-12 w-full rounded-[10px] border bg-white px-4 text-[15px] font-semibold text-[var(--mindly-text-strong)] outline-none transition-all placeholder:text-[var(--mindly-purple-muted)]/70 focus:border-[var(--mindly-primary)] focus:shadow-[0_0_0_4px_var(--mindly-focus-ring)] ${
                        erreurs.nom ? 'border-[var(--mindly-danger)]' : 'border-[var(--mindly-border-light)]'
                      }`}
                    />
                    {erreurs.nom && (
                      <p className="flex items-center gap-1.5 text-[13px] font-medium text-[var(--mindly-danger)]">
                        <TriangleAlert className="h-4 w-4" />
                        {erreurs.nom}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="space-y-2.5">
                <label htmlFor="magic-email" className="block text-[14px] font-semibold text-[var(--mindly-text)]">
                  {isFr ? 'Adresse email universitaire' : 'University email address'}
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--mindly-purple-muted)]" />
                  <input
                    id="magic-email"
                    type="email"
                    placeholder={isFr ? 'prenom.nom@universite.fr' : 'firstname.lastname@university.edu'}
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      if (erreurs.email) setErreurs((prev) => ({ ...prev, email: undefined }))
                    }}
                    onKeyDown={(event) => event.key === 'Enter' && handleEnvoi()}
                    className={`h-14 w-full rounded-[10px] border bg-white px-12 text-[15px] font-medium text-[var(--mindly-text-strong)] outline-none transition-all placeholder:text-[var(--mindly-purple-muted)]/70 focus:border-[var(--mindly-primary)] focus:shadow-[0_0_0_4px_var(--mindly-focus-ring)] ${
                      erreurs.email ? 'border-[var(--mindly-danger)]' : 'border-[var(--mindly-border-light)]'
                    }`}
                  />
                </div>
                {erreurs.email && (
                  <p className="flex items-center gap-1.5 text-[13px] font-medium text-[var(--mindly-danger)]">
                    <TriangleAlert className="h-4 w-4" />
                    {erreurs.email}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleEnvoi}
                className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-[10px] bg-[linear-gradient(90deg,var(--mindly-primary),var(--mindly-primary-light))] px-6 text-[17px] font-bold text-white shadow-[0_18px_36px_rgba(137,94,248,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_rgba(137,94,248,0.38)] active:scale-[0.98]"
              >
                <Send className="h-5 w-5 fill-current" />
                {isFr ? 'Envoyer le lien magique' : 'Send magic link'}
              </button>

              <p className="text-center text-[13px] font-semibold text-[var(--mindly-purple-muted)]">
                {isFr ? 'Lien valable 10 minutes · Aucun mot de passe requis' : 'Link valid 10 minutes · No password required'}
              </p>
            </div>
          ) : (
            <div className="space-y-7 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--mindly-bg-lavender)] text-[var(--mindly-primary)] shadow-[0_16px_36px_rgba(137,94,248,0.14)]">
                <Check className="h-9 w-9" />
              </div>
              <div>
                <h2 className="text-[34px] font-bold leading-tight text-[var(--mindly-text-strong)]">
                  {isFr ? 'Email envoye !' : 'Email sent!'}
                </h2>
                <p className="mt-3 text-[15px] font-medium leading-relaxed text-[var(--mindly-purple-muted)]">
                  {isFr ? 'Un lien de connexion a ete envoye a' : 'A login link has been sent to'}
                </p>
                <p className="mt-4 rounded-[14px] border border-[var(--mindly-border)] bg-[var(--mindly-lavender-50)] px-4 py-3 text-[15px] font-bold text-[var(--mindly-text-strong)]">
                  {email}
                </p>
              </div>
              <p className="rounded-[16px] border border-[var(--mindly-border)] bg-white px-4 py-3 text-[13px] font-medium leading-6 text-[var(--mindly-purple-muted)]">
                <Clock3 className="mr-1 inline h-4 w-4 align-[-3px]" />
                {isFr
                  ? 'Le lien expire dans 10 minutes. Verifiez votre boite mail et vos spams.'
                  : 'The link expires in 10 minutes. Check your inbox and spam folder.'}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="text-[14px] font-bold text-[var(--mindly-primary)] underline underline-offset-4 transition hover:text-[var(--mindly-primary-dark)]"
              >
                {isFr ? 'Utiliser un autre email' : 'Use another email'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
