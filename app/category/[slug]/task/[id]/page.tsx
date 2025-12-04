"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import LargeButton from "@/components/large-button"
import { getTaskDetail } from "@/lib/data"
import { useParams } from "next/navigation"

export default function TaskDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const id = params.id as string

  const task = getTaskDetail(slug, id)

  if (!task) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
          <p className="text-2xl text-muted-foreground">Тапсырма табылмады</p>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        {/* Back Button */}
        <div className="mb-8">
          <LargeButton href={`/category/${slug}`} variant="secondary">
            ← Артқа қайту
          </LargeButton>
        </div>

        {/* Task Header */}
        <div className="bg-card border-4 border-border rounded-3xl p-8 md:p-12 mb-12">
          <div className="text-7xl mb-6">{task.icon || "📚"}</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground text-balance">{task.title}</h1>
          <p className="text-2xl text-muted-foreground mb-6">{task.description}</p>
          {task.difficulty && (
            <div className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-full text-xl font-semibold">
              {task.difficulty === "easy" ? "Қарапайым" : task.difficulty === "medium" ? "Орта" : "Қиын"}
            </div>
          )}
        </div>

        {/* Image/Media Section */}
        {task.imageUrl && (
          <div className="bg-card border-4 border-border rounded-3xl p-8 mb-12 text-center">
            <img
              src={task.imageUrl || "/placeholder.svg"}
              alt={task.title}
              className="max-w-full h-auto rounded-2xl shadow-lg"
            />
          </div>
        )}

        {/* Instructions Section */}
        <div className="bg-secondary/10 border-4 border-secondary/30 rounded-3xl p-8 md:p-12 mb-12">
          <h2 className="text-4xl font-bold mb-6 text-foreground">Нұсқамалар</h2>
          <ol className="space-y-4">
            {task.instructions && Array.isArray(task.instructions) ? (
              task.instructions.map((instruction, index) => (
                <li key={index} className="flex gap-4 items-start">
                  <span className="text-3xl font-bold text-secondary flex-shrink-0 w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                    {index + 1}
                  </span>
                  <p className="text-xl text-foreground pt-1">{instruction}</p>
                </li>
              ))
            ) : (
              <p className="text-xl text-foreground">{task.instructions}</p>
            )}
          </ol>
        </div>

        {/* Tips Section */}
        {task.tips && (
          <div className="bg-accent/10 border-4 border-accent/30 rounded-3xl p-8 md:p-12 mb-12">
            <h2 className="text-4xl font-bold mb-6 text-foreground">💡 Кеңестер</h2>
            <ul className="space-y-3">
              {Array.isArray(task.tips) ? (
                task.tips.map((tip, index) => (
                  <li key={index} className="flex gap-3 items-start">
                    <span className="text-2xl">✓</span>
                    <p className="text-lg text-foreground">{tip}</p>
                  </li>
                ))
              ) : (
                <li className="flex gap-3 items-start">
                  <span className="text-2xl">✓</span>
                  <p className="text-lg text-foreground">{task.tips}</p>
                </li>
              )}
            </ul>
          </div>
        )}

        {/* Audio Section */}
        {task.audioUrl && (
          <div className="bg-card border-4 border-border rounded-3xl p-8 mb-12">
            <h2 className="text-3xl font-bold mb-6 text-foreground">🎵 Аудио нұсқа</h2>
            <audio controls className="w-full" aria-label="Task audio">
              <source src={task.audioUrl} type="audio/mpeg" />
              Сіздің браузер аудионы қолдамайды
            </audio>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mb-8">
          <LargeButton href={`/category/${slug}`} variant="primary">
            Бәрі болды! ✓
          </LargeButton>
        </div>
      </main>

      <Footer />
    </div>
  )
}
