"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Volume2, CheckCircle2, XCircle, Play } from "lucide-react"
import Image from "next/image"

// Дыбыс сәйкестендіру тапсырмасы
interface SoundMatchingProps {
  audio: string
  options: Array<{
    id: string
    image: string
    label: string
    isCorrect: boolean
  }>
  feedbackPositive: string
  feedbackNegative: string
  onComplete: (success: boolean) => void
}

export function SoundMatchingTask({
  audio,
  options,
  feedbackPositive,
  feedbackNegative,
  onComplete,
}: SoundMatchingProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Аудио элементін жасау (браузерде іске қосылады)
    audioRef.current = new Audio(`/audio/${audio}`)
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [audio])

  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play()
    }
  }

  const handleSelect = (optionId: string) => {
    const option = options.find((o) => o.id === optionId)
    if (!option) return

    setSelected(optionId)
    setIsCorrect(option.isCorrect)
    setShowFeedback(true)

    setTimeout(() => {
      onComplete(option.isCorrect)
    }, 2000)
  }

  return (
    <Card className="border-4">
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-3">
          <Volume2 className="w-8 h-8" />
          Дыбысты тыңдап, дұрыс суретті таңдаңыз
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-center">
          <Button onClick={playAudio} size="lg" className="text-xl gap-3">
            <Play className="w-6 h-6" />
            Аудионы тыңдау
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={showFeedback}
              className={`p-6 rounded-2xl border-4 transition-all transform hover:scale-105 ${
                selected === option.id
                  ? isCorrect
                    ? "border-green-500 bg-green-50"
                    : "border-red-500 bg-red-50"
                  : "border-border hover:border-primary"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <Image
                src={option.image || "/placeholder.svg"}
                alt={option.label}
                width={150}
                height={150}
                className="w-full h-40 object-contain mb-3 rounded-xl"
              />
              <p className="text-xl font-bold text-center">{option.label}</p>
            </button>
          ))}
        </div>

        {showFeedback && (
          <div
            className={`p-6 rounded-2xl border-4 flex items-center gap-4 ${
              isCorrect ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            ) : (
              <XCircle className="w-12 h-12 text-red-600" />
            )}
            <p className="text-2xl font-bold">{isCorrect ? feedbackPositive : feedbackNegative}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Әріп тану тапсырмасы
interface LetterRecognitionProps {
  targetLetter: string
  displayImage: string
  options: string[]
  feedbackPositive: string
  feedbackNegative: string
  onComplete: (success: boolean) => void
}

export function LetterRecognitionTask({
  targetLetter,
  displayImage,
  options,
  feedbackPositive,
  feedbackNegative,
  onComplete,
}: LetterRecognitionProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const handleSelect = (letter: string) => {
    const correct = letter === targetLetter
    setSelected(letter)
    setIsCorrect(correct)
    setShowFeedback(true)

    setTimeout(() => {
      onComplete(correct)
    }, 2000)
  }

  return (
    <Card className="border-4">
      <CardHeader>
        <CardTitle className="text-2xl">Әріпті тауып, таңдаңыз</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-center">
          <Image
            src={displayImage || "/placeholder.svg"}
            alt={`${targetLetter} әрпі`}
            width={200}
            height={200}
            className="rounded-2xl border-4 border-primary p-4"
          />
        </div>

        <div className="text-center text-3xl font-bold mb-4">
          <Badge variant="secondary" className="text-4xl px-8 py-4">
            {targetLetter} әрпін тауып көріңіз
          </Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {options.map((letter) => (
            <button
              key={letter}
              onClick={() => handleSelect(letter)}
              disabled={showFeedback}
              className={`p-8 rounded-2xl border-4 text-5xl font-bold transition-all transform hover:scale-105 ${
                selected === letter
                  ? isCorrect
                    ? "border-green-500 bg-green-50"
                    : "border-red-500 bg-red-50"
                  : "border-border hover:border-primary"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {letter}
            </button>
          ))}
        </div>

        {showFeedback && (
          <div
            className={`p-6 rounded-2xl border-4 flex items-center gap-4 ${
              isCorrect ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            ) : (
              <XCircle className="w-12 h-12 text-red-600" />
            )}
            <p className="text-2xl font-bold">{isCorrect ? feedbackPositive : feedbackNegative}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Жазу тапсырмасы
interface TracingProps {
  canvasSize: { width: number; height: number }
  brushColor: string
  brushSize: number
  feedbackPositive: string
  feedbackNegative: string
  onComplete: (success: boolean) => void
}

export function TracingTask({ canvasSize, brushColor, brushSize, feedbackPositive, onComplete }: TracingProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [hasDrawn, setHasDrawn] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Canvas фонын ақ түске бояу
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    setHasDrawn(true)
    draw(e)
  }

  const stopDrawing = () => {
    setIsDrawing(false)
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.beginPath()
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing && e.type !== "mousedown") return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.lineWidth = brushSize
    ctx.lineCap = "round"
    ctx.strokeStyle = brushColor

    if (e.type === "mousedown") {
      ctx.beginPath()
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
      ctx.stroke()
    }
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    setHasDrawn(false)
  }

  const handleComplete = () => {
    if (hasDrawn) {
      onComplete(true)
    }
  }

  return (
    <Card className="border-4">
      <CardHeader>
        <CardTitle className="text-2xl">Әріпті немесе сызықты жазып көріңіз</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-center">
          <canvas
            ref={canvasRef}
            width={canvasSize.width}
            height={canvasSize.height}
            onMouseDown={startDrawing}
            onMouseUp={stopDrawing}
            onMouseMove={draw}
            onMouseLeave={stopDrawing}
            className="border-4 border-primary rounded-2xl cursor-crosshair bg-white"
          />
        </div>

        <div className="flex gap-4 justify-center">
          <Button onClick={clearCanvas} variant="outline" size="lg" className="text-xl bg-transparent">
            Тазалау
          </Button>
          <Button onClick={handleComplete} size="lg" className="text-xl" disabled={!hasDrawn}>
            Аяқтадым
          </Button>
        </div>

        {hasDrawn && (
          <div className="p-6 rounded-2xl border-4 border-green-500 bg-green-50 text-center">
            <p className="text-2xl font-bold text-green-700">{feedbackPositive}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Буын құрастыру тапсырмасы
interface SyllableBuildingProps {
  word: string
  syllables: string[]
  displayImage: string
  feedbackPositive: string
  feedbackNegative: string
  onComplete: (success: boolean) => void
}

export function SyllableBuildingTask({
  word,
  syllables,
  displayImage,
  feedbackPositive,
  feedbackNegative,
  onComplete,
}: SyllableBuildingProps) {
  const [selectedSyllables, setSelectedSyllables] = useState<string[]>([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const handleSyllableClick = (syllable: string) => {
    if (selectedSyllables.includes(syllable)) {
      setSelectedSyllables(selectedSyllables.filter((s) => s !== syllable))
    } else {
      setSelectedSyllables([...selectedSyllables, syllable])
    }
  }

  const checkAnswer = () => {
    const userWord = selectedSyllables.join("")
    const correct = userWord === word
    setIsCorrect(correct)
    setShowFeedback(true)

    setTimeout(() => {
      onComplete(correct)
    }, 2000)
  }

  return (
    <Card className="border-4">
      <CardHeader>
        <CardTitle className="text-2xl">Буындарды дұрыс ретпен құрастырыңыз</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-center">
          <Image
            src={displayImage || "/placeholder.svg"}
            alt={word}
            width={200}
            height={200}
            className="rounded-2xl border-4 border-primary"
          />
        </div>

        <div className="text-center">
          <Badge variant="secondary" className="text-3xl px-6 py-3">
            Сөз: {word}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          {syllables
            .sort(() => Math.random() - 0.5)
            .map((syllable, idx) => (
              <button
                key={idx}
                onClick={() => handleSyllableClick(syllable)}
                disabled={showFeedback}
                className={`px-8 py-4 text-3xl font-bold rounded-2xl border-4 transition-all transform hover:scale-105 ${
                  selectedSyllables.includes(syllable)
                    ? "bg-primary text-white border-primary"
                    : "bg-card border-border hover:border-primary"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {syllable}
              </button>
            ))}
        </div>

        <div className="text-center p-6 bg-accent rounded-2xl border-4">
          <p className="text-xl mb-2">Сіздің жауабыңыз:</p>
          <p className="text-4xl font-bold">{selectedSyllables.join("") || "..."}</p>
        </div>

        <div className="flex justify-center">
          <Button
            onClick={checkAnswer}
            size="lg"
            className="text-xl"
            disabled={selectedSyllables.length === 0 || showFeedback}
          >
            Тексеру
          </Button>
        </div>

        {showFeedback && (
          <div
            className={`p-6 rounded-2xl border-4 flex items-center gap-4 ${
              isCorrect ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            ) : (
              <XCircle className="w-12 h-12 text-red-600" />
            )}
            <p className="text-2xl font-bold">{isCorrect ? feedbackPositive : feedbackNegative}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Сөз сәйкестендіру тапсырмасы
interface WordMatchingProps {
  pairs: Array<{
    id: string
    word: string
    image: string
    audio: string
  }>
  feedbackPositive: string
  feedbackNegative: string
  onComplete: (success: boolean) => void
}

export function WordMatchingTask({ pairs, feedbackPositive, feedbackNegative, onComplete }: WordMatchingProps) {
  const [matched, setMatched] = useState<string[]>([])
  const [selected, setSelected] = useState<{ type: "word" | "image"; id: string } | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)

  const handleSelect = (type: "word" | "image", id: string) => {
    if (matched.includes(id)) return

    if (!selected) {
      setSelected({ type, id })
    } else {
      if (selected.id === id && selected.type !== type) {
        setMatched([...matched, id])
        setSelected(null)

        if (matched.length + 1 === pairs.length) {
          setShowFeedback(true)
          setTimeout(() => {
            onComplete(true)
          }, 2000)
        }
      } else {
        setSelected({ type, id })
      }
    }
  }

  return (
    <Card className="border-4">
      <CardHeader>
        <CardTitle className="text-2xl">Сөздерді суреттермен сәйкестендіріңіз</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-8">
          {/* Сөздер */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-center mb-4">Сөздер</h3>
            {pairs.map((pair) => (
              <button
                key={`word-${pair.id}`}
                onClick={() => handleSelect("word", pair.id)}
                disabled={matched.includes(pair.id)}
                className={`w-full p-6 text-2xl font-bold rounded-2xl border-4 transition-all transform hover:scale-105 ${
                  matched.includes(pair.id)
                    ? "bg-green-50 border-green-500 opacity-50"
                    : selected?.id === pair.id && selected?.type === "word"
                      ? "bg-primary text-white border-primary"
                      : "bg-card border-border hover:border-primary"
                } disabled:cursor-not-allowed`}
              >
                {pair.word}
              </button>
            ))}
          </div>

          {/* Суреттер */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-center mb-4">Суреттер</h3>
            {pairs
              .sort(() => Math.random() - 0.5)
              .map((pair) => (
                <button
                  key={`image-${pair.id}`}
                  onClick={() => handleSelect("image", pair.id)}
                  disabled={matched.includes(pair.id)}
                  className={`w-full p-4 rounded-2xl border-4 transition-all transform hover:scale-105 ${
                    matched.includes(pair.id)
                      ? "bg-green-50 border-green-500 opacity-50"
                      : selected?.id === pair.id && selected?.type === "image"
                        ? "bg-primary border-primary"
                        : "bg-card border-border hover:border-primary"
                  } disabled:cursor-not-allowed`}
                >
                  <Image
                    src={pair.image || "/placeholder.svg"}
                    alt={pair.word}
                    width={150}
                    height={150}
                    className="w-full h-32 object-contain rounded-xl"
                  />
                </button>
              ))}
          </div>
        </div>

        {showFeedback && (
          <div className="p-6 rounded-2xl border-4 border-green-500 bg-green-50 flex items-center gap-4">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
            <p className="text-2xl font-bold text-green-700">{feedbackPositive}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Реттеу тапсырмасы
interface SequencingProps {
  items: Array<{
    id: string
    text: string
    order: number
  }>
  feedbackPositive: string
  feedbackNegative: string
  onComplete: (success: boolean) => void
}

export function SequencingTask({ items, feedbackPositive, feedbackNegative, onComplete }: SequencingProps) {
  const [currentOrder, setCurrentOrder] = useState<string[]>([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const handleItemClick = (itemId: string) => {
    if (currentOrder.includes(itemId)) {
      setCurrentOrder(currentOrder.filter((id) => id !== itemId))
    } else {
      setCurrentOrder([...currentOrder, itemId])
    }
  }

  const checkAnswer = () => {
    const correct =
      currentOrder.every((id, index) => {
        const item = items.find((i) => i.id === id)
        return item?.order === index + 1
      }) && currentOrder.length === items.length

    setIsCorrect(correct)
    setShowFeedback(true)

    setTimeout(() => {
      onComplete(correct)
    }, 2000)
  }

  return (
    <Card className="border-4">
      <CardHeader>
        <CardTitle className="text-2xl">Дұрыс ретпен орналастырыңыз</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 gap-4">
          {items
            .sort(() => Math.random() - 0.5)
            .map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                disabled={showFeedback}
                className={`p-6 text-xl font-bold rounded-2xl border-4 transition-all transform hover:scale-105 ${
                  currentOrder.includes(item.id)
                    ? "bg-primary text-white border-primary"
                    : "bg-card border-border hover:border-primary"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {currentOrder.includes(item.id) && (
                  <span className="mr-3 text-2xl">{currentOrder.indexOf(item.id) + 1}.</span>
                )}
                {item.text}
              </button>
            ))}
        </div>

        <div className="text-center p-6 bg-accent rounded-2xl border-4">
          <p className="text-xl mb-2">Сіздің ретіңіз:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {currentOrder.map((id, idx) => {
              const item = items.find((i) => i.id === id)
              return (
                <Badge key={id} variant="secondary" className="text-lg px-4 py-2">
                  {idx + 1}. {item?.text}
                </Badge>
              )
            })}
          </div>
        </div>

        <div className="flex justify-center">
          <Button
            onClick={checkAnswer}
            size="lg"
            className="text-xl"
            disabled={currentOrder.length !== items.length || showFeedback}
          >
            Тексеру
          </Button>
        </div>

        {showFeedback && (
          <div
            className={`p-6 rounded-2xl border-4 flex items-center gap-4 ${
              isCorrect ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            ) : (
              <XCircle className="w-12 h-12 text-red-600" />
            )}
            <p className="text-2xl font-bold">{isCorrect ? feedbackPositive : feedbackNegative}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
