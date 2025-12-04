"use client"

import { useRef, useState } from "react"
import LargeButton from "./large-button"

interface SoundRepeatTaskProps {
  taskId: string
  audioSrc: string
  onComplete: (correct: boolean) => void
  feedbackPositive: string
  feedbackNegative: string
}

export default function SoundRepeatTask({
  taskId,
  audioSrc,
  onComplete,
  feedbackPositive,
  feedbackNegative,
}: SoundRepeatTaskProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const [isRecording, setIsRecording] = useState(false)
  const [feedback, setFeedback] = useState<string>("")
  const [recordedAudio, setRecordedAudio] = useState<Blob | null>(null)

  const handlePlayModel = () => {
    if (audioRef.current) {
      audioRef.current.play()
    }
  }

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)

      mediaRecorder.ondataavailable = (event) => {
        setRecordedAudio(event.data)
      }

      mediaRecorderRef.current = mediaRecorder
      mediaRecorder.start()
      setIsRecording(true)
    } catch (error) {
      setFeedback("Микрофонды ұзатпайды")
    }
  }

  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop()
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop())
      setIsRecording(false)
      setFeedback(feedbackPositive)
      setTimeout(() => {
        onComplete(true)
      }, 2000)
    }
  }

  return (
    <div className="w-full flex flex-col gap-8 items-center">
      <div className="text-center">
        <p className="text-lg font-bold text-muted-foreground mb-4">Алдымен мысалды тыңда</p>
        <LargeButton onClick={handlePlayModel} variant="primary">
          🔊 Мысалды тыңда
        </LargeButton>
      </div>

      <div className="w-full max-w-md">
        <audio ref={audioRef} src={audioSrc} />
      </div>

      <div className="text-center">
        <p className="text-lg font-bold text-muted-foreground mb-4">Сосын өзіңнің сөйлегеңді жаз</p>
        <button
          onClick={isRecording ? handleStopRecording : handleStartRecording}
          className={`px-8 py-6 rounded-3xl border-4 font-bold text-2xl transition-all transform hover:scale-105 ${
            isRecording
              ? "bg-red-500 border-red-600 text-white animate-pulse"
              : "bg-primary border-primary text-white hover:bg-primary/90"
          }`}
        >
          {isRecording ? "🎙️ Жазу жүргіп жатыр..." : "🎙️ Жазуды бастау"}
        </button>
      </div>

      {feedback && (
        <div className="text-center p-6 rounded-2xl text-2xl font-bold bg-green-100 text-green-700">{feedback}</div>
      )}
    </div>
  )
}
