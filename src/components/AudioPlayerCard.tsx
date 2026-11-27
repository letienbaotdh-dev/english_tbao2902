import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  FileTextIcon,
  HeadphonesIcon,
  PlayIcon,
  SquareIcon,
  UploadIcon,
  Volume2Icon,
} from "lucide-react"
import {
  isTtsSupported,
  speakText,
  stopSpeaking,
  type Accent,
} from "@/lib/speech"

interface AudioPlayerCardProps {
  audioFile: string
  transcript: string
  instruction: string
  example?: string
}

export function AudioPlayerCard({
  audioFile,
  transcript,
  instruction,
  example,
}: AudioPlayerCardProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [accent, setAccent] = useState<Accent>("en-GB")
  const [rate, setRate] = useState<number>(0.95)
  const [showTranscript, setShowTranscript] = useState(false)
  const [localAudioUrl, setLocalAudioUrl] = useState<string | null>(null)
  const [localAudioName, setLocalAudioName] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    return () => {
      stopSpeaking()
      if (localAudioUrl) {
        URL.revokeObjectURL(localAudioUrl)
      }
    }
  }, [localAudioUrl])

  const handleToggleTts = () => {
    if (isPlaying) {
      stopSpeaking()
      setIsPlaying(false)
      return
    }
    speakText(transcript, {
      accent,
      rate,
      onStart: () => setIsPlaying(true),
      onEnd: () => setIsPlaying(false),
      onError: () => setIsPlaying(false),
    })
  }

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    stopSpeaking()
    setIsPlaying(false)
    if (localAudioUrl) URL.revokeObjectURL(localAudioUrl)
    const url = URL.createObjectURL(file)
    setLocalAudioUrl(url)
    setLocalAudioName(file.name)
  }

  return (
    <div className="liquid-glass rounded-3xl p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--gold)]">
              <HeadphonesIcon className="size-3" />
              {audioFile}
            </span>
            <span className="text-xs text-muted-foreground">
              Giọng đọc AI ({accent === "en-GB" ? "UK" : "US"}) hoặc tải file MP3 gốc
            </span>
          </div>
          <p className="text-sm text-foreground/90">{instruction}</p>
        </div>
      </div>

      {example && (
        <div className="mt-3.5 rounded-2xl border border-border/60 bg-secondary/40 px-3.5 py-2.5 text-xs text-muted-foreground">
          <span className="font-semibold text-[var(--gold)]">Ví dụ mẫu: </span>
          {example}
        </div>
      )}

      {/* Playback Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        {isTtsSupported() && (
          <button
            type="button"
            onClick={handleToggleTts}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--gold)] px-4 py-2 text-xs font-semibold text-[var(--primary-foreground)] transition-transform active:scale-95"
          >
            {isPlaying ? (
              <>
                <SquareIcon className="size-3.5 fill-current" />
                Dừng đọc
              </>
            ) : (
              <>
                <PlayIcon className="size-3.5 fill-current" />
                Nghe bài đọc (AI Voice)
              </>
            )}
          </button>
        )}

        {/* Accent Toggle */}
        <div className="flex items-center rounded-full border border-border/70 bg-secondary/50 p-0.5 text-xs">
          {(["en-GB", "en-US"] as const).map((acc) => (
            <button
              key={acc}
              type="button"
              onClick={() => {
                setAccent(acc)
                if (isPlaying) {
                  stopSpeaking()
                  setIsPlaying(false)
                }
              }}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                accent === acc
                  ? "bg-background/80 text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {acc === "en-GB" ? "Anh - Anh" : "Anh - Mỹ"}
            </button>
          ))}
        </div>

        {/* Speed Selector */}
        <div className="flex items-center rounded-full border border-border/70 bg-secondary/50 p-0.5 text-xs">
          {[0.8, 0.95, 1.15].map((spd) => (
            <button
              key={spd}
              type="button"
              onClick={() => {
                setRate(spd)
                if (isPlaying) {
                  stopSpeaking()
                  setIsPlaying(false)
                }
              }}
              className={`rounded-full px-2 py-1 font-mono text-[11px] transition-colors ${
                rate === spd
                  ? "bg-background/80 text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {spd === 0.95 ? "1.0x" : `${spd}x`}
            </button>
          ))}
        </div>

        {/* Local MP3 Upload */}
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          onChange={handleUploadFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-border/70 bg-secondary/50 px-3 py-1.5 text-xs font-medium text-foreground/90 transition-colors hover:bg-secondary"
        >
          <UploadIcon className="size-3.5 text-[var(--gold)]" />
          Nạp file MP3
        </button>

        {/* Transcript Toggle */}
        <button
          type="button"
          onClick={() => setShowTranscript((v) => !v)}
          className="ml-auto inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-border/70 bg-secondary/50 px-3 py-1.5 text-xs font-medium text-foreground/90 transition-colors hover:bg-secondary"
        >
          <FileTextIcon className="size-3.5 text-[var(--gold)]" />
          {showTranscript ? "Ẩn lời thoại" : "Xem lời thoại (Script)"}
        </button>
      </div>

      {/* Live Waveform Indicator when TTS plays */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 flex items-center gap-2 overflow-hidden text-xs text-[var(--gold)]"
          >
            <Volume2Icon className="size-3.5 animate-pulse" />
            <span>Đang phát hội thoại bằng giọng đọc {accent}...</span>
            <div className="ml-auto flex items-end gap-0.5">
              {[10, 16, 12, 18, 9, 14].map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ height: [4, h, 5] }}
                  transition={{
                    duration: 0.75 + i * 0.08,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-1 rounded-full bg-[var(--gold)]"
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Local MP3 Native Audio Player */}
      {localAudioUrl && (
        <div className="mt-3.5 rounded-2xl border border-border/70 bg-secondary/40 p-3">
          <p className="mb-1.5 font-mono text-[11px] text-muted-foreground">
            Đang phát tệp cục bộ: {localAudioName}
          </p>
          <audio controls src={localAudioUrl} className="h-9 w-full" />
        </div>
      )}

      {/* Collapsible Transcript */}
      <AnimatePresence>
        {showTranscript && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="overflow-hidden"
          >
            <div
              data-no-swipe="true"
              className="mt-4 rounded-2xl border border-border/70 bg-background/45 p-4 text-sm leading-relaxed whitespace-pre-line text-foreground/90 select-text"
            >
              <p className="mb-2 text-[11px] font-semibold tracking-wider text-[var(--gold)] uppercase">
                Audio Script tham khảo
              </p>
              {transcript}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
