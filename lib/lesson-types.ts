export interface LessonVariant {
  duration: number
  taskCount: number
  difficulty: "very_easy" | "easy" | "medium" | "hard" | "very_hard"
  reinforcementFrequency: "low" | "medium" | "high"
  breakDuration: number
  stimulation: "low" | "medium" | "high"
  taskIds: string[]
}

export interface TaskVariants {
  ADHD: LessonVariant
  speechDisorder: LessonVariant
  hearingVision: LessonVariant
  intellectual: LessonVariant
  emotionalBehavior: LessonVariant
  gifted: LessonVariant
}

export interface Lesson {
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
  taskVariants: TaskVariants
}

export interface Week {
  weekNumber: number
  weekName: string
  startDate: string
  endDate: string
  lessons: Lesson[]
}

export interface Quarter {
  quarterNumber: number
  quarterName: string
  weeks: Week[]
}

export interface CurriculumData {
  quarters: Quarter[]
}

export type InclusionType =
  | "ADHD"
  | "speechDisorder"
  | "hearingVision"
  | "intellectual"
  | "emotionalBehavior"
  | "gifted"
