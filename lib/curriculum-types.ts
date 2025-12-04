export interface CurriculumLesson {
  id: string
  order: number
  title: string
  description: string
  objectives: string[]
  duration: number
  content: {
    introduction: string
    mainLesson: string
    examples: string[]
  }
  tasks: CurriculumTask[]
}

export interface CurriculumTask {
  id: string
  type: "listening" | "speech" | "roleplay" | "writing" | "reading" | "interactive"
  title: string
  description: string
  audioUrl?: string
  imageUrl?: string
  instructions: string
  variants: Record<string, TaskVariant>
}

export interface TaskVariant {
  duration: number
  taskCount: number
  reinforcement: string
  breaks?: string
  tips: string
}

export interface CurriculumWeek {
  id: string
  number: number
  title: string
  dateRange: string
  lessons: CurriculumLesson[]
}

export interface CurriculumQuarter {
  id: string
  name: string
  weeks: CurriculumWeek[]
}
