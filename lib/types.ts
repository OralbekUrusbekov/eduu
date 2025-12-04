export interface Category {
  id: string
  title: string
  icon: string
  description: string
  taskCount: number
}

export interface TaskVariant {
  titleKz: string
  descriptionKz: string
  tasksKz: string[]
  duration: string
  reinforcement: string
  tips: string
}

export interface Task {
  id: string
  title: string
  icon: string
  difficulty: "easy" | "medium" | "hard"
  description: string
  instructions: string[]
  tips: string[]
  imageUrl?: string
  audioUrl?: string
  variants?: {
    adhd?: TaskVariant
    speech?: TaskVariant
    "hearingVision"?: TaskVariant
    intellectual?: TaskVariant
    "emotional-behavioral"?: TaskVariant
    gifted?: TaskVariant
  }
}

export interface TaskDetail extends Task {
  categoryId: string
}

export interface SpecialNeedsType {
  id: string
  nameKz: string
  descriptionKz: string
  characteristics: string[]
  adaptations: {
    taskDuration: string
    taskSize: string
    reinforcement: string
    breakFrequency: string
    stimulation: string
  }
}
