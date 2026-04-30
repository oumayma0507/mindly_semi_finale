'use client'

import { useEffect, useRef, useState } from 'react'
import { Mic, MicOff, Send, StopCircle } from 'lucide-react'

type Message = {
  role: 'user' | 'ai'
  content: string
}

type ReponseChat = {
  userText?: string
  iaText?: string
  isFinished?: boolean
  analysisData?: unknown
  sessionId?: string
  audioBase64?: string | null
}

export function InterviewChat() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isInterviewFinished, setIsInterviewFinished] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [messageMicro, setMessageMicro] = useState('')
  const [sessionId] = useState(() => `session-${crypto.randomUUID()}`)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const handleSend = async () => {
    const texte = message.trim()
    if (!texte || isLoading || isInterviewFinished) return

    const conversationLocale = [...messages, { role: 'user' as const, content: texte }]
    setMessages(conversationLocale)
    setMessage('')

    try {
      setIsLoading(true)
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ textMessage: texte, sessionId }),
      })

      const data: ReponseChat & { error?: string } = await response.json()
      if (!response.ok) throw new Error(data.error || "Erreur lors de l'entretien.")

      if (data.iaText) {
        setMessages((prev) => [...prev, { role: 'ai', content: data.iaText as string }])
      }

      if (data.audioBase64) {
        const audio = new Audio(`data:audio/mp3;base64,${data.audioBase64}`)
        void audio.play()
      }

      if (data.isFinished) setIsInterviewFinished(true)

      if (data.isFinished && data.analysisData) {
        const saveResponse = await fetch('/api/save-analysis', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId,
            conversation: [
              ...conversationLocale,
              ...(data.iaText ? [{ role: 'ai' as const, content: data.iaText }] : []),
            ].map((item) => ({
              role: item.role === 'user' ? 'human' : 'ai',
              message: item.content,
              source: 'text',
            })),
            analysisData: data.analysisData,
          }),
        })

        const saveData: { error?: string } = await saveResponse.json()
        if (!saveResponse.ok) throw new Error(saveData.error || "Erreur lors de l'enregistrement.")
        setIsSaved(true)
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Erreur lors de l'entretien."
      setMessages((prev) => [...prev, { role: 'ai', content: msg }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleRecording = async () => {
    if (isLoading || isInterviewFinished) return

    if (isRecording) {
      mediaRecorderRef.current?.stop()
      setIsRecording(false)
      return
    }

    try {
      setMessageMicro('')
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' })

      audioChunksRef.current = []
      mediaRecorderRef.current = mediaRecorder

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data)
      }

      mediaRecorder.onstop = async () => {
        try {
          setIsLoading(true)
          setMessageMicro('Transcription en cours...')
          const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
          const audioBase64 = await convertirAudioEnBase64(audioBlob)

          const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ audioBase64, sessionId, sttOnly: true }),
          })

          const data: ReponseChat & { error?: string } = await response.json()
          if (!response.ok) throw new Error(data.error || 'Erreur de transcription.')

          if (data.userText) {
            setMessage(data.userText)
            setMessageMicro("Texte transcrit — vérifiez avant d'envoyer.")
          } else {
            setMessageMicro('Aucun texte détecté.')
          }
        } catch (error) {
          setMessageMicro(error instanceof Error ? error.message : 'Erreur pendant la transcription.')
        } finally {
          setIsLoading(false)
          stream.getTracks().forEach((track) => track.stop())
        }
      }

      mediaRecorder.start()
      setIsRecording(true)
      setMessageMicro('Enregistrement en cours...')
    } catch (error) {
      setMessageMicro(error instanceof Error ? error.message : "Impossible d'accéder au microphone.")
    }
  }

  const statusColor = isInterviewFinished
    ? 'bg-emerald-100 text-emerald-700'
    : isRecording
      ? 'bg-rose-100 text-rose-700 animate-pulse'
      : isLoading
        ? 'bg-amber-100 text-amber-700'
        : 'bg-slate-100 text-slate-600'

  const statusLabel = isInterviewFinished
    ? '✓ Entretien terminé'
    : isRecording
      ? '● Enregistrement'
      : isLoading
        ? '⟳ Traitement'
        : '○ Disponible'

  return (
    <div className="space-y-4">

      {/* Header card */}
      <div className="overflow-hidden rounded-[28px] border border-white/60 bg-white/85 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
        <div className="border-b border-slate-100 px-6 py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
                Cabinet d&apos;entretien IA
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                Échange progressif et confidentiel
              </h3>
              <p className="mt-1 max-w-lg text-xs leading-5 text-slate-500">
                Répondez à votre rythme. Le micro dicte le texte — vous pouvez le corriger avant
                d&apos;envoyer. Les exemples concrets améliorent la précision de l&apos;analyse.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColor}`}>
                {statusLabel}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {messages.length} échange{messages.length > 1 ? 's' : ''}
              </span>
              {isSaved && (
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                  ✓ Analyse sauvegardée
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Mode chips */}
        <div className="grid grid-cols-3 gap-3 bg-slate-50/70 px-5 py-4 text-center">
          {[
            { label: 'Écriture', sub: 'Répondez librement' },
            { label: 'Voix', sub: 'Micro → correction → envoi' },
            { label: 'Conseil', sub: 'Exemples concrets' },
          ].map((c) => (
            <div key={c.label} className="rounded-2xl border border-slate-200 bg-white/80 px-3 py-3">
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">{c.label}</p>
              <p className="mt-1 text-[11px] leading-4 text-slate-500">{c.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Chat window */}
      <div className="rounded-[28px] border border-white/60 bg-white/85 p-5 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
        <div className="mb-3 flex items-center justify-between px-1">
          <p className="text-xs font-bold text-slate-700">Espace de parole</p>
          <span className="rounded-full bg-[var(--mindly-secondary)] px-3 py-1 text-[10px] font-semibold text-[var(--mindly-secondary)]">
            Assistant Big Five
          </span>
        </div>

        <div className="max-h-[480px] min-h-[320px] space-y-4 overflow-y-auto rounded-[20px] border border-slate-100 bg-gradient-to-b from-slate-50/80 to-white p-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#faf7fd] to-[#ede0f8] text-2xl shadow-[0_4px_20px_rgba(139,99,245,0.3)]">
                🧠
              </div>
              <p className="mt-3 text-base font-bold text-slate-800">Bienvenue</p>
              <p className="mt-2 max-w-xs text-xs leading-5 text-slate-500">
                Envoyez un premier message pour démarrer votre entretien Big Five.
                L&apos;assistant posera des questions progressivement.
              </p>
            </div>
          ) : null}

          {messages.map((item, index) => (
            <div
              key={index}
              className={`flex items-end gap-2 ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {item.role === 'ai' && (
                <div className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#faf7fd] to-[#ede0f8] text-xs font-bold text-white shadow-sm">
                  IA
                </div>
              )}
              <div
                className={`max-w-[82%] rounded-[20px] px-4 py-3 shadow-sm ${
                  item.role === 'user'
                    ? 'bg-gradient-to-br from-[#faf7fd] to-[#ede0f8] text-white'
                    : 'border border-slate-200 bg-white text-slate-800'
                }`}
              >
                <p className={`mb-1 text-[10px] font-bold uppercase tracking-wider ${
                  item.role === 'user' ? 'text-white/60' : 'text-slate-400'
                }`}>
                  {item.role === 'user' ? 'Vous' : 'Assistant'}
                </p>
                <p className="text-sm leading-6">{item.content}</p>
              </div>
              {item.role === 'user' && (
                <div className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-700 text-xs font-bold text-white">
                  V
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-end gap-2 justify-start">
              <div className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#faf7fd] to-[#ede0f8] text-xs font-bold text-white shadow-sm">
                IA
              </div>
              <div className="rounded-[20px] border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">Assistant</p>
                <div className="flex items-center gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--mindly-primary)]"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          <div ref={scrollRef} />
        </div>
      </div>

      {/* Input area */}
      <div className="space-y-2">
        {isInterviewFinished && (
          <div className={`rounded-2xl border px-4 py-3 text-sm ${
            isSaved
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
              : 'border-amber-200 bg-amber-50 text-amber-700'
          }`}>
            {isSaved
              ? '✓ Entretien terminé — analyse enregistrée dans votre espace.'
              : "Entretien terminé. Aucune nouvelle réponse ne peut être envoyée."}
          </div>
        )}

        {messageMicro && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
            {messageMicro}
          </div>
        )}

        <div className="rounded-[28px] border border-white/60 bg-white p-4 shadow-[0_8px_30px_rgba(148,163,184,0.12)]">
          <div className="flex items-end gap-3">
            <button
              type="button"
              onClick={() => void handleToggleRecording()}
              disabled={isLoading || isInterviewFinished}
              title={isRecording ? 'Arrêter' : 'Activer le micro'}
              className={`shrink-0 rounded-2xl p-3 transition ${
                isRecording
                  ? 'bg-rose-600 text-white hover:bg-rose-700'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              } disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {isRecording ? <StopCircle className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>

            <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    void handleSend()
                  }
                }}
                placeholder={
                  isInterviewFinished
                    ? "L'entretien est terminé."
                    : 'Écrivez votre réponse, ou utilisez le micro puis corrigez la transcription...'
                }
                rows={3}
                disabled={isInterviewFinished}
                className="w-full resize-none bg-transparent text-sm leading-6 text-slate-800 outline-none placeholder:text-slate-300"
              />
            </div>

            <button
              type="button"
              onClick={() => void handleSend()}
              disabled={isLoading || isInterviewFinished || !message.trim()}
              className="shrink-0 rounded-2xl bg-gradient-to-r from-[#faf7fd] to-[#ede0f8] px-5 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(139,99,245,0.3)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white block" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </button>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] text-slate-400">
            <span>↵ Entrée pour envoyer · ⇧↵ pour aller à la ligne</span>
            <div className="flex items-center gap-3">
              <span>{message.trim().length} car.</span>
              {isRecording && <span className="animate-pulse text-rose-500">● Enregistrement</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function convertirAudioEnBase64(audioBlob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result)
      } else {
        reject(new Error('Conversion audio impossible.'))
      }
    }
    reader.onerror = () => reject(new Error('Lecture audio impossible.'))
    reader.readAsDataURL(audioBlob)
  })
}
