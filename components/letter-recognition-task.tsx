"use client"

import { useState } from "react"

interface LetterOption {
  id: string
  letter: string
  isCorrect: boolean
}

interface LetterRecognitionProps {
  taskId: string
  targetLetter: string
  displayImage: string
  options: LetterOption[]
  onComplete: (correct: boolean) => void
  feedbackPositive: string
  feedbackNegative: string
}

export default function LetterRecognitionTask({
  taskId,
  targetLetter,
  displayImage,
  options,
  onComplete,
  feedbackPositive,
  feedbackNegative,
}: LetterRecognitionProps) {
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
      {/* Display Letter */}
      <div className="flex justify-center">
        <img src={`/images/${displayImage}`} alt={targetLetter} className="w-48 h-48 object-contain" />
      </div>

      {/* Letter Options */}
      <div className="flex justify-center gap-8 flex-wrap">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => handleSelect(option.id)}
            className={`w-28 h-28 rounded-2xl border-4 text-5xl font-bold transition-all transform hover:scale-110 flex items-center justify-center ${
              selected === option.id
                ? isCorrect
                  ? "bg-green-200 border-green-500 text-green-700 shadow-lg"
                  : "bg-red-200 border-red-500 text-red-700 shadow-lg"
                : "bg-card border-border text-foreground hover:border-primary"
            }`}
            aria-label={option.letter}
          >
            {option.letter}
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
