"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import LargeButton from "@/components/large-button"
import lessonsData from "@/app/data/lessons.json"

const needsLabels: Record<string, string> = {
  ADHD: "СДВГ (Зейін шашырау және гиперактивтілік)",
  speechDisorder: "Сөйлеу бұзылыстары",
  hearingVision: "Есту/көру ерекшеліктері",
  intellectual: "Интеллектуалды ерекшеліктер",
  emotionalBehavior: "Эмоционалды-мінез бұзылыстары",
  gifted: "Дарынды балалар",
}

export default function CurriculumPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [selectedQuarter, setSelectedQuarter] = useState(0)
  const [selectedWeek, setSelectedWeek] = useState(0)
  const specialNeeds = searchParams.get("needs") || null

  useEffect(() => {
    if (!specialNeeds) {
      router.push("/select-needs")
    }
  }, [specialNeeds, router])

  const curriculum = lessonsData as any
  const quarter = curriculum.quarters[selectedQuarter]
  const week = quarter?.weeks[selectedWeek]

  const handleLessonSelect = (lessonId: string) => {
    router.push(`/lesson/${lessonId}?needs=${specialNeeds}`)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        {/* Special Needs Badge */}
        <div className="mb-8 p-6 bg-gradient-to-r from-primary to-accent rounded-3xl border-4 border-primary text-center shadow-lg">
          <p className="text-lg font-bold text-white mb-2">Таңдалған ерекшелік:</p>
          <p className="text-3xl font-black text-white">{needsLabels[specialNeeds as string] || specialNeeds}</p>
          
        </div>

        {/* Quarter Selection */}
        <section className="mb-8">
          <h3 className="text-4xl font-bold mb-6 text-foreground">📚 Тоқсандарды таңдаңыз</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {curriculum.quarters.map((q: any, idx: number) => (
              <button
                key={q.id}
                onClick={() => {
                  setSelectedQuarter(idx)
                  setSelectedWeek(0)
                }}
                className={`p-8 rounded-3xl border-4 transition-all transform hover:scale-105 text-center shadow-lg ${
                  selectedQuarter === idx
                    ? "bg-primary border-primary text-white scale-105"
                    : "bg-card border-border hover:border-primary"
                }`}
              >
                <h4 className="text-5xl font-black mb-3">{q.name}</h4>
                <p className="text-2xl font-bold">{q.description}</p>
                <p className="text-xl mt-2 opacity-80">{q.weeks.length} апта</p>
              </button>
            ))}
          </div>
        </section>

        {/* Week Selection */}
        {quarter && (
          <section className="mb-8">
            <h3 className="text-4xl font-bold mb-6 text-foreground">📅 Апталарды таңдаңыз</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
              {quarter.weeks.map((w: any, idx: number) => (
                <button
                  key={w.id}
                  onClick={() => setSelectedWeek(idx)}
                  className={`p-6 rounded-2xl border-4 transition-all transform hover:scale-105 text-center font-bold text-xl shadow-md ${
                    selectedWeek === idx
                      ? "bg-primary border-primary text-white scale-105"
                      : "bg-card border-border hover:border-primary"
                  }`}
                >
                  <div className="text-3xl mb-1">{idx + 1}</div>
                  <div className="text-sm">апта</div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Lessons List */}
        {week && (
          <section className="mb-8">
            <h3 className="text-4xl font-bold mb-6 text-foreground">
              📖 Сабақтар: {quarter?.name} - {week.name}
            </h3>
            <p className="text-xl text-muted-foreground mb-6">Күндер: {week.dateRange}</p>
            <div className="space-y-4">
              {week.lessons.map((lesson: any) => {
                const variant = lesson.taskVariants?.[specialNeeds as string]
                return (
                  <button
                    key={lesson.lessonId}
                    onClick={() => handleLessonSelect(lesson.lessonId)}
                    className="w-full p-6 rounded-3xl border-4 border-border bg-card hover:border-primary hover:shadow-xl transition-all text-left transform hover:scale-102"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-3">
                          <span className="text-4xl font-black text-white bg-primary px-6 py-3 rounded-2xl shadow-md">
                            {lesson.lessonNumber}
                          </span>
                          <h4 className="text-2xl font-bold text-foreground">{lesson.title}</h4>
                        </div>
                        <p className="text-lg text-muted-foreground mb-3 leading-relaxed">{lesson.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <span className="px-4 py-2 bg-accent rounded-full font-bold border-2 border-primary">
                            ⏱️ {variant?.duration || lesson.duration} минут
                          </span>
                          <span className="px-4 py-2 bg-accent rounded-full font-bold border-2 border-primary">
                            ✅ {variant?.taskCount || 0} тапсырма
                          </span>
                          <span className="px-4 py-2 bg-accent rounded-full font-bold border-2 border-primary">
                            📊 {variant?.difficulty || "орташа"}
                          </span>
                        </div>
                      </div>
                      <div className="text-5xl text-primary">→</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
