"use client"

import { useState, useEffect } from "react"
import { useParams, useSearchParams, useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import LargeButton from "@/components/large-button"
import TaskLoader from "@/components/task-loader"
import lessonsData from "@/app/data/lessons.json"


interface Lesson {
  lessonId: string
  lessonNumber: number
  title: string
  description: string
  duration: number
  objectives: string[]
  content: string
  keyWords: string[]
  images: string[]
  audioFiles: string[]
  taskVariants: Record<string, any>
}

export default function LessonPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [lesson, setLesson] = useState<Lesson | null>(null)
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0)
  const [completedTasks, setCompletedTasks] = useState<number[]>([])

  
 
  const prefixMap: Record<string, string> = {
  adhd: "adhd",
  speechDisorder: "speech",
  hearingVision: "hearing",
  intellectual: "intel",
  emotionalBehavior: "emo",
  gifted: "gift"
};


 const needsParam = searchParams.get("needs") || "adhd";

    const specialNeeds = Object.keys(prefixMap).find(
      key => key.toLowerCase() === needsParam.toLowerCase()
    ) || "adhd";

    const prefix = prefixMap[specialNeeds];





  const lessonId = params.id as string

  useEffect(() => {
    const curriculum = lessonsData as any
    let foundLesson = null

    for (const quarter of curriculum.quarters) {
      for (const week of quarter.weeks) {
        const foundInWeek = week.lessons.find((l: any) => l.lessonId === lessonId)
        if (foundInWeek) {
          foundLesson = foundInWeek
          break
        }
      }
      if (foundLesson) break
    }

    setLesson(foundLesson)
  }, [lessonId])

  if (!lesson) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Header />
        <p className="text-2xl text-muted-foreground">Сабақ жүктеліп жатыр...</p>
        <Footer />
      </div>
    )
  }

  const variant = lesson.taskVariants[specialNeeds as keyof typeof lesson.taskVariants]
  const taskCount = variant?.taskCount || 4
  
  

   const taskIds = Array.from({ length: taskCount }, (_, i) => `${prefix}-${lessonId}-t${i + 1}`);


  const handleTaskComplete = (taskIndex: number, isCorrect: boolean) => {
    if (isCorrect && !completedTasks.includes(taskIndex)) {
      setCompletedTasks([...completedTasks, taskIndex])
    }

    if (taskIndex < taskIds.length - 1) {
      setTimeout(() => {
        setCurrentTaskIndex(taskIndex + 1)
      }, 1500)
    }
  }

  const handleLessonComplete = () => {
    router.push(`/curriculum?needs=${specialNeeds}`)
  }


  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        {/* Lesson Header */}
        <section className="mb-8 bg-card rounded-3xl p-8 border-4 border-border">
          <div className="mb-6">
            <span className="text-3xl font-bold text-primary bg-accent px-6 py-3 rounded-2xl">
              Сабақ {lesson.lessonNumber}
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4 text-foreground">{lesson.title}</h1>
          <p className="text-2xl text-muted-foreground mb-6">{lesson.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-accent rounded-2xl p-4 border-2 border-primary">
              <p className="text-sm font-bold text-muted-foreground">ҰЗАҚТЫҒЫ</p>
              <p className="text-3xl font-bold text-foreground">{variant?.duration || lesson.duration} мин</p>
            </div>
            <div className="bg-accent rounded-2xl p-4 border-2 border-primary">
              <p className="text-sm font-bold text-muted-foreground">ТАПСЫРМА САНЫ</p>
              <p className="text-3xl font-bold text-foreground">{taskIds.length}</p>
            </div>
            <div className="bg-accent rounded-2xl p-4 border-2 border-primary">
              <p className="text-sm font-bold text-muted-foreground">ҚИЫНДЫҒЫ</p>
              <p className="text-3xl font-bold text-foreground">{variant?.difficulty || "орташа"}</p>
            </div>
          </div>

          <div className="bg-background rounded-2xl p-6 border-4 border-primary">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Сабақтың мақсаттары:</h3>
            <ul className="space-y-3">
              {lesson.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-3 text-lg text-muted-foreground">
                  <span className="text-2xl text-primary">✓</span>
                  {obj}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Lesson Content */}
        <section className="mb-8 bg-card rounded-3xl p-8 border-4 border-border">
          <h2 className="text-3xl font-bold mb-6 text-foreground">📖 Сабақтың мазмұны</h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-6">{lesson.content}</p>

          {lesson.images && lesson.images.length > 0 && (
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Суреттер:</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {/* {lesson.images.map((image, idx) => ( */}
                  <img
                  
                    src={`/image/image.png`}
                    alt={lesson.title}
                    className="rounded-2xl border-4 border-primary w-full h-auto"
                  />

                   <img
                  
                    src={`/image/image2.png`}
                    alt={lesson.title}
                    className="rounded-2xl border-4 border-primary w-full h-auto"
                  />
                {/* ))} */}
              </div>
            </div>
          )}

          {lesson.audioFiles && lesson.audioFiles.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">🎧 Аудио мысалдары:</h3>
              <div className="space-y-4">
                {lesson.audioFiles.map((audio, idx) => (
                  <div key={idx} className="bg-accent rounded-2xl p-4 border-2 border-primary">
                    <p className="text-sm font-bold text-foreground mb-3">
                      Аудио {idx + 1}: {audio}
                    </p>
                    <audio controls className="w-full h-12 rounded-lg border-2 border-primary">
                      <source src={`/audio/${audio}`} type="audio/mpeg" />
                      Сіздің браузеріңіз аудионы ойнатпайды
                    </audio>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Interactive Tasks */}
        <section className="mb-8 bg-primary rounded-3xl p-8 border-4 border-primary text-white">
          <h2 className="text-3xl font-bold mb-6">✅ Интерактивтік тапсырмалар</h2>

          {/* Progress Bar */}
          <div className="mb-8">
            <p className="text-lg font-bold mb-2">
              Прогресс: {completedTasks.length} / {taskIds.length}
            </p>
            <div className="w-full bg-white rounded-full h-6 overflow-hidden border-2 border-white">
              <div
                className="bg-green-400 h-full transition-all duration-300"
                style={{
                  width: `${(completedTasks.length / taskIds.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Current Task */}
          {currentTaskIndex < taskIds.length && (
            <div className="bg-white text-foreground rounded-2xl p-8 border-4 border-primary">
              <h3 className="text-2xl font-bold mb-6">
                Тапсырма {currentTaskIndex + 1}/{taskIds.length}
              </h3>
             

              <TaskLoader
                taskId={taskIds[currentTaskIndex]}
                onComplete={(isCorrect) => handleTaskComplete(currentTaskIndex, isCorrect)}
              />
            </div>
          )}

          {/* Lesson Completion */}
          {completedTasks.length === taskIds.length && (
            <div className="mt-8 bg-green-100 text-green-700 rounded-3xl p-8 border-4 border-green-500 text-center">
              <h3 className="text-4xl font-bold mb-4">🎉 Тамаша! Сабақ аяқталды!</h3>
              <p className="text-2xl mb-6">Барлық тапсырмаларды сәтті орындадыңыз</p>
              <LargeButton onClick={handleLessonComplete} variant="primary">
                Оқу жоспарына қайту
              </LargeButton>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}
