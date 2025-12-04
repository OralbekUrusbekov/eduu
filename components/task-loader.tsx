"use client"

import { useMemo } from "react"
import {
  SoundMatchingTask,
  LetterRecognitionTask,
  TracingTask,
  SyllableBuildingTask,
  WordMatchingTask,
  SequencingTask,
} from "./task-components"
import tasksData from "@/app/data/interactive-tasks.json"

interface TaskLoaderProps {
  taskId: string
  onComplete: (isCorrect: boolean) => void
}

export default function TaskLoader({ taskId, onComplete }: TaskLoaderProps) {
  const task = useMemo(() => {
  return (tasksData as any).tasks.find((t: any) => t.taskId === taskId)
}, [taskId])

  if (!task) {
    return (
      <div className="text-center p-8 bg-accent rounded-2xl border-2 border-primary">
        <p className="text-lg text-muted-foreground">Тапсырма табылмады: {taskId}</p>
        <p className="text-sm text-muted-foreground mt-2">Тапсырма ID-сі дұрыс емес</p>
      </div>
    )
  }

  switch (task.taskType) {
    case "soundMatching":
      return (
        <SoundMatchingTask
          audio={task.components.audio}
          options={task.components.options}
          feedbackPositive={task.components.feedbackPositive}
          feedbackNegative={task.components.feedbackNegative}
          onComplete={onComplete}
        />
      )

    case "letterRecognition":
      return (
        <LetterRecognitionTask
          targetLetter={task.components.targetLetter}
          displayImage={task.components.displayImage}
          options={task.components.options}
          feedbackPositive={task.components.feedbackPositive}
          feedbackNegative={task.components.feedbackNegative}
          onComplete={onComplete}
        />
      )

    case "tracing":
      return (
        <TracingTask
          canvasSize={task.components.canvasSize}
          brushColor={task.components.brushColor}
          brushSize={task.components.brushSize}
          feedbackPositive={task.components.feedbackPositive}
          feedbackNegative={task.components.feedbackNegative}
          onComplete={onComplete}
        />
      )

    case "syllableBuilding":
      return (
        <SyllableBuildingTask
          word={task.components.word}
          syllables={task.components.syllables}
          displayImage={task.components.displayImage}
          feedbackPositive={task.components.feedbackPositive}
          feedbackNegative={task.components.feedbackNegative}
          onComplete={onComplete}
        />
      )

    case "wordMatching":
      return (
        <WordMatchingTask
          pairs={task.components.pairs}
          feedbackPositive={task.components.feedbackPositive}
          feedbackNegative={task.components.feedbackNegative}
          onComplete={onComplete}
        />
      )

    case "sequencing":
      return (
        <SequencingTask
          items={task.components.items}
          feedbackPositive={task.components.feedbackPositive}
          feedbackNegative={task.components.feedbackNegative}
          onComplete={onComplete}
        />
      )

    default:
      return (
        <div className="text-center p-8 bg-accent rounded-2xl border-2 border-primary">
          <p className="text-lg text-muted-foreground">Тапсырма түрі: {task.taskType}</p>
          <button
            onClick={() => onComplete(true)}
            className="mt-4 px-6 py-3 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90"
          >
            Аяқталды ✓
          </button>
        </div>
      )
  }
}
