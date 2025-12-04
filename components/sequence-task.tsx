"use client"

import { useState } from "react"
import LargeButton from "./large-button"

interface SequenceItem {
  id: number
  image: string
  label: string
}

interface SequenceTaskProps {
  taskId: string
  items: SequenceItem[]
  correctOrder: number[]
  onComplete: (correct: boolean) => void
  feedbackPositive: string
  feedbackNegative: string
}

export default function SequenceTask({
  taskId,
  items,
  correctOrder,
  onComplete,
  feedbackPositive,
  feedbackNegative,
}: SequenceTaskProps) {
  const [order, setOrder] = useState<number[]>([])
  const [feedback, setFeedback] = useState<string>("")
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

  const handleSelect = (id: number) => {
    if (!order.includes(id)) {
      const newOrder = [...order, id]
      setOrder(newOrder)

      if (newOrder.length === items.length) {
        const correct = JSON.stringify(newOrder) === JSON.stringify(correctOrder)
        setIsCorrect(correct)
        setFeedback(correct ? feedbackPositive : feedbackNegative)
        setTimeout(() => {
          onComplete(correct)
        }, 2000)
      }
    }
  }

  const handleUndo = () => {
    setOrder(order.slice(0, -1))
  }

  const handleClear = () => {
    setOrder([])
    setFeedback("")
    setIsCorrect(null)
  }

  return (
    <div className="w-full flex flex-col gap-8">
      {/* Instructions */}
      <div className="bg-accent rounded-2xl p-4 border-2 border-primary">
        <p className="text-lg font-bold text-foreground text-center">Суреттерді дұрыс ретімен таңдап орналықтаңыз</p>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => handleSelect(item.id)}
            disabled={order.includes(item.id)}
            className={`flex flex-col items-center justify-center p-4 rounded-2xl border-4 transition-all transform hover:scale-105 ${
              order.includes(item.id)
                ? "bg-gray-300 border-gray-500 opacity-50 cursor-not-allowed"
                : "bg-card border-border hover:border-primary cursor-pointer"
            }`}
          >
            <img
              src={`/ceholder-svg-key-seq.jpg?key=seq${item.id}&height=120&width=120&query=${item.label}`}
              alt={item.label}
              className="w-20 h-20 rounded-lg mb-2"
            />
            <span className="text-sm font-bold text-center text-foreground">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Order Display */}
      {order.length > 0 && (
        <div className="bg-primary rounded-2xl p-6 border-4 border-primary text-white">
          <p className="font-bold mb-3">Таңдаған ретіңіз:</p>
          <div className="flex gap-3 flex-wrap">
            {order.map((id, idx) => (
              <div key={idx} className="bg-white text-primary rounded-xl px-4 py-2 font-bold text-lg">
                {idx + 1}. {items.find((i) => i.id === id)?.label}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex gap-4 justify-center">
        <LargeButton onClick={handleUndo} variant="secondary" disabled={order.length === 0}>
          ← Артқа
        </LargeButton>
        <LargeButton onClick={handleClear} variant="secondary" disabled={order.length === 0}>
          🔄 Жаңа
        </LargeButton>
      </div>

      {/* Feedback */}
      {feedback && (
        <div
          className={`text-center p-6 rounded-2xl text-2xl font-bold ${
            isCorrect ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {feedback}
        </div>
      )}
    </div>
  )
}
