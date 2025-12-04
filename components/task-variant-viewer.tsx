"use client"

import type { Task } from "@/lib/types"

interface TaskVariantViewerProps {
  task: Task
  specialNeedsType?: string
}

export default function TaskVariantViewer({ task, specialNeedsType }: TaskVariantViewerProps) {
  const variant = specialNeedsType && task.variants?.[specialNeedsType as keyof typeof task.variants]
  const displayTask = variant || task

  return (
    <div className="space-y-6">
      {specialNeedsType && variant && (
        <div className="bg-blue-50 border-4 border-blue-300 rounded-2xl p-4">
          <p className="text-sm font-semibold text-blue-900">✓ Балаңыздың қажеттіліктеріне сәйкес адаптталған версия</p>
        </div>
      )}

      {variant ? (
        <>
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-2">{variant.titleKz}</h3>
            <p className="text-lg text-muted-foreground">{variant.descriptionKz}</p>
          </div>

          <div>
            <h4 className="text-xl font-bold text-foreground mb-3">Тапсырмалар:</h4>
            <ul className="space-y-2">
              {variant.tasksKz.map((taskItem, idx) => (
                <li key={idx} className="bg-card border-2 border-border rounded-xl p-3 flex items-start gap-3">
                  <span className="text-2xl font-bold text-primary min-w-fit">{idx + 1}.</span>
                  <span className="text-lg text-foreground pt-1">{taskItem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card border-4 border-border rounded-2xl p-4">
              <h5 className="font-bold text-foreground mb-2">⏱️ Ұзақтығы</h5>
              <p className="text-lg text-muted-foreground">{variant.duration}</p>
            </div>
            <div className="bg-card border-4 border-border rounded-2xl p-4">
              <h5 className="font-bold text-foreground mb-2">⭐ Ынамдырудың</h5>
              <p className="text-lg text-muted-foreground">{variant.reinforcement}</p>
            </div>
          </div>

          <div className="bg-green-50 border-4 border-green-300 rounded-2xl p-4">
            <h5 className="font-bold text-green-900 mb-2">💡 Сілтеме:</h5>
            <p className="text-green-900">{variant.tips}</p>
          </div>
        </>
      ) : (
        <>
          <h3 className="text-2xl font-bold text-foreground">{task.title}</h3>
          <p className="text-lg text-muted-foreground">{task.description}</p>

          <div>
            <h4 className="text-xl font-bold text-foreground mb-3">Нұсқаулар:</h4>
            <ol className="space-y-2">
              {task.instructions.map((instruction, idx) => (
                <li key={idx} className="bg-card border-2 border-border rounded-xl p-3 flex items-start gap-3">
                  <span className="text-2xl font-bold text-primary min-w-fit">{idx + 1}.</span>
                  <span className="text-lg text-foreground pt-1">{instruction}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-blue-50 border-4 border-blue-300 rounded-2xl p-4">
            <h5 className="font-bold text-blue-900 mb-2">💡 Сілтемелер:</h5>
            <ul className="space-y-1">
              {task.tips.map((tip, idx) => (
                <li key={idx} className="text-blue-900">
                  • {tip}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  )
}
