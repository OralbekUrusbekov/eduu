"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import LargeButton from "./large-button"

interface TracingTaskProps {
  taskId: string
  canvasWidth: number
  canvasHeight: number
  brushColor: string
  brushSize: number
  onComplete: (correct: boolean) => void
  feedbackPositive: string
  feedbackNegative: string
}

export default function TracingTask({
  taskId,
  canvasWidth,
  canvasHeight,
  brushColor,
  brushSize,
  onComplete,
  feedbackPositive,
  feedbackNegative,
}: TracingTaskProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [feedback, setFeedback] = useState<string>("")

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.fillStyle = "#f3f4f6"
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)
  }, [canvasWidth, canvasHeight])

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    setIsDrawing(true)
    ctx.beginPath()
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top)
    ctx.strokeStyle = brushColor
    ctx.lineWidth = brushSize
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const handleComplete = () => {
    setFeedback(feedbackPositive)
    setTimeout(() => {
      onComplete(true)
    }, 2000)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.fillStyle = "#f3f4f6"
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)
    setFeedback("")
  }

  return (
    <div className="w-full flex flex-col gap-6 items-center">
      <canvas
        ref={canvasRef}
        width={canvasWidth}
        height={canvasHeight}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        className="border-4 border-primary rounded-2xl cursor-crosshair bg-gray-100 w-full max-w-2xl"
        aria-label="Drawing canvas for tracing"
      />

      <div className="flex gap-4">
        <LargeButton onClick={handleComplete} variant="primary">
          ✓ Бітті
        </LargeButton>
        <LargeButton onClick={clearCanvas} variant="secondary">
          🔄 Жаңа
        </LargeButton>
      </div>

      {feedback && (
        <div className="text-center p-6 rounded-2xl text-2xl font-bold bg-green-100 text-green-700">{feedback}</div>
      )}
    </div>
  )
}
