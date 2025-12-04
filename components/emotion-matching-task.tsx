"use client"

import { useState } from "react"

interface EmotionOption {
  id: string
  emoji: string
  label: string
  isCorrect: boolean
}

interface EmotionMatchingTaskProps {
  taskId: string
  story: string
  audioSrc: string
  options: EmotionOption[]
  onComplete: (correct: boolean) => void
  feedbackPositive: string
  feedbackNegative: string
}

export default function EmotionMatchingTask({
  taskId,
  story,
  audioSrc,
  options,
  onComplete,
  feedbackPositive,
  feedbackNegative,
}: EmotionMatchingTaskProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<string>("")
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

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
      {/* Story */}
      <div className="bg-accent rounded-2xl p-6 border-2 border-primary">
        <p className="text-2xl text-foreground text-center font-bold">{story}</p>
      </div>

      {/* Audio */}
      <div className="flex justify-center">
        <audio controls className="w-full max-w-md h-12 rounded-lg border-4 border-primary">
          <source src={audioSrc} type="audio/mpeg" />
          Аудио ойнатпайды
        </audio>
      </div>

      {/* Emotion Options */}
      <div className="flex justify-center gap-8 flex-wrap">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => handleSelect(option.id)}
            className={`flex flex-col items-center gap-4 p-6 rounded-2xl border-4 transition-all transform hover:scale-110 ${
              selected === option.id
                ? isCorrect
                  ? "bg-green-200 border-green-500 shadow-lg"
                  : "bg-red-200 border-red-500 shadow-lg"
                : "bg-card border-border hover:border-primary"
            }`}
          >
            <span className="text-8xl">{option.emoji}</span>
            <span className="text-2xl font-bold text-foreground">{option.label}</span>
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
