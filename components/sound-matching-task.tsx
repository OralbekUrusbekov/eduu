"use client"

import { useState, useRef } from "react"
import LargeButton from "./large-button"

interface SoundMatchingProps {
  taskId: string
  audioSrc: string
  options: Array<{
    id: string
    image: string
    label: string
    isCorrect: boolean
  }>
  onComplete: (correct: boolean) => void
  feedbackPositive: string
  feedbackNegative: string
}

export default function SoundMatchingTask({
  taskId,
  audioSrc,
  options,
  onComplete,
  feedbackPositive,
  feedbackNegative,
}: SoundMatchingProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<string>("")
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handlePlayAudio = () => {
    if (audioRef.current) {
      audioRef.current.play()
    }
  }

  const handleSelect = (optionId: string) => {
    const option = options.find((o) => o.id === optionId)
    if (option) {
      setSelected(optionId)
      const correct = option.isCorrect
      setIsCorrect(correct)
      setFeedback(correct ? feedbackPositive : feedbackNegative)
      setTimeout(() => {
        onComplete(correct)
      }, 2000)
    }
  }

  return (
    <div className="w-full flex flex-col gap-8">
      {/* Audio Player */}
      <div className="flex justify-center">
        <audio ref={audioRef} src={audioSrc} />
        <LargeButton onClick={handlePlayAudio} variant="primary">
          🔊 Аудионы тыңда
        </LargeButton>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => handleSelect(option.id)}
            className={`flex flex-col items-center justify-center p-6 rounded-3xl border-4 transition-all transform hover:scale-105 ${
              selected === option.id
                ? isCorrect
                  ? "bg-green-200 border-green-500 shadow-lg"
                  : "bg-red-200 border-red-500 shadow-lg"
                : "bg-card border-border hover:border-primary"
            }`}
            aria-label={option.label}
          >
            <img
              src={`/images/${option.image}`}
              alt={option.label}
              className="w-24 h-24 object-cover rounded-2xl mb-3"
            />
            <span className="text-lg font-bold text-foreground text-center">{option.label}</span>
          </button>
        ))}
      </div>

      {/* Feedback */}
      {feedback && (
        <div
          className={`text-center p-6 rounded-2xl text-2xl font-bold ${
            isCorrect ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
          role="status"
          aria-live="polite"
        >
          {feedback}
        </div>
      )}
    </div>
  )
}
