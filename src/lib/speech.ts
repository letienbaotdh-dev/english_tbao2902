export type Accent = "en-GB" | "en-US"

let activeQueueCancelled = false

export function isTtsSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window
}

export function stopSpeaking(): void {
  activeQueueCancelled = true
  if (isTtsSupported()) {
    window.speechSynthesis.cancel()
  }
}

function pickVoice(accent: Accent): SpeechSynthesisVoice | null {
  if (!isTtsSupported()) return null
  const voices = window.speechSynthesis.getVoices()
  if (!voices.length) return null

  const exact = voices.find((v) => v.lang.toLowerCase() === accent.toLowerCase())
  if (exact) return exact

  const prefix = voices.find((v) =>
    v.lang.toLowerCase().startsWith(accent.slice(0, 2).toLowerCase())
  )
  return prefix ?? null
}

export function speakText(
  text: string,
  options: {
    accent?: Accent
    rate?: number
    onStart?: () => void
    onEnd?: () => void
    onError?: () => void
  } = {}
): void {
  if (!isTtsSupported()) {
    options.onError?.()
    return
  }

  stopSpeaking()
  activeQueueCancelled = false

  const accent = options.accent ?? "en-GB"
  const rate = options.rate ?? 0.96

  // Clean speaker labels like "Waiter:" or "Anna:" so TTS reads naturally
  const lines = text
    .split(/\n+/)
    .map((line) => line.replace(/^[A-Za-z0-9\s'’]+:\s*/, "").trim())
    .filter(Boolean)

  if (lines.length === 0) {
    options.onEnd?.()
    return
  }

  const voice = pickVoice(accent)
  let index = 0
  options.onStart?.()

  const speakNext = () => {
    if (activeQueueCancelled || index >= lines.length) {
      if (!activeQueueCancelled) {
        options.onEnd?.()
      }
      return
    }
    const utterance = new SpeechSynthesisUtterance(lines[index])
    utterance.lang = accent
    utterance.rate = rate
    if (voice) utterance.voice = voice
    utterance.onend = () => {
      index += 1
      speakNext()
    }
    utterance.onerror = () => {
      if (!activeQueueCancelled) {
        options.onEnd?.()
      }
    }
    window.speechSynthesis.speak(utterance)
  }

  speakNext()
}

interface SpeechRecognitionAlternativeLike {
  transcript: string
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike
  isFinal: boolean
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>
}

interface SpeechRecognitionLike {
  lang: string
  interimResults: boolean
  continuous: boolean
  onresult: ((e: SpeechRecognitionEventLike) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor
    webkitSpeechRecognition?: SpeechRecognitionCtor
  }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

export function isSttSupported(): boolean {
  return getRecognitionCtor() !== null
}

export function createSpeechRecognizer(
  accent: Accent,
  callbacks: {
    onTranscript: (text: string, isFinal: boolean) => void
    onError: (msg: string) => void
    onEnd: () => void
  }
): { start: () => void; stop: () => void } | null {
  const Ctor = getRecognitionCtor()
  if (!Ctor) return null

  const rec = new Ctor()
  rec.lang = accent
  rec.interimResults = true
  rec.continuous = false

  rec.onresult = (event) => {
    let combined = ""
    let isFinal = false
    for (let i = 0; i < event.results.length; i++) {
      const res = event.results[i]
      combined += res[0].transcript + " "
      if (res.isFinal) isFinal = true
    }
    callbacks.onTranscript(combined.trim(), isFinal)
  }

  rec.onerror = (event) => {
    callbacks.onError(event.error)
  }

  rec.onend = () => {
    callbacks.onEnd()
  }

  return {
    start: () => rec.start(),
    stop: () => rec.stop(),
  }
}
